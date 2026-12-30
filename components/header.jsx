import React from "react";
import { cookies } from "next/headers";
import { LayoutDashboard, LogOut, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";

const Header = async () => {
  const cookieStore = await cookies();
  const isAuthenticated =
    cookieStore.get("xrecap_admin")?.value === "authenticated";

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/[0.07] bg-[#07080d]/80 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="container mx-auto flex h-16 items-center justify-between px-4"
      >
        <Link className="flex items-center justify-center" href="/">
          <Image
            src="/images/Logo.png"
            alt="Xrecap"
            className="h-12 w-auto py-1 object-contain"
            width={140}
            height={120}
            sizes="56px"
            priority
          />
          <span className="text-2xl font-bold tracking-tight text-white">
            recap
          </span>
        </Link>

        <div className="flex items-center space-x-2 md:space-x-4">
          <div className="hidden items-center space-x-5 pr-2 text-sm font-medium text-slate-300 md:flex">
            <Link
              href="/ai-mock-interview"
              className="transition-colors hover:text-white"
            >
              Mock Interview
            </Link>
            <Link
              href="/about"
              className="transition-colors hover:text-white"
            >
              About
            </Link>
          </div>

          {isAuthenticated ? (
            <>
              <Link href="/dashboard">
                <Button variant="outline" className="border-violet-400/20">
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden md:block">Enter XrecapHub</span>
                </Button>
              </Link>
              <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-medium text-slate-300 md:block">
                admin
              </span>
              <form action="/api/auth/logout" method="post">
                <Button type="submit" variant="outline">
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden md:block">Logout</span>
                </Button>
              </form>
            </>
          ) : (
            <Link href="/login">
              <Button>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Sign In
              </Button>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
