"use client";

import { useState, useCallback, useRef } from "react";
import { useConversation } from "@elevenlabs/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { InterviewOrb } from "@/components/interview-orb";
import { Transcript, type TranscriptMessage } from "@/components/transcript";
import { FeedbackDisplay } from "@/components/feedback-display";
import Link from "next/link";
import {
  Mic01Icon,
  MicOff01Icon,
  CallEnd01Icon,
  ArrowLeft02Icon,
  ArrowRight02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

type InterviewState = "lobby" | "connecting" | "active" | "ended";

export default function InterviewPage() {
  const [state, setState] = useState<InterviewState>("lobby");
  const [messages, setMessages] = useState<TranscriptMessage[]>([]);
  const [micMuted, setMicMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesRef = useRef<TranscriptMessage[]>([]);

  const conversation = useConversation({
    onConnect: () => {
      setState("active");
      setError(null);
    },
    onDisconnect: () => {
      if (messagesRef.current.length > 0) {
        setState("ended");
      }
    },
    onMessage: (message) => {
      const newMsg: TranscriptMessage = {
        role: message.source === "user" ? "user" : "agent",
        content: message.message,
        isFinal: true,
      };

      setMessages((prev) => {
        const updated = [...prev, newMsg];
        messagesRef.current = updated;
        return updated;
      });
    },
    onError: (error) => {
      console.error("Conversation error:", error);
      setError("An error occurred during the conversation. Please try again.");
    },
    micMuted,
  });

  const startInterview = useCallback(async () => {
    try {
      setState("connecting");
      setError(null);

      // Request microphone permission
      await navigator.mediaDevices.getUserMedia({ audio: true });

      // Fetch signed URL from our API
      const response = await fetch("/api/signed-url");
      if (!response.ok) {
        throw new Error("Failed to get session URL");
      }
      const { signedUrl } = await response.json();

      // Start ElevenLabs conversation
      await conversation.startSession({
        signedUrl,
        connectionType: "websocket",
      });
    } catch (err) {
      console.error("Failed to start interview:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to start the interview. Please check your microphone and try again.",
      );
      setState("lobby");
    }
  }, [conversation]);

  const endInterview = useCallback(async () => {
    try {
      await conversation.endSession();
    } catch (err) {
      console.error("Error ending session:", err);
    }
    setState("ended");
  }, [conversation]);

  // --- Ended State ---
  if (state === "ended") {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <FeedbackDisplay messages={messages} />
      </div>
    );
  }

  // --- Lobby State ---
  if (state === "lobby" || state === "connecting") {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-lg w-full">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <HugeiconsIcon icon={ArrowLeft02Icon} className="size-4" />
            Back to Home
          </Link>

          <Card className="border-border/50">
            <CardContent className="p-8 space-y-6">
              <div className="text-center space-y-3">
                <div className="inline-flex p-3 rounded-full bg-blue-500/10 mb-2">
                  <HugeiconsIcon
                    icon={Mic01Icon}
                    className="size-8 text-blue-400"
                  />
                </div>
                <h1 className="text-2xl font-bold">
                  Ready for Your Interview?
                </h1>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  You&apos;ll practice with our AI interview coach. The session
                  includes 10 questions covering your chosen field — general,
                  technical, and behavioral. You can end the session anytime.
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <span className="text-blue-400 font-mono text-xs mt-0.5">
                    01
                  </span>
                  <p className="text-muted-foreground">
                    Allow microphone access when prompted
                  </p>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <span className="text-blue-400 font-mono text-xs mt-0.5">
                    02
                  </span>
                  <p className="text-muted-foreground">
                    Tell the coach which role you&apos;re preparing for
                  </p>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <span className="text-blue-400 font-mono text-xs mt-0.5">
                    03
                  </span>
                  <p className="text-muted-foreground">
                    Speak naturally — the coach will guide you through the
                    interview
                  </p>
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-sm text-destructive">
                  {error}
                </div>
              )}

              <Button
                onClick={startInterview}
                disabled={state === "connecting"}
                size="lg"
                className="w-full cursor-pointer glow"
              >
                {state === "connecting" ? (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    Connecting...
                  </>
                ) : (
                  <>
                    Start Interview
                    <HugeiconsIcon
                      icon={ArrowRight02Icon}
                      className="ml-2 size-5"
                    />
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // --- Active State ---
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-xl px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-sm font-medium">Interview in Progress</span>
          </div>
          <Button
            onClick={endInterview}
            variant="outline"
            size="sm"
            className="text-destructive border-destructive/30 hover:bg-destructive/10 cursor-pointer"
          >
            <HugeiconsIcon icon={CallEnd01Icon} className="mr-1.5 size-4" />
            End Interview
          </Button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col lg:flex-row max-w-5xl mx-auto w-full p-6 gap-6">
        {/* Orb Panel */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <InterviewOrb
            isSpeaking={conversation.isSpeaking}
            isConnected={conversation.status === "connected"}
            className="w-full max-w-sm aspect-square"
          />

          {/* Status */}
          <div className="mt-4 text-center">
            <p className="text-sm font-medium text-muted-foreground">
              {conversation.isSpeaking ? (
                <span className="text-blue-400">Coach is speaking...</span>
              ) : (
                <span className="text-emerald-400">Listening to you...</span>
              )}
            </p>
          </div>

          {/* Controls */}
          <div className="mt-4 flex gap-3">
            <Button
              onClick={() => setMicMuted(!micMuted)}
              variant={micMuted ? "destructive" : "outline"}
              size="icon"
              className="rounded-full size-12 cursor-pointer"
            >
              <HugeiconsIcon
                icon={micMuted ? MicOff01Icon : Mic01Icon}
                className="size-5"
              />
            </Button>
          </div>
        </div>

        {/* Transcript Panel */}
        <div className="lg:w-80 flex flex-col">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">
            Live Transcript
          </h3>
          <Card className="flex-1 border-border/50 min-h-[300px]">
            <CardContent className="p-4 h-full">
              <Transcript messages={messages} className="h-full max-h-[60vh]" />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
