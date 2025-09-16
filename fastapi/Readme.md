# Research Papers API 📚🔬

A comprehensive FastAPI application for searching and chatting with research papers using AI. Built with multiple LLM providers, vector search, and memory capabilities.

## Features

- **🔍 Paper Search**: Search for research papers using AI-powered queries
- **💬 Paper Chat**: Chat with uploaded research papers using RAG (Retrieval Augmented Generation)
- **🧠 Memory System**: Persistent user memory and conversation history
- **🤖 Multiple LLM Providers**: Support for both Hugging Face and Ollama models
- **📊 Vector Search**: Semantic search powered by Qdrant vector database
- **🕷️ Web Crawling**: Automated paper fetching from arXiv and other sources
- **📄 PDF Processing**: Extract and process text from PDF documents
- **🎯 Multi-Agent System**: Specialized agents for different tasks

## Architecture

```
🔹 API Layer (FastAPI)
├── Search Papers (/api/search/papers)
├── Chat with Papers (/api/chat/papers)
├── Upload Papers (/api/papers/upload)
└── Memory Management (/api/memory/{user_id})

🔹 AI & LLM Layer
├── Hugging Face Models (Free Tier)
├── Ollama (Local Models)
└── Agno Multi-Agent Framework

🔹 Data & Intelligence Layer
├── Qdrant (Vector Database)
├── Mem0 (Long-term Memory)
├── ManuSearch (Semantic Search)
└── SentenceTransformers (Embeddings)

🔹 Crawling & Processing
├── Crawl4AI (Web Crawling)
├── PyMuPDF (PDF Processing)
├── arXiv API (Paper Metadata)
└── Custom Text Chunking
```

## Quick Start

### Prerequisites

- Python 3.8+
- Docker (for Qdrant)
- Git

### 1. Clone and Setup

```bash
git clone <repository-url>
cd research-papers-api
```

### 2. Run Setup Script

```bash
python setup.py
```

This will automatically:
- Install Python dependencies
- Set up Qdrant with Docker
- Configure Ollama (if desired)
- Create environment files

### 3. Configure Environment

Edit `.env` file with your API keys:

```bash
# Required for Hugging Face models
HUGGINGFACE_TOKEN=your_hugging_face_token

# Optional: For GPT fallbacks
OPENAI_API_KEY=your_openai_key

# Qdrant configuration
QDRANT_HOST=localhost
QDRANT_PORT=6333
```

### 4. Start the API

```bash
# Development mode
uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# Or simply
python main.py
```

Visit `http://localhost:8000/docs` for interactive API documentation.

## API Endpoints

### Configuration

```http
# Configure LLM provider
POST /api/config/llm
Content-Type: application/json

{
    "provider": "huggingface",  # or "ollama"
    "model_name": "microsoft/DialoGPT-medium"  # optional
}

# Get current LLM configuration
GET /api/config/llm
```

### Paper Search

```http
# Search for research papers
POST /api/search/papers
Content-Type: application/json

{
    "query": "machine learning in healthcare",
    "max_results": 10,
    "user_id": "user123"
}
```

### Paper Management

```http
# Upload paper from URL
POST /api/papers/upload
Content-Type: application/json

{
    "url": "https://arxiv.org/abs/2301.00001",
    "user_id": "user123"
}

# Get user's papers
GET /api/papers/{user_id}
```

### Chat with Papers

```http
# Chat with research papers
POST /api/chat/papers
Content-Type: application/json

{
    "question": "What are the main findings of this paper?",
    "user_id": "user123",
    "paper_id": "optional_specific_paper_id",
    "use_memory": true
}
```

### Memory Management

```http
# Get user memory
GET /api/memory/{user_id}

# Clear user memory
DELETE /api/memory/{user_id}
```

### Health Check

```http
# Check API health
GET /api/health
```

## Usage Examples

### 1. Search for Papers

```python
import requests

# Configure to use Hugging Face
config_response = requests.post("http://localhost:8000/api/config/llm", json={
    "provider": "huggingface",
    "model_name": "microsoft/DialoGPT-medium"
})

# Search for papers
search_response = requests.post("http://localhost:8000/api/search/papers", json={
    "query": "transformer models in natural language processing",
    "max_results": 5,
    "user_id": "researcher_001"
})

print(search_response.json())
```

### 2. Upload and Chat with Paper

```python
# Upload a paper
upload_response = requests.post("http://localhost:8000/api/papers/upload", json={
    "url": "https://arxiv.org/abs/1706.03762",  # Attention is All You Need
    "user_id": "researcher_001"
})

paper_id = upload_response.json()["paper_id"]

# Chat with the paper
chat_response = requests.post("http://localhost:8000/api/chat/papers", json={
    "question": "Explain the transformer architecture",
    "user_id": "researcher_001",
    "paper_id": paper_id,
    "use_memory": true
})

print(chat_response.json()["answer"])
```

### 3. Switch to Ollama

```python
# Configure to use Ollama
requests.post("http://localhost:8000/api/config/llm", json={
    "provider": "ollama",
    "model_name": "llama3.1:8b"
})
```

## Frontend Integration (Next.js)

### API Client Example

```typescript
// lib/api.ts
const API_BASE_URL = 'http://localhost:8000/api';

export class ResearchAPI {
    async searchPapers(query: string, userId: string, maxResults = 10) {
        const response = await fetch(`${API_BASE_URL}/search/papers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query, user_id: userId, max_results: maxResults })
        });
        return response.json();
    }

    async chatWithPaper(question: string, userId: string, paperId?: string) {
        const response = await fetch(`${API_BASE_URL}/chat/papers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                question, 
                user_id: userId, 
                paper_id: paperId,
                use_memory: true 
            })
        });
        return response.json();
    }

    async uploadPaper(url: string, userId: string) {
        const response = await fetch(`${API_BASE_URL}/papers/upload`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url, user_id: userId })
        });
        return response.json();
    }

    async configureLLM(provider: 'huggingface' | 'ollama', modelName?: string) {
        const response = await fetch(`${API_BASE_URL}/config/llm`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ provider, model_name: modelName })
        });
        return response.json();
    }
}
```

### React Hook Example

```typescript
// hooks/useResearchAPI.ts
import { useState } from 'react';
import { ResearchAPI } from '@/lib/api';

export const useResearchAPI = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const api = new ResearchAPI();

    const searchPapers = async (query: string, userId: string) => {
        setLoading(true);
        setError(null);
        try {
            const result = await api.searchPapers(query, userId);
            return result;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Search failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const chatWithPaper = async (question: string, userId: string, paperId?: string) => {
        setLoading(true);
        setError(null);
        try {
            const result = await api.chatWithPaper(question, userId, paperId);
            return result;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Chat failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        searchPapers,
        chatWithPaper,
        uploadPaper: api.uploadPaper.bind(api),
        configureLLM: api.configureLLM.bind(api),
        loading,
        error
    };
};
```

## Supported Models

### Hugging Face Models (Free Tier)
- `microsoft/DialoGPT-medium` (Default)
- `facebook/blenderbot-400M-distill`
- `microsoft/DialoGPT-large`
- `facebook/bart-large-cnn` (for summarization)

### Ollama Models (Local)
- `llama3.1:8b` (Default)
- `llama2:7b`
- `mistral:7b`
- `codellama:7b`
- `nomic-embed-text` (for embeddings)

## Development

### Project Structure

```
research-papers-api/
├── main.py                 # FastAPI application
├── requirements.txt        # Python dependencies
├── setup.py               # Setup script
├── .env.template          # Environment template
├── README.md              # Documentation
├── agents/                # Agno agent definitions
│   ├── summarizer.py
│   ├── chat_agent.py
│   └── crawler.py
├── utils/                 # Utility functions
│   ├── pdf_processor.py
│   ├── embeddings.py
│   └── search.py
└── tests/                 # Test files
    ├── test_search.py
    ├── test_chat.py
    └── test_upload.py
```

### Running Tests

```bash
# Install test dependencies
pip install pytest pytest-asyncio httpx

# Run tests
pytest tests/
```

### Docker Deployment

```dockerfile
# Dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  api:
    build: .
    ports:
      - "8000:8000"
    environment:
      - QDRANT_HOST=qdrant
    depends_on:
      - qdrant
    volumes:
      - ./.env:/app/.env

  qdrant:
    image: qdrant/qdrant
    ports:
      - "6333:6333"
      - "6334:6334"
    volumes:
      - qdrant_data:/qdrant/storage

volumes:
  qdrant_data:
```

## Troubleshooting

### Common Issues

1. **Qdrant Connection Failed**
   ```bash
   # Check if Qdrant is running
   docker ps | grep qdrant
   
   # Restart Qdrant
   docker restart qdrant
   ```

2. **Hugging Face API Errors**
   - Verify your token in `.env` file
   - Check token permissions on Hugging Face
   - Try switching to a different model

3. **Ollama Models Not Found**
   ```bash
   # Pull required models
   ollama pull llama3.1:8b
   ollama pull nomic-embed-text
   ```

4. **Memory/Embedding Issues**
   ```bash
   # Clear Qdrant collections
   curl -X DELETE "http://localhost:6333/collections/papers"
   curl -X DELETE "http://localhost:6333/collections/chunks"
   ```

### Performance Tips

1. **Use smaller models for faster responses**
2. **Adjust chunk sizes based on your use case**
3. **Implement caching for frequently accessed papers**
4. **Use batch processing for multiple papers**

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

- 📧 Email: your-email@example.com
- 💬 Issues: GitHub Issues
- 📖 Docs: API Documentation at `/docs`