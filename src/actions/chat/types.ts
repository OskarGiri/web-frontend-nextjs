export interface MatchCard {
  id: string;
  otherUser: {
    id: string;
    username: string;
    fullName?: string;
    photos: string[];
  } | null;
  lastMessage: {
    id: string;
    text: string;
    senderId: string;
    createdAt: string;
  } | null;
}

export interface ChatMessage {
  id: string;
  matchId: string;
  senderId: string;
  text: string;
  createdAt: string;
}

export interface ActionResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

