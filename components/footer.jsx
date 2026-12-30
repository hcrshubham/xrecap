import Link from "next/link";
import { DEVELOPER, SITE_NAME } from "@/lib/seo";
import { AI_TOOLS } from "@/data/aiTools";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/70 bg-background/80 text-foreground backdrop-blur-sm dark:border-white/10 dark:bg-[#07080d]/90 dark:text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-foreground dark:text-white"
            >
              {SITE_NAME}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground dark:text-slate-400">
              AI-powered productivity tools and voice-based mock interview
              practice for writing, coding, and career preparation.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground dark:text-white">
              AI Tools
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {AI_TOOLS.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={tool.path}
                    className="text-muted-foreground transition-colors hover:text-foreground dark:text-slate-400 dark:hover:text-white"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground dark:text-white">
              Platform
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground transition-colors hover:text-foreground dark:text-slate-400 dark:hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground transition-colors hover:text-foreground dark:text-slate-400 dark:hover:text-white"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-muted-foreground transition-colors hover:text-foreground dark:text-slate-400 dark:hover:text-white"
                >
                  Sign In
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-6 text-center text-sm text-muted-foreground dark:border-white/10 dark:text-slate-400 sm:flex-row sm:text-left">
          <p>
            © {year} {SITE_NAME}. All rights reserved.
          </p>
          <p>
            Designed and developed by{" "}
            <a
              href={DEVELOPER.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline decoration-violet-400/60 underline-offset-4 transition-colors hover:text-violet-600 dark:text-white dark:hover:text-violet-300"
            >
              {DEVELOPER.name}
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
