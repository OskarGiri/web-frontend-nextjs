"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ENV } from "@/app/config/env";
import {
  getCurrentUserIdAction,
  getMessagesAction,
  getSocketTokenAction,
  sendMessageAction,
} from "@/src/actions/chat";
import { ChatMessage } from "@/src/actions/chat/types";

type ClientMessage = ChatMessage;

export function useChat(matchId: string) {
  const [messages, setMessages] = useState<ClientMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const socketRef = useRef<any>(null);

  const loadMessages = useCallback(async () => {
    if (!matchId) return;

    setIsLoading(true);
    setError(null);

    const [messagesResult, meResult] = await Promise.all([
      getMessagesAction(matchId, 50),
      getCurrentUserIdAction(),
    ]);

    if (!messagesResult.success) {
      setError(messagesResult.error || "Failed to load messages");
      setIsLoading(false);
      return;
    }

    if (meResult.success && meResult.data) {
      setCurrentUserId(meResult.data);
    }

    setMessages(messagesResult.data || []);
    setIsLoading(false);
  }, [matchId]);

  const sendMessage = useCallback(
    async (text: string) => {
      setIsSending(true);
      setError(null);

      const result = await sendMessageAction(matchId, text);

      if (!result.success) {
        setError(result.error || "Failed to send message");
        setIsSending(false);
        return;
      }

      if (result.data) {
        setMessages((current) => {
          if (current.some((message) => message.id === result.data!.id)) {
            return current;
          }
          return [...current, result.data!];
        });
      }

      setIsSending(false);
    },
    [matchId]
  );

  useEffect(() => {
    let isMounted = true;

    const connectSocket = async () => {
      const tokenResult = await getSocketTokenAction();
      if (!tokenResult.success || !tokenResult.data || !isMounted) {
        return;
      }

      const { io } = await import("socket.io-client");

      const socket = io(ENV.API_URL, {
        auth: { token: tokenResult.data },
        transports: ["websocket"],
      });

      socket.on("message:new", (incoming: ChatMessage) => {
        if (incoming.matchId !== matchId) return;

        setMessages((current) => {
          if (current.some((message) => message.id === incoming.id)) {
            return current;
          }
          return [...current, incoming];
        });
      });

      socketRef.current = socket;
    };

    connectSocket();

    return () => {
      isMounted = false;
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [matchId]);

  return {
    messages,
    isLoading,
    isSending,
    error,
    currentUserId,
    loadMessages,
    sendMessage,
  };
}

