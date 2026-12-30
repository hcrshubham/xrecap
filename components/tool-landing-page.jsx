import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import JsonLd from "@/components/json-ld";
import { getRelatedTools } from "@/data/aiTools";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getToolSchema,
} from "@/lib/seo";

export default function ToolLandingPage({ tool, children }) {
  const relatedTools = getRelatedTools(tool.relatedSlugs);

  return (
    <div className="ai-page ai-grid min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <JsonLd
        data={getToolSchema({
          name: tool.name,
          description: tool.metaDescription,
          path: tool.path,
          applicationCategory: tool.applicationCategory,
          featureList: tool.features,
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: tool.name, path: tool.path },
        ])}
      />
      <JsonLd data={getFaqSchema(tool.faqs)} />

      <div className="mx-auto max-w-5xl space-y-14">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-slate-200">{tool.name}</li>
          </ol>
        </nav>

        <section className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
            Xrecap AI Tool
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {tool.h1}
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-300">
            {tool.tagline}
          </p>
          <p className="max-w-3xl text-sm leading-7 text-slate-400 sm:text-base">
            {tool.overview}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link href={tool.workspacePath}>
              <Button size="lg">
                {tool.requiresAuth && (
                  <Lock className="mr-2 h-4 w-4" aria-hidden="true" />
                )}
                {tool.ctaLabel}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="border-white/15 text-slate-200 hover:bg-white/10"
              >
                About Xrecap
              </Button>
            </Link>
          </div>
          {tool.requiresAuth && (
            <p className="text-xs text-slate-400">
              Requires signing in to access the protected interactive workspace (
              <span className="font-mono text-slate-300">
                {tool.workspacePath}
              </span>
              ).
            </p>
          )}
        </section>

        {children ? <section>{children}</section> : null}

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Key Capabilities
          </h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {tool.features.map((feature) => (
              <li
                key={feature}
                className="ai-glass flex items-start gap-3 rounded-xl border border-white/10 p-4 text-sm text-slate-300"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-violet-300"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            How It Works
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {tool.howItWorks.map((step, index) => (
              <Card
                key={step.title}
                className="ai-glass border border-white/10"
              >
                <CardHeader className="pb-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                    Step {index + 1}
                  </p>
                  <CardTitle className="text-lg text-white">
                    {step.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-slate-400">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">
              Practical Use Cases
            </h2>
            <ul className="space-y-3 text-sm leading-6 text-slate-300">
              {tool.useCases.map((useCase) => (
                <li key={useCase} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300"
                    aria-hidden="true"
                  />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">
              Current Limitations
            </h2>
            <ul className="space-y-3 text-sm leading-6 text-slate-300">
              {tool.limitations.map((limitation) => (
                <li key={limitation} className="flex items-start gap-2.5">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                    aria-hidden="true"
                  />
                  <span>{limitation}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Example Workflows
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {tool.examples.map((example) => (
              <Card
                key={example.input}
                className="ai-glass border border-white/10"
              >
                <CardContent className="space-y-3 pt-6 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                      Input
                    </p>
                    <p className="mt-1 leading-6 text-slate-200">
                      {example.input}
                    </p>
                  </div>
                  <div className="border-t border-white/10 pt-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                      Expected Output
                    </p>
                    <p className="mt-1 leading-6 text-slate-400">
                      {example.output}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {tool.faqs.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {tool.faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left text-white">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-300">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        )}

        {relatedTools.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Related Xrecap Tools
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedTools.map((related) => (
                <Link
                  key={related.slug}
                  href={related.path}
                  className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <Card className="ai-glass h-full border border-white/10 transition-colors group-hover:border-violet-400/35">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base text-white">
                        {related.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm leading-6 text-slate-400">
                        {related.tagline}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-violet-300 group-hover:text-violet-200">
                        Explore tool
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="ai-glass rounded-3xl border border-white/10 p-8 text-center">
          <h2 className="text-2xl font-bold text-white">
            Ready to try {tool.name}?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            {tool.requiresAuth
              ? "Sign in to access this tool inside the Xrecap workspace."
              : "Launch the browser-based session now—no extra installation required."}
          </p>
          <div className="mt-6">
            <Link href={tool.workspacePath}>
              <Button size="lg">
                {tool.ctaLabel}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
