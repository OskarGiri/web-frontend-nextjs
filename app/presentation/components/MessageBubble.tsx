"use client";

import { ChatMessage } from "@/src/actions/chat/types";

interface MessageBubbleProps {
  message: ChatMessage;
  isOwn: boolean;
}

export function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  return (
    <div className={`mb-3 flex ${isOwn ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
          isOwn
            ? "bg-gradient-to-r from-red-500 to-red-600 text-white"
            : "bg-white text-gray-900 border border-gray-200"
        }`}
      >
        <p className="break-words">{message.text}</p>
      </div>
    </div>
  );
}

