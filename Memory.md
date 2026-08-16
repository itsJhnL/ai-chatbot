# Memory

## Project Decisions
- Product: AI Chatbot Platform.
- Stack: Next.js, React, TypeScript, Tailwind CSS.
- Use reusable components.
- Keep API logic separate from UI.
- Store API secrets in environment variables.
- Prioritize responsive design and accessibility.
- MVP uses the Next.js App Router and a server-only `/api/chat` endpoint that proxies Gemini `streamGenerateContent` SSE responses.
- Conversation history remains in React state only; no application database tables are used yet.
- The initial UI permits only the server-approved `gemini-2.5-flash` and `gemini-2.5-flash-lite` model IDs.
- Supabase Auth uses separate cookie-based browser and server SSR clients. A Next.js proxy refreshes sessions, server pages redirect unauthenticated users to `/login`, and `/api/chat` validates claims before calling Gemini.
- Axios is available through a shared, same-origin HTTP client in `src/lib/api/http.ts`.

## Design Decisions
- Clean, modern AI-chat interface.
- Avoid generic purple-gradient AI designs.
- Use clear typography and spacing.
- Use Lucide icons for interface controls.
- Keep the design original.
- The chat UI uses session-only state. Axios remains the shared client for standard application requests; native Fetch is used for cancellable `/api/chat` SSE streaming because it exposes response chunks incrementally.

## Development Notes
- Build the MVP before advanced agent features.
- Update this file when important architectural or product decisions change.
- Required environment variables are documented in `.env.local.example`; `GEMINI_API_KEY` never reaches client code.
- Markdown is rendered with `react-markdown` plus GitHub-flavored Markdown support.
- Shared UI primitives and neutral design tokens establish the UI foundation without introducing chatbot-specific features.
