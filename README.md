# WonderWorld AI App

A full-stack TypeScript monorepo showcasing multi-LLM integration. It features a WonderWorld theme park chatbot and an AI-powered product review summarizer.

## Features

- **WonderWorld Chatbot** — A customer support chatbot for a fictional theme park, powered by OpenAI GPT-4o-mini with persistent conversation memory.
- **AI Review Summarizer** — Fetches product reviews and generates a summary using a local Ollama model (tinyllama), with results cached in the database.

## Tech Stack

| Layer    | Tech                                           |
| -------- | ---------------------------------------------- |
| Runtime  | Bun                                            |
| Backend  | Express v5, TypeScript, Zod, Prisma            |
| Frontend | React 19, Vite, TailwindCSS v4, TanStack Query |
| UI       | shadcn/ui, react-markdown, Lucide              |
| AI       | OpenAI, Ollama, Hugging Face Inference API     |

## Project Structure

```
packages/
├── client/   # React frontend (Vite)
└── server/   # Bun + Express backend
```

## Prerequisites

- [Bun](https://bun.sh) v1.2+
- [Ollama](https://ollama.com) running locally with the `tinyllama` model pulled
- An OpenAI API key
- A Hugging Face token (optional)

## Getting Started

1. Install dependencies:

```bash
bun install
```

2. Set up environment variables in `packages/server/.env`:

```env
OPENAI_API_KEY=your_openai_key
DATABASE_URL=your_database_url
HF_TOKEN=your_huggingface_token
```

3. Run database migrations:

```bash
cd packages/server && bunx prisma migrate dev
```

4. Pull the Ollama model:

```bash
ollama pull tinyllama
```

5. Start both apps:

```bash
bun run dev
```

## API Endpoints

| Method | Endpoint                              | Description                   |
| ------ | ------------------------------------- | ----------------------------- |
| POST   | `/api/chat`                           | Send a message to the chatbot |
| GET    | `/api/products/:id/reviews`           | Fetch reviews for a product   |
| POST   | `/api/products/:id/reviews/summarize` | Generate an AI review summary |
