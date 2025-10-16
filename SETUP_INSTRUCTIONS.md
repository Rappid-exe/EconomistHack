# Setup Instructions - Voice Podcast Generator

## ✅ What's Done
1. GCP authentication configured
2. RAG system tested and working
3. Backend API structure created
4. Planning documents ready

## 🚀 Next Steps

### 1. Configure Backend (5 min)

1. **Add your ElevenLabs API key:**
   ```bash
   # Edit backend/.env and replace the placeholder
   notepad backend\.env
   ```
   Replace `your_elevenlabs_api_key_here` with your actual API key

2. **Install backend dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. **Test the backend:**
   ```bash
   python main.py
   ```
   
   The API should start at http://localhost:8000
   
   Test it: Open http://localhost:8000 in your browser

### 2. Create Frontend (Next.js)

Run this command to create the Next.js app:

```bash
cd ..
npx create-next-app@latest frontend --typescript --tailwind --app --no-src-dir
```

Answer the prompts:
- ✓ TypeScript: Yes
- ✓ ESLint: Yes  
- ✓ Tailwind CSS: Yes
- ✓ App Router: Yes
- ✓ Import alias: No (or default @/*)

### 3. Test Backend API

With the backend running, test the endpoints:

```bash
# Health check
curl http://localhost:8000/health

# Analyze interests
curl -X POST http://localhost:8000/api/analyze-interests ^
  -H "Content-Type: application/json" ^
  -d "{\"interests\": [\"AI\", \"economics\"]}"
```

### 4. Build Frontend Pages

Once Next.js is set up, I'll help you create:
- Landing page with interest input
- Generation loading page
- Podcast player page
- Reflection questions page

## 📁 Project Structure

```
/
├── backend/              # FastAPI backend
│   ├── main.py          # API endpoints
│   ├── .env             # Environment variables (add your API key!)
│   ├── requirements.txt
│   └── output/          # Generated audio files
├── frontend/            # Next.js app (to be created)
│   ├── app/
│   ├── components/
│   └── package.json
├── starter-repo/        # Original RAG system
└── HACKATHON_PLAN.md   # Full plan
```

## 🔑 API Endpoints

Once backend is running:

1. **POST /api/analyze-interests** - Convert user interests to query
2. **POST /api/generate-script** - Generate podcast script from RAG
3. **POST /api/synthesize-audio** - Convert script to audio
4. **POST /api/generate-questions** - Create reflection questions

## ⚡ Quick Test Flow

1. Start backend: `cd backend && python main.py`
2. Test interests: Send POST to `/api/analyze-interests`
3. Generate script: Send POST to `/api/generate-script`
4. Create audio: Send POST to `/api/synthesize-audio`
5. Get questions: Send POST to `/api/generate-questions`

## 🐛 Troubleshooting

**Backend won't start:**
- Check Python dependencies are installed
- Verify you're in the `backend` directory
- Check port 8000 is not in use

**ElevenLabs errors:**
- Verify API key is correct in `.env`
- Check you have credits in your ElevenLabs account
- Try a different voice ID

**RAG system errors:**
- Ensure GCP authentication is still valid
- Check project ID is correct (`hackathon-team-473920-6`)
- Verify ChromaDB files exist in `starter-repo/chroma_langchain_db/`

## 📞 Need Help?

Just ask! I can help with:
- Frontend component creation
- API integration
- Styling with Tailwind
- Deployment setup
