"use client";

import { useCallback, useState } from "react";
import { ChatHeader } from "./chat-header";
import { Composer } from "./composer";
import { ConversationSidebar } from "./conversation-sidebar";
import { MessageList } from "./message-list";
import { DEFAULT_MODEL, type AvailableModel, type ChatMessage, type Conversation } from "@/lib/chat/types";
import { useChat } from "@/hooks/use-chat";

const initialConversations: Conversation[] = [
  {
    id: "welcome",
    title: "Getting started",
    updatedAt: "2026-08-15T00:00:00.000Z",
    messages: [
      {
        id: "welcome-message",
        role: "assistant",
        content: "Welcome to Northstar. Ask a question whenever you're ready.",
        createdAt: "2026-08-15T00:00:00.000Z",
      },
    ],
  },
];

export function ChatShell() {
  const [model, setModel] = useState<AvailableModel>(DEFAULT_MODEL);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [activeConversationId, setActiveConversationId] = useState("welcome");
  const activeConversation = conversations.find((conversation) => conversation.id === activeConversationId) ?? conversations[0];

  const updateConversation = useCallback((conversationId: string, update: (conversation: Conversation) => Conversation) => {
    setConversations((current) => current.map((conversation) => conversation.id === conversationId ? update(conversation) : conversation));
  }, []);

  const appendMessages = useCallback((messages: ChatMessage[]) => {
    const conversationId = activeConversationId;
    updateConversation(conversationId, (conversation) => ({
      ...conversation,
      title: conversation.messages.length ? conversation.title : messages[0]?.content.slice(0, 48) || conversation.title,
      messages: [...conversation.messages, ...messages],
      updatedAt: new Date().toISOString(),
    }));
  }, [activeConversationId, updateConversation]);

  const updateMessage = useCallback((messageId: string, content: string) => {
    const conversationId = activeConversationId;
    updateConversation(conversationId, (conversation) => ({
      ...conversation,
      messages: conversation.messages.map((message) => message.id === messageId ? { ...message, content } : message),
      updatedAt: new Date().toISOString(),
    }));
  }, [activeConversationId, updateConversation]);

  const { error, isStreaming, send, stop } = useChat({ model, onAppendMessages: appendMessages, onUpdateMessage: updateMessage });

  const handleNewConversation = () => {
    const now = new Date().toISOString();
    const conversation = { id: crypto.randomUUID(), title: "New conversation", messages: [], updatedAt: now };
    setConversations((current) => [conversation, ...current]);
    setActiveConversationId(conversation.id);
    setSidebarOpen(false);
  };

  const handleSend = (content: string) => {
    if (!activeConversation) return;
    void send(activeConversation.messages, content);
  };

  return (
    <div className="flex min-h-dvh bg-[var(--canvas)] text-stone-900">
      {sidebarOpen && <button className="fixed inset-0 z-20 bg-stone-950/25 md:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close conversation menu" />}
      <ConversationSidebar activeConversationId={activeConversation?.id ?? null} conversations={conversations} isOpen={sidebarOpen} onNewConversation={handleNewConversation} onSelectConversation={(id) => { setActiveConversationId(id); setSidebarOpen(false); }} onToggle={() => setSidebarOpen(false)} />
      <main className="flex min-w-0 flex-1 flex-col">
        <ChatHeader model={model} onModelChange={setModel} onToggleSidebar={() => setSidebarOpen(true)} />
        <MessageList messages={activeConversation?.messages ?? []} />
        {error && <p className="mx-auto mb-3 w-full max-w-3xl px-4 text-sm text-red-700 sm:px-8" role="alert">{error}</p>}
        <Composer isStreaming={isStreaming} onSend={handleSend} onStop={stop} />
      </main>
    </div>
  );
}
