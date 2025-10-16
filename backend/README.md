# Backend API - Economist Podcast Generator

FastAPI backend that wraps the RAG system and integrates ElevenLabs for audio generation.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Create `.env` file:
```bash
cp .env.example .env
# Edit .env and add your ElevenLabs API key
```

3. Run the server:
```bash
python main.py
```

Or with uvicorn:
```bash
uvicorn main:app --reload --port 8000
```

## API Endpoints

### 1. Analyze Interests
`POST /api/analyze-interests`

Converts user interests into a search query.

**Request:**
```json
{
  "interests": ["AI", "economics", "climate change"],
  "additional_context": "Focus on recent developments"
}
```

**Response:**
```json
{
  "topics": ["AI", "economics", "climate change"],
  "query": "Articles and podcasts about AI, economics, climate change. Focus on recent developments",
  "message": "Found content related to: AI, economics, climate change"
}
```

### 2. Generate Script
`POST /api/generate-script`

Retrieves relevant content and generates a podcast script.

**Request:**
```json
{
  "query": "Articles about AI and economics",
  "num_sources": 5
}
```

**Response:**
```json
{
  "script": "Welcome to today's podcast...",
  "sources": [
    {
      "title": "Article Title",
      "type": "article",
      "date": "2025-09-15"
    }
  ],
  "duration_estimate": "3.5 minutes"
}
```

### 3. Synthesize Audio
`POST /api/synthesize-audio`

Converts script to audio using ElevenLabs.

**Request:**
```json
{
  "script": "Welcome to today's podcast...",
  "voice_id": "21m00Tcm4TlvDq8ikWAM"
}
```

**Response:**
```json
{
  "audio_url": "/output/podcast.mp3",
  "duration": 210.5
}
```

### 4. Generate Questions
`POST /api/generate-questions`

Creates reflection questions based on the script.

**Request:**
```json
{
  "script": "Welcome to today's podcast...",
  "num_questions": 3
}
```

**Response:**
```json
{
  "questions": [
    "1. What are the main economic implications of AI discussed in the podcast?",
    "2. How might these developments affect your industry?",
    "3. What ethical considerations should we keep in mind?"
  ]
}
```

## Testing

Test the API with curl:

```bash
# Health check
curl http://localhost:8000/health

# Analyze interests
curl -X POST http://localhost:8000/api/analyze-interests \
  -H "Content-Type: application/json" \
  -d '{"interests": ["AI", "economics"]}'
```

## Environment Variables

- `ELEVENLABS_API_KEY`: Your ElevenLabs API key (required)
- `GCP_PROJECT_ID`: GCP project ID (inherited from starter-repo)
- `GCP_REGION`: GCP region (inherited from starter-repo)
