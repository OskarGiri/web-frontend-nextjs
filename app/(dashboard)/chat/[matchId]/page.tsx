"use client";

/**
 * Chat Page - Direct messaging
 */

import { useEffect, useRef } from "react";
import { useChat } from "@/app/presentation/hooks/useChat";
import { MessageBubble } from "@/app/presentation/components/MessageBubble";
import { MessageInput } from "@/app/presentation/components/MessageInput";
import { Container } from "@/app/ui/layouts/Container";
import Link from "next/link";
import { Button } from "@/app/ui/components";

interface ChatPageProps {
  params: { matchId: string };
}

export default function ChatPage({ params }: ChatPageProps) {
  const {
    messages,
    isLoading,
    isSending,
    error,
    currentUserId,
    loadMessages,
    sendMessage,
  } = useChat(params.matchId);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadMessages();
  }, [params.matchId, loadMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    await sendMessage(text);
  };

  return (
    <>
      <div className="bg-white border-b-2 border-gray-200 sticky top-0 shadow-md z-10">
        <Container className="py-4 flex items-center justify-between">
          <Link href="/home">
            <Button variant="outline" size="sm">
              ← Back
            </Button>
          </Link>
          <h1 className="text-xl font-bold gradient-text">Chat</h1>
          <div className="w-12" />
        </Container>
      </div>

      <div className="flex flex-col h-[calc(100vh-120px)] bg-gradient-to-b from-gray-50 to-white">
        <div className="flex-1 overflow-y-auto p-6">
          {error && (
            <div className="p-5 bg-gradient-to-r from-red-100 to-red-50 border-l-4 border-red-500 text-red-800 rounded-lg mb-6 shadow-md animate-fade-in-up">
              <p className="font-semibold">⚠️ Error</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          )}

          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block">
                <div className="w-10 h-10 border-4 border-red-200 border-t-red-500 rounded-full animate-spin mx-auto mb-3" />
                <p className="text-gray-600 font-medium">Loading messages...</p>
              </div>
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-4xl mb-3">💬</div>
              <p className="text-gray-600">
                No messages yet. Start the conversation!
              </p>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  isOwn={!!currentUserId && message.senderId === currentUserId}
                />
              ))}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        <div className="border-t-2 border-gray-200 bg-white">
          <MessageInput onSend={handleSendMessage} isLoading={isSending} />
        </div>
      </div>
    </>
  );
}
