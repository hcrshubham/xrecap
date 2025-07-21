"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ClipboardCopy } from "lucide-react";

const CodeConverter = () => {
  const [inputLanguage, setInputLanguage] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [outputLanguage, setOutputLanguage] = useState("");
  const [convertedCode, setConvertedCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingDots, setLoadingDots] = useState("");

  // Animate dots while loading
  useEffect(() => {
    if (!loading) {
      setLoadingDots("");
      return;
    }

    const interval = setInterval(() => {
      setLoadingDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500); // update every 500ms

    return () => clearInterval(interval);
  }, [loading]);

  const generateAns = async () => {
    if (!inputLanguage || !inputCode.trim() || !outputLanguage) return;

    setLoading(true);
    setConvertedCode("");

    try {
      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/ai/convert`,
        { inputLanguage, inputCode, outputLanguage },
        { headers: { "Content-Type": "application/json" } }
      );

      let resultText =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "         No answer returned.";
      resultText = resultText.substring(10, resultText.length - 3);
      setConvertedCode(resultText);
    } catch (err) {
      console.error(err);
      setConvertedCode("Error: " + (err.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard
      .writeText(convertedCode)
      .then(() => alert("Converted code copied!"))
      .catch((e) => console.error("Copy failed", e));
  };

  return (
    <div className="mt-20 mx-auto w-5/6 h-screen flex flex-col md:flex-row gap-10 md:gap-16">
      {/* INPUT */}
      <div className="w-11/12 md:w-2/5 flex flex-col items-center gap-6">
        <Select onValueChange={setInputLanguage}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Input Language" />
          </SelectTrigger>
          <SelectContent>
            {["C++", "Java", "Python", "C", "Javascript", "Rust"].map((lang) => (
              <SelectItem key={lang} value={lang}>
                {lang}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Textarea
          value={inputCode}
          onChange={(e) => setInputCode(e.target.value)}
          className="border border-pink-50 h-40 w-full"
          placeholder="Paste your source code here"
        />

        <Button
          className="px-10"
          onClick={generateAns}
          disabled={loading || !inputLanguage || !inputCode || !outputLanguage}
        >
          {loading ? "Converting..." : "Convert"}
        </Button>
      </div>

      <div className="hidden md:flex items-center text-2xl font-bold">
        TO
      </div>

      {/* OUTPUT */}
      <div className="w-11/12 md:w-2/5 flex flex-col items-center gap-6">
        <Select onValueChange={setOutputLanguage}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Output Language" />
          </SelectTrigger>
          <SelectContent>
            {["C++", "Java", "Python", "C", "Javascript", "Rust"].map((lang) => (
              <SelectItem key={lang} value={lang}>
                {lang}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Textarea
          className="border border-pink-50 h-40 w-full"
          placeholder={
            loading
              ? `Converted code will appear here${loadingDots}`
              : "Converted code will appear here"
          }
          value={convertedCode}
          readOnly
        />

        <Button
          className="px-6 flex items-center gap-2"
          onClick={copyToClipboard}
          disabled={!convertedCode}
        >
          <ClipboardCopy className="w-5 h-5" /> Copy
        </Button>
      </div>
    </div>
  );
};

export default CodeConverter;
