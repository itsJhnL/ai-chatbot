"use client";

import { ArrowUp, Square } from "lucide-react";
import { useState } from "react";

type ComposerProps = { isStreaming: boolean; onSend: (value: string) => void; onStop: () => void };

export function Composer({ isStreaming, onSend, onStop }: ComposerProps) {
  const [value, setValue] = useState("");
  const send = () => { if (value.trim() && !isStreaming) { onSend(value.trim()); setValue(""); } };
  return (
    <form className="mx-auto w-full max-w-3xl px-4 pb-5 sm:px-8" onSubmit={(event) => { event.preventDefault(); send(); }}>
      <div className="flex items-end gap-2 rounded-xl border border-stone-300 bg-white p-2 shadow-sm focus-within:border-stone-500 focus-within:ring-2 focus-within:ring-stone-200">
        <label htmlFor="prompt" className="sr-only">Message</label>
        <textarea id="prompt" rows={1} value={value} onChange={(event) => setValue(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); send(); } }} placeholder="Message Northstar..." className="max-h-40 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-[15px] leading-6 outline-none placeholder:text-stone-400" />
        {isStreaming ? <button type="button" onClick={onStop} className="grid size-10 place-items-center rounded-lg bg-stone-800 text-white hover:bg-stone-700" aria-label="Stop generating"><Square size={14} fill="currentColor" /></button> : <button type="submit" disabled={!value.trim()} className="grid size-10 place-items-center rounded-lg bg-stone-900 text-white hover:bg-stone-700 disabled:bg-stone-200 disabled:text-stone-400" aria-label="Send message"><ArrowUp size={18} /></button>}
      </div>
      <p className="mt-2 text-center text-xs text-stone-500">AI can make mistakes. Check important information.</p>
    </form>
  );
}
