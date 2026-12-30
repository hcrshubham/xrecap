"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { askGroq } from "@/lib/groq-client";
import ToolPageShell from "@/components/tool-page-shell";

const AccurateResponse = () => {
  const [text, setText] = useState("");
  const [res, setRes] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateAns(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    setRes("");
    try {
      const result = await askGroq({
        system:
          "Give the most accurate, complete, and well-structured answer to the user's query.",
        prompt: text,
      });
      setRes(result);
    } catch (error) {
      setRes(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  function copyToClipboard() {
    navigator.clipboard.writeText(res);
  }

  return (
    <ToolPageShell title="Accurate Response" description="Get a complete, structured answer for any query from Groq.">
      <div className="mx-auto w-full max-w-4xl space-y-6">
      <h2 className="text-center font-bold text-3xl">
        Get the Most Accurate Groq Response
      </h2>
      <form onSubmit={generateAns} className="space-y-4">
        <Textarea
          placeholder="Input your query here"
          className="w-full min-h-[180px]"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button type="submit" disabled={loading || !text.trim()} className="w-full">
          {loading ? "Generating..." : "Generate Accurate Response"}
        </Button>
      </form>
      {(res || loading) && (
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Groq Response</h2>
          <Textarea
            readOnly
            value={loading ? "Generating..." : res}
            className="w-full min-h-[320px]"
          />
          <Button onClick={copyToClipboard} disabled={!res || loading}>
            Copy Response
          </Button>
          </div>
      )}
    </div>
    </ToolPageShell>
  );
};

export default AccurateResponse;
