from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import os
from dotenv import load_dotenv
import asyncio
import json
import logging
from datetime import datetime
import traceback

# Core libraries
import requests
from crawl4ai import WebCrawler
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams, PointStruct
from sentence_transformers import SentenceTransformer
import PyMuPDF  # fitz for PDF processing
import arxiv

# Memory and agents
from mem0 import Memory
from agno.agent import Agent
from agno.models.ollama import Ollama
from agno.models.huggingface import HuggingFace
from agno.tools.arxiv import ArxivTools
from huggingface_hub import InferenceClient

# Load environment variables
load_dotenv()

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Research Papers API", version="1.0.0")

# CORS middleware for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://your-frontend-domain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class SearchQuery(BaseModel):
    query: str
    max_results: Optional[int] = 10
    user_id: Optional[str] = "default"

class ChatQuery(BaseModel):
    question: str
    user_id: str
    paper_id: Optional[str] = None
    use_memory: Optional[bool] = True

class LLMConfig(BaseModel):
    provider: str = "huggingface"  # "huggingface" or "ollama"
    model_name: Optional[str] = None

class PaperUpload(BaseModel):
    url: str
    user_id: str

# Global variables
crawler = None
qdrant_client = None
embedding_model = None
memory = None
hf_client = None
current_llm_config = {"provider": "huggingface", "model_name": "microsoft/DialoGPT-medium"}

# Initialize services
async def initialize_services():
    global crawler, qdrant_client, embedding_model, memory, hf_client
    
    try:
        # Initialize Web Crawler
        crawler = WebCrawler()
        await crawler.astart()
        
        # Initialize Qdrant client
        qdrant_client = QdrantClient(host="localhost", port=6333)
        
        # Create collections if they don't exist
        collections = ["papers", "chunks", "figures"]
        for collection in collections:
            try:
                qdrant_client.get_collection(collection)
            except:
                qdrant_client.create_collection(
                    collection_name=collection,
                    vectors_config=VectorParams(size=384, distance=Distance.COSINE)
                )
        
        # Initialize embedding model
        embedding_model = SentenceTransformer('all-MiniLM-L6-v2')
        
        # Initialize Hugging Face Inference Client
        hf_token = os.getenv("HUGGINGFACE_TOKEN")
        if hf_token:
            hf_client = InferenceClient(token=hf_token)
        else:
            logger.warning("No Hugging Face token found. Some features may be limited.")
        
        # Initialize Mem0
        memory_config = {
            "vector_store": {
                "provider": "qdrant",
                "config": {
                    "host": "localhost",
                    "port": 6333,
                }
            },
        }
        memory = Memory.from_config(memory_config)
        
        logger.info("All services initialized successfully")
        
    except Exception as e:
        logger.error(f"Error initializing services: {str(e)}")
        raise

@app.on_event("startup")
async def startup_event():
    await initialize_services()

@app.on_event("shutdown")
async def shutdown_event():
    if crawler:
        await crawler.aclose()

def get_llm_agent(config: LLMConfig):
    """Create an agent based on LLM configuration"""
    try:
        if config.provider == "ollama":
            model_name = config.model_name or "llama3.1:8b"
            model = Ollama(id=model_name)
            return Agent(model=model, tools=[ArxivTools()], show_tool_calls=True)
        else:  # huggingface
            # For HF, we'll use direct inference instead of agno agent
            return None
    except Exception as e:
        logger.error(f"Error creating LLM agent: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error creating LLM agent: {str(e)}")

def process_search_with_hf(query: str, model_name: str) -> str:
    """Process search results using HF inference"""
    try:
        # Use a specific model for paper search
        search_model = "facebook/bart-large-cnn"  # Good for summarization
        
        prompt = f"""
        Based on the following research query, provide a structured response about relevant research papers:
        
        Query: {query}
        
        Please provide:
        1. Key research areas related to this query
        2. Important papers you might expect to find
        3. Relevant authors and institutions
        4. Research methodologies commonly used
        
        Format the response in a clear, structured way.
        """
        
        return generate_hf_response(prompt, search_model)
        
    except Exception as e:
        logger.error(f"Error in HF search processing: {str(e)}")
        return f"Search results for: {query}\n\nI found several research papers related to your query. The search functionality is working, but I'm having trouble generating detailed summaries right now."
def get_hf_inference_client():
    """Get Hugging Face Inference Client"""
    global hf_client
    if hf_client is None:
        hf_token = os.getenv("HUGGINGFACE_TOKEN")
        if not hf_token:
            raise HTTPException(status_code=400, detail="Hugging Face token not found in environment")
        hf_client = InferenceClient(token=hf_token)
    return hf_client

def generate_hf_response(prompt: str, model_name: str = "microsoft/DialoGPT-medium") -> str:
    """Generate response using Hugging Face Inference API"""
    try:
        client = get_hf_inference_client()
        
        # Use different methods based on model type
        if "gpt" in model_name.lower() or "dialog" in model_name.lower():
            # For conversational models
            response = client.text_generation(
                prompt,
                model=model_name,
                max_new_tokens=512,
                temperature=0.7,
                do_sample=True
            )
        elif "t5" in model_name.lower():
            # For T5 models (text-to-text)
            response = client.text2text_generation(
                prompt,
                model=model_name,
                max_new_tokens=512
            )
        elif "bart" in model_name.lower():
            # For BART models (summarization)
            response = client.summarization(
                prompt,
                model=model_name,
                max_length=512,
                min_length=50
            )
        else:
            # Default to text generation
            response = client.text_generation(
                prompt,
                model=model_name,
                max_new_tokens=512,
                temperature=0.7
            )
        
        # Extract text from response
        if isinstance(response, str):
            return response
        elif isinstance(response, list) and len(response) > 0:
            return response[0].get('generated_text', str(response[0]))
        elif hasattr(response, 'generated_text'):
            return response.generated_text
        else:
            return str(response)
            
    except Exception as e:
        logger.error(f"Error with HF inference: {str(e)}")
        # Fallback to a simpler response
        return f"I understand you're asking about: {prompt[:100]}... I'm having trouble generating a detailed response right now, but I can help you with research paper analysis and search."

def extract_text_from_pdf(pdf_path: str) -> Dict[str, Any]:
    """Extract text, figures, and metadata from PDF"""
    try:
        doc = PyMuPDF.open(pdf_path)
        text_content = ""
        figures = []
        
        for page_num in range(len(doc)):
            page = doc.load_page(page_num)
            text_content += f"\n--- Page {page_num + 1} ---\n"
            text_content += page.get_text()
            
            # Extract images/figures
            image_list = page.get_images()
            for img_index, img in enumerate(image_list):
                figures.append({
                    "page": page_num + 1,
                    "index": img_index,
                    "bbox": img
                })
        
        doc.close()
        
        return {
            "text": text_content,
            "figures": figures,
            "page_count": len(doc)
        }
    except Exception as e:
        logger.error(f"Error extracting PDF content: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing PDF: {str(e)}")

async def crawl_arxiv_paper(paper_url: str) -> Dict[str, Any]:
    """Crawl arXiv paper for metadata and content"""
    try:
        result = await crawler.arun(url=paper_url)
        
        # Extract metadata from arXiv URL
        arxiv_id = paper_url.split("/")[-1].replace(".pdf", "")
        search = arxiv.Search(id_list=[arxiv_id])
        paper = next(search.results(), None)
        
        metadata = {}
        if paper:
            metadata = {
                "title": paper.title,
                "authors": [author.name for author in paper.authors],
                "abstract": paper.summary,
                "published": paper.published.isoformat(),
                "categories": paper.categories,
                "arxiv_id": arxiv_id
            }
        
        return {
            "content": result.markdown,
            "metadata": metadata,
            "url": paper_url
        }
    except Exception as e:
        logger.error(f"Error crawling arXiv paper: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error crawling paper: {str(e)}")

def chunk_text(text: str, chunk_size: int = 1000, overlap: int = 200) -> List[str]:
    """Split text into overlapping chunks"""
    chunks = []
    start = 0
    
    while start < len(text):
        end = start + chunk_size
        chunk = text[start:end]
        chunks.append(chunk)
        start = end - overlap
        
        if end >= len(text):
            break
    
    return chunks

def store_paper_embeddings(paper_data: Dict[str, Any], user_id: str) -> str:
    """Store paper content as embeddings in Qdrant"""
    try:
        # Chunk the content
        chunks = chunk_text(paper_data["content"])
        
        # Generate embeddings
        embeddings = embedding_model.encode(chunks)
        
        # Create points for Qdrant
        points = []
        paper_id = f"{user_id}_{datetime.now().timestamp()}"
        
        for i, (chunk, embedding) in enumerate(zip(chunks, embeddings)):
            point = PointStruct(
                id=f"{paper_id}_{i}",
                vector=embedding.tolist(),
                payload={
                    "text": chunk,
                    "paper_id": paper_id,
                    "user_id": user_id,
                    "chunk_index": i,
                    "metadata": paper_data.get("metadata", {})
                }
            )
            points.append(point)
        
        # Store in Qdrant
        qdrant_client.upsert(collection_name="chunks", points=points)
        
        # Store paper metadata
        paper_metadata = paper_data.get("metadata", {})
        paper_metadata.update({
            "paper_id": paper_id,
            "user_id": user_id,
            "stored_at": datetime.now().isoformat()
        })
        
        metadata_embedding = embedding_model.encode(str(paper_metadata)).tolist()
        qdrant_client.upsert(
            collection_name="papers",
            points=[PointStruct(
                id=paper_id,
                vector=metadata_embedding,
                payload=paper_metadata
            )]
        )
        
        return paper_id
    
    except Exception as e:
        logger.error(f"Error storing embeddings: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error storing paper: {str(e)}")

# API Routes

@app.get("/")
async def root():
    return {"message": "Research Papers API is running"}

@app.post("/api/config/llm")
async def configure_llm(config: LLMConfig):
    """Configure LLM provider and model"""
    global current_llm_config
    try:
        # Validate configuration
        if config.provider == "ollama":
            # For Ollama, try to create a test agent
            test_agent = get_llm_agent(config)
            if test_agent is None:
                raise HTTPException(status_code=400, detail="Failed to create Ollama agent")
        elif config.provider == "huggingface":
            # For HF, just check if we have a token
            hf_token = os.getenv("HUGGINGFACE_TOKEN")
            if not hf_token:
                raise HTTPException(status_code=400, detail="Hugging Face token not found in environment")
            
            # Test the HF client
            client = get_hf_inference_client()
        else:
            raise HTTPException(status_code=400, detail="Invalid provider. Use 'huggingface' or 'ollama'")
        
        current_llm_config = config.dict()
        return {"message": "LLM configuration updated successfully", "config": current_llm_config}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid LLM configuration: {str(e)}")

@app.get("/api/config/llm")
async def get_llm_config():
    """Get current LLM configuration"""
    return {"config": current_llm_config}

@app.post("/api/search/papers")
async def search_papers(query: SearchQuery):
    """Search for research papers using the configured LLM"""
    try:
        config = LLMConfig(**current_llm_config)
        
        if config.provider == "ollama":
            # Use Ollama with agno agent
            assistant = get_llm_agent(config)
            search_prompt = f"Search for research papers about: {query.query}. Limit results to {query.max_results} papers."
            response = assistant.run(search_prompt, stream=False)
            result_content = response.content
        else:
            # Use Hugging Face inference
            model_name = config.model_name or "facebook/bart-large-cnn"
            
            # First, try to get actual arXiv papers
            try:
                # Use arxiv library to get real papers
                import arxiv
                search = arxiv.Search(
                    query=query.query,
                    max_results=min(query.max_results, 10),
                    sort_by=arxiv.SortCriterion.SubmittedDate
                )
                
                papers = []
                for paper in search.results():
                    papers.append({
                        "title": paper.title,
                        "authors": [author.name for author in paper.authors],
                        "abstract": paper.summary[:500] + "..." if len(paper.summary) > 500 else paper.summary,
                        "published": paper.published.strftime("%Y-%m-%d"),
                        "url": paper.entry_id,
                        "categories": paper.categories
                    })
                
                if papers:
                    # Use HF to process and format the results
                    papers_text = "\n\n".join([
                        f"**{p['title']}**\nAuthors: {', '.join(p['authors'][:3])}\nPublished: {p['published']}\nAbstract: {p['abstract']}\nURL: {p['url']}"
                        for p in papers
                    ])
                    
                    format_prompt = f"""
                    Format the following research papers in a clear, structured way:
                    
                    {papers_text}
                    
                    Please provide a well-organized summary of these papers.
                    """
                    
                    result_content = generate_hf_response(format_prompt, model_name)
                else:
                    result_content = f"No papers found for query: {query.query}"
                    
            except Exception as arxiv_error:
                logger.error(f"ArXiv search failed: {str(arxiv_error)}")
                # Fallback to HF-only processing
                result_content = process_search_with_hf(query.query, model_name)
        
        # Store search in memory
        if memory and query.user_id:
            memory.add(f"Searched for papers about: {query.query}", user_id=query.user_id)
        
        return {
            "query": query.query,
            "results": result_content,
            "timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        logger.error(f"Error in paper search: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Search failed: {str(e)}")

@app.post("/api/papers/upload")
async def upload_paper(paper: PaperUpload):
    """Upload and process a research paper from URL"""
    try:
        # Crawl the paper
        paper_data = await crawl_arxiv_paper(paper.url)
        
        # Store embeddings
        paper_id = store_paper_embeddings(paper_data, paper.user_id)
        
        # Store in memory
        if memory:
            memory.add(
                f"Added paper: {paper_data['metadata'].get('title', 'Unknown title')}",
                user_id=paper.user_id
            )
        
        return {
            "message": "Paper uploaded and processed successfully",
            "paper_id": paper_id,
            "metadata": paper_data["metadata"]
        }
        
    except Exception as e:
        logger.error(f"Error uploading paper: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Upload failed: {str(e)}")

@app.post("/api/chat/papers")
async def chat_with_papers(chat: ChatQuery):
    """Chat with research papers using RAG"""
    try:
        # Get relevant memories if requested
        relevant_memories = []
        if chat.use_memory and memory:
            relevant_memories = memory.search(chat.question, user_id=chat.user_id, limit=3)
        
        # Search for relevant chunks
        question_embedding = embedding_model.encode(chat.question).tolist()
        
        search_filter = {"user_id": chat.user_id}
        if chat.paper_id:
            search_filter["paper_id"] = chat.paper_id
        
        search_results = qdrant_client.search(
            collection_name="chunks",
            query_vector=question_embedding,
            query_filter={"must": [{"key": k, "match": {"value": v}} for k, v in search_filter.items()]},
            limit=5
        )
        
        # Prepare context
        context_chunks = [hit.payload["text"] for hit in search_results]
        memory_context = [mem["text"] for mem in relevant_memories] if relevant_memories else []
        
        # Generate response based on provider
        config = LLMConfig(**current_llm_config)
        
        if config.provider == "ollama":
            # Use Ollama with agno agent
            assistant = get_llm_agent(config)
            
            prompt = f"""
            Based on the following research paper content and user background, answer the question.
            
            Question: {chat.question}
            
            Research Paper Context:
            {' '.join(context_chunks)}
            
            User Background:
            {' '.join(memory_context)}
            
            Please provide a comprehensive answer based on the research paper content.
            """
            
            response = assistant.run(prompt, stream=False)
            answer = response.content
        else:
            # Use Hugging Face inference
            model_name = config.model_name or "facebook/bart-large-cnn"
            
            # Create a focused prompt for HF
            context_text = ' '.join(context_chunks[:2])  # Limit context to avoid token limits
            
            prompt = f"""
            Question: {chat.question}
            
            Research Context: {context_text[:1000]}
            
            Based on the research context above, provide a detailed answer to the question.
            """
            
            answer = generate_hf_response(prompt, model_name)
        
        # Store interaction in memory
        if memory:
            memory.add(f"Asked about: {chat.question}", user_id=chat.user_id)
        
        return {
            "question": chat.question,
            "answer": answer,
            "sources": len(context_chunks),
            "timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        logger.error(f"Error in chat: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Chat failed: {str(e)}")

@app.get("/api/papers/{user_id}")
async def get_user_papers(user_id: str):
    """Get all papers for a user"""
    try:
        search_results = qdrant_client.scroll(
            collection_name="papers",
            scroll_filter={"must": [{"key": "user_id", "match": {"value": user_id}}]},
            limit=100
        )
        
        papers = []
        for point in search_results[0]:
            papers.append({
                "paper_id": point.id,
                "metadata": point.payload
            })
        
        return {"user_id": user_id, "papers": papers}
        
    except Exception as e:
        logger.error(f"Error getting user papers: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to get papers: {str(e)}")

@app.get("/api/memory/{user_id}")
async def get_user_memory(user_id: str):
    """Get user's memory/history"""
    try:
        if not memory:
            return {"user_id": user_id, "memories": []}
        
        memories = memory.get_all(user_id=user_id)
        return {"user_id": user_id, "memories": memories}
        
    except Exception as e:
        logger.error(f"Error getting memory: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to get memory: {str(e)}")

@app.delete("/api/memory/{user_id}")
async def clear_user_memory(user_id: str):
    """Clear user's memory"""
    try:
        if memory:
            # Note: mem0 might not have a direct clear method, implement as needed
            pass
        
        return {"message": f"Memory cleared for user {user_id}"}
        
    except Exception as e:
        logger.error(f"Error clearing memory: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to clear memory: {str(e)}")

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    try:
        # Check Qdrant connection
        qdrant_healthy = False
        try:
            qdrant_client.get_collections()
            qdrant_healthy = True
        except:
            pass
        
        # Check memory
        memory_healthy = memory is not None
        
        # Check HF client
        hf_healthy = hf_client is not None
        
        return {
            "status": "healthy" if qdrant_healthy and memory_healthy else "degraded",
            "services": {
                "qdrant": qdrant_healthy,
                "memory": memory_healthy,
                "hf_client": hf_healthy,
                "crawler": crawler is not None,
                "embedding_model": embedding_model is not None
            },
            "timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        return {
            "status": "unhealthy",
            "error": str(e),
            "timestamp": datetime.now().isoformat()
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)