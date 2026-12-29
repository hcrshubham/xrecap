import { Sparkles } from "lucide-react";

export default function ToolPageShell({ title, description, children }) {
  return (
    <div className="ai-page min-h-screen px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/20">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
              Xrecap AI workspace
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              {description}
            </p>
          </div>
        </div>
        <div className="ai-glass rounded-3xl border border-white/10 p-4 shadow-2xl shadow-violet-950/20 sm:p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
