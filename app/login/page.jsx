import Link from "next/link";

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const hasError = params?.error === "1";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="w-full max-w-sm rounded-lg border bg-background p-6 shadow-xl">
        <h1 className="text-2xl font-bold text-center">Admin Login</h1>
        <p className="mt-2 text-sm text-muted-foreground text-center">
          Use the default local administrator credentials.
        </p>
        {hasError && (
          <p className="mt-4 text-sm text-red-500 text-center">
            Invalid username or password.
          </p>
        )}
        <form action="/api/auth/login" method="post" className="mt-6 space-y-4">
          <input type="hidden" name="next" value={params?.next || "/"} />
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
            className="w-full rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground"
          >
            Login
          </button>
        </form>
        <Link href="/" className="mt-4 block text-center text-sm underline">
          Back to home
        </Link>
      </div>
    </div>
  );
}
