# Xrecap

Xrecap is an AI productivity workspace and voice-based mock interview platform built with Next.js 15 and React 19. It brings writing, summarization, code conversion, six-month career roadmap planning, and browser-based mock interviews together into a single web application.

**Live Website:** [https://xrecap.shubhamsharma.in/](https://xrecap.shubhamsharma.in/)

![Xrecap Preview](public/images/og-xrecap.png)

## Implemented Features

### Public Informational Pages & SEO
- **Homepage** (`/`) – Overview of Xrecap tools, workflow highlights, and FAQs.
- **About** (`/about`) – Platform purpose, available tools, technology stack, and developer profile.
- **Tool Landing Pages** – Dedicated server-rendered guides with usage steps, examples, limitations, and FAQs:
  - [AI Mock Interview](/ai-mock-interview)
  - [AI Text Summarizer](/ai-text-summarizer)
  - [AI Email Writer](/ai-email-writer)
  - [AI Cover Letter Generator](/ai-cover-letter-generator)
  - [AI Code Converter](/ai-code-converter)
  - [AI Career Roadmap Generator](/ai-career-roadmap)
  - [AI Text Improver](/ai-text-improver)
- **Technical SEO** – Dynamic App Router `robots.txt` (`app/robots.js`), `sitemap.xml` (`app/sitemap.js`), self-referencing canonical URLs, Open Graph/Twitter metadata, `noindex` directives on non-public routes, and JSON-LD structured data (`WebSite`, `WebApplication`, `SoftwareApplication`, `Person`, `AboutPage`, `BreadcrumbList`, `FAQPage`).

### Interactive AI Workspace Tools
- **Voice-Based AI Mock Interview** (`/ai-mock-interview/interview`) – Uses the browser Web Speech API (`SpeechRecognition` and `SpeechSynthesis`) with Groq AI to ask one technical question at a time, transcribe spoken answers, and play replies aloud with copyable transcript entries.
- **AI Text Summarizer** (`/text-summarize`) – Condenses pasted long-form text while preserving main ideas. *(Protected)*
- **AI Code Converter** (`/code-converter`) – Translates snippets across C++, Java, Python, C, JavaScript, and Rust. *(Protected)*
- **AI Cover Letter Generator** (`/cover-letter`) – Drafts cover letters from company name, job title, and job description. *(Protected)*
- **AI Email Writer** (`/email-writing`) – Generates professional email drafts from recipient name and subject. *(Protected)*
- **AI Career Roadmap Generator** (`/generate-roadmap`) – Produces six-month phased plans with milestones and `.txt` download support. *(Protected)*
- **AI Text Improver** (`/improve-text`) – Refines grammar, clarity, tone, and wording while preserving original meaning. *(Protected)*
- **Accurate Response** (`/accurate_response`) – General query workspace routed through Groq AI. *(Protected)*

## Technology Stack

- **Framework:** Next.js 15 (App Router, Turbopack)
- **UI:** React 19, Tailwind CSS, Radix UI primitives, Lucide React icons
- **AI Integration:** Server-side Groq Chat Completions API proxy (`app/api/groq/route.js`)
- **Voice:** Browser Web Speech API (`SpeechRecognition` / `SpeechSynthesis`)
- **Authentication:** HTTP-only cookie middleware (`middleware.js`) protecting interactive tool routes
- **Analytics:** Vercel Analytics

## Architecture Overview

- `app/` – Next.js App Router pages, layouts, metadata, `robots.js`, `sitemap.js`, and API route handlers (`/api/groq`, `/api/auth/login`, `/api/auth/logout`).
- `components/` – Shared UI primitives, layout (`header.jsx`, `footer.jsx`), `<JsonLd />`, `<ToolLandingPage />`, `<ToolPageShell />`, and `<MockInterviewSetup />`.
- `data/` – Structured static content for tools (`aiTools.js`), features, how-it-works, and FAQs.
- `lib/seo.js` – Centralized metadata builders, canonical URL helpers, entity IDs, and safe JSON-LD serializers.
- `lib/groq-client.js` – Lightweight client helper for posting prompts to `/api/groq`.
- `middleware.js` – Protects dashboard and interactive AI tool routes via cookie authentication.

## Repositories

- **Frontend:** [github.com/hcrshubham/xrecap](https://github.com/hcrshubham/xrecap)
- **Backend:** [github.com/hcrshubham/xrecap-backend](https://github.com/hcrshubham/xrecap-backend)

## Local Development

### Prerequisites
- Node.js 18+ (20+ recommended)
- npm

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/hcrshubham/xrecap.git
   cd xrecap
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` in the project root with your own key:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

5. Build for production:
   ```bash
   npm run build
   npm run start
   ```

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `GROQ_API_KEY` | Yes (for live AI responses) | Server-side API key used by `app/api/groq/route.js` to call Groq Chat Completions. Never commit real keys. |

## Screenshots

| Home / Preview | Workspace |
| --- | --- |
| ![Xrecap Preview](public/images/Hero.png) | ![Xrecap Workspace](public/images/genxhub.png) |

## Author

**Shubham Kumar Sharma**
Java Full Stack Developer

- [Portfolio](https://shubhamsharma.in/)
- [Technical Blog](https://shubhamsharma.in/blogs)
- [LinkedIn](https://www.linkedin.com/in/hcrshubham/)
- [GitHub](https://github.com/hcrshubham)
