# 💬 Chat with GitHub Repo

An AI-powered Retrieval-Augmented Generation (RAG) platform that lets you clone, index, and have contextual, code-aware conversations with any GitHub repository.

> **Project Status:** 🟢 Backend Complete | 🟡 Frontend Upcoming

---

## ✨ Features

- **Automated Git Cloning & Ingestion:** Clones target GitHub repositories (`gitClone.ts`), parses source files (`loadRepository.utils.ts`), splits code into semantic chunks, and indexes vector embeddings in Pinecone (`createIndex.utils.ts`).
- **Context-Aware Code Q&A:** Uses Retrieval-Augmented Generation (RAG) powered by Google Gemini and Pinecone to answer architectural, implementation, and debugging questions grounded in the indexed repository.
- **Persistent Workspaces & Chat Sessions:** Tracks indexed repository workspaces (`repoWorkspace.ts`), chat sessions (`repoSession.ts`), and conversation history (`repoMessage.model.ts`) in MongoDB.
- **Authentication & Error Handling:** Secure JWT-based user authentication (`auth.middleware.ts`) with centralized custom error handling (`AppError.ts`, `error.middleware.ts`).

---

## 🛠️ Tech Stack

**Backend (Completed):**
- **Runtime & Framework:** Node.js, Express (`v5`), TypeScript
- **AI & Orchestration:** Google Gemini API (`@google/genai`), LangChain (`@langchain/core`, `@langchain/google-genai`, `@langchain/textsplitters`)
- **Vector Database:** Pinecone (`@pinecone-database/pinecone`, `@langchain/pinecone`)
- **Database:** MongoDB & Mongoose
- **Authentication & Security:** JSON Web Tokens (`jsonwebtoken`), `bcrypt`, `dotenv`

---

## 📁 Project Structure

```text
chat-with-github/
└── backend/
    ├── dist/                           # Compiled JavaScript output
    ├── src/
    │   ├── config/
    │   │   └── dbConnectconfig.ts      # MongoDB connection setup
    │   ├── controllers/
    │   │   ├── auth.controller.ts      # Auth request handlers
    │   │   └── repo.controller.ts      # Repository ingestion & chat handlers
    │   ├── middlewares/
    │   │   ├── auth.middleware.ts      # JWT verification middleware
    │   │   └── error.middleware.ts     # Global error handler
    │   ├── models/
    │   │   ├── repoMessage.model.ts    # Chat message schema
    │   │   ├── repoSession.ts          # Chat session schema
    │   │   ├── repoWorkspace.ts        # Indexed repository workspace schema
    │   │   └── user.model.ts           # User account schema
    │   ├── routes/
    │   │   ├── auth.route.ts           # Authentication routes
    │   │   └── repo.route.ts           # Repository & RAG chat routes
    │   ├── services/
    │   │   ├── auth.service.ts         # User auth business logic
    │   │   └── repo.service.ts         # RAG pipeline & query orchestration
    │   ├── types/
    │   │   ├── auth.type.ts            # Auth TypeScript interfaces
    │   │   └── express.d.ts            # Custom Express Request type extensions
    │   ├── utils/
    │   │   ├── AppError.ts             # Custom operational error class
    │   │   ├── createIndex.utils.ts    # Pinecone vector index creation & upsert
    │   │   ├── gitClone.ts             # GitHub repository cloning utility
    │   │   └── loadRepository.utils.ts # File traversal & document loader
    │   ├── app.ts                      # Express app & middleware configuration
    │   ├── index.ts                    # Module exports / initialization
    │   └── server.ts                   # Server entry point
    ├── .env.example                    # Environment variable template
    ├── .gitignore
    ├── package.json
    └── tsconfig.json
