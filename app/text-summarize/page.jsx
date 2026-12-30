"use client";

import React, { useState, useEffect } from "react";
import { Bot, ClipboardCopy, Send, Sparkles, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { askGroq } from "@/lib/groq-client";
import ToolPageShell from "@/components/tool-page-shell";

function App() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const generateAns = async (e) => {
    e.preventDefault();
    console.log("📝 About to POST, text state:", JSON.stringify(text));

    if (!text.trim()) {
      console.warn("No text to send!");
      return;
    }

    setLoading(true);
    setSummary("");

    try {
      const summaryText = await askGroq({
        system:
          "Summarize the supplied text concisely while preserving the main ideas and important details.",
        prompt: text,
      });
      setSummary(summaryText);
    } catch (err) {
      console.error("🛑 Error generating answer:", err);
      setSummary("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolPageShell title="AI Text Summarizer" description="Condense long content into clear summaries while keeping the important ideas.">
      <div className="m-auto w-full">
      <div className="m-auto py-8">
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-center mb-4">
            <Bot className="w-12 h-12 text-primary animate-bounce" />
            </div>
          <h2 className="text-4xl font-bold text-primary mb-2">
            AI Text Summarizer
          </h2>
          <p className="text-muted-foreground">
            Transform long text into concise summaries with AI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Card: Input */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Type className="w-5 h-5" />
                Your Text
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="h-[calc(100vh-400px)] min-h-[300px] resize-none"
                placeholder="Paste your text here..."
                required
              />
              <Button
                className="mt-4 w-full"
                onClick={generateAns}
                disabled={!text.trim() || loading}
              >
                {loading ? "Summarizing..." : "Summarize"}
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          {/* Right Card: Summary */}
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Summary
              </CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => navigator.clipboard.writeText(summary)}
                disabled={!summary || loading}
              >
                <ClipboardCopy className="h-4 w-4" /> Copy
              </Button>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center h-[calc(100vh-400px)] min-h-[300px]">
                  <Image
                    src="/images/Logo.png"
                    alt="logo"
                    className="h-16 w-16 animate-[spin_3s_linear_infinite]" //invert
                    width={200}
                    height={60}
                  />
                </div>
              ) : summary ? (
                <div className="text-card-foreground leading-relaxed animate-typing h-[calc(100vh-400px)] min-h-[300px] overflow-auto">
                  {summary}
                </div>
              ) : (
                <div className="flex items-center justify-center h-[calc(100vh-400px)] min-h-[300px] text-muted-foreground border-2 border-dashed rounded-lg">
                  <p>Your summary will appear here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
    </ToolPageShell>
  );
}

export default App;
