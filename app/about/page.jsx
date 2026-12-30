import Link from "next/link";
import { ArrowRight, ExternalLink, Code2, Mic, Wrench, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import JsonLd from "@/components/json-ld";
import { AI_TOOLS } from "@/data/aiTools";
import {
  DEVELOPER,
  buildPageMetadata,
  getAboutPageSchema,
  getBreadcrumbSchema,
} from "@/lib/seo";

const TITLE = "About Xrecap and Its Developer Shubham Kumar Sharma";
const DESCRIPTION =
  "Learn about Xrecap, its AI productivity tools, voice-based mock interview platform, actual technology stack, and creator Shubham Kumar Sharma.";

export const metadata = {
  ...buildPageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: "/about",
  }),
  title: {
    absolute: TITLE,
  },
};

const TECH_STACK = [
  {
    group: "Frontend & Framework",
    items: [
      "Next.js 15 (App Router & Turbopack)",
      "React 19",
      "Tailwind CSS",
      "Radix UI primitives",
      "Lucide React icons",
    ],
  },
  {
    group: "AI & Voice Capabilities",
    items: [
      "Groq Chat Completions API (server-side route handler)",
      "Browser Web Speech API (SpeechRecognition & SpeechSynthesis)",
      "Structured task-specific system prompts per tool",
    ],
  },
  {
    group: "Platform & Architecture",
    items: [
      "Server-rendered public marketing and documentation pages",
      "Cookie-based route protection middleware for interactive tools",
      "Vercel Analytics",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="ai-page ai-grid min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <JsonLd data={getAboutPageSchema()} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <div className="mx-auto max-w-5xl space-y-14">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-slate-200">About</li>
          </ol>
        </nav>

        <section className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
            About Xrecap
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            About Xrecap and Its Developer
          </h1>
          <p className="max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
            Xrecap is a web-based AI productivity workspace built to bring
            practical writing, coding, summarization, career planning, and
            voice-based mock interview practice into a single focused interface.
          </p>
          <p className="max-w-3xl text-sm leading-7 text-slate-400 sm:text-base">
            Instead of switching across separate single-purpose sites for every
            step of studying, writing, or job preparation, Xrecap organizes each
            task into a straightforward workflow with one-click copy or export
            controls.
          </p>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Wrench className="h-5 w-5 text-violet-300" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Available AI Productivity Tools
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {AI_TOOLS.map((tool) => (
              <Card
                key={tool.slug}
                className="ai-glass border border-white/10 transition-colors hover:border-violet-400/30"
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-white">
                    {tool.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-6 text-slate-400">
                    {tool.tagline}
                  </p>
                  <Link
                    href={tool.path}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 transition-colors hover:text-violet-200"
                  >
                    Learn about {tool.shortName}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="ai-glass rounded-3xl border border-white/10 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Mic className="h-5 w-5 text-cyan-300" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Voice-Based Mock Interview
            </h2>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
            Xrecap includes a browser-based voice mock interview experience that
            combines standard Web Speech APIs with Groq-hosted language models.
            The interviewer asks one technical question at a time, reads prompts
            aloud via speech synthesis, transcribes your spoken answer via
            speech recognition, and keeps a copyable transcript for review.
          </p>
          <div className="mt-6">
            <Link href="/ai-mock-interview">
              <Button>
                Explore AI Mock Interview{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Code2 className="h-5 w-5 text-violet-300" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Technology Stack
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TECH_STACK.map((section) => (
              <Card
                key={section.group}
                className="ai-glass border border-white/10"
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-base text-white">
                    {section.group}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-slate-400">
                    {section.items.map((item) => (
                      <li key={item} className="leading-6">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <a
              href={DEVELOPER.frontendRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200"
            >
              Frontend Repository (GitHub)
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={DEVELOPER.backendRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200"
            >
              Backend Repository (GitHub)
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          id="developer"
          className="ai-glass rounded-3xl border border-white/10 p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-violet-300" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              About the Developer
            </h2>
          </div>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
            {DEVELOPER.bio}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={DEVELOPER.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/30 bg-violet-500/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-500/25"
            >
              Personal Portfolio
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={DEVELOPER.blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10"
            >
              Technical Blog
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={DEVELOPER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10"
            >
              GitHub
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={DEVELOPER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10"
            >
              LinkedIn
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
