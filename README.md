# Enterprise Knowledge Assistant

A full-stack document-based question answering system that allows users to upload internal documents and ask natural language questions.  
The application retrieves relevant content using semantic search and generates responses grounded in document context.

This project combines a FastAPI backend with a React frontend to provide a practical knowledge assistant.

---

## Features

- **Document Upload** – Upload PDF, DOCX, or TXT files through the web interface.
- **Semantic Search** – Documents are chunked, embedded, and indexed using a vector database.
- **Context-Based Answers** – Responses are generated using retrieved document context to reduce hallucinations.
- **Hybrid Model Support** – Runs local (Ollama) and cloud (Gemini) models in parallel.
- **Confidence-Based Fallback** – Automatically switches models if response confidence is low.
- **Chat Interface** – Clean, real-time UI with Markdown rendering.
- **Document Management** – Delete uploaded documents and update the index dynamically.

---

## Tech Stack

### Backend
- Python
- FastAPI
- LangChain
- Ollama (Phi-3)
- Google Gemini API
- ChromaDB
- HuggingFace Embeddings

### Frontend
- React
- TypeScript
- Vite
- TailwindCSS
- React Markdown
- Lucide Icons

---

## Project Structure

```
genai-enterprise-assistant/
│
├── app/                              # FastAPI backend
│   ├── api/
│   ├── services/
│   └── core/
│
├── enterprise-knowledge-assistant/   # React frontend
│   ├── src/
│   └── public/
│
├── data/                             # Uploaded documents
├── chroma_db/                        # Vector database
└── requirements.txt
```

---

## Getting Started

### Backend Setup

```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file in the root directory:

```
GOOGLE_API_KEY=your_gemini_api_key
```

Start the backend server:

```bash
uvicorn app.main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

---

### Frontend Setup

```bash
cd enterprise-knowledge-assistant
npm install
npm run dev
```

Open:

```
http://localhost:5173
```

---

## How It Works

1. Users upload documents.
2. The backend:
   - Splits documents into chunks
   - Generates embeddings
   - Stores them in ChromaDB
3. When a query is asked:
   - The system decides whether to use retrieval or direct generation.
   - Local and cloud models run in parallel.
   - If confidence is low, a fallback is triggered.
4. The final answer is returned to the chat interface.

---

## Future Improvements

- Streaming responses
- Authentication and multi-user support
- Docker setup
- Production deployment configuration
- Hosted vector database support

---

## Author

Bhavanvitha
