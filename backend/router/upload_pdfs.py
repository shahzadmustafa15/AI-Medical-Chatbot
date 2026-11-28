
from fastapi import APIRouter, UploadFile, File
from backend.modules.load_vectorstore import load_vectorstore
from fastapi.responses import JSONResponse
from backend.logger import logger

router = APIRouter()

@router.post("/upload_pdfs/")
async def upload_pdfs(files: list[UploadFile] = File(...)):
    try:
        logger.info("Received uploaded files")

        for file in files:
            if not file.filename.lower().endswith(".pdf"):
                return JSONResponse(
                    status_code=400,
                    content={"error": "Only PDF files are allowed"}
                )

        load_vectorstore(files)

        return {
            "messages": "Files processed and vectorstore updated"
        }

    except Exception as e:
        logger.exception("Error during PDF upload")
        return JSONResponse(
            status_code=500,
            content={"error": str(e)}
        )
