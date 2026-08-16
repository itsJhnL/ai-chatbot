import type { Conversation } from "./types";

const STORAGE_KEY = "northstar-chat-conversations";

export function loadConversations(): Conversation[] {
  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);
    const conversations = rawValue ? (JSON.parse(rawValue) as Conversation[]) : [];
    return conversations.sort(
      (first, second) => new Date(second.updatedAt).getTime() - new Date(first.updatedAt).getTime(),
    );
  } catch {
    return [];
  }
}

export function saveConversations(conversations: Conversation[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
}
