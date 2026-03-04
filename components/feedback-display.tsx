"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Transcript, type TranscriptMessage } from "@/components/transcript";
import Link from "next/link";
import { Home01Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface FeedbackDisplayProps {
  messages: TranscriptMessage[];
}

export function FeedbackDisplay({ messages }: FeedbackDisplayProps) {
  const agentMessages = messages.filter((m) => m.role === "agent" && m.isFinal);
  const lastAgentMessage = agentMessages[agentMessages.length - 1];

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex p-3 rounded-full bg-emerald-500/10 mb-2">
          <HugeiconsIcon
            icon={CheckmarkCircle02Icon}
            className="size-8 text-emerald-400"
          />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold">Interview Complete!</h2>
        <p className="text-muted-foreground">
          Great job completing your practice session. Here&apos;s your feedback.
        </p>
      </div>

      {/* AI Feedback */}
      {lastAgentMessage && (
        <Card className="border-border/50">
          <CardHeader>
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              Coach&apos;s Feedback
            </h3>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed whitespace-pre-wrap text-muted-foreground">
              {lastAgentMessage.content}
            </p>
          </CardContent>
        </Card>
      )}

      <Separator className="opacity-50" />

      {/* Transcript */}
      <Card className="border-border/50">
        <CardHeader>
          <h3 className="text-lg font-semibold">Conversation Transcript</h3>
        </CardHeader>
        <CardContent>
          <Transcript messages={messages} className="max-h-80" />
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
        <Link href="/">
          <Button variant="outline" size="lg" className="cursor-pointer">
            <HugeiconsIcon icon={Home01Icon} className="mr-2 size-4" />
            Back to Home
          </Button>
        </Link>
        <Link href="/interview">
          <Button size="lg" className="cursor-pointer glow">
            Practice Again
          </Button>
        </Link>
      </div>
    </div>
  );
}
