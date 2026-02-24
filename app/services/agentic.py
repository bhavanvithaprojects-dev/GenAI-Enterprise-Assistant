import asyncio
from concurrent.futures import ThreadPoolExecutor
from typing import Optional

from langchain_ollama import OllamaLLM
from app.services.rag import query_rag
from app.services.gemini_client import gemini_generate

# ============================================================
# Model Setup
# ============================================================

llm = OllamaLLM(model="phi3")
executor = ThreadPoolExecutor(max_workers=2)

# ============================================================
# Confidence Scoring (Improved)
# ============================================================

def confidence_score(answer: Optional[str]) -> float:

    if not answer:
        return 0.1

    text = answer.lower()

    if "not found in the knowledge base" in text:
        return 0.2

    if len(text) < 50:
        return 0.3

    if len(text.split()) > 60:
        return 0.85

    return 0.6


# ============================================================
# Safe Model Execution Wrapper
# ============================================================

def safe_call(func, *args):
    try:
        return func(*args)
    except Exception as e:
        print(f"⚠ Model error: {e}")
        return None


# ============================================================
# Parallel Execution (Race Mode)
# ============================================================

async def run_parallel(question: str, mode: str):

    loop = asyncio.get_event_loop()

    # Primary task (based on routing)
    if mode == "USE_RAG":
        primary_task = loop.run_in_executor(
            executor,
            safe_call,
            query_rag,
            question
        )
    else:
        primary_task = loop.run_in_executor(
            executor,
            safe_call,
            llm.invoke,
            question
        )

    # Gemini runs in parallel only as backup
    gemini_task = loop.run_in_executor(
        executor,
        safe_call,
        gemini_generate,
        question
    )

    done, pending = await asyncio.wait(
        [primary_task, gemini_task],
        return_when=asyncio.FIRST_COMPLETED
    )

    first_result = list(done)[0].result()

    # Cancel slower future reference
    for task in pending:
        task.cancel()

    return first_result


# ============================================================
# Routing
# ============================================================

def research_agent(question: str):

    question_lower = question.lower()

    document_keywords = [
        "report",
        "document",
        "pdf",
        "backend report",
        "llm report"
    ]

    if any(keyword in question_lower for keyword in document_keywords):
        return "USE_RAG"

    return "USE_LLM"


# ============================================================
# Main Orchestrator
# ============================================================

async def run_agentic_workflow(question: str):

    decision = research_agent(question)
    print("🧠 Routing:", decision)

    # 🔥 Run race mode
    answer = await run_parallel(question, decision)

    score = confidence_score(answer)
    print("📊 Confidence Score:", score)

    # 🔥 Confidence-based Fallback
    if score < 0.5:
        print("⚠ Low confidence detected — fallback triggered")

        if decision == "USE_RAG":
            fallback = gemini_generate(question)
        else:
            fallback = query_rag(question)

        fallback_score = confidence_score(fallback)

        print("📊 Fallback Confidence:", fallback_score)

        if fallback_score > score:
            return fallback

    return answer
