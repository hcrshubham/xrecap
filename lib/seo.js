export const SITE_URL = "https://xrecap.shubhamsharma.in";
export const SITE_NAME = "Xrecap";
export const SITE_LAST_MODIFIED = "2026-12-30";

export const ENTITY_IDS = {
  website: `${SITE_URL}/#website`,
  application: `${SITE_URL}/#application`,
  developer: "https://shubhamsharma.in/#person",
};

export const DEVELOPER = {
  name: "Shubham Kumar Sharma",
  alternateName: "Shubham Sharma",
  jobTitle: "Java Full Stack Developer",
  url: "https://shubhamsharma.in/",
  blogUrl: "https://shubhamsharma.in/blogs",
  github: "https://github.com/hcrshubham",
  linkedin: "https://www.linkedin.com/in/hcrshubham/",
  devTo: "https://dev.to/hcrshubham",
  frontendRepo: "https://github.com/hcrshubham/xrecap",
  backendRepo: "https://github.com/hcrshubham/xrecap-backend",
  bio: "Xrecap is designed and developed by Shubham Kumar Sharma, a Java Full Stack Developer specializing in Java, Spring Boot, React, Next.js, cloud computing, and AI-powered applications.",
};

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/images/og-xrecap.png`,
  width: 1200,
  height: 630,
  alt: "Xrecap – AI Productivity Tools & Mock Interview Platform",
};

export const SITE_DEFAULT_TITLE =
  "Xrecap – AI Productivity Tools & Mock Interview Platform";
export const SITE_DEFAULT_DESCRIPTION =
  "Practice AI-powered mock interviews and explore productivity tools for writing, summarization, coding, and career preparation with Xrecap.";

export function absoluteUrl(path = "/") {
  if (!path || path === "/") {
    return `${SITE_URL}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
  type = "website",
  noIndex = false,
  noFollow = false,
}) {
  const canonical = absoluteUrl(path);

  return {
    title,
    description,
    applicationName: SITE_NAME,
    authors: [{ name: DEVELOPER.name, url: DEVELOPER.url }],
    creator: DEVELOPER.name,
    publisher: DEVELOPER.name,
    alternates: noIndex ? undefined : { canonical },
    robots: {
      index: !noIndex,
      follow: !noFollow,
      googleBot: {
        index: !noIndex,
        follow: !noFollow,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type,
      locale: "en_US",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export const NOINDEX_FOLLOW_METADATA = {
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

export const NOINDEX_NOFOLLOW_METADATA = {
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": ENTITY_IDS.developer,
    name: DEVELOPER.name,
    alternateName: DEVELOPER.alternateName,
    jobTitle: DEVELOPER.jobTitle,
    url: DEVELOPER.url,
    sameAs: [DEVELOPER.github, DEVELOPER.linkedin, DEVELOPER.devTo],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ENTITY_IDS.website,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: SITE_DEFAULT_DESCRIPTION,
    inLanguage: "en",
    author: { "@id": ENTITY_IDS.developer },
    creator: { "@id": ENTITY_IDS.developer },
    publisher: { "@id": ENTITY_IDS.developer },
  };
}

export function getApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": ENTITY_IDS.application,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: SITE_DEFAULT_DESCRIPTION,
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Any (Web Browser)",
    browserRequirements:
      "Requires JavaScript. Voice-based mock interviews use the browser Web Speech API.",
    featureList: [
      "Voice-based AI Mock Interview",
      "AI Text Summarizer",
      "AI Code Converter (C++, Java, Python, C, JavaScript, Rust)",
      "AI Cover Letter Generator",
      "AI Email Writer",
      "AI Six-Month Career Roadmap Generator",
      "AI Text Improver",
    ],
    isPartOf: { "@id": ENTITY_IDS.website },
    creator: { "@id": ENTITY_IDS.developer },
    author: { "@id": ENTITY_IDS.developer },
  };
}

export function getAboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${absoluteUrl("/about")}#aboutpage`,
    url: absoluteUrl("/about"),
    name: "About Xrecap and Its Developer Shubham Kumar Sharma",
    description:
      "Learn about Xrecap's AI productivity tools, voice-based mock interview platform, technology stack, and creator Shubham Kumar Sharma.",
    inLanguage: "en",
    isPartOf: { "@id": ENTITY_IDS.website },
    about: { "@id": ENTITY_IDS.application },
    mainEntity: { "@id": ENTITY_IDS.developer },
  };
}

export function getBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getToolSchema({
  name,
  description,
  path,
  applicationCategory = "ProductivityApplication",
  featureList = [],
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${absoluteUrl(path)}#software`,
    name,
    url: absoluteUrl(path),
    description,
    applicationCategory,
    operatingSystem: "Any (Web Browser)",
    ...(featureList.length > 0 ? { featureList } : {}),
    isPartOf: { "@id": ENTITY_IDS.application },
    creator: { "@id": ENTITY_IDS.developer },
    author: { "@id": ENTITY_IDS.developer },
  };
}

export function getFaqSchema(faqs) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function serializeJsonLd(data) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
