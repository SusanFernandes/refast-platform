#!/usr/bin/env python3
"""
Setup script for Research Papers API
This script helps set up the required services and dependencies
"""

import subprocess
import sys
import os
import time
import requests
from pathlib import Path

def run_command(command, description):
    """Run a command and handle errors"""
    print(f"🔄 {description}...")
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True)
        print(f"✅ {description} completed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ {description} failed: {e.stderr}")
        return False

def check_service(url, service_name):
    """Check if a service is running"""
    try:
        response = requests.get(url, timeout=5)
        if response.status_code == 200:
            print(f"✅ {service_name} is running")
            return True
    except requests.RequestException:
        pass
    
    print(f"❌ {service_name} is not running")
    return False

def setup_qdrant():
    """Setup Qdrant vector database"""
    print("\n📊 Setting up Qdrant Vector Database...")
    
    # Check if Qdrant is already running
    if check_service("http://localhost:6333/collections", "Qdrant"):
        return True
    
    print("Starting Qdrant with Docker...")
    commands = [
        "docker pull qdrant/qdrant",
        "docker run -d -p 6333:6333 -p 6334:6334 --name qdrant qdrant/qdrant"
    ]
    
    for cmd in commands:
        if not run_command(cmd, f"Running: {cmd}"):
            return False
    
    # Wait for Qdrant to start
    print("Waiting for Qdrant to start...")
    for _ in range(30):  # Wait up to 30 seconds
        if check_service("http://localhost:6333/collections", "Qdrant"):
            return True
        time.sleep(1)
    
    return False

def setup_ollama():
    """Setup Ollama for local LLM models"""
    print("\n🤖 Setting up Ollama...")
    
    # Check if Ollama is installed
    if run_command("ollama --version", "Checking Ollama installation"):
        print("Ollama is already installed")
    else:
        print("Please install Ollama manually from https://ollama.ai/download")
        return False
    
    # Check if Ollama is running
    if check_service("http://localhost:11434", "Ollama"):
        return True
    
    print("Starting Ollama service...")
    # Try to start Ollama service
    if run_command("ollama serve &", "Starting Ollama service"):
        time.sleep(5)  # Wait for service to start
        return check_service("http://localhost:11434", "Ollama")
    
    return False

def install_python_dependencies():
    """Install Python dependencies"""
    print("\n📦 Installing Python dependencies...")
    
    
    return True

def download_models():
    """Download required Ollama models"""
    print("\n📥 Downloading Ollama models...")
    
    models = ["llama3.1:8b", "nomic-embed-text"]
    
    for model in models:
        if not run_command(f"ollama pull {model}", f"Downloading {model}"):
            print(f"⚠️  Failed to download {model}, you can download it later")
    
    return True

def main():
    """Main setup function"""
    print("🚀 Setting up Research Papers API")
    print("=" * 50)
    
    steps = [
        ("Setting up Qdrant", setup_qdrant),
        ("Setting up Ollama", setup_ollama),
        ("Downloading models", download_models),
    ]
    
    failed_steps = []
    
    for step_name, step_func in steps:
        print(f"\n🔧 {step_name}...")
        if not step_func():
            failed_steps.append(step_name)
    
    print("\n" + "=" * 50)
    print("🏁 Setup Summary")
    print("=" * 50)
    
    if failed_steps:
        print("❌ Setup completed with some failures:")
        for step in failed_steps:
            print(f"   - {step}")
        print("\n⚠️  Please check the errors above and fix them manually")
        return 1
    else:
        print("✅ Setup completed successfully!")
        print("\n🎉 You can now start the API server with:")
        print("   python main.py")
        print("   or")
        print("   uvicorn main:app --host 0.0.0.0 --port 8000 --reload")
        return 0

if __name__ == "__main__":
    exit_code = main()
    sys.exit(exit_code) 