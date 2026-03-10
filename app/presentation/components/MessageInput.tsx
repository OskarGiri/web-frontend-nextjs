"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/app/ui/components";

interface MessageInputProps {
  onSend: (text: string) => void | Promise<void>;
  isLoading?: boolean;
}

export function MessageInput({ onSend, isLoading = false }: MessageInputProps) {
  const [text, setText] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = text.trim();
    if (!trimmed) return;

    await onSend(trimmed);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 flex gap-3">
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Type a message..."
        className="flex-1 rounded-lg border-2 border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-500"
      />
      <Button type="submit" isLoading={isLoading}>
        Send
      </Button>
    </form>
  );
}

