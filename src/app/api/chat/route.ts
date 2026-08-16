import { AVAILABLE_MODELS, type ChatMessage } from "@/lib/chat/types";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

type ChatRequest = {
  messages?: ChatMessage[];
  model?: string;
};

const approvedModels = new Set<string>(AVAILABLE_MODELS.map((model) => model.id));

export async function POST(request: Request) {
  const supabase = await getSupabaseServerClient();
  const { data } = await supabase.auth.getClaims();
  const authClaims = data?.claims;
  if (!authClaims?.sub) {
    return Response.json({ error: "Authentication is required." }, { status: 401 });
  }

  if (!process.env.GEMINI_API_KEY) {
    return Response.json({ error: "The AI service is not configured. Add GEMINI_API_KEY to .env.local." }, { status: 503 });
  }

  let body: ChatRequest;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const messages = body.messages?.filter((message) =>
    (message.role === "user" || message.role === "assistant") && typeof message.content === "string" && message.content.trim(),
  );
  const model = body.model && approvedModels.has(body.model) ? body.model : process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

  if (!messages?.length) {
    return Response.json({ error: "A message is required." }, { status: 400 });
  }

  try {
    const firstUserMessage = messages.findIndex((message) => message.role === "user");
    if (firstUserMessage < 0) {
      return Response.json({ error: "A user message is required." }, { status: 400 });
    }
    const chatContents = messages.slice(firstUserMessage).map(({ role, content }) => ({
      role: role === "assistant" ? "model" : "user",
      parts: [{ text: content }],
    }));

    const upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: chatContents,
      }),
      signal: request.signal,
    });

    if (!upstream.ok) {
      const error = await upstream.json().catch(() => null) as { error?: { message?: string } } | null;
      return Response.json({ error: error?.error?.message ?? "The AI service could not complete this request." }, { status: upstream.status || 502 });
    }

    if (!upstream.body) {
      return Response.json({ error: "The AI service did not return a response stream." }, { status: 502 });
    }

    return new Response(upstream.body, {
      headers: {
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "Content-Type": "text/event-stream; charset=utf-8",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return new Response(null, { status: 499 });
    }
    return Response.json({ error: "Unable to reach the AI service. Please try again." }, { status: 502 });
  }
}
