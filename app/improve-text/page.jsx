"use client";

import React, { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ClipboardCopy } from "lucide-react";
import Image from "next/image";

const InterviewPage = () => {
  const [text, setText] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard
      .writeText(code)
      .then(() => {
        alert("Improved Query copied to clipboard!");
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    setCode("");

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/ai/text`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      const text1 = data.candidates?.[0]?.content?.parts?.[0]?.text;
      setCode(text1 || "No answer returned.");
    } catch (err) {
      console.error("🛑 Error generating answer:", err);
      setCode("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 md:py-16">
      <div className="w-full max-w-2xl space-y-8">
        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="border p-4 rounded shadow-md flex flex-col gap-4"
        >
          <p className="text-white text-center text-xl">Input your response here</p>
          <Textarea
            className="w-full min-h-[280px] h-[280px] resize-y p-3 rounded border border-input bg-transparent text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
            onChange={(e) => setText(e.target.value)}
            value={text}
            placeholder="Input your query"
            name="text"
          />
          <button
            type="submit"
            className="w-full sm:w-1/2 m-auto bg-blue-600 text-white py-2 rounded"
          >
            Improve
          </button>
        </form>

        {/* Output Section */}
        <div className="border p-4 rounded shadow-md flex flex-col gap-4 relative">
          <p className="text-white text-center text-xl">Your Improved Text Goes Here</p>

          <div className="relative w-full min-h-[280px]">
            <Textarea
              className="w-full min-h-[280px] h-[280px] resize-y p-3 rounded border border-input bg-transparent text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              name="text"
              value={code}
              readOnly
            />

            {loading && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Image
                  src="/images/Logo.png"
                  alt="logo"
                  className="h-16 w-16 animate-[spin_3s_linear_infinite]" //invert
                  width={200}
                  height={60}
                />
              </div>
            )}
          </div>

          <Button
            className="px-6 flex items-center gap-2"
            onClick={copyToClipboard}
            disabled={!code || loading}
          >
            <ClipboardCopy className="w-5 h-5" /> Copy to Clipboard
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InterviewPage;
