from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.chat import router as chat_router
from app.api.documents import router as document_router
from dotenv import load_dotenv
import os

load_dotenv()


# ✅ FIRST create app
app = FastAPI(title="Enterprise GenAI Assistant")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ✅ Include routers
app.include_router(chat_router)
app.include_router(document_router)

@app.get("/")
def root():
    return {"status": "GenAI Assistant running"}
