# Next Steps - Voice Podcast Generator

## ✅ Completed
1. GCP authentication configured (common-storage-hackathon-3011)
2. Python dependencies installed
3. Project IDs updated in starter repo
4. Access to GCP storage bucket verified

## 🎯 Your Idea Recap
**Voice-based AI podcast generator** that:
- Analyzes user interests through conversation
- Retrieves relevant Economist articles/podcasts via RAG
- Synthesizes content into custom podcast script
- Generates audio using ElevenLabs
- Creates reflection questions for learning retention

## 📋 Immediate Next Steps (In Order)

### 1. Test RAG System (5 min)
The test is currently running. Once complete, verify it retrieves relevant content.

### 2. Get ElevenLabs API Key (10 min)
- Sign up at https://elevenlabs.io/
- Get your API key from dashboard
- Test with a simple text-to-speech call

### 3. Architecture Decision (5 min)
Choose your approach:
- **Option A (Recommended)**: FastAPI backend + Next.js frontend
  - Pros: Reuse existing Python code, faster development
  - Cons: Two separate services to deploy
  
- **Option B**: Full Next.js with API routes
  - Pros: Single deployment, cleaner architecture
  - Cons: Need to rewrite RAG logic in JavaScript/TypeScript

### 4. Create Project Structure (15 min)
```
/
├── backend/              # FastAPI wrapper
│   ├── main.py          # API endpoints
│   ├── rag_service.py   # Wrap existing RAG
│   └── requirements.txt
├── frontend/            # Next.js app
│   ├── pages/
│   ├── components/
│   └── package.json
├── starter-repo/        # Keep as reference
└── HACKATHON_PLAN.md
```

### 5. Build Backend API (2 hours)
Create FastAPI endpoints:
- `POST /api/interests` - Analyze user interests
- `POST /api/generate-script` - Create podcast script from RAG results
- `POST /api/synthesize` - Convert script to audio via ElevenLabs
- `POST /api/questions` - Generate reflection questions

### 6. Build Frontend (2 hours)
Create Next.js pages:
- Landing page with interest input
- Generation loading state
- Podcast player page
- Reflection questions page

### 7. Integration & Testing (1 hour)
- Connect frontend to backend
- Test full user flow
- Handle errors gracefully

### 8. Polish & Demo Prep (1 hour)
- Add Figma designs
- Smooth transitions
- Prepare demo script

## 🔑 Key Technical Decisions

### Interest Collection Method
**Recommendation**: Start with simple form, add conversational later
- Quick checkboxes for topics (AI, Economics, Politics, etc.)
- Optional text input for specific interests
- Can enhance with chat interface if time permits

### Podcast Length
**Recommendation**: 3-5 minutes
- Easier to generate quickly
- Better for demo
- Users can actually listen to full podcast

### Content Synthesis Strategy
1. User provides interests
2. Query RAG with interest keywords
3. Retrieve top 5-7 relevant articles/podcasts
4. Use Gemini to synthesize into cohesive script with:
   - Intro (30 sec)
   - Main content (2-4 min)
   - Outro with key takeaways (30 sec)

### Voice Selection
- Use ElevenLabs' pre-made voices (faster)
- Choose professional/news anchor style
- Test 2-3 voices, pick best one

## 📊 Data Available
From GCP bucket:
- `articles_sep2025.csv` - Economist articles
- `podcasts_transcripts_sep2025.csv` - Podcast transcripts
- `september-2025-podcasts/` - Audio files (MP3s)

## ⚡ Quick Wins for Demo
1. Pre-generate 2-3 sample podcasts for common interests
2. Cache RAG results to speed up generation
3. Use loading animations to make wait feel shorter
4. Have backup audio ready in case API fails

## 🚨 Potential Blockers & Solutions

| Blocker | Solution |
|---------|----------|
| ElevenLabs rate limits | Pre-generate samples, use caching |
| RAG retrieval too slow | Reduce chunk count, optimize queries |
| Audio generation takes too long | Show progress, use streaming if possible |
| Integration complexity | Test each component separately first |

## 💡 MVP Feature Priority

**Must Have:**
1. Interest input (simple form)
2. RAG-based content retrieval
3. Script generation with Gemini
4. Audio synthesis with ElevenLabs
5. Basic audio player

**Nice to Have:**
1. Reflection questions
2. Conversational interest collection
3. Multiple voice options
4. Podcast history/favorites
5. Share functionality

**Skip for MVP:**
- User accounts
- Podcast downloads
- Advanced analytics
- Social features

## 🎬 Demo Script Outline
1. "Here's our problem: Information overload..."
2. "Our solution: Personalized AI podcasts..."
3. [Live demo] "Let me show you..."
   - Enter interests
   - Watch generation
   - Play podcast
   - Show questions
4. "Built with: Vertex AI, ElevenLabs, Next.js..."
5. "Future: Multi-language, voice cloning, etc..."

## ⏰ Time Allocation (8-10 hours total)
- Backend API: 2-3 hours
- Frontend: 2-3 hours
- Integration: 1-2 hours
- Testing & Polish: 1-2 hours
- Demo prep: 1 hour

---

**Current Status**: Testing RAG system
**Next Action**: Get ElevenLabs API key while test runs
