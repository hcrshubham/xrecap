import { SITE_URL } from "@/lib/seo";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/dashboard",
          "/onboarding",
          "/accurate_response",
          "/code-converter",
          "/cover-letter",
          "/email-writing",
          "/generate-roadmap",
          "/improve-text",
          "/text-summarize",
          "/ai-mock-interview/interview",
          "/example",
          "/sign-in",
          "/sign-up",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
