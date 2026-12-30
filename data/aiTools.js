export const AI_TOOLS = [
  {
    slug: "ai-mock-interview",
    path: "/ai-mock-interview",
    workspacePath: "/ai-mock-interview/interview",
    requiresAuth: false,
    name: "AI Mock Interview",
    shortName: "Mock Interview",
    metaTitle: "AI Mock Interview – Voice-Based Practice Platform",
    metaDescription:
      "Practice technical interviews out loud with Xrecap's voice-based AI mock interviewer powered by browser speech recognition, speech synthesis, and Groq AI.",
    h1: "AI Mock Interview",
    tagline:
      "Practice speaking through technical interview questions in real time using voice recognition and spoken AI prompts.",
    overview:
      "Xrecap's AI Mock Interview lets you rehearse answering technical interview questions out loud right in your browser. It pairs the Web Speech API for voice input and text-to-speech playback with Groq-hosted language models to ask one concise question at a time and continue the conversation as you respond.",
    applicationCategory: "EducationalApplication",
    features: [
      "One-question-at-a-time technical interview flow",
      "Hands-free voice input via browser SpeechRecognition",
      "Spoken interviewer prompts via browser SpeechSynthesis",
      "Live conversation transcript with copy-response buttons",
      "Manual microphone toggle and End Interview control",
    ],
    howItWorks: [
      {
        title: "Open the interview room",
        description:
          "Submit the setup form above to launch the live voice interview interface at /ai-mock-interview/interview.",
      },
      {
        title: "Listen to the prompt",
        description:
          "When the session starts, Xrecap requests the opening question from the AI interviewer and reads it aloud using browser speech synthesis.",
      },
      {
        title: "Respond by voice",
        description:
          "Click the microphone control to answer out loud. Your final spoken transcript is sent to the model, which replies with the next question.",
      },
      {
        title: "Review or end the session",
        description:
          "Copy any interviewer prompt from the transcript panel for later study, and click End Interview when you are ready to stop listening.",
      },
    ],
    useCases: [
      "Practicing clear, concise spoken explanations for common technical concepts.",
      "Warming up before a live screening call or software engineering interview.",
      "Building comfort thinking aloud instead of only reading written notes.",
      "Rehearsing follow-up questions in a low-pressure browser session.",
    ],
    examples: [
      {
        input: "Opening prompt sent automatically on session start",
        output:
          "The interviewer asks one focused technical question and pauses for your spoken answer before advancing.",
      },
      {
        input: "Spoken response explaining a REST API or data structure",
        output:
          "The transcript captures your response, requests the next question from Groq, and plays the reply aloud.",
      },
    ],
    limitations: [
      "Requires a browser that supports the Web Speech API (SpeechRecognition or webkitSpeechRecognition) and microphone permission.",
      "The current setup form collects your name, skills, and job description locally and navigates straight to the interview room without yet passing those fields into the opening prompt.",
      "Sessions are ephemeral and are not saved to a database, nor does the tool generate numeric scores.",
      "Avoid sharing confidential, personal, or sensitive information during practice sessions.",
    ],
    faqs: [
      {
        question: "Do I need to install software to use the AI Mock Interview?",
        answer:
          "No. It runs directly in the browser using standard Web Speech APIs for microphone transcription and spoken responses.",
      },
      {
        question: "Which browsers work best for voice input?",
        answer:
          "Desktop Chromium-based browsers such as Google Chrome and Microsoft Edge provide the most reliable SpeechRecognition support.",
      },
      {
        question: "Does Xrecap store recordings of my mock interview?",
        answer:
          "No audio files are saved by the Xrecap frontend. Spoken audio is transcribed by your browser's speech engine and only the resulting text transcript is sent to the AI endpoint.",
      },
      {
        question: "Can I copy the questions asked during the interview?",
        answer:
          "Yes. Each AI message in the transcript panel includes a Copy response button.",
      },
    ],
    ctaLabel: "Start Mock Interview",
    relatedSlugs: [
      "ai-cover-letter-generator",
      "ai-career-roadmap",
      "ai-email-writer",
    ],
  },
  {
    slug: "ai-text-summarizer",
    path: "/ai-text-summarizer",
    workspacePath: "/text-summarize",
    requiresAuth: true,
    name: "AI Text Summarizer",
    shortName: "Text Summarizer",
    metaTitle: "AI Text Summarizer – Condense Long Content Clearly",
    metaDescription:
      "Turn long articles, notes, and drafts into concise summaries while preserving key points with Xrecap's AI Text Summarizer.",
    h1: "AI Text Summarizer",
    tagline:
      "Condense long articles, study notes, and documentation into concise, easy-to-scan summaries.",
    overview:
      "Xrecap's AI Text Summarizer helps you distill lengthy passages into focused takeaways without wading through every paragraph manually. Paste your text in the authenticated workspace, generate a summary via Groq AI, and copy the result into your notes, docs, or study guides.",
    applicationCategory: "ProductivityApplication",
    features: [
      "Side-by-side input and summary workspace",
      "Concise summaries designed to retain key facts and main ideas",
      "One-click copy button for generated summaries",
      "Fast inference routed through Xrecap's Groq API endpoint",
    ],
    howItWorks: [
      {
        title: "Sign in to the workspace",
        description:
          "Open the protected summarizer at /text-summarize using your Xrecap workspace account.",
      },
      {
        title: "Paste source text",
        description:
          "Copy an article excerpt, meeting transcript, lecture notes, or technical draft into the Your Text panel.",
      },
      {
        title: "Generate the summary",
        description:
          "Click Summarize to send the text to the AI endpoint with a system instruction focused on preserving main ideas.",
      },
      {
        title: "Review and copy",
        description:
          "Verify key facts against your original source and click Copy to reuse the condensed output.",
      },
    ],
    useCases: [
      "Summarizing long technical blog posts or documentation sections before a deep read.",
      "Turning raw meeting notes into shorter recaps for personal reference.",
      "Condensing study material and lecture notes during exam preparation.",
      "Extracting core points from long email threads or draft reports.",
    ],
    examples: [
      {
        input: "Multi-paragraph release notes describing new API endpoints and deprecations",
        output:
          "A concise paragraph capturing the new endpoints, breaking changes, and migration deadline.",
      },
      {
        input: "Raw class notes on database indexing strategies",
        output:
          "A shortened overview highlighting B-tree vs. hash index trade-offs and common query considerations.",
      },
    ],
    limitations: [
      "Supports pasted plain text directly; file uploads (such as PDF or DOCX) are not currently wired into this page.",
      "Requires signing in to access the protected /text-summarize workspace.",
      "AI summaries can omit subtle nuances, numbers, or edge cases—always double-check critical details against the source.",
    ],
    faqs: [
      {
        question: "Why does clicking Open Tool ask me to sign in?",
        answer:
          "Interactive AI generation routes are protected behind authentication to prevent unauthorized API usage.",
      },
      {
        question: "Can I upload a PDF directly to the summarizer?",
        answer:
          "Not currently. You can copy text from your PDF or document and paste it into the input box.",
      },
      {
        question: "Does the summarizer keep the original meaning?",
        answer:
          "Yes, it instructs the model to stay concise while keeping main ideas and important details, though you should always review generated output for accuracy.",
      },
    ],
    ctaLabel: "Open Text Summarizer",
    relatedSlugs: ["ai-text-improver", "ai-email-writer", "ai-career-roadmap"],
  },
  {
    slug: "ai-email-writer",
    path: "/ai-email-writer",
    workspacePath: "/email-writing",
    requiresAuth: true,
    name: "AI Email Writer",
    shortName: "Email Writer",
    metaTitle: "AI Email Writer – Draft Professional Emails Quickly",
    metaDescription:
      "Draft clear, polished professional emails from a recipient name and subject line using Xrecap's AI Email Writer.",
    h1: "AI Email Writer",
    tagline:
      "Turn a recipient name and subject line into a structured professional email draft ready to personalize and send.",
    overview:
      "Starting from a blank inbox slows down routine outreach and follow-ups. Xrecap's AI Email Writer generates a clean first draft from just a recipient name and subject line, letting you focus on personalizing specific facts before hitting send.",
    applicationCategory: "BusinessApplication",
    features: [
      "Minimal two-field form for Recipient Name and Subject",
      "Validation for missing inputs before calling the AI API",
      "Polished, ready-to-edit email draft output",
      "One-click Copy Email button",
    ],
    howItWorks: [
      {
        title: "Open the email workspace",
        description:
          "Sign in and navigate to /email-writing inside the Xrecap workspace.",
      },
      {
        title: "Enter recipient and subject",
        description:
          "Type who you are emailing and a descriptive subject line that explains the email's purpose.",
      },
      {
        title: "Generate your draft",
        description:
          "Submit the form to produce a professional draft returned via Xrecap's Groq API integration.",
      },
      {
        title: "Personalize before sending",
        description:
          "Copy the draft into your email client, add specific dates, links, or attachments, and review tone carefully.",
      },
    ],
    useCases: [
      "Drafting follow-up emails after job interviews or networking conversations.",
      "Writing concise project update or status-check emails to colleagues.",
      "Creating polite outreach messages to recruiters or hiring managers.",
      "Overcoming blank-page friction for formal administrative requests.",
    ],
    examples: [
      {
        input: "Recipient: Hiring Manager | Subject: Follow-up on Java Developer Interview",
        output:
          "A concise thank-you email referencing the interview, expressing continued interest, and inviting next steps.",
      },
      {
        input: "Recipient: Priya | Subject: Weekly Sprint Demo Agenda",
        output:
          "A structured email draft introducing the meeting topic with placeholders for agenda items and links.",
      },
    ],
    limitations: [
      "The form accepts only Recipient Name and Subject; include context right inside the subject line for more tailored drafts.",
      "Does not connect to Gmail/Outlook or send emails directly—it produces copyable text only.",
      "Requires authentication to access the protected /email-writing route.",
      "Always verify names, dates, commitments, and sensitive details before sending.",
    ],
    faqs: [
      {
        question: "How do I get a more specific email draft?",
        answer:
          "Write a clear, specific subject line (for example, 'Follow-up after Tuesday backend interview' rather than 'Follow-up') and refine the copied draft with your exact details.",
      },
      {
        question: "Does Xrecap send the email for me?",
        answer:
          "No. It generates text you can copy and paste into your preferred email client.",
      },
      {
        question: "Is authentication required?",
        answer:
          "Yes, /email-writing is part of the protected Xrecap workspace.",
      },
    ],
    ctaLabel: "Open Email Writer",
    relatedSlugs: [
      "ai-cover-letter-generator",
      "ai-text-improver",
      "ai-text-summarizer",
    ],
  },
  {
    slug: "ai-cover-letter-generator",
    path: "/ai-cover-letter-generator",
    workspacePath: "/cover-letter",
    requiresAuth: true,
    name: "AI Cover Letter Generator",
    shortName: "Cover Letter Generator",
    metaTitle: "AI Cover Letter Generator – Draft Role-Specific Letters",
    metaDescription:
      "Generate a tailored cover letter draft from a company name, job title, and job description with Xrecap.",
    h1: "AI Cover Letter Generator",
    tagline:
      "Turn a company name, role title, and job description into a structured cover letter draft you can customize with your real experience.",
    overview:
      "Writing a fresh cover letter for every job posting takes time. Xrecap's AI Cover Letter Generator takes the company name, job title, and pasted job description to create a focused first draft aligned with the role's requirements.",
    applicationCategory: "BusinessApplication",
    features: [
      "Dedicated inputs for Company Name, Job Title, and Job Description",
      "Produces a role-focused cover letter without extra commentary",
      "One-click Copy Cover Letter button",
      "Protected server-side Groq API generation",
    ],
    howItWorks: [
      {
        title: "Sign in and open the tool",
        description:
          "Access the protected generator at /cover-letter from the Xrecap dashboard.",
      },
      {
        title: "Provide target role details",
        description:
          "Enter the company name, exact job title, and paste the relevant job description.",
      },
      {
        title: "Generate the draft",
        description:
          "Click Generate Cover Letter to produce a clean draft structured around the responsibilities in the posting.",
      },
      {
        title: "Customize with real achievements",
        description:
          "Copy the draft and replace general statements with your authentic projects, tools, and measurable outcomes.",
      },
    ],
    useCases: [
      "Creating a tailored starting draft for software engineering or internship applications.",
      "Mirroring relevant terminology and responsibilities from a job description.",
      "Speeding up application prep when applying to multiple distinct roles.",
      "Practicing clear framing of why a specific role matches your goals.",
    ],
    examples: [
      {
        input: "Company: Acme Tech | Title: Junior Java Developer | JD: Spring Boot, REST APIs, SQL",
        output:
          "A structured cover letter draft opening with interest in the role, highlighting alignment with Spring Boot and REST API work, and closing professionally.",
      },
    ],
    limitations: [
      "Does not automatically read or parse uploaded resumes, so you must add your actual employment history, projects, and verified metrics manually.",
      "Never submit AI-generated claims about skills or experience you do not genuinely have.",
      "Requires authentication to open /cover-letter.",
    ],
    faqs: [
      {
        question: "Should I edit the generated cover letter before submitting?",
        answer:
          "Yes. Treat the output as a first draft and update it with your real project experience, verified metrics, and personal voice.",
      },
      {
        question: "Can I upload my resume here?",
        answer:
          "Not currently. The tool takes Company Name, Job Title, and Job Description as text inputs.",
      },
      {
        question: "What pairs well with the cover letter generator?",
        answer:
          "You can refine your draft with the AI Text Improver and practice answering role questions in the AI Mock Interview.",
      },
    ],
    ctaLabel: "Open Cover Letter Generator",
    relatedSlugs: ["ai-email-writer", "ai-text-improver", "ai-mock-interview"],
  },
  {
    slug: "ai-code-converter",
    path: "/ai-code-converter",
    workspacePath: "/code-converter",
    requiresAuth: true,
    name: "AI Code Converter",
    shortName: "Code Converter",
    metaTitle: "AI Code Converter – Translate Between Programming Languages",
    metaDescription:
      "Translate source code across C++, Java, Python, C, JavaScript, and Rust while preserving program logic with Xrecap's AI Code Converter.",
    h1: "AI Code Converter",
    tagline:
      "Convert source code snippets across C++, Java, Python, C, JavaScript, and Rust while keeping the underlying logic intact.",
    overview:
      "Switching between languages for interviews, migrations, or learning often involves tedious syntax translation. Xrecap's AI Code Converter lets you choose source and target languages from six supported options and receive clean converted code without surrounding markdown clutter.",
    applicationCategory: "DeveloperApplication",
    features: [
      "Supports C++, Java, Python, C, JavaScript, and Rust",
      "Side-by-side source and target language selectors",
      "Prompted to return converted code only without markdown fences",
      "One-click Copy button for converted output",
    ],
    howItWorks: [
      {
        title: "Open the converter",
        description:
          "Sign in to reach the protected code converter workspace at /code-converter.",
      },
      {
        title: "Select languages",
        description:
          "Pick both an input language and an output language from C++, Java, Python, C, JavaScript, and Rust.",
      },
      {
        title: "Paste and convert",
        description:
          "Paste your source snippet and click Convert to translate it via Xrecap's Groq API endpoint.",
      },
      {
        title: "Compile and test locally",
        description:
          "Copy the converted code into your IDE or test suite to verify edge cases, types, and runtime behavior.",
      },
    ],
    useCases: [
      "Translating algorithm solutions from Python to Java or C++ for interview prep.",
      "Comparing syntax and idioms across familiar and newly learned programming languages.",
      "Drafting quick ports of small utility functions or helper routines.",
      "Studying how memory, typing, or loop constructs differ between languages.",
    ],
    examples: [
      {
        input: "Python: def is_even(n): return n % 2 == 0",
        output: "Java: public static boolean isEven(int n) { return n % 2 == 0; }",
      },
      {
        input: "JavaScript array map/filter snippet",
        output: "Equivalent Python list comprehension or Rust iterator chain",
      },
    ],
    limitations: [
      "Does not compile, execute, or unit-test generated code inside the browser.",
      "Only the six languages listed in the selector (C++, Java, Python, C, JavaScript, Rust) are directly offered.",
      "Third-party dependencies, concurrency semantics, integer overflow, and memory management require manual review—especially when converting to C, C++, or Rust.",
      "Requires authentication to access /code-converter.",
    ],
    faqs: [
      {
        question: "Which programming languages are supported?",
        answer:
          "The language selectors support C++, Java, Python, C, JavaScript, and Rust for both input and output.",
      },
      {
        question: "Does it run or verify the converted code?",
        answer:
          "No. Always compile and run unit tests in your own environment before using converted code in production.",
      },
      {
        question: "Will the output include markdown code fences?",
        answer:
          "The system prompt asks the model to return only the converted code with no markdown fences or extra explanation.",
      },
    ],
    ctaLabel: "Open Code Converter",
    relatedSlugs: [
      "ai-career-roadmap",
      "ai-mock-interview",
      "ai-text-summarizer",
    ],
  },
  {
    slug: "ai-career-roadmap",
    path: "/ai-career-roadmap",
    workspacePath: "/generate-roadmap",
    requiresAuth: true,
    name: "AI Career Roadmap Generator",
    shortName: "Career Roadmap",
    metaTitle: "AI Career Roadmap Generator – Plan a Six-Month Goal",
    metaDescription:
      "Turn a career or learning goal into a structured six-month roadmap with phases, milestones, resources, and measurable outcomes.",
    h1: "AI Career Roadmap Generator",
    tagline:
      "Describe what you want to achieve in the next six months and get a phased roadmap with milestones and measurable outcomes.",
    overview:
      "Big technical and career goals are easier to act on when broken into concrete phases. Xrecap's AI Career Roadmap Generator turns your six-month goal description into an organized plan with weekly or monthly milestones, suggested resource types, and clear checkpoints you can download or copy.",
    applicationCategory: "EducationalApplication",
    features: [
      "Goal-based six-month planning prompt",
      "Phased weekly and monthly milestone structure",
      "Includes suggested resources and measurable outcomes",
      "Download Roadmap (.txt) and Copy Roadmap buttons",
    ],
    howItWorks: [
      {
        title: "Open the roadmap workspace",
        description:
          "Sign in to access the protected planner at /generate-roadmap.",
      },
      {
        title: "Describe your 6-month goal",
        description:
          "Share your target role, current skill level, and how many hours per week you can dedicate.",
      },
      {
        title: "Generate the phased plan",
        description:
          "Click Generate Roadmap to build a six-month learning and execution plan via Groq AI.",
      },
      {
        title: "Download and adapt",
        description:
          "Export the roadmap as a plain-text file (roadmap.txt) or copy it into your note-taking app, then adjust pacing to fit your schedule.",
      },
    ],
    useCases: [
      "Mapping a six-month study plan for Java, Spring Boot, or full-stack web development.",
      "Structuring technical interview and data structures preparation before campus or job applications.",
      "Breaking a cloud computing or certification target into weekly study blocks.",
      "Planning a career transition with clear milestone checkpoints.",
    ],
    examples: [
      {
        input: "Goal: Become ready for junior Java backend interviews in 6 months studying 10 hrs/week",
        output:
          "Month-by-month phases covering core Java, SQL, Spring Boot REST APIs, testing, sample projects, and mock interview practice.",
      },
    ],
    limitations: [
      "Generated roadmaps are general starting guides, not individualized career counseling or guaranteed job-placement plans.",
      "Always verify specific external links, course availability, or certification exam versions independently.",
      "Requires authentication to open /generate-roadmap.",
    ],
    faqs: [
      {
        question: "Can I save the generated roadmap?",
        answer:
          "Yes. You can download it as roadmap.txt or copy the entire output to your clipboard.",
      },
      {
        question: "What details should I include in my prompt?",
        answer:
          "Include your starting experience level, target role or skill, weekly time budget, and any deadlines or areas you want to prioritize.",
      },
      {
        question: "Does Xrecap track my progress over six months?",
        answer:
          "No. Progress tracking is not stored in Xrecap; download the roadmap text and track tasks in your own planner or calendar.",
      },
    ],
    ctaLabel: "Open Roadmap Generator",
    relatedSlugs: [
      "ai-mock-interview",
      "ai-code-converter",
      "ai-cover-letter-generator",
    ],
  },
  {
    slug: "ai-text-improver",
    path: "/ai-text-improver",
    workspacePath: "/improve-text",
    requiresAuth: true,
    name: "AI Text Improver",
    shortName: "Text Improver",
    metaTitle: "AI Text Improver – Refine Grammar, Clarity, and Tone",
    metaDescription:
      "Polish grammar, clarity, tone, and wording while keeping your original meaning intact with Xrecap's AI Text Improver.",
    h1: "AI Text Improver",
    tagline:
      "Refine rough drafts for grammar, clarity, tone, and wording while preserving your original meaning.",
    overview:
      "When you already know what you want to say but want sharper phrasing, Xrecap's AI Text Improver rewrites your draft cleanly. It focuses on grammar, readability, and professional tone without adding unnecessary fluff or changing your core message.",
    applicationCategory: "ProductivityApplication",
    features: [
      "Dedicated input and improved-text editing areas",
      "Focuses on grammar, clarity, tone, and wording",
      "Preserves original meaning and intent",
      "One-click Copy to Clipboard button",
    ],
    howItWorks: [
      {
        title: "Open the protected workspace",
        description:
          "Sign in and go to /improve-text from the Xrecap dashboard.",
      },
      {
        title: "Paste your draft text",
        description:
          "Enter a paragraph, documentation section, cover letter snippet, or message you want refined.",
      },
      {
        title: "Click Improve",
        description:
          "The text is processed through Xrecap's Groq API endpoint with instructions to return only the improved version.",
      },
      {
        title: "Compare and copy",
        description:
          "Double-check that specialized terms and facts remain accurate, then copy the refined text.",
      },
    ],
    useCases: [
      "Cleaning up rough technical documentation or pull request descriptions.",
      "Polishing cover letters, LinkedIn summaries, or project README paragraphs.",
      "Making informal notes clearer and more professional before sharing.",
      "Reviewing phrasing for clarity as a non-native English writer.",
    ],
    examples: [
      {
        input: "I worked on backend API and fixed some bugs that made app slow when many users login.",
        output:
          "I maintained the backend API and resolved performance bottlenecks that slowed the application during high login traffic.",
      },
    ],
    limitations: [
      "Does not fact-check underlying claims or verify technical accuracy—it only improves expression.",
      "Carefully review legal, compliance, or exact quoted text to ensure subtle wording changes do not alter obligations.",
      "Requires authentication to open /improve-text.",
    ],
    faqs: [
      {
        question: "Will the tool change the meaning of my writing?",
        answer:
          "It is prompted to preserve your original meaning while refining grammar, clarity, tone, and wording. Still review the output before sending or publishing.",
      },
      {
        question: "How is Text Improver different from Text Summarizer?",
        answer:
          "Text Summarizer shortens long passages to key points, whereas Text Improver keeps your message intact and polishes how it is written.",
      },
      {
        question: "Do I need to sign in to use it?",
        answer:
          "Yes, /improve-text is behind authentication in the Xrecap workspace.",
      },
    ],
    ctaLabel: "Open Text Improver",
    relatedSlugs: [
      "ai-text-summarizer",
      "ai-email-writer",
      "ai-cover-letter-generator",
    ],
  },
];

export const TOOL_BY_SLUG = Object.fromEntries(
  AI_TOOLS.map((tool) => [tool.slug, tool])
);

export function getRelatedTools(slugs = []) {
  return slugs.map((slug) => TOOL_BY_SLUG[slug]).filter(Boolean);
}
