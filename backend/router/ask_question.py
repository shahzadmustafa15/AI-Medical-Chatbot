
from fastapi import APIRouter, Form
from fastapi.responses import JSONResponse
from backend.modules.llm import get_llm_chain

from typing import Any, List, Optional

from backend.modules.query_handlers import query_chain
from langchain_core.documents import Document
from langchain_core.retrievers import BaseRetriever
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from pinecone import Pinecone
from pydantic import Field
from backend.logger import logger
import os

from dotenv import load_dotenv

# Load environment variables
load_dotenv()
router = APIRouter()

@router.post("/ask/")
async def ask_question(question: str = Form(...)):
    try:
        logger.info(f"user query: {question}")

        # Embed model + Pinecone setup


        pc = Pinecone(api_key=os.getenv("PINECONE_API_KEY"))
        index = pc.Index("medical-index")

        embed_model = GoogleGenerativeAIEmbeddings(model="gemini-embedding-001", output_dimensionality=768)
        embedded_query = embed_model.embed_query(question)

        result = index.query(vector=embedded_query, top_k=3, include_metadata=True)

        docs = [
            Document(
                page_content=match["metadata"].get("text", ""),
                metadata=match["metadata"]
            ) for match in getattr(result, "matches",[])
        ]

        # DEBUG: Check if documents have content
        logger.info(f"Total documents retrieved: {len(docs)}")
        for i, doc in enumerate(docs):
            content_length = len(doc.page_content)
            logger.info(f"Doc {i}: {content_length} chars | Source: {doc.metadata.get('source', 'N/A')}")
            if content_length == 0:
                logger.warning(f"Doc {i} has EMPTY content!")
            else:
                logger.info(f"Doc {i} preview: {doc.page_content[:100]}...")

        class SimpleRetriever(BaseRetriever):
            tags: Optional[List[str]] = Field(default_factory=list)
            metadata: Optional[dict] = Field(default_factory=dict)

            def __init__(self, documents: List[Document]):
                super().__init__()
                self._docs = documents

            def _get_relevant_documents(self, query: str, *, run_manager=None) -> List[Document]:
                logger.info(f"SimpleRetriever invoked with query: {query}")
                logger.info(f"Returning {len(self._docs)} documents")
                return self._docs
            
        retriever = SimpleRetriever(documents=docs)
        
        # DEBUG: Test retriever directly
        test_docs = retriever.invoke(question)
        logger.info(f"Retriever test returned {len(test_docs)} documents")
        
        chain = get_llm_chain(retriever)
        logger.info("LLM chain created successfully")
        
        result = query_chain(chain, question)
        logger.info(f"Chain result: {result}")

        logger.info("Query successful")
        return result
    
    except Exception as e:
        logger.exception("Error Processing question")
        return JSONResponse(status_code=500, content={"error": str(e)})