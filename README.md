# AI Medical Chatbot

An AI-powered medical question-answering application built using **Retrieval-Augmented Generation (RAG)**. It allows users to ask questions about medical documents, retrieve relevant information from a vector database, and receive context-aware answers through a conversational interface.

**Live Application:** https://ai-chatbot-medical-chatbot.netlify.app/

**GitHub Repository:** https://github.com/shahzadmustafa15/AI-Medical-Chatbot

---

## Overview

AI Medical Chatbot is a full-stack application designed to make medical information more accessible through natural-language interaction.

The application uses a RAG pipeline to retrieve relevant information from uploaded PDF documents before generating responses with a Large Language Model (LLM).

Instead of relying entirely on the language model's general knowledge, the system retrieves relevant document content and uses it as context when generating answers.

The current knowledge base focuses on diabetes-related medical information.

## Features

- **Document-Based Question Answering:** Ask questions using information contained in medical PDF documents.
- **Retrieval-Augmented Generation:** Combines semantic search and LLM-based response generation.
- **PDF Upload:** Upload PDF documents to extend the knowledge base.
- **Semantic Search:** Retrieve relevant document passages using vector embeddings.
- **Google Gemini Embeddings:** Generate vector representations using Google's embedding model.
- **Pinecone Integration:** Store and retrieve document embeddings through a vector database.
- **Groq LLM Integration:** Generate natural-language responses using Groq-hosted language models.
- **Conversational Interface:** Interact with the system through a web-based chat interface.
- **REST API:** Backend endpoints built with FastAPI.
- **Cloud Deployment:** Frontend hosted on Netlify and backend deployed on Render.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React 18, JavaScript, HTML5, CSS3 |
| Backend | Python 3.13, FastAPI |
| LLM Orchestration | LangChain |
| Embedding Model | Google Gemini (`gemini-embedding-001`) |
| Language Model | Groq (`openai/gpt-oss-120b`) |
| Vector Database | Pinecone |
| PDF Processing | PyPDF |
| API Communication | REST API, Fetch API |
| Frontend Hosting | Netlify |
| Backend Hosting | Render |
| Environment Management | Python virtual environment, python-dotenv |

## System Architecture

The application follows a Retrieval-Augmented Generation architecture.

```text
                  USER
                    |
                    v
          React Chat Interface
                    |
                    | HTTP Request
                    v
             FastAPI Backend
                    |
                    v
             User Question
                    |
                    v
          Google Gemini Embeddings
                    |
                    v
             Pinecone Search
                    |
                    v
         Retrieve Relevant Documents
                    |
                    v
             LangChain Pipeline
                    |
                    v
              Groq LLM
                    |
                    v
          Context-Aware Response
                    |
                    v
            React Chat Interface
```

### PDF Document Processing

Uploaded PDF documents follow a separate ingestion workflow:

1. The user uploads one or more PDF files.
2. FastAPI receives and validates the uploaded files.
3. The backend extracts and processes document content.
4. Document content is converted into vector embeddings using Google Gemini.
5. Embeddings and associated metadata are stored in Pinecone.
6. The indexed information becomes available for semantic retrieval.

### Question Answering Workflow

When a user submits a question:

1. The frontend sends the question to the FastAPI backend.
2. Gemini converts the question into a vector embedding.
3. Pinecone searches for the most relevant document passages.
4. The retrieved passages are supplied to the LangChain-based LLM pipeline.
5. Groq generates a response using the retrieved context.
6. The backend returns the answer and source information to the frontend.

## Project Structure

```text
AI-Medical-Chatbot/
│
├── backend/
│   ├── middlewares/
│   │   └── exception_handlers.py
│   │
│   ├── modules/
│   │   ├── llm.py
│   │   ├── load_vectorstore.py
│   │   └── query_handlers.py
│   │
│   ├── router/
│   │   ├── ask_question.py
│   │   └── upload_pdfs.py
│   │
│   ├── main.py
│   ├── logger.py
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── app.jsx
│   ├── style.css
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
├── .python-version
├── netlify.toml
├── pyproject.toml
└── README.md
```

## Getting Started

Follow these instructions to run the application locally.

### Prerequisites

Make sure you have installed:

- Python 3.13 or later
- Git
- A Google AI API key
- A Groq API key
- A Pinecone API key

### 1. Clone the Repository

```bash
git clone https://github.com/shahzadmustafa15/AI-Medical-Chatbot.git

cd AI-Medical-Chatbot
```

### 2. Create a Virtual Environment

```bash
python -m venv .venv
```

Activate it on Linux or macOS:

```bash
source .venv/bin/activate
```

On Windows:

```bash
.venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r backend/requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
GOOGLE_API_KEY=your_google_api_key
GROQ_API_KEY=your_groq_api_key
PINECONE_API_KEY=your_pinecone_api_key
```

Replace the placeholder values with your actual API keys.

**Important:** Never commit your `.env` file or expose API keys in frontend code.

### 5. Configure the Pinecone Index

The backend currently connects to a Pinecone index named:

```text
medical-index
```

The index must exist and be configured with the embedding dimension expected by the application:

```text
768
```

For question answering to work, the index must contain the relevant document embeddings and metadata.

### 6. Start the Backend

From the project root, run:

```bash
uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

The backend will be available at:

```text
http://localhost:8000
```

FastAPI interactive API documentation:

```text
http://localhost:8000/docs
```

### 7. Run the Frontend

For local development, configure `API_BASE_URL` in `frontend/app.jsx` to:

```javascript
const API_BASE_URL = "http://localhost:8000";
```

Then serve the frontend:

```bash
cd frontend

python -m http.server 3000
```

Open the application:

```text
http://localhost:3000
```

Make sure the frontend API URL points to your local backend when developing locally. Restore the deployed Render URL when preparing a production deployment.

## API Reference

The backend exposes the following endpoints:

### 1. Ask a Question

**Endpoint:** `POST /ask/`

Accepts a question and returns an AI-generated response based on retrieved medical document content.

Request content type: `multipart/form-data`

| Parameter | Type | Required |
|---|---|---|
| question | String | Yes |

Example request:

```bash
curl -X POST http://localhost:8000/ask/ \
  -F "question=What are the symptoms of diabetes?"
```

Example response structure:

```json
{
  "response": "Diabetes is a condition...",
  "sources": [
    "uploaded_docs/DIABETES.pdf"
  ]
}
```

### 2. Upload PDF Documents

**Endpoint:** `POST /upload_pdfs/`

Accepts PDF files and processes them for inclusion in the Pinecone vector database.

Request content type: `multipart/form-data`

| Parameter | Type | Required |
|---|---|---|
| files | PDF file(s) | Yes |

Example request:

```bash
curl -X POST http://localhost:8000/upload_pdfs/ \
  -F "files=@DIABETES.pdf"
```

Successful response:

```json
{
  "messages": "Files processed and vectorstore updated"
}
```

Only PDF files are accepted by this endpoint.

## Deployment

The application uses separate hosting services for the frontend and backend.

| Component | Platform |
|---|---|
| Frontend | Netlify |
| Backend | Render |
| Vector Database | Pinecone |
| AI Embeddings | Google Gemini |
| LLM Inference | Groq |

### Frontend Deployment

The frontend is deployed on Netlify using the configuration in `netlify.toml`.

Production URL:

https://ai-chatbot-medical-chatbot.netlify.app/

### Backend Deployment

The FastAPI backend is deployed on Render.

Production API:

https://ai-medical-chatbot-api-kl3i.onrender.com

Render start command:

```bash
uvicorn backend.main:app --host 0.0.0.0 --port $PORT
```

Configure the following environment variables in the Render dashboard:

- `GOOGLE_API_KEY`
- `GROQ_API_KEY`
- `PINECONE_API_KEY`

## Future Improvements

- Improve response latency and optimize retrieval performance.
- Add conversation memory for better multi-turn interactions.
- Improve document management and source attribution.
- Expand the medical knowledge base with additional documents.
- Add automated testing for API endpoints and RAG workflows.
- Improve deployment reliability and monitoring.
- Introduce stronger input validation and file-upload security.

## Disclaimer

This project is intended for educational and informational purposes only.

It is not a substitute for professional medical advice, diagnosis, or treatment. AI-generated responses may contain inaccuracies. Users should always consult qualified healthcare professionals regarding medical concerns.

---

**Developed by Shahzad**

[GitHub](https://github.com/shahzadmustafa15) · [Live Application](https://ai-chatbot-medical-chatbot.netlify.app/)