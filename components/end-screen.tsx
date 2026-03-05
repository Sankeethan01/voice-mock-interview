"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Transcript, type TranscriptMessage } from "@/components/transcript";
import Link from "next/link";
import {
  Home01Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  Download04Icon,
  ArrowRight02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const AI_FEEDBACK_PROMPT = `You are an expert interview coach. Analyze the following mock interview transcript of a fresh CS/IT graduate. Provide:

1. Overall Score (1-10)
2. Category scores for: Technical Knowledge, Communication, STAR Method usage, Confidence
3. Top 3 strengths
4. Top 3 areas to improve
5. 3 actionable tips

Be encouraging and constructive. Here is the transcript:

`;

interface EndScreenProps {
  messages: TranscriptMessage[];
}

function formatTranscriptAsText(messages: TranscriptMessage[]): string {
  const lines: string[] = [];
  lines.push("INTERVIEW TRANSCRIPT");
  lines.push("=".repeat(40));
  lines.push(`Date: ${new Date().toLocaleDateString()}`);
  lines.push("");
  messages
    .filter((m) => m.isFinal)
    .forEach((m) => {
      const role = m.role === "user" ? "You" : "Coach";
      lines.push(`[${role}]`);
      lines.push(m.content);
      lines.push("");
    });
  return lines.join("\n");
}

function downloadTextFile(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function EndScreen({ messages }: EndScreenProps) {
  const [copiedTranscript, setCopiedTranscript] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const transcriptText = formatTranscriptAsText(messages);

  const handleCopyTranscript = async () => {
    await navigator.clipboard.writeText(transcriptText);
    setCopiedTranscript(true);
    setTimeout(() => setCopiedTranscript(false), 2000);
  };

  const handleCopyWithPrompt = async () => {
    const fullPrompt = AI_FEEDBACK_PROMPT + transcriptText;
    await navigator.clipboard.writeText(fullPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleDownloadTranscript = () => {
    const date = new Date().toISOString().split("T")[0];
    downloadTextFile(transcriptText, `interview-transcript-${date}.txt`);
  };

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
          Great job completing your practice session. Your transcript is ready
          below.
        </p>
      </div>

      {/* AI Feedback Prompt Card */}
      <Card className="border-blue-500/30 bg-blue-500/5">
        <CardContent className="p-5 space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-2xl">✦</span>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Get AI-Powered Feedback</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Copy the button below to get your transcript with a ready-to-use
                prompt. Paste it into{" "}
                <span className="text-foreground font-medium">
                  ChatGPT, Gemini, Claude,
                </span>{" "}
                or any AI assistant to receive detailed interview feedback and
                scoring.
              </p>
              <Button
                onClick={handleCopyWithPrompt}
                variant="outline"
                size="sm"
                className="cursor-pointer border-blue-500/30 hover:bg-blue-500/10"
              >
                <HugeiconsIcon icon={Copy01Icon} className="mr-1.5 size-4" />
                {copiedPrompt
                  ? "Copied! Paste into your AI ✓"
                  : "Copy Transcript + AI Prompt"}
              </Button>
            </div>
          </div>

          <Separator className="opacity-30" />

          <p className="text-xs text-muted-foreground italic">
            ✦ AI-powered summarization & feedback is coming soon to SkillChat
            AI.
          </p>
        </CardContent>
      </Card>

      {/* Transcript */}
      <Card className="border-border/50">
        <CardHeader className="flex flex-row items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">Conversation Transcript</h3>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyTranscript}
              className="cursor-pointer"
            >
              <HugeiconsIcon icon={Copy01Icon} className="mr-1.5 size-4" />
              {copiedTranscript ? "Copied!" : "Copy"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownloadTranscript}
              className="cursor-pointer"
            >
              <HugeiconsIcon icon={Download04Icon} className="mr-1.5 size-4" />
              Download
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Transcript messages={messages} className="max-h-96" />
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
            <HugeiconsIcon icon={ArrowRight02Icon} className="ml-2 size-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
