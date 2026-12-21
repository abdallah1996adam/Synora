# ✨ Synora

**One AI agent. A shared canvas. Collaborative documents.**

Synora is an AI-powered workspace that helps teams turn ideas into diagrams, specifications, and organized work. It combines a conversational agent, an interactive canvas, and a collaborative document editor in one focused environment.

![Synora landing page](public/screenshots/synora-home.png)

---

## 🚀 What You Can Do

### 🤖 Work with an AI Agent

- Describe a project in natural language or with voice input.
- Ask the agent to create or update a canvas, document, or both.
- Keep humans in control of the result with surface-specific instructions.

### 🎨 Build on the Interactive Canvas

- Create flowcharts, ERDs, architecture diagrams, and org charts.
- Use custom entity-table shapes with primary and foreign key badges.
- Connect related tables and entities with relationship arrows.
- Collaborate live with teammates and visible cursors.

![Synora product experience](public/screenshots/synora-product.png)

![Synora product experience](public/screenshots/synora-product2.png)

### 📝 Edit Collaborative Documents

- Use a block-based editor powered by BlockNote.
- Generate specifications from canvas work and natural-language requests.
- Rewrite, summarize, and structure content with the AI agent.
- Edit together in real time through Yjs and Supabase Realtime.

### 👥 Manage Shared Workspaces

- Create workspaces from descriptions or voice input.
- Organize work with a Kanban-style team board.
- Collaborate within Clerk organizations.
- Share read-only public workspace links.
- Export workspace documents and canvas diagrams to PDF.

---

## 🖼️ Application Screenshots

### Workspace Dashboard

The dashboard provides a guided workspace prompt, voice dictation entry, quick-start examples, and recent workspace access.

![Synora dashboard](public/screenshots/Dashboard.png)

### Workspace Board

The workspace board organizes projects across Planning, In Progress, In Review, and Done.

![Synora workspace board](public/screenshots/synora-workspace-board.png)

### Collaborative Workspace

A generated workspace combines the collaborative document editor, live agent actions, and an interactive tldraw canvas.

![Synora collaborative workspace](public/screenshots/synora-new-workspace.png)

### 🌍 Choose Your Language

- English is the default language.
- Switch manually between English and French from the navigation bar.
- Locale selection is persisted in a browser cookie.

---

## 🏗️ Technology

| Area            | Technology                              |
| --------------- | --------------------------------------- |
| Framework       | Next.js 16 App Router                   |
| Language        | TypeScript                              |
| Authentication  | Clerk                                   |
| Organizations   | Clerk Organizations                     |
| Billing         | Clerk Billing                           |
| Database        | PostgreSQL with Prisma                  |
| Realtime        | Supabase Realtime                       |
| Collaboration   | Yjs                                     |
| AI              | Vercel AI SDK with Google Generative AI |
| Canvas          | tldraw and tldraw sync                  |
| Document Editor | BlockNote                               |
| Styling         | Tailwind CSS                            |
| UI Components   | shadcn/ui and Radix UI                  |

---

## ⚙️ Local Setup

### Requirements

- Node.js 20 or newer
- npm
- A PostgreSQL database
- Clerk application credentials
- Supabase project credentials
- Google Generative AI API key

### Installation

```bash
git clone https://github.com/abdallah1996adam/Synora.git
cd Synora
npm install
```

Create a `.env` file in the project root:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
DATABASE_URL=
DIRECT_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
GOOGLE_GENERATIVE_AI_API_KEY=
# Optional: custom tldraw sync server (falls back to the public demo server)
NEXT_PUBLIC_TLDRAW_SYNC_URL=
# Optional: paid tldraw license key
NEXT_PUBLIC_TLDRAW_LICENSE_KEY=
```

Apply the Prisma schema and start the development server:

```bash
npx prisma generate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📜 Available Scripts

| Command         | Purpose                      |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm run start` | Start the production server  |
| `npm run lint`  | Run ESLint                   |

---

## 🎤 Voice Dictation

Voice dictation uses the browser Web Speech API. For the best experience:

The app automatically falls back to server-side Gemini transcription when the browser Web Speech recognition service reports a network error. It reports specific feedback for denied permissions, missing microphones, unsupported browsers, and transcription failures.

---

## 🗺️ Product Status

Synora is an active development project. The core landing experience, authentication, workspace management, AI canvas and document surfaces, collaboration, public sharing, billing integrations, voice input, and PDF export are implemented. Additional plans and workflows may evolve.

---

<p align="center">
  Built for collaborative, AI-assisted work.
</p>
