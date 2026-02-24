import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
    raise RuntimeError("GOOGLE_API_KEY not found")

client = genai.Client(api_key=api_key)

def gemini_generate(prompt: str) -> str:
    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",   # ✅ FIXED MODEL
            contents=prompt
        )
        return response.text
    except Exception as e:
        return f"Gemini Error: {str(e)}"
