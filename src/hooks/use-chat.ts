"use client";

import { useCallback, useRef, useState } from "react";
import type { AvailableModel, ChatMessage } from "@/lib/chat/types";

type UseChatOptions = {
  model: AvailableModel;
  onAppendMessages: (messages: ChatMessage[]) => void;
  onUpdateMessage: (messageId: string, content: string) => void;
};

function createMessage(role: ChatMessage["role"], content: string): ChatMessage {
  return { id: crypto.randomUUID(), role, content, createdAt: new Date().toISOString() };
}

type GeminiStreamChunk = {
  candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
};

function textFromSseEvent(event: string) {
  const data = event
    .split("\n")
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.slice(5).trimStart())
    .join("\n");
  if (!data) return "";
  try {
    const chunk = JSON.parse(data) as GeminiStreamChunk;
    return chunk.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("") ?? "";
  } catch {
    return "";
  }
}

export function useChat({ model, onAppendMessages, onUpdateMessage }: UseChatOptions) {
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortController = useRef<AbortController | null>(null);

  const stop = useCallback(() => abortController.current?.abort(), []);

  const send = useCallback(async (messages: ChatMessage[], content: string) => {
    if (isStreaming) return;
    setError(null);
    const userMessage = createMessage("user", content);
    const assistantMessage = createMessage("assistant", "");
    const requestMessages = [...messages, userMessage];
    onAppendMessages([userMessage, assistantMessage]);
    const controller = new AbortController();
    abortController.current = controller;
    setIsStreaming(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: requestMessages, model }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body) {
        const payload = await response.json().catch(() => null) as { error?: string } | null;
        throw new Error(payload?.error ?? "The response could not be started.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let output = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split(/\r?\n\r?\n/);
        buffer = events.pop() ?? "";
        for (const event of events) {
          output += textFromSseEvent(event);
          if (output) onUpdateMessage(assistantMessage.id, output);
        }
      }
      if (buffer) {
        output += textFromSseEvent(buffer);
      }
      if (output) {
        onUpdateMessage(assistantMessage.id, output);
      } else {
        onUpdateMessage(assistantMessage.id, "I wasn't able to generate a response. Please try again.");
      }
    } catch (requestError) {
      if (requestError instanceof DOMException && requestError.name === "AbortError") {
        onUpdateMessage(assistantMessage.id, "Response stopped.");
        return;
      }
      const message = requestError instanceof Error ? requestError.message : "Something went wrong. Please try again.";
      onUpdateMessage(assistantMessage.id, "I couldn't complete that response.");
      setError(message);
    } finally {
      if (abortController.current === controller) abortController.current = null;
      setIsStreaming(false);
    }
  }, [isStreaming, model, onAppendMessages, onUpdateMessage]);

  return { error, isStreaming, send, stop };
}
