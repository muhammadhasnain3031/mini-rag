# MiniRAG 🚀

### Chat with your documents. Turn information into knowledge.

MiniRAG is an AI-powered PDF document assistant built using Retrieval-Augmented Generation (RAG). It allows users to upload PDF documents, extract and index their content, and ask natural-language questions to retrieve relevant information and generate context-grounded answers.

Instead of relying only on an LLM's general knowledge, MiniRAG retrieves relevant information from uploaded documents before generating responses.

---

## ✨ Features

- **PDF Upload:** Upload PDF documents up to 10 MB.
- **Text Extraction:** Extract readable PDF content using `pdf-parse`.
- **Smart Chunking:** Split extracted text into overlapping chunks.
- **AI Embeddings:** Generate 1024-dimensional vector embeddings using Jina AI.
- **Vector Storage:** Store document chunks, embeddings, and metadata in ChromaDB.
- **Semantic Search:** Retrieve relevant document content using vector similarity.
- **Document Isolation:** Filter retrieval results using document IDs.
- **AI Question Answering:** Generate context-aware responses using Groq.
- **Source References:** Display source documents and chunk references.
- **Multilingual Responses:** Respond in the same language and script as the user's question.
- **Markdown Rendering:** Support formatted responses, tables, lists, and code blocks.
- **Modern UI:** Responsive document workspace with an animated chat interface.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js 16, React, TypeScript |
| Styling | Tailwind CSS |
| PDF Processing | pdf-parse |
| Text Processing | Custom Chunking |
| Embeddings | Jina AI |
| Vector Database | ChromaDB |
| LLM | Groq, GPT-OSS-20B |
| API Integration | OpenAI SDK |
| Markdown | react-markdown, remark-gfm |
| Containerization | Docker |
| Version Control | Git, GitHub |

---

## 🧠 How MiniRAG Works

MiniRAG implements a Retrieval-Augmented Generation architecture with two main workflows.

### 1. Document Indexing

1. The user uploads a PDF document.
2. The backend validates the file and extracts readable text.
3. The extracted text is divided into overlapping chunks.
4. Jina AI generates vector embeddings for the chunks.
5. ChromaDB stores the embeddings, original text, and metadata.
6. A document ID is generated to identify and isolate the uploaded document.

### 2. Question Answering

1. The user submits a natural-language question.
2. Jina AI converts the question into a vector embedding.
3. ChromaDB retrieves the most relevant chunks from the selected document.
4. Retrieved content is passed to Groq as contextual information.
5. The LLM generates an answer grounded in the retrieved context.
6. The application displays the answer and its source references.

### Architecture

```mermaid
flowchart TD
    A[PDF Upload] --> B[PDF Text Extraction]
    B --> C[Text Chunking]
    C --> D[Jina AI Embeddings]
    D --> E[ChromaDB Vector Storage]

    F[User Question] --> G[Query Embedding]
    G --> H[Semantic Retrieval]
    E --> H
    H --> I[Retrieved Context]
    I --> J[Groq LLM]
    J --> K[AI Answer]
    K --> L[Sources and References]
```

---

## 📋 Prerequisites

Before running MiniRAG locally, make sure you have:

- Node.js 24.x
- npm
- Docker Desktop
- A Jina AI API key
- A Groq API key
- A GitHub account (optional)

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/muhammadhasnain3031/mini-rag.git

cd mini-rag
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

Add your API credentials:

```env
JINA_API_KEY=your_jina_api_key
GROQ_API_KEY=your_groq_api_key
```

Get your API keys from:

- [Jina AI Dashboard](https://jina.ai/api-dashboard/key-manager)
- [Groq Console](https://console.groq.com/keys)

**Important:** Never commit `.env.local` or expose your API keys in client-side code.

### 4. Start ChromaDB using Docker

Make sure Docker Desktop is running.

Run this command in PowerShell:

```powershell
docker run -d --name mini-rag-chroma --restart unless-stopped -p 127.0.0.1:8000:8000 --mount type=volume,source=mini-rag-chroma-data,target=/data chromadb/chroma:1.5.3
```

Verify the container:

```powershell
docker ps
```

Check ChromaDB health:

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/v2/heartbeat"
```

The persistent Docker volume ensures that stored vectors remain available across container restarts.

### 5. Start the Next.js development server

```bash
npm run dev
```

Open the application:

http://localhost:3000

If port 3000 is already occupied, Next.js may automatically use another available port.

---

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `JINA_API_KEY` | Authenticates requests to Jina AI Embeddings API |
| `GROQ_API_KEY` | Authenticates requests to Groq LLM API |

All API credentials must remain on the server side.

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
│   │   │   └── search/
│   │   │       └── route.ts
│   │   │
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   └── lib/
│       ├── chroma.ts
│       ├── chunk-text.ts
│       ├── chunk-text.test.ts
│       ├── document-store.ts
│       ├── embeddings.ts
│       └── groq.ts
│
├── .gitignore
├── README.md
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

---

## ⚙️ Core Configuration

### Text Chunking

The current chunking configuration uses:

| Setting | Value |
|---|---:|
| Chunk Size | 800 characters |
| Chunk Overlap | 150 characters |
| Splitting Strategy | Word-boundary aware |

### Embeddings

- Provider: Jina AI
- Model: `jina-embeddings-v5-text-small`
- Dimensions: 1024
- Document task: `retrieval.passage`
- Query task: `retrieval.query`

### Vector Database

- Database: ChromaDB
- Collection: `mini_rag_documents`
- Storage: Persistent Docker volume
- Retrieval: Vector similarity search
- Metadata filtering: Document ID

### LLM

- Provider: Groq
- Model: `openai/gpt-oss-20b`
- Generation: Context-grounded question answering
- Citations: Retrieved document source references

---

## 🔍 Current Project Scope

The following functionality has been implemented:

- PDF upload and validation.
- PDF text extraction.
- Text chunking with overlap.
- Batch embedding generation.
- Persistent vector storage.
- Semantic similarity search.
- Document-specific retrieval.
- Groq-powered RAG question answering.
- Source attribution in responses.
- Multilingual response behavior.
- Responsive conversational interface.
- Production build verification.

---

## ⚠️ Current Limitations

MiniRAG is currently a local development project. Some capabilities are still planned:

- OCR for scanned PDFs.
- User authentication and authorization.
- Persistent conversation history.
- Document deletion and management.
- Hybrid search combining keyword and vector retrieval.
- Reranking of retrieved chunks.
- Streaming AI responses.
- Automated RAG evaluation.
- Production-grade rate limiting and abuse protection.
- Hosted vector database configuration for public deployment.

The current Docker-based ChromaDB setup is accessible only from the local machine. Public deployment requires a hosted ChromaDB instance or another properly secured network-accessible vector database.

---

## 🔮 Future Roadmap

- Multi-document management.
- User authentication and private document isolation.
- Hybrid search and semantic reranking.
- Streaming LLM responses.
- Conversation memory and history.
- RAG evaluation and retrieval quality metrics.
- OCR and support for scanned documents.
- Production deployment with monitoring.
- Advanced document intelligence features.

---

## 🔐 Security Considerations

- Keep all API keys in environment variables.
- Never commit `.env.local`.
- Never expose provider credentials to browser code.
- Protect document ingestion and chat endpoints.
- Implement authentication and rate limiting before public production use.
- Maintain strict user and document-level access isolation.

---

## 👨‍💻 Author

**Muhammad Hasnain**

Full Stack MERN Engineer | AI Integration

- GitHub: [muhammadhasnain3031](https://github.com/muhammadhasnain3031)
- LinkedIn: [Muhammad Hasnain](https://www.linkedin.com/in/muhammad-hasnain-dev)
- Portfolio: [Personal Portfolio](https://muhammadhasnain3031-github-io.vercel.app)

---

## ⭐ Support

If you find this project interesting, consider giving it a star on GitHub.

**Repository:** [github.com/muhammadhasnain3031/mini-rag](https://github.com/muhammadhasnain3031/mini-rag)

---

*Built with Next.js, Jina AI, ChromaDB, and Groq.*