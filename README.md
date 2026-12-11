# ✨ Synora

#### One AI agent. Two surfaces. One collaborative workspace.

Synora is an agentic workspace where humans and AI work side by side in real time.

Chat with an AI agent that can draw on an interactive canvas and write structured documents simultaneously. Describe what you want to build, and Synora turns your ideas into visual diagrams and written specifications — all in one shared workspace.

Instead of switching between tools, your team and your AI agent work together in the same place.

---

## 💡 The Idea

Imagine asking:

> "Design a database schema for an e-commerce platform and document it."

Synora will:

- Draw an Entity Relationship Diagram (ERD) directly on the canvas.
- Write the corresponding technical specification in the document.
- Connect tables, columns, primary keys and foreign keys.
- Let your team collaborate with the AI agent in real time.

You can also control where the agent works:

- **"Just the document"** → The agent only edits the document.
- **"Only update the canvas"** → The agent works exclusively on the canvas.
- **"Update both"** → The agent coordinates changes across both surfaces.

**The goal: Turn conversations into structured, collaborative work.**

---

## 🚀 Features and goals

### 🤖 Agentic AI Workspace

- Chat-based AI agent working across two surfaces: canvas and document.
- Generate diagrams and technical documentation from natural language.
- Context-aware actions with control over which surface the agent can modify.
- AI-powered workspace creation from text or voice descriptions.

### 🎨 Interactive Canvas

- Built with [tldraw](https://tldraw.dev/).
- Custom ERD table shapes with editable columns.
- Primary Key (PK) and Foreign Key (FK) badges.
- Relationship arrows that snap directly to table rows.
- Real-time collaboration with live cursors.

### 📝 Collaborative Documentation

- Block-based editor powered by [BlockNote](https://www.blocknotejs.org/).
- Real-time editing and live cursors.
- Conflict-free collaboration powered by Yjs.
- Synchronization through Supabase Realtime.

### 👥 Team Collaboration

- Organization-based workspaces with Clerk Organizations.
- Shared access to workspaces across team members.
- Real-time collaboration on both canvas and document.
- Public read-only sharing links.

### 📊 Workspace Management

- Dashboard to create workspaces from natural language descriptions.
- Voice and text-based workspace creation.
- Kanban-style workspace board with drag-and-drop functionality.
- PDF export for documents and canvas diagrams.

### 💳 Billing and Usage

- Subscription management with Clerk Billing.
- Per-seat team plans.
- Usage tracking and plan limits.

---

## 🏗️ Tech Stack

| Area                           | Technology                           |
| ------------------------------ | ------------------------------------ |
| Framework                      | Next.js (App Router, Server Actions) |
| Authentication & Organizations | Clerk                                |
| Billing                        | Clerk Billing                        |
| Database                       | Supabase (PostgreSQL)                |
| Realtime                       | Supabase Realtime                    |
| ORM                            | Prisma                               |
| AI Integration                 | Vercel AI SDK + Google Gemini        |
| Canvas                         | tldraw + tldraw sync                 |
| Document Editor                | BlockNote                            |
| Collaboration                  | Yjs                                  |
| Styling                        | Tailwind CSS                         |
| UI Components                  | shadcn/ui                            |

---

## 🧠 How It Works

Synora brings three components together:

1. **The Agent:** Understands natural language instructions, interprets user intent, and decides which workspace surface to interact with.
2. **The Canvas:** Provides a visual environment where the agent can create and modify diagrams, relationships, and structured elements.
3. **The Document:** Provides a structured writing environment where the agent generates specifications, explanations, and technical documentation.

All three work together in a shared environment where humans remain in control.

---

## 🗺️ Roadmap

- [ ] Core workspace architecture
- [ ] AI chat interface and agent orchestration
- [ ] Canvas integration with tldraw
- [ ] Custom ERD table shapes and relationships
- [ ] BlockNote document editor
- [ ] AI-generated diagrams and documentation
- [ ] Surface-specific agent instructions
- [ ] Real-time document collaboration with Yjs
- [ ] Real-time canvas collaboration with tldraw sync
- [ ] Authentication and organization management
- [ ] Shared team workspaces
- [ ] Workspace dashboard and Kanban board
- [ ] Voice-based workspace creation
- [ ] Public sharing and PDF export
- [ ] Subscription management and usage tracking

---

## 🎯 Vision

Most AI tools generate text. Some generate diagrams.

Synora aims to go further by providing a shared environment where an AI agent can actively create, modify, and coordinate structured work across multiple surfaces while a team collaborates alongside it.

**The vision: Make AI a collaborative teammate, not just a chatbot.**

---

## 🚧 Project Status

Synora is currently under active development. Features and architecture may evolve as the project progresses.

---

_Built with curiosity, a passion for agentic AI, and the belief that the future of work is collaborative._
