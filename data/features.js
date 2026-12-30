import {
  BrainCircuit,
  Briefcase,
  CodeSquare,
  ScissorsIcon,
} from "lucide-react";

export const features = [
  {
    icon: (
      <ScissorsIcon className="mb-4 h-10 w-10 text-primary" aria-hidden="true" />
    ),
    title: "Text Summarizer",
    description:
      "AI text summarizer condenses content while retaining key information and meaning.",
    href: "/ai-text-summarizer",
  },
  {
    icon: (
      <CodeSquare className="mb-4 h-10 w-10 text-primary" aria-hidden="true" />
    ),
    title: "Code Converter",
    description:
      "AI-powered code converter translates code between languages while preserving logic.",
    href: "/ai-code-converter",
  },
  {
    icon: (
      <BrainCircuit className="mb-4 h-10 w-10 text-primary" aria-hidden="true" />
    ),
    title: "AI-Powered Career Guidance",
    description:
      "Get personalized career advice and insights powered by advanced AI technology.",
    href: "/ai-career-roadmap",
  },
  {
    icon: (
      <Briefcase className="mb-4 h-10 w-10 text-primary" aria-hidden="true" />
    ),
    title: "Cover Letter",
    description:
      "AI cover letter generator creates personalized, professional letters instantly",
    href: "/ai-cover-letter-generator",
  },
];
