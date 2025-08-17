#!/bin/bash

# AI Meme & Sticker Creator Setup Script
echo "🚀 Setting up AI Meme & Sticker Creator..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed. Please install Python 3.11+ and try again."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is required but not installed. Please install Node.js 20+ and try again."
    exit 1
fi

# Setup backend
echo "📦 Setting up backend..."
cd backend

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install Python dependencies
echo "📥 Installing Python dependencies..."
pip install -r requirements.txt

# Check for OpenAI API key
if [ -z "$OPENAI_API_KEY" ]; then
    echo "⚠️  Warning: OPENAI_API_KEY environment variable is not set."
    echo "   Please set your OpenAI API key before running the application:"
    echo "   export OPENAI_API_KEY='your-api-key-here'"
fi

# Setup frontend (optional, for development)
echo "🎨 Frontend is already built and integrated with the backend."
echo "   For development, you can run 'pnpm run dev' in the frontend directory."

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 To start the application:"
echo "   1. Set your OpenAI API key: export OPENAI_API_KEY='your-key'"
echo "   2. Run: cd backend && source venv/bin/activate && python src/main.py"
echo "   3. Open: http://localhost:5000"
echo ""
echo "📖 For more information, see README.md"

