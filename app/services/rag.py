import os
from typing import List
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_ollama import OllamaLLM

# ============================================================
# Configuration
# ============================================================

BASE_DIR = os.getcwd()
DOCUMENTS_PATH = os.path.join(BASE_DIR, "data", "documents")
PERSIST_DIRECTORY = os.path.join(BASE_DIR, "chroma_db")

SIMILARITY_THRESHOLD = 1.35
TOP_K = 6
MAX_SUMMARY_CHUNKS = 12   # prevent token explosion

# ============================================================
# Models
# ============================================================

llm = OllamaLLM(model="phi3:mini")  # faster model

embedding_model = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

vector_db = None


# ============================================================
# Load & Index Documents
# ============================================================

def load_documents():
    global vector_db

    print("🔄 Indexing documents...")

    if not os.path.exists(DOCUMENTS_PATH):
        print("❌ data/documents folder not found")
        return

    documents = []

    for file in os.listdir(DOCUMENTS_PATH):
        if file.endswith(".pdf"):
            loader = PyPDFLoader(os.path.join(DOCUMENTS_PATH, file))
            docs = loader.load()

            for d in docs:
                d.metadata["filename"] = file.lower()

            documents.extend(docs)

    if not documents:
        print("⚠️ No documents found.")
        return

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=800,
        chunk_overlap=200
    )

    split_docs = splitter.split_documents(documents)

    vector_db = Chroma.from_documents(
        documents=split_docs,
        embedding=embedding_model,
        persist_directory=PERSIST_DIRECTORY
    )

    print(f"✅ Indexed {len(split_docs)} chunks.\n")


# ============================================================
# Helper: Ensure DB Loaded
# ============================================================

def ensure_vector_db():
    global vector_db

    if vector_db is None:
        if os.path.exists(PERSIST_DIRECTORY):
            vector_db = Chroma(
                persist_directory=PERSIST_DIRECTORY,
                embedding_function=embedding_model
            )
        else:
            load_documents()


# ============================================================
# MODE 1: Document Summarization (Optimized)
# ============================================================

def summarize_document(target_doc: str):

    ensure_vector_db()

    # Retrieve only chunks from that document
    results = vector_db.similarity_search(
        query=target_doc,
        k=MAX_SUMMARY_CHUNKS
    )

    filtered = [
        doc for doc in results
        if target_doc in doc.metadata.get("filename", "")
    ]

    if not filtered:
        return f"{target_doc.title()} not found."

    context = "\n\n".join(
        doc.page_content for doc in filtered[:MAX_SUMMARY_CHUNKS]
    )

    prompt = f"""
You are an enterprise AI assistant.

Provide a concise and structured summary of the following report.

Use bullet points if helpful.

====================
DOCUMENT CONTENT:
{context}
====================

SUMMARY:
"""

    return llm.invoke(prompt)


# ============================================================
# MODE 2: Standard RAG Q&A
# ============================================================

def answer_with_rag(question: str):

    ensure_vector_db()

    results = vector_db.similarity_search_with_score(
        question,
        k=TOP_K
    )

    # Filter by similarity
    filtered = [
        (doc, score)
        for doc, score in results
        if score < SIMILARITY_THRESHOLD
    ]

    if not filtered:
        filtered = results[:2]  # fallback

    docs = [doc for doc, _ in filtered]

    if not docs:
        return "Not found in the knowledge base."

    context = "\n\n".join(doc.page_content for doc in docs)

    prompt = f"""
You are a strict enterprise AI assistant.

Answer ONLY using the context below.
If the answer is not supported, reply exactly:
Not found in the knowledge base.

====================
CONTEXT:
{context}
====================

QUESTION:
{question}

ANSWER:
"""

    return llm.invoke(prompt)


# ============================================================
# Main RAG Entry
# ============================================================

def query_rag(question: str):

    question_lower = question.lower()

    # 🔥 Smart summarization trigger
    if any(word in question_lower for word in ["summarize", "summary", "overview"]):

        if "backend report" in question_lower:
            return summarize_document("backend report")

        if "llm report" in question_lower:
            return summarize_document("llm report")

    # Default mode
    return answer_with_rag(question)
