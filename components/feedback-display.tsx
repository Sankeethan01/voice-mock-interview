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

export interface FeedbackData {
  overallScore: number;
  summary: string;
  categories: {
    technicalKnowledge: { score: number; feedback: string };
    communication: { score: number; feedback: string };
    starMethod: { score: number; feedback: string };
    confidence: { score: number; feedback: string };
  };
  topStrengths: string[];
  areasToImprove: string[];
  actionableTips: string[];
}

interface FeedbackDisplayProps {
  messages: TranscriptMessage[];
  feedback: FeedbackData | null;
  isLoading: boolean;
  error: string | null;
}

function ScoreBar({ score, label }: { score: number; label: string }) {
  const percentage = (score / 10) * 100;
  const color =
    score >= 7 ? "bg-emerald-500" : score >= 5 ? "bg-amber-500" : "bg-red-500";

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{score}/10</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function FeedbackSkeleton() {
  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 animate-pulse">
      <div className="text-center space-y-3">
        <div className="inline-flex p-3 rounded-full bg-blue-500/10 mb-2">
          <div className="size-8 rounded-full bg-muted" />
        </div>
        <div className="h-8 bg-muted rounded-lg w-64 mx-auto" />
        <div className="h-4 bg-muted rounded w-48 mx-auto" />
      </div>

      <Card className="border-border/50">
        <CardHeader>
          <div className="h-5 bg-muted rounded w-40" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-3/4" />
          <div className="space-y-3 pt-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-1.5">
                <div className="h-3 bg-muted rounded w-32" />
                <div className="h-2 bg-muted rounded-full w-full" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid sm:grid-cols-2 gap-4">
        {[1, 2].map((i) => (
          <Card key={i} className="border-border/50">
            <CardContent className="p-5 space-y-3">
              <div className="h-4 bg-muted rounded w-28" />
              <div className="h-3 bg-muted rounded w-full" />
              <div className="h-3 bg-muted rounded w-5/6" />
              <div className="h-3 bg-muted rounded w-4/6" />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="size-4 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
          Analyzing your interview performance...
        </span>
      </div>
    </div>
  );
}

function formatFeedbackAsText(feedback: FeedbackData): string {
  const lines: string[] = [];
  lines.push("INTERVIEW FEEDBACK");
  lines.push("=".repeat(40));
  lines.push("");
  lines.push(`Overall Score: ${feedback.overallScore}/10`);
  lines.push("");
  lines.push("Summary:");
  lines.push(feedback.summary);
  lines.push("");
  lines.push("Category Scores:");
  lines.push(
    `  Technical Knowledge: ${feedback.categories.technicalKnowledge.score}/10 — ${feedback.categories.technicalKnowledge.feedback}`,
  );
  lines.push(
    `  Communication: ${feedback.categories.communication.score}/10 — ${feedback.categories.communication.feedback}`,
  );
  lines.push(
    `  STAR Method: ${feedback.categories.starMethod.score}/10 — ${feedback.categories.starMethod.feedback}`,
  );
  lines.push(
    `  Confidence: ${feedback.categories.confidence.score}/10 — ${feedback.categories.confidence.feedback}`,
  );
  lines.push("");
  lines.push("Top Strengths:");
  feedback.topStrengths.forEach((s, i) => lines.push(`  ${i + 1}. ${s}`));
  lines.push("");
  lines.push("Areas to Improve:");
  feedback.areasToImprove.forEach((a, i) => lines.push(`  ${i + 1}. ${a}`));
  lines.push("");
  lines.push("Actionable Tips:");
  feedback.actionableTips.forEach((t, i) => lines.push(`  ${i + 1}. ${t}`));
  return lines.join("\n");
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

export function FeedbackDisplay({
  messages,
  feedback,
  isLoading,
  error,
}: FeedbackDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyFeedback = async () => {
    if (!feedback) return;
    const text = formatFeedbackAsText(feedback);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTranscript = () => {
    const text = formatTranscriptAsText(messages);
    const date = new Date().toISOString().split("T")[0];
    downloadTextFile(text, `interview-transcript-${date}.txt`);
  };

  if (isLoading) {
    return <FeedbackSkeleton />;
  }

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
          {feedback
            ? "Here's your AI-powered performance analysis."
            : "Great job completing your practice session."}
        </p>
      </div>

      {/* Error */}
      {error && (
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="p-4 text-sm text-destructive">
            {error}
          </CardContent>
        </Card>
      )}

      {/* AI Feedback */}
      {feedback && (
        <>
          {/* Overall Score */}
          <Card className="border-border/50 overflow-hidden">
            <div className="bg-linear-to-r from-blue-600/20 to-purple-600/20 p-6 text-center">
              <div className="text-5xl font-bold mb-1">
                {feedback.overallScore}
                <span className="text-xl text-muted-foreground font-normal">
                  /10
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Overall Score</p>
            </div>
            <CardContent className="p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feedback.summary}
              </p>
            </CardContent>
          </Card>

          {/* Category Scores */}
          <Card className="border-border/50">
            <CardHeader>
              <h3 className="text-lg font-semibold">Performance Breakdown</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <ScoreBar
                score={feedback.categories.technicalKnowledge.score}
                label="Technical Knowledge"
              />
              <ScoreBar
                score={feedback.categories.communication.score}
                label="Communication"
              />
              <ScoreBar
                score={feedback.categories.starMethod.score}
                label="STAR Method"
              />
              <ScoreBar
                score={feedback.categories.confidence.score}
                label="Confidence"
              />

              <Separator className="my-4 opacity-50" />

              <div className="space-y-3 text-sm">
                {Object.entries(feedback.categories).map(([key, value]) => (
                  <p
                    key={key}
                    className="text-muted-foreground leading-relaxed"
                  >
                    <span className="font-medium text-foreground">
                      {key === "technicalKnowledge"
                        ? "Technical Knowledge"
                        : key === "starMethod"
                          ? "STAR Method"
                          : key.charAt(0).toUpperCase() + key.slice(1)}
                      :
                    </span>{" "}
                    {value.feedback}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Strengths & Improvements */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="border-border/50">
              <CardContent className="p-5">
                <h4 className="font-semibold text-emerald-400 mb-3 text-sm">
                  ✦ Top Strengths
                </h4>
                <ul className="space-y-2">
                  {feedback.topStrengths.map((s, i) => (
                    <li
                      key={i}
                      className="text-sm text-muted-foreground flex gap-2"
                    >
                      <span className="text-emerald-500 mt-0.5">•</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-5">
                <h4 className="font-semibold text-amber-400 mb-3 text-sm">
                  ✦ Areas to Improve
                </h4>
                <ul className="space-y-2">
                  {feedback.areasToImprove.map((a, i) => (
                    <li
                      key={i}
                      className="text-sm text-muted-foreground flex gap-2"
                    >
                      <span className="text-amber-500 mt-0.5">•</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Actionable Tips */}
          <Card className="border-border/50">
            <CardContent className="p-5">
              <h4 className="font-semibold text-blue-400 mb-3 text-sm">
                ✦ Actionable Tips
              </h4>
              <ol className="space-y-2 list-decimal list-inside">
                {feedback.actionableTips.map((t, i) => (
                  <li
                    key={i}
                    className="text-sm text-muted-foreground leading-relaxed"
                  >
                    {t}
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          {/* Copy Feedback */}
          <div className="flex justify-center">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyFeedback}
              className="cursor-pointer"
            >
              <HugeiconsIcon icon={Copy01Icon} className="mr-1.5 size-4" />
              {copied ? "Copied!" : "Copy Feedback"}
            </Button>
          </div>
        </>
      )}

      <Separator className="opacity-50" />

      {/* Transcript */}
      <Card className="border-border/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <h3 className="text-lg font-semibold">Conversation Transcript</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadTranscript}
            className="cursor-pointer"
          >
            <HugeiconsIcon icon={Download04Icon} className="mr-1.5 size-4" />
            Download
          </Button>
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
            <HugeiconsIcon icon={ArrowRight02Icon} className="ml-2 size-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
