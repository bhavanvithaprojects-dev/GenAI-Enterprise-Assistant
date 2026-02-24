from fastapi import APIRouter
from pydantic import BaseModel

from app.core.llm import generate_response
from app.services.rag import query_rag
from app.services.agentic import run_agentic_workflow

router = APIRouter()


class ChatRequest(BaseModel):
    query: str


# ============================================================
# 1️⃣ Normal LLM Endpoint
# ============================================================

@router.post("/chat/")
async def chat_endpoint(request: ChatRequest):
    """
    Direct LLM call (Ollama only)
    """
    response = generate_response(request.query)
    return {"response": response}


# ============================================================
# 2️⃣ RAG Endpoint
# ============================================================

@router.post("/rag/")
async def rag_endpoint(request: ChatRequest):
    """
    RAG-only pipeline
    """
    response = query_rag(request.query)
    return {"response": response}


# ============================================================
# 3️⃣ Agentic Endpoint (Parallel Ollama + Gemini)
# ============================================================

@router.post("/agent/")
async def agent_endpoint(request: ChatRequest):
    """
    Enterprise Hybrid Agent
    - Routing
    - Parallel model race
    - Confidence-based fallback
    """
    response = await run_agentic_workflow(request.query)
    return {"response": response}
