"""
Quick test script for ElevenLabs API
"""
from elevenlabs import ElevenLabs
import os

# Set your API key here or as environment variable
ELEVENLABS_API_KEY = "your_api_key_here"  # Replace with your actual key

def test_elevenlabs():
    """Test ElevenLabs text-to-speech"""
    try:
        client = ElevenLabs(api_key=ELEVENLABS_API_KEY)
        
        # Simple test text
        text = "Hello! This is a test of the ElevenLabs text to speech API for the Economist hackathon."
        
        print("Generating audio...")
        
        # Generate audio
        audio = client.generate(
            text=text,
            voice="Rachel",  # Using a default voice
            model="eleven_monolingual_v1"
        )
        
        # Save to file
        with open("test_audio.mp3", "wb") as f:
            for chunk in audio:
                f.write(chunk)
        
        print("✅ Success! Audio saved to test_audio.mp3")
        print("Play the file to verify it works.")
        
    except Exception as e:
        print(f"❌ Error: {e}")
        print("\nMake sure you:")
        print("1. Replaced 'your_api_key_here' with your actual API key")
        print("2. Installed elevenlabs: pip install elevenlabs")

if __name__ == "__main__":
    test_elevenlabs()
