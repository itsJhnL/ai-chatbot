import { Bot, UserRound } from "lucide-react";
import type { ChatMessage } from "@/lib/chat/types";
import { MessageContent } from "./message-content";

export function MessageList({ messages }: { messages: ChatMessage[] }) {
  if (!messages.length) {
    return (
      <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 pb-24" aria-labelledby="welcome-heading">
        <p className="mb-3 text-sm font-medium text-emerald-700">A clear place to think</p>
        <h1 id="welcome-heading" className="max-w-xl text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">What would you like to work through?</h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-stone-600">Ask a question, explore an idea, or bring a rough draft. Start a new conversation whenever you need a clean slate.</p>
      </section>
    );
  }
  return (
    <section className="mx-auto w-full max-w-3xl flex-1 space-y-7 px-4 py-8 sm:px-8" aria-live="polite" aria-label="Messages">
      {messages.map((message) => (
        <article className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`} key={message.id}>
          {message.role === "assistant" && <div className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-emerald-700 text-white"><Bot size={15} aria-hidden /></div>}
          <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-7 ${message.role === "user" ? "bg-stone-900 text-white" : "bg-white text-stone-800 shadow-sm ring-1 ring-stone-200"}`}>
            {message.content ? <MessageContent content={message.content} /> : <span className="inline-flex gap-1" aria-label="Assistant is typing"><i className="size-1.5 animate-bounce rounded-full bg-stone-400" /><i className="size-1.5 animate-bounce rounded-full bg-stone-400 [animation-delay:150ms]" /><i className="size-1.5 animate-bounce rounded-full bg-stone-400 [animation-delay:300ms]" /></span>}
          </div>
          {message.role === "user" && <div className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-stone-200 text-stone-600"><UserRound size={15} aria-hidden /></div>}
        </article>
      ))}
    </section>
  );
}
