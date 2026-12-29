"use client";

import React, { useState, useEffect } from "react";
import { askGroq } from "@/lib/groq-client";
import { ClipboardCopy } from "lucide-react";
import ToolPageShell from "@/components/tool-page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const CoverLetterGenerator = () => {
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [dots, setDots] = useState("");

  // Animate dots while loading
  useEffect(() => {
    if (!loading) {
      setDots("");
      return;
    }

    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);

    return () => clearInterval(interval);
  }, [loading]);

  async function generateAns(e) {
    e.preventDefault();

    if (!companyName.trim() || !jobTitle.trim() || !jobDescription.trim()) return;

    setLoading(true);
    setCoverLetter(""); // clear any previous result

    console.log("📝 About to POST, text state:", JSON.stringify(jobDescription));

    try {
      const text = await askGroq({
        system:
          "You write compelling professional cover letters. Return only the cover letter.",
        prompt: `Write a cover letter for ${jobTitle} at ${companyName}.\n\nJob description:\n${jobDescription}`,
      });
      setCoverLetter(text);
    } catch (err) {
      console.error("🛑 Error generating answer:", err);
      setCoverLetter("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ToolPageShell title="Cover Letter Generator" description="Turn a job title and description into a compelling professional cover letter.">
      <div className="flex flex-col items-center p-2 sm:p-6">
      <div className="w-full max-w-lg mt-10">
        <h1 className="text-3xl font-bold text-center mb-6">
          AI Cover Letter Generator
        </h1>
        <form onSubmit={generateAns} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Company Name
            </label>
            <Input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Enter company name"
              className="mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Job Title
            </label>
            <Input
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="Enter job title"
              className="mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Enter job description"
              className="mt-1 h-[150px] w-full p-5"
            />
          </div>
          <Button type="submit" className="w-full">
            Generate Cover Letter
          </Button>
        </form>

        {/* Output */}
        {(loading || coverLetter) && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-2">
              Generated Cover Letter:
            </h2>
            <Textarea
              value={loading ? `Loading${dots}` : coverLetter}
              readOnly
              className="w-full"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => navigator.clipboard.writeText(coverLetter)}
              disabled={!coverLetter || loading}
              className="mt-3"
            >
              <ClipboardCopy className="h-4 w-4" /> Copy Cover Letter
            </Button>
          </div>
        )}
      </div>
    </div>
    </ToolPageShell>
  );
};

export default CoverLetterGenerator;
