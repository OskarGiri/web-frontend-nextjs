"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getMatchesAction } from "@/src/actions/chat";
import { MatchCard } from "@/src/actions/chat/types";
import { Container } from "@/app/ui/layouts/Container";
import { PageHeader } from "@/app/ui/layouts/PageHeader";

export default function ChatIndexPage() {
  const [matches, setMatches] = useState<MatchCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMatches = async () => {
      setIsLoading(true);
      setError(null);

      const result = await getMatchesAction();

      if (!result.success) {
        setError(result.error || "Failed to load matches");
        setIsLoading(false);
        return;
      }

      setMatches(result.data || []);
      setIsLoading(false);
    };

    loadMatches();
  }, []);

  if (isLoading) {
    return (
      <Container className="py-8 min-h-screen">
        <PageHeader title="Chat" subtitle="Your conversations" />
        <div className="text-center py-12">
          <div className="inline-block">
            <div className="w-12 h-12 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-3" />
            <p className="text-gray-600 font-medium">
              Loading conversations...
            </p>
          </div>
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-8 min-h-screen">
        <PageHeader title="Chat" subtitle="Your conversations" />
        <div className="p-5 bg-gradient-to-r from-red-100 to-red-50 border-l-4 border-red-500 text-red-800 rounded-2xl shadow-md">
          <p className="font-semibold">⚠️ Error loading conversations</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      </Container>
    );
  }

  if (matches.length === 0) {
    return (
      <Container className="py-8 min-h-screen">
        <PageHeader title="Chat" subtitle="Your conversations" />
        <div className="text-center py-12">
          <div className="text-5xl mb-4">💬</div>
          <p className="text-gray-600 text-lg mb-2">No conversations yet</p>
          <p className="text-gray-500 text-sm">
            Like someone to start a conversation!
          </p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-8 min-h-screen">
      <PageHeader title="Chat" subtitle="Your conversations" />

      <div className="space-y-4">
        {matches.map((match) => (
          <Link key={match.id} href={`/chat/${match.id}`}>
            <div className="p-5 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow cursor-pointer border border-gray-200 hover:border-pink-300">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {match.otherUser?.fullName ||
                      match.otherUser?.username ||
                      "Unknown User"}
                  </h3>
                  {match.lastMessage ? (
                    <p className="text-gray-600 text-sm mt-1 truncate">
                      {match.lastMessage.text}
                    </p>
                  ) : (
                    <p className="text-gray-400 text-sm mt-1 italic">
                      No messages yet
                    </p>
                  )}
                </div>
                <div className="text-right ml-3">
                  {match.lastMessage && (
                    <p className="text-xs text-gray-400">
                      {new Date(
                        match.lastMessage.createdAt,
                      ).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
