import Link from "next/link";
import {
  CodeIcon,
  Bug02Icon,
  CloudServerIcon,
  TaskEdit01Icon,
  Mic01Icon,
  BrainIcon,
  CheckmarkCircle02Icon,
  ArrowRight02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const fields = [
  {
    icon: CodeIcon,
    title: "Software Engineering",
    description: "Frontend, Backend, or Full Stack development interviews",
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: Bug02Icon,
    title: "Quality Assurance",
    description: "Manual testing, Automation, or both — ace your QA interview",
    color: "from-emerald-500 to-teal-400",
  },
  {
    icon: CloudServerIcon,
    title: "DevOps Engineering",
    description: "CI/CD, cloud infrastructure, and deployment practices",
    color: "from-violet-500 to-purple-400",
  },
  {
    icon: TaskEdit01Icon,
    title: "IT Project Management",
    description: "Agile methodologies, team leadership, and project delivery",
    color: "from-amber-500 to-orange-400",
  },
];

const steps = [
  {
    icon: Mic01Icon,
    step: "01",
    title: "Start a Session",
    description:
      "Click start, allow microphone access, and begin your practice interview with our AI coach.",
  },
  {
    icon: BrainIcon,
    step: "02",
    title: "Practice with AI",
    description:
      "Answer 10 tailored questions — general, role-specific, and behavioral (STAR method).",
  },
  {
    icon: CheckmarkCircle02Icon,
    step: "03",
    title: "Get Feedback",
    description:
      "Receive detailed, encouraging feedback on every answer plus soft skills evaluation.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl sm:text-2xl font-semibold tracking-tight">
            SkillChat AI
          </span>
          <Link href="/interview">
            <Button size="lg" className="cursor-pointer">
              Start Interview
              <HugeiconsIcon icon={ArrowRight02Icon} className="ml-1 size-4" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/50 bg-muted/50 mb-8 text-sm text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
            </span>
            AI-Powered Interview Coaching
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-6">
            Ace Your Tech Interview{" "}
            <span className="gradient-text">with AI</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Practice mock interviews for Software Engineering, QA, DevOps, and
            Project Management. Get real-time voice coaching and personalized
            feedback — designed for fresh CS &amp; IT graduates.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/interview">
              <Button
                size="lg"
                className="text-base px-8 py-6 cursor-pointer glow"
              >
                Start Interview
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  className="ml-2 size-5"
                />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Three simple steps to sharpen your interview skills
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.step} className="relative group">
                <div className="gradient-border p-6 h-full transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-mono text-blue-400 bg-blue-400/10 px-2 py-1 rounded">
                        {step.step}
                      </span>
                      <HugeiconsIcon
                        icon={step.icon}
                        className="size-5 text-blue-400"
                      />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fields Covered */}
      <section className="py-20 px-6 border-t border-border/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Fields We Cover
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Tailored interview practice for four in-demand tech career tracks
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {fields.map((field) => (
              <Card
                key={field.title}
                className="group border-border/50 hover:border-border transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div
                    className={`inline-flex p-2.5 rounded-lg bg-linear-to-br ${field.color} mb-4`}
                  >
                    <HugeiconsIcon
                      icon={field.icon}
                      className="size-5 text-white"
                    />
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{field.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {field.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-border/50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Ready to Practice?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Your AI interview coach is waiting. No signup required — just click
            and start talking.
          </p>
          <Link href="/interview">
            <Button
              size="lg"
              className="text-base px-10 py-6 cursor-pointer glow"
            >
              Start Your Mock Interview
              <HugeiconsIcon icon={ArrowRight02Icon} className="ml-2 size-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Privacy Policy */}
      <section className="py-12 px-6 border-t border-border/50">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Privacy Policy
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Your privacy matters. This application does not collect, store, or
            share any personal data, user information, or voice recordings. All
            interview sessions are processed in real-time and are not saved. No
            cookies, analytics, or tracking of any kind are used.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border/50">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          Built with ElevenLabs Conversational AI
        </div>
      </footer>
    </div>
  );
}
