# 🎙️ Economist AI Podcast Generator

Presentation: https://eat-ascii-15413645.figma.site/

**Hackathon Project**: Voice-based AI system that creates personalized podcasts from The Economist's content using RAG, Vertex AI, and ElevenLabs.

## 🎯 Overview

This application analyzes user interests through conversational reasoning to create custom podcasts by:
- Retrieving relevant content from The Economist using RAG (Retrieval-Augmented Generation)
- Synthesizing content into engaging podcast scripts with Gemini
- Converting scripts to natural-sounding audio with ElevenLabs
- Generating reflection questions to enhance learning retention

## 🏗️ Architecture

```
┌─────────────────┐
│   Next.js App   │  Frontend (TypeScript + Tailwind)
│   Port: 3000    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  FastAPI        │  Backend (Python)
│  Port: 8000     │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────┐
│  Vertex AI + ElevenLabs         │
│  - Gemini 2.5 Flash (LLM)       │
│  - text-embedding-004           │
│  - ChromaDB (Vector Store)      │
│  - ElevenLabs TTS               │
└─────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+
- Google Cloud account with Vertex AI access
- ElevenLabs API key

### 1. Clone the Repository

```bash
git clone https://github.com/Rappid-exe/EconomistHack.git
cd EconomistHack
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env
# Edit .env and add your ElevenLabs API key
```

**Required environment variables:**
```env
ELEVENLABS_API_KEY=sk_your_key_here
GCP_PROJECT_ID=your-gcp-project-id
GCP_REGION=europe-west2
```

### 3. Authenticate with Google Cloud

```bash
gcloud auth application-default login
gcloud auth application-default set-quota-project your-project-id
```

### 4. Start Backend

```bash
python main.py
```

Backend will run on http://localhost:8000

### 5. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on http://localhost:3000

## 📁 Project Structure

```
EconomistHack/
├── backend/                 # FastAPI backend
│   ├── main.py             # API endpoints
│   ├── .env                # Environment variables (not in git)
│   ├── requirements.txt    # Python dependencies
│   └── output/             # Generated audio files
├── frontend/               # Next.js frontend
│   ├── app/
│   │   ├── page.tsx       # Landing page (interest selection)
│   │   ├── generate/      # Generation loading page
│   │   └── podcast/       # Podcast player page
│   └── package.json
├── starter-repo/           # RAG system with ChromaDB
│   ├── src/
│   └── chroma_langchain_db/
└── README.md
```

## 🎨 Features

### 1. Interest-Based Content Discovery
- Select from predefined topics or add custom interests
- AI analyzes and expands on your interests
- Retrieves relevant Economist articles and podcasts

### 2. Intelligent Script Generation
- Uses RAG to find most relevant content
- Gemini synthesizes coherent 3-5 minute podcast scripts
- Maintains journalistic quality and tone

### 3. Natural Voice Synthesis
- ElevenLabs converts scripts to natural-sounding audio
- Professional podcast-quality output
- ~150 words per minute pacing

### 4. Learning Enhancement
- Generates 3-5 reflection questions per podcast
- Helps retain key insights
- Encourages critical thinking

## 🔌 API Endpoints

### POST `/api/analyze-interests`
Converts user interests into search queries.

**Request:**
```json
{
  "interests": ["AI", "economics"],
  "additional_context": "Focus on recent developments"
}
```

### POST `/api/generate-script`
Generates podcast script using RAG.

**Request:**
```json
{
  "query": "Articles about AI and economics",
  "num_sources": 5
}
```

### POST `/api/synthesize-audio`
Converts script to audio.

**Request:**
```json
{
  "script": "Welcome to today's podcast...",
  "voice_id": "21m00Tcm4TlvDq8ikWAM"
}
```

### POST `/api/generate-questions`
Creates reflection questions.

**Request:**
```json
{
  "script": "Welcome to today's podcast...",
  "num_questions": 3
}
```

## 🛠️ Tech Stack

**Backend:**
- FastAPI (Python web framework)
- LangChain (RAG orchestration)
- ChromaDB (Vector database)
- Vertex AI (Gemini 2.5 Flash, text-embedding-004)
- ElevenLabs (Text-to-speech)

**Frontend:**
- Next.js 15 (React framework)
- TypeScript
- Tailwind CSS
- App Router

## 📊 Data

The system uses:
- Economist articles from September 2025
- Podcast transcripts from September 2025
- Pre-built ChromaDB vector store with 2,711 documents
- Embeddings generated with Vertex AI text-embedding-004

## 🎯 Hackathon Goals

- ✅ Voice-based AI podcast generation
- ✅ Interest analysis and content retrieval
- ✅ Natural-sounding audio synthesis
- ✅ Learning enhancement with reflection questions
- ✅ Clean, intuitive user interface

## 🚧 Future Enhancements

- Multi-language support
- Voice cloning for personalization
- Podcast history and favorites
- Social sharing features
- Mobile app
- Longer podcast formats (10-15 minutes)
- Custom voice selection

## 👥 Team

Built for The Economist AI Hackathon 2025

## 📄 License

Proprietary - Hackathon Project

## 🙏 Acknowledgments

- The Economist AI Lab
- Google Cloud (Vertex AI)
- ElevenLabs
- Hackathon organizers and mentors
