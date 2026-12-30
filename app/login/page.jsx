import Link from "next/link";
import { LockKeyhole, Sparkles } from "lucide-react";
import { NOINDEX_FOLLOW_METADATA } from "@/lib/seo";

export const metadata = {
  title: "Sign In",
  description: "Sign in to access the protected Xrecap AI workspace.",
  ...NOINDEX_FOLLOW_METADATA,
};

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const hasError = params?.error === "1";

  return (
    <div className="ai-page ai-grid min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="ai-glass w-full max-w-md rounded-3xl border border-white/10 p-7 shadow-2xl shadow-violet-950/30">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/20">
          <LockKeyhole className="h-6 w-6" />
        </div>
        <h1 className="mt-5 text-center text-3xl font-bold text-white">Welcome back</h1>
        <p className="mt-2 text-sm text-muted-foreground text-center">
          Use the default local administrator credentials.
        </p>
        {hasError && (
          <p className="mt-4 text-sm text-red-500 text-center">
            Invalid username or password.
          </p>
        )}
        <form action="/api/auth/login" method="post" className="mt-6 space-y-4">
          <input type="hidden" name="next" value={params?.next || "/dashboard"} />
          <div>
            <label htmlFor="username" className="block text-sm font-medium">
              Username
            </label>
            <input
              id="username"
              name="username"
              defaultValue="admin"
              required
              className="mt-1 w-full rounded-md border bg-background px-3 py-2"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              defaultValue="admin"
              required
              className="mt-1 w-full rounded-md border bg-background px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-3 font-semibold text-white shadow-lg shadow-violet-950/30"
          >
            <Sparkles className="mr-2 inline h-4 w-4" /> Login to Xrecap
          </button>
        </form>
        <Link href="/" className="mt-4 block text-center text-sm underline">
          Back to home
        </Link>
      </div>
    </div>
  );
}
