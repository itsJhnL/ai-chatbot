"use client";

import { useCallback, useEffect, useState } from "react";
import { loadConversations, saveConversations } from "@/lib/chat/conversation-store";
import type { ChatMessage, Conversation } from "@/lib/chat/types";

function createId() {
  return crypto.randomUUID();
}

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const storedConversations = loadConversations();
      setConversations(storedConversations);
      setActiveConversationId(storedConversations[0]?.id ?? null);
      setIsReady(true);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (isReady) {
      saveConversations(conversations);
    }
  }, [conversations, isReady]);

  const createConversation = useCallback(() => {
    const now = new Date().toISOString();
    const conversation: Conversation = {
      id: createId(),
      title: "New conversation",
      messages: [],
      updatedAt: now,
    };
    setConversations((current) => [conversation, ...current]);
    setActiveConversationId(conversation.id);
    return conversation.id;
  }, []);

  const appendMessages = useCallback((conversationId: string, messages: ChatMessage[]) => {
    setConversations((current) =>
      current
        .map((conversation) => {
          if (conversation.id !== conversationId) return conversation;
          const allMessages = [...conversation.messages, ...messages];
          const firstUserMessage = allMessages.find((message) => message.role === "user");
          return {
            ...conversation,
            messages: allMessages,
            title: firstUserMessage?.content.slice(0, 48) || conversation.title,
            updatedAt: new Date().toISOString(),
          };
        })
        .sort((first, second) => new Date(second.updatedAt).getTime() - new Date(first.updatedAt).getTime()),
    );
  }, []);

  const updateMessage = useCallback((conversationId: string, messageId: string, content: string) => {
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              messages: conversation.messages.map((message) =>
                message.id === messageId ? { ...message, content } : message,
              ),
              updatedAt: new Date().toISOString(),
            }
          : conversation,
      ),
    );
  }, []);

  const activeConversation = conversations.find((conversation) => conversation.id === activeConversationId) ?? null;

  return {
    activeConversation,
    activeConversationId,
    appendMessages,
    conversations,
    createConversation,
    isReady,
    setActiveConversationId,
    updateMessage,
  };
}
