"use client";

import { MessageSquarePlus, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import type { Conversation } from "@/lib/chat/types";

type ConversationSidebarProps = {
  activeConversationId: string | null;
  conversations: Conversation[];
  isOpen: boolean;
  onNewConversation: () => void;
  onSelectConversation: (id: string) => void;
  onToggle: () => void;
};

export function ConversationSidebar({
  activeConversationId,
  conversations,
  isOpen,
  onNewConversation,
  onSelectConversation,
  onToggle,
}: ConversationSidebarProps) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-30 flex w-72 flex-col border-r border-stone-200 bg-stone-50 p-3 transition-transform md:static md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
      aria-label="Conversation history"
    >
      <div className="mb-5 flex items-center justify-between px-2 pt-2">
        <span className="text-lg font-semibold tracking-tight text-stone-900">Northstar</span>
        <button className="rounded-md p-2 text-stone-500 hover:bg-stone-200 md:hidden" onClick={onToggle} aria-label="Close conversations">
          <PanelLeftClose size={18} />
        </button>
      </div>
      <button
        className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-stone-900 px-3 text-sm font-medium text-white transition hover:bg-stone-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
        onClick={onNewConversation}
      >
        <MessageSquarePlus size={17} aria-hidden />
        New conversation
      </button>
      <nav className="mt-6 min-h-0 flex-1 overflow-y-auto" aria-label="Recent conversations">
        <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-stone-500">Recent</p>
        <ul className="space-y-1">
          {conversations.map((conversation) => (
            <li key={conversation.id}>
              <button
                className={`w-full truncate rounded-md px-3 py-2.5 text-left text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
                  conversation.id === activeConversationId ? "bg-stone-200 font-medium text-stone-900" : "text-stone-600 hover:bg-stone-100"
                }`}
                onClick={() => onSelectConversation(conversation.id)}
              >
                {conversation.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export function SidebarToggle({ onClick }: { onClick: () => void }) {
  return (
    <button className="rounded-md p-2 text-stone-600 hover:bg-stone-100 md:hidden" onClick={onClick} aria-label="Open conversations">
      <PanelLeftOpen size={19} />
    </button>
  );
}
