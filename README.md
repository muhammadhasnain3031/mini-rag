# MiniRAG

### Chat with your documents. Turn information into knowledge.

MiniRAG is an AI-powered document assistant that allows users to upload PDF documents, extract their contents, generate vector embeddings, and ask natural-language questions.

It uses Retrieval-Augmented Generation (RAG) to retrieve relevant document context before generating answers with a Large Language Model (LLM).

---

## ✨ Features

- **PDF Upload:** Upload PDF documents up to 10 MB.
- **Text Extraction:** Extract readable text using `pdf-parse`.
- **Smart Chunking:** Split documents into manageable overlapping chunks.
- **Vector Embeddings:** Generate 1024-dimensional embeddings using Jina AI.
- **Vector Database:** Store document chunks, embeddings, and metadata in ChromaDB.
- **Semantic Search:** Retrieve relevant content based on the meaning of a query.
- **AI Question Answering:** Generate context-grounded answers using Groq.
- **Source References:** Display the document and chunk references used to generate answers.
- **Markdown Rendering:** Render structured AI responses, including tables and lists.
- **Responsive UI:** Modern document workspace and conversational interface.

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| PDF Processing | pdf-parse |
| Text Processing | Custom Chunking |
| Embeddings | Jina AI |
| Vector Database | ChromaDB |
| LLM | Groq |
| API Client | OpenAI SDK |
| Markdown | react-markdown, remark-gfm |
| Infrastructure | Docker |

---

## 🧠 How RAG Works

MiniRAG follows a Retrieval-Augmented Generation architecture.

### Document Indexing

1. User uploads a PDF.
2. The backend extracts readable text.
3. Extracted text is divided into overlapping chunks.
4. Jina AI converts each chunk into a vector embedding.
5. ChromaDB stores the vectors, original text, and metadata.

### Question Answering

1. User submits a natural-language question.
2. Jina AI generates an embedding for the question.
3. ChromaDB retrieves the most relevant document chunks.
4. Retrieved content is passed to Groq as contextual information.
5. Groq generates a grounded response.
6. The application displays the answer and its source references.

### Architecture

```text
              PDF DOCUMENT
                    |
                    v
             PDF EXTRACTION
                    |
                    v
              TEXT CHUNKING
                    |
                    v
              JINA EMBEDDINGS
                    |
                    v
                CHROMADB
                    |
                    |
USER QUESTION -----+
       |
       v
  QUERY EMBEDDING
       |
       v
 SEMANTIC RETRIEVAL
       |
       v
 RETRIEVED CONTEXT
       |
       v
     GROQ LLM
       |
       v
  AI ANSWER + SOURCES
```

---

## 📋 Prerequisites

Before running the application, make sure you have:

- Node.js 24 or a compatible supported version.
- npm.
- Docker Desktop.
- A Jina AI API key.
- A Groq API key.

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd mini-rag
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

```env
JINA_API_KEY=your_jina_api_key
GROQ_API_KEY=your_groq_api_key
```

Never commit real API keys or secrets.

### 4. Start ChromaDB

Make sure Docker Desktop is running.

```bash
docker run -d \
  --name mini-rag-chroma \
  --restart unless-stopped \
  -p 127.0.0.1:8000:8000 \
  --mount type=volume,source=mini-rag-chroma-data,target=/data \
  chromadb/chroma:1.5.3
```

Verify the database:

```bash
docker ps
```

Test its heartbeat:

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/v2/heartbeat"
```

### 5. Start Next.js

```bash
npm run dev
```

Open:

http://localhost:3000

If port 3000 is already occupied, Next.js may automatically select another available port.

---

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `JINA_API_KEY` | Authenticates requests to Jina AI Embeddings API |
| `GROQ_API_KEY` | Authenticates requests to Groq LLM API |

These environment variables must remain server-side.

---

## 📁 Project Structure

```text
mini-rag/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── documents/
│   │   │   │   └── extract/
│   │   │   │       └── route.ts
│   │   │   ├── chat/
│   │   │   │   └── route.ts
│   │   │   ├── search/
│   │   │   │   └── route.ts
│   │   │   └── test-chroma/
│   │   │       └── route.ts
│   │   │
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   └── lib/
│       ├── chroma.ts
│       ├── chunk-text.ts
│       ├── document-store.ts
│       ├── embeddings.ts
│       └── groq.ts
│
├── .env.local
├── .gitignore
├── package.json
├── package-lock.json
├── next.config.ts
└── README.md
```

---

## 🔍 Current Project Scope

- PDF text extraction is implemented.
- Text chunking is implemented.
- External vector embedding generation is implemented.
- ChromaDB persistence is implemented.
- Semantic retrieval is implemented.
- Groq-based RAG answer generation is implemented.
- A responsive conversational interface is implemented.

### Current Limitations

- Scanned PDF OCR is not implemented.
- Authentication and user accounts are not implemented.
- Conversation persistence is not implemented.
- Production deployment configuration for ChromaDB needs to be established.
- Production rate limiting and API abuse protection need to be added.

---

## 🔮 Future Improvements

- Multi-document management.
- Document deletion and re-indexing.
- Better retrieval with hybrid search and reranking.
- Streaming AI responses.
- Persistent conversation history.
- User authentication and document permissions.
- RAG evaluation and retrieval quality metrics.
- Production-ready deployment and monitoring.

---

## 🔐 Security

- Keep API keys in environment variables.
- Never expose private credentials in client-side code.
- Do not commit `.env.local`.
- Restrict access to document ingestion and chat endpoints before public deployment.
- Apply authentication, rate limiting, and appropriate storage isolation for production.

---

## 👨‍💻 Author

**Muhammad Hasnain**

Full Stack MERN Engineer | AI Integration

- GitHub: [muhammadhasnain3031](https://github.com/muhammadhasnain3031)
- LinkedIn: [Muhammad Hasnain](https://www.linkedin.com/in/muhammad-hasnain-dev)

---

*Built with Next.js, Jina AI, ChromaDB, and Groq.*