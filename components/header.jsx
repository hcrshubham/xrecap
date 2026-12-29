import React from "react";
import { cookies } from "next/headers";
import { LayoutDashboard, LogOut, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";

const Header=async ()=> {
  const cookieStore = await cookies();
  const isAuthenticated =
    cookieStore.get("xrecap_admin")?.value === "authenticated";
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/[0.07] bg-[#07080d]/80 backdrop-blur-xl">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link className="flex justify-center items-center" href="/">
          <Image
            src="/images/Logo.png"
            alt="logo"
            className="h-12 py-1 w-auto object-contain " //invert
            width={200}
            height={60}
          />
          <span className="text-2xl font-bold tracking-tight text-white">recap</span>
          {/* <span className="text-5xl font-bold text-yellow-400" >ai</span> */}
        </Link>
        <div className="flex items-center space-x-2 md:space-x-4">
          {isAuthenticated ? (
            <>
            <Link href={"/onboarding"}>
              <Button variant="outline" className="border-violet-400/20">
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden md:block">Enter XrecapHub</span>
              </Button>
              
            </Link>
              <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-medium text-slate-300 md:block">admin</span>
              <form action="/api/auth/logout" method="post">
                <Button type="submit" variant="outline">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden md:block">Logout</span>
                </Button>
              </form>
            </>
          ) : (
            <Link href="/login">
              <Button><Sparkles className="h-4 w-4" />Sign In</Button>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;
