"""
FastAPI Backend for Voice Podcast Generator
Wraps the existing RAG system and integrates ElevenLabs
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List, Optional
import os
import sys
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Add starter-repo to path to import RAG components
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'starter-repo', 'src'))

app = FastAPI(title="Economist Podcast Generator API")

# Create output directory if it doesn't exist
os.makedirs("output", exist_ok=True)

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve static files from output directory
app.mount("/output", StaticFiles(directory="output"), name="output")

# Request/Response Models
class InterestRequest(BaseModel):
    interests: List[str]
    additional_context: Optional[str] = None

class InterestResponse(BaseModel):
    topics: List[str]
    query: str
    message: str

class PodcastScriptRequest(BaseModel):
    query: str
    num_sources: int = 5

class PodcastScriptResponse(BaseModel):
    script: str
    sources: List[dict]
    duration_estimate: str

class AudioRequest(BaseModel):
    script: str
    voice_id: Optional[str] = None

class AudioResponse(BaseModel):
    audio_url: str
    duration: float

class QuestionsRequest(BaseModel):
    script: str
    num_questions: int = 3

class QuestionsResponse(BaseModel):
    questions: List[str]

# Health check
@app.get("/")
async def root():
    return {
        "message": "Economist Podcast Generator API",
        "status": "running",
        "endpoints": [
            "/api/analyze-interests",
            "/api/generate-script",
            "/api/synthesize-audio",
            "/api/generate-questions"
        ]
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# Endpoint 1: Analyze user interests
@app.post("/api/analyze-interests", response_model=InterestResponse)
async def analyze_interests(request: InterestRequest):
    """
    Takes user interests and converts them into a search query for the RAG system
    """
    try:
        # Combine interests into a query
        interests_text = ", ".join(request.interests)
        
        # Create a search query
        query = f"Articles and podcasts about {interests_text}"
        if request.additional_context:
            query += f". {request.additional_context}"
        
        return InterestResponse(
            topics=request.interests,
            query=query,
            message=f"Found content related to: {interests_text}"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Endpoint 2: Generate podcast script
@app.post("/api/generate-script", response_model=PodcastScriptResponse)
async def generate_script(request: PodcastScriptRequest):
    """
    Uses RAG to retrieve relevant content and generates a podcast script
    """
    try:
        # Import RAG components (lazy import to avoid startup issues)
        import sys
        import os
        sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'starter-repo', 'src'))
        
        from langchain_chroma import Chroma
        from langchain_google_vertexai import VertexAIEmbeddings, ChatVertexAI
        from langchain.prompts import PromptTemplate
        
        # Initialize components
        GCP_PROJECT_ID = os.getenv("GCP_PROJECT_ID", "hackathon-team-473920-6")
        GCP_REGION = os.getenv("GCP_REGION", "europe-west2")
        
        embeddings = VertexAIEmbeddings(
            project=GCP_PROJECT_ID,
            location=GCP_REGION,
            model_name="text-embedding-004",
        )
        
        llm = ChatVertexAI(
            project=GCP_PROJECT_ID,
            location=GCP_REGION,
            model_name="gemini-2.5-flash",
            temperature=0.7,
            max_output_tokens=8192,
        )
        
        # Load vector store with correct path
        chroma_path = os.path.join(os.path.dirname(__file__), '..', 'starter-repo', 'chroma_langchain_db')
        vectorstore = Chroma(
            persist_directory=chroma_path,
            collection_name="economist_data_langchain",
            embedding_function=embeddings,
        )
        
        # Retrieve relevant documents
        docs = vectorstore.similarity_search(request.query, k=request.num_sources)
        
        # Check if we have documents
        if not docs or len(docs) == 0:
            print("WARNING: No documents found in vector store. Using query-based generation.")
            # Generate content based on query alone
            context = f"Generate content about: {request.query}"
        else:
            # Combine retrieved content
            context = "\n\n".join([
                f"Source: {doc.metadata.get('title', 'Unknown')}\n{doc.page_content[:500]}"
                for doc in docs
            ])
            print(f"Retrieved {len(docs)} documents from vector store")
        
        # Create podcast script prompt
        script_prompt = PromptTemplate(
            input_variables=["context", "query"],
            template="""You are a professional podcast scriptwriter for The Economist.
Create a 3-5 minute podcast script based on the following content.

Query: {query}

Content:
{context}

Create a script with:
1. An engaging introduction (30 seconds)
2. Main content covering key points (2-4 minutes)
3. A conclusion with key takeaways (30 seconds)

Write in a conversational, engaging tone suitable for audio. Use natural transitions.
Do not include speaker labels or sound effects - just the narrative text.

Script:"""
        )
        
        # Generate script using modern syntax
        chain = script_prompt | llm
        result = chain.invoke({"context": context, "query": request.query})
        
        print(f"DEBUG: Result type: {type(result)}")  # Debug
        print(f"DEBUG: Result attributes: {dir(result)}")  # Debug
        print(f"DEBUG: Result repr: {repr(result)[:200]}")  # Debug
        
        # Extract text from result
        if hasattr(result, 'content'):
            script = result.content
            print(f"DEBUG: Extracted from .content attribute")
        else:
            script = str(result)
            print(f"DEBUG: Converted to string")
        
        print(f"Generated script length: {len(script)} characters")  # Debug log
        if len(script) > 0:
            print(f"Script preview: {script[:200]}...")  # Show first 200 chars
        
        # Prepare sources
        sources = [
            {
                "title": doc.metadata.get('title', 'Unknown'),
                "type": doc.metadata.get('source_type', 'article'),
                "date": doc.metadata.get('date', 'N/A')
            }
            for doc in docs
        ]
        
        # Estimate duration (rough: 150 words per minute)
        word_count = len(script.split())
        duration_minutes = word_count / 150
        duration_estimate = f"{duration_minutes:.1f} minutes"
        
        return PodcastScriptResponse(
            script=script,
            sources=sources,
            duration_estimate=duration_estimate
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Script generation failed: {str(e)}")

# Endpoint 3: Synthesize audio with ElevenLabs
@app.post("/api/synthesize-audio", response_model=AudioResponse)
async def synthesize_audio(request: AudioRequest):
    """
    Converts script to audio using ElevenLabs API
    """
    try:
        from elevenlabs.client import ElevenLabs
        
        # Get API key from environment
        api_key = os.getenv("ELEVENLABS_API_KEY")
        if not api_key:
            raise HTTPException(status_code=500, detail="ElevenLabs API key not configured")
        
        print(f"Using API key: {api_key[:10]}...")  # Debug log
        
        # Initialize client
        client = ElevenLabs(api_key=api_key)
        
        # Use default voice if not specified
        voice_id = request.voice_id or "21m00Tcm4TlvDq8ikWAM"  # Rachel voice
        
        print(f"Generating audio with voice: {voice_id}")  # Debug log
        print(f"Script length: {len(request.script)} characters")  # Debug log
        
        # Generate audio using text_to_speech
        audio = client.text_to_speech.convert(
            voice_id=voice_id,
            text=request.script,
            model_id="eleven_monolingual_v1"
        )
        
        # Save audio file
        output_path = "output/podcast.mp3"
        os.makedirs("output", exist_ok=True)
        
        print(f"Saving audio to: {output_path}")  # Debug log
        
        # Write audio bytes to file
        with open(output_path, "wb") as f:
            for chunk in audio:
                f.write(chunk)
        
        print("Audio saved successfully!")  # Debug log
        
        # Calculate duration (rough estimate)
        word_count = len(request.script.split())
        duration = word_count / 150 * 60  # seconds
        
        return AudioResponse(
            audio_url=f"/output/podcast.mp3",
            duration=duration
        )
    except Exception as e:
        print(f"ERROR in synthesize_audio: {type(e).__name__}: {str(e)}")  # Debug log
        import traceback
        traceback.print_exc()  # Print full traceback
        raise HTTPException(status_code=500, detail=f"Audio synthesis failed: {str(e)}")

# Endpoint 4: Generate reflection questions
@app.post("/api/generate-questions", response_model=QuestionsResponse)
async def generate_questions(request: QuestionsRequest):
    """
    Generates reflection questions based on the podcast script
    """
    try:
        from query_vertex_MMR import llm
        from langchain.prompts import PromptTemplate
        
        # Create questions prompt
        questions_prompt = PromptTemplate(
            input_variables=["script", "num_questions"],
            template="""Based on the following podcast script, generate {num_questions} thoughtful reflection questions that will help listeners remember and engage with the content.

Script:
{script}

Generate questions that:
1. Test understanding of key concepts
2. Encourage critical thinking
3. Connect to real-world applications
4. Are open-ended and thought-provoking

Format: Return only the questions, numbered 1, 2, 3, etc.

Questions:"""
        )
        
        # Generate questions using modern syntax
        chain = questions_prompt | llm
        result = chain.invoke({"script": request.script, "num_questions": request.num_questions})
        
        # Extract text from result
        if hasattr(result, 'content'):
            questions_text = result.content
        else:
            questions_text = str(result)
        
        # Parse questions
        questions = [
            q.strip() 
            for q in questions_text.split('\n') 
            if q.strip() and any(c.isdigit() for c in q[:3])
        ]
        
        return QuestionsResponse(questions=questions)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Question generation failed: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
