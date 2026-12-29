import React from "react";
import { cookies } from "next/headers";
import { LayoutDashboard, LogOut } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";

const Header=async ()=> {
  const cookieStore = await cookies();
  const isAuthenticated =
    cookieStore.get("xrecap_admin")?.value === "authenticated";
  return (
    <header className="fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link className="flex justify-center items-center" href="/">
          <Image
            src="/images/Logo.png"
            alt="logo"
            className="h-12 py-1 w-auto object-contain " //invert
            width={200}
            height={60}
          />
          <span className="text-5xl font-bold  text-gray-300">recap</span> 
          {/* <span className="text-5xl font-bold text-yellow-400" >ai</span> */}
        </Link>
        <div className="flex items-center space-x-2 md:space-x-4">
          {isAuthenticated ? (
            <>
            <Link href={"/onboarding"}>
              <Button variant="outline">
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden md:block">Enter XrecapHub</span>
              </Button>
              
            </Link>
              <span className="hidden md:block text-sm font-medium">admin</span>
              <form action="/api/auth/logout" method="post">
                <Button type="submit" variant="outline">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden md:block">Logout</span>
                </Button>
              </form>
            </>
          ) : (
            <Link href="/login">
              <Button>Sign In</Button>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;
