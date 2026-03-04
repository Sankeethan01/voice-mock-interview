"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

export interface TranscriptMessage {
  role: "user" | "agent";
  content: string;
  isFinal: boolean;
}

interface TranscriptProps {
  messages: TranscriptMessage[];
  className?: string;
}

export function Transcript({ messages, className }: TranscriptProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div
        className={cn(
          "flex items-center justify-center h-full text-muted-foreground text-sm",
          className,
        )}
      >
        Conversation will appear here...
      </div>
    );
  }

  return (
    <div
      ref={scrollRef}
      className={cn("space-y-3 overflow-y-auto pr-2 scrollbar-thin", className)}
    >
      {messages
        .filter((m) => m.isFinal)
        .map((message, index) => (
          <div
            key={index}
            className={cn(
              "flex gap-3",
              message.role === "user" ? "justify-end" : "justify-start",
            )}
          >
            <div
              className={cn(
                "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                message.role === "user"
                  ? "bg-blue-600 text-white rounded-br-md"
                  : "bg-muted text-foreground rounded-bl-md",
              )}
            >
              <span className="block text-[10px] uppercase tracking-wider mb-1 opacity-60">
                {message.role === "user" ? "You" : "Coach"}
              </span>
              {message.content}
            </div>
          </div>
        ))}
    </div>
  );
}
