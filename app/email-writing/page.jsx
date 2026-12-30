"use client";

import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ClipboardCopy } from "lucide-react";
import { askGroq } from "@/lib/groq-client";
import ToolPageShell from "@/components/tool-page-shell";

const EmailWriter = () => {
  const [recipientName, setRecipientName] = useState("");
  const [subject, setSubject] = useState("");
  const [emailContent, setEmailContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [dots, setDots] = useState("");
  const [error, setError] = useState("");
  const outputRef = useRef(null);

  // Animate "Loading..."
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

  // Scroll to output on generation
  useEffect(() => {
    if ((emailContent || loading) && outputRef.current) {
      outputRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [emailContent, loading]);

  const generateAns = async (e) => {
    e.preventDefault();
    setError("");

    if (!recipientName.trim() || !subject.trim()) {
      setError("Please fill out both Recipient Name and Subject.");
      return;
    }

    setLoading(true);
    setEmailContent("");

    try {
      const text = await askGroq({
        system:
          "You write polished professional emails. Return only the email content.",
        prompt: `Write a professional email to ${recipientName} with the subject "${subject}".`,
      });
      setEmailContent(text);
    } catch (err) {
      console.error("🛑 Error generating answer:", err);
      setEmailContent("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolPageShell title="AI Email Writer" description="Create polished, professional emails from a recipient and subject.">
      <div className="flex flex-col items-center justify-start p-2 sm:p-6">
      <div className="w-full max-w-lg space-y-6 mt-10">
        <h2 className="text-3xl font-bold text-center">AI Email Writer</h2>

        <form onSubmit={generateAns} className="space-y-4">
          {error && (
            <div className="text-red-500 text-sm font-medium border border-red-500 p-2 rounded">
              {error}
              </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-300">
              Recipient Name
            </label>
            <Input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Recipient Name"
              className="mt-1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300">
              Subject
            </label>
            <Input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Email Subject"
              className="mt-1"
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Generating..." : "Generate Email"}
          </Button>
        </form>

        {/* Output Section with reserved space to avoid shift */}
        <div ref={outputRef} className="min-h-[300px] mt-8">
          {(loading || emailContent) && (
            <>
              <h2 className="text-xl font-semibold mb-2">Generated Email:</h2>
              <Textarea
                value={loading ? `Loading${dots}` : emailContent}
                readOnly
                className="w-full min-h-[280px] resize-y p-3 rounded border border-input bg-transparent text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => navigator.clipboard.writeText(emailContent)}
                disabled={!emailContent || loading}
                className="mt-3"
              >
                <ClipboardCopy className="h-4 w-4" /> Copy Email
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
    </ToolPageShell>
  );
};

export default EmailWriter;
