import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/react";
import Head from "next/head";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL("https://xrecap.com"), // Your live domain
  title: "Xrecap - One Platform for AI-tools",
  description:
    "Xrecap - One offers AI-powered tools to streamline tasks like text summarization, code conversion, cover letter generation, career planning, text improvement, and email writing.",
  keywords: [
    "AI tools",
    "text summarization",
    "code conversion",
    "cover letter",
    "career planning",
    "email writing",
    "Xrecap",
  ].join(", "),
  authors: [{ name: "Xrecap Team", url: "https://xrecap.com" }],
  creator: "Xrecap Team",
  publisher: "Xrecap Team",
  alternates: {
    canonical: "/", // Ensure you set this per-page as needed
  },
  robots: {
    index: true,
    follow: true,
    // Optionally noarchive, noimageindex, etc.
  },
  icons: {
    icon: "/favicon.ico", // Replace with your favicon path
    apple: "/apple-touch-icon.png", // Optional
  },
  openGraph: {
    title: "Xrecap - One Platform for AI-tools",
    description:
      "Xrecap - One offers AI-powered tools to streamline tasks.",
    url: "https://xrecap.com",
    siteName: "Xrecap",
    images: [
      {
        url: "https://xrecap.com/_next/image?url=%2Fimages%2FLogo.png&w=640&q=75", // Replace with your OG image
        width: 1200,
        height: 630,
        alt: "Xrecap - AI-powered productivity tools",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xrecap - One Platform for AI-tools",
    description:
      "Xrecap - AI-powered tools for productivity.",
    images: ["https://xrecap.com/_next/image?url=%2Fimages%2FLogo.png&w=640&q=75"], // Same as OG
  },
  // Optional: Viewport and color-scheme are now handled by Next.js 13.4+
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider appearance={{ baseTheme: dark }}>
      <html lang="en" suppressHydrationWarning>
        {/*
          Note: In Next.js 13.4+, you don't typically need to manually add meta/viewport tags.
          Next.js automatically injects basic <head> metadata (title, description, viewport, icons, etc.)
          based on the `metadata` export above.
          You can still use a custom <Head> for additional scripts or non-standard meta tags.
        */}
        <body className={inter.className}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <Header />
            <main className="min-h-screen">{children}</main>
            <Toaster richColors />
            <Analytics />
          </ThemeProvider>

          {/* (Optional) Structured Data (e.g., Organization Schema) */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "Xrecap",
                url: "https://xrecap.com",
                logo: "https://xrecap.com/_next/image?url=%2Fimages%2FLogo.png&w=640&q=75",
                sameAs: ["https://twitter.com/xrecap"],
                description:
                  "AI-powered tools for productivity, career, and automation.",
              }),
            }}
          />
        </body>
      </html>
    </ClerkProvider>
  );
}
