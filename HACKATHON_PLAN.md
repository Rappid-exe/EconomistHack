# Economist AI Hackathon - Voice Podcast Generator Plan

## 🎯 Project: Personalized AI Podcast Generator
**Team Idea:** Voice-based AI system that examines user interests via conversational reasoning to create custom podcasts with Q&A for reflection.

## 📊 Current Status
- ✅ GCP authenticated (common-storage-hackathon-3011)
- ✅ Access to storage bucket with articles, podcasts, transcripts
- ✅ Pre-built RAG system with ChromaDB + Vertex AI
- ✅ Starter repo cloned

## 🏗️ Architecture Decision

### Recommended: Hybrid Python + Next.js
```
┌─────────────────┐
│   Next.js App   │  (Frontend + API Routes)
│   - User UI     │
│   - Interest    │
│     Collection  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  FastAPI/Flask  │  (Python Backend)
│  - RAG Wrapper  │
│  - Vertex AI    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  External APIs  │
│  - ElevenLabs   │
│  - Vertex AI    │
└─────────────────┘
```

**Why this approach:**
- Reuse existing Python RAG code (saves 2-3 hours)
- Next.js for modern, fast UI
- Easy deployment to Cloud Run or Vercel

## 🎯 MVP Features (Priority Order)

### Phase 1: Backend Foundation (2-3 hours)
**Goal:** Working API that can generate podcast content

1. **Create FastAPI wrapper** (`/backend`)
   - Endpoint: `POST /api/analyze-interests` - Takes user interests, returns topics
   - Endpoint: `POST /api/generate-podcast` - Returns podcast script
   - Endpoint: `POST /api/generate-questions` - Returns reflection questions
   - Endpoint: `POST /api/synthesize-audio` - Calls ElevenLabs, returns audio URL

2. **Enhance RAG queries**
   - Modify query_vertex_MMR.py to accept dynamic queries
   - Add interest-based filtering
   - Optimize for podcast-style content retrieval

### Phase 2: Frontend Core (2-3 hours)
**Goal:** User can input interests and see results

1. **Next.js Setup** (`/frontend`)
   ```
   /pages
     /index.js          - Landing + interest collection
     /generate.js       - Loading state
     /podcast.js        - Audio player + transcript
     /reflect.js        - Q&A section
   /components
     /InterestForm.js
     /AudioPlayer.js
     /QuestionCard.js
   ```

2. **Key Components**
   - Interest collection form (conversational or quick checkboxes)
   - Loading animation during generation
   - Audio player with transcript
   - Reflection questions UI

### Phase 3: Integration (1-2 hours)
**Goal:** End-to-end flow works

1. Connect Next.js to FastAPI
2. Implement ElevenLabs voice synthesis
3. Handle audio streaming/download
4. Error handling and loading states

### Phase 4: Polish (1 hour)
**Goal:** Demo-ready

1. Figma design implementation
2. Smooth transitions
3. Add example interests
4. Test full flow

## 🛠️ Tech Stack Details

### Backend
- **Python 3.10+**
- **FastAPI** (lightweight, async)
- **LangChain + ChromaDB** (existing)
- **Vertex AI** (Gemini 2.5 Flash)
- **ElevenLabs SDK**

### Frontend
- **Next.js 14** (App Router or Pages Router)
- **React**
- **Tailwind CSS** (fast styling)
- **Axios/Fetch** for API calls

### Deployment
- **Backend:** Cloud Run (Google Cloud)
- **Frontend:** Vercel or Cloud Run
- **Storage:** GCP bucket (already have access)

## 📝 Implementation Steps

### Step 1: Setup Project Structure (15 min)
```bash
# Create directories
mkdir backend frontend

# Backend setup
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install fastapi uvicorn elevenlabs python-multipart

# Frontend setup
cd ../frontend
npx create-next-app@latest . --typescript --tailwind --app
```

### Step 2: Backend API (1.5 hours)
Create `backend/main.py`:
```python
from fastapi import FastAPI
from pydantic import BaseModel
# Import existing RAG code

app = FastAPI()

@app.post("/api/analyze-interests")
async def analyze_interests(interests: dict):
    # Use Gemini to categorize and expand interests
    pass

@app.post("/api/generate-podcast")
async def generate_podcast(topics: list):
    # Query RAG system
    # Synthesize into podcast script
    pass

@app.post("/api/generate-questions")
async def generate_questions(content: str):
    # Use Gemini to create reflection questions
    pass

@app.post("/api/synthesize-audio")
async def synthesize_audio(script: str):
    # Call ElevenLabs API
    pass
```

### Step 3: Frontend Pages (1.5 hours)
Create Next.js pages with basic UI

### Step 4: Integration & Testing (1 hour)
Connect everything and test

## 🎨 User Flow

1. **Landing Page**
   - Welcome message
   - "Tell us what you're interested in" prompt
   - Input: Text area or conversation

2. **Interest Analysis**
   - AI analyzes interests
   - Shows: "We found articles about X, Y, Z"
   - User confirms or refines

3. **Generation**
   - Loading animation
   - "Creating your personalized podcast..."
   - Progress indicators

4. **Podcast Page**
   - Audio player
   - Transcript (optional)
   - Sources used
   - "Generate Questions" button

5. **Reflection**
   - 3-5 questions based on content
   - Text input for answers (optional)
   - "Generate another podcast" CTA

## 🔑 Key APIs & Credentials Needed

### ElevenLabs
- Sign up: https://elevenlabs.io/
- Get API key
- Choose voice model
- Test with sample text

### Vertex AI
- Already configured in starter repo
- Project: common-storage-hackathon-3011
- Region: europe-west2
- Models: gemini-2.5-flash, text-embedding-004

## ⚡ Quick Wins

1. **Use existing RAG code** - Don't rebuild from scratch
2. **Simple UI first** - Polish later
3. **Pre-defined interests** - Offer suggestions to speed up input
4. **Short podcasts** - 3-5 minutes max for demo
5. **Cache results** - Don't regenerate during demo

## 🚨 Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| ElevenLabs API slow | Pre-generate sample audio |
| RAG retrieval poor | Curate example queries |
| Integration issues | Test each component separately |
| Time constraints | Cut Q&A feature if needed |

## 📊 Success Metrics for Demo

- User inputs interests in < 30 seconds
- Podcast generates in < 2 minutes
- Audio quality is clear and natural
- Content is relevant to user interests
- Questions are thoughtful and relevant

## 🎯 Next Immediate Actions

1. ✅ Verify GCP access - DONE
2. ⏳ Test existing RAG system
3. ⏳ Get ElevenLabs API key
4. ⏳ Create project structure
5. ⏳ Build FastAPI wrapper
6. ⏳ Create Next.js skeleton

---

**Time Budget:** ~8-10 hours of focused work
**Target:** Working demo by end of hackathon
