from fastapi import APIRouter, UploadFile, File, HTTPException
import os
import shutil

from app.services.rag import load_documents

router = APIRouter(prefix="/documents", tags=["documents"])

BASE_DIR = os.getcwd()
DOCUMENTS_PATH = os.path.join(BASE_DIR, "data", "documents")

os.makedirs(DOCUMENTS_PATH, exist_ok=True)


# =========================================
# Upload Document
# =========================================
@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):

    if not file.filename.endswith((".pdf", ".docx", ".txt")):
        raise HTTPException(status_code=400, detail="Unsupported file type")

    file_path = os.path.join(DOCUMENTS_PATH, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # 🔥 Rebuild vector DB after upload
    load_documents()

    return {"message": f"{file.filename} uploaded and indexed successfully."}


# =========================================
# List Documents
# =========================================
@router.get("/")
def list_documents():
    files = os.listdir(DOCUMENTS_PATH)
    return {"documents": files}


# =========================================
# Delete Document
# =========================================
@router.delete("/{filename}")
def delete_document(filename: str):

    file_path = os.path.join(DOCUMENTS_PATH, filename)

    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File not found")

    os.remove(file_path)

    # 🔥 Rebuild vector DB after deletion
    load_documents()

    return {"message": f"{filename} deleted and re-indexed."}
