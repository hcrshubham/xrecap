"use client"

import React from 'react';
import { useState } from 'react';
import SpinnerLoad from '@/components/SpinnerLoad';
import { askGroq } from "@/lib/groq-client";
import { ClipboardCopy } from "lucide-react";
import ToolPageShell from "@/components/tool-page-shell";

const GenAI = () => {
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [loader, setLoader] = useState(false);
    const [displayQuiz, setDisplayquiz] = useState(false);
    const [hide, setHidden] = useState("");


const  generateAns=async()=> {
    setLoader(true);
    setAnswer("loading");
    console.log("📝 About to POST, text state:", JSON.stringify(question));

    if (!question.trim()) {
      console.warn("No text to send!");
      return;
    }
    // var res1='';
    try {
      const text = await askGroq({
        system:
          "Create a practical six-month roadmap with clear phases, weekly/monthly milestones, resources, and measurable outcomes.",
        prompt: question,
      });
      setAnswer(text);
    } catch (err) {
      console.error("🛑 Error generating answer:", err);
      setAnswer("Error: " + err.message);
    }

    
    // Simulate delay for modern feel and UX
    setTimeout(() => {
     
      setLoader(false);
      setDisplayquiz(true);
      setHidden("hidden");
    }, 3000);
  }




    const downloadQuiz = () => {
        const element = document.createElement("a");
        const file = new Blob([answer], { type: "text/plain" });
        element.href = URL.createObjectURL(file);
        element.download = "roadmap.txt"; // You can use .docx for Word document
        document.body.appendChild(element); 
        element.click();
        document.body.removeChild(element); 
    };

    return (
        <>
            <ToolPageShell title="AI Roadmap Generator" description="Build a practical six-month plan with milestones and measurable outcomes.">
            <div className='min-w-full'>
                {loader ? (
                    <div>
                        <SpinnerLoad />
                    </div>
                ) : (
                    <div className={`w-full bg-black h-screen flex flex-col items-center gap-4 ${hide}`}>
                        <h2 className='text-white tracking-wider text-5xl font-sans font-bold mt-56'>DISCUSS ABOUT YOUR GOAL</h2>
                        <p>Discuss what you want to achieve in next 6 months </p>
                        <p></p>
                        <textarea
                            className='w-4/5 bg-transparent p-6 border-2 border-white text-white'
                            value={question}
                            placeholder='discuss here what you want to achieve in 6 months'
                            onChange={(e) => { setQuestion(e.target.value) }}
                            cols="30"
                            rows="10"
                        ></textarea>
                        <button
                            className='rounded-md w-1/3 my-0 mx-auto p-4 bg-sky-400 text-white'
                            onClick={generateAns}
                        >
                            Generate Roadmap
                        </button>
                    </div>
                )}

                <div className=' w-full md:min-w-full flex items-center justify-self-center'>
                    {displayQuiz && (
                        <div className='w-full flex flex-col justify-center'>
                            <pre className='rounded-lg mt-10  text-lg text-lime-400'>{answer}</pre>
                            <div className="mt-4 flex flex-wrap justify-center gap-3">
                                <button
                                    className='px-4 py-2 bg-green-600 text-white rounded-md'
                                    onClick={downloadQuiz}
                                >
                                    Download Roadmap
                                </button>
                                <button
                                    className='inline-flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-md'
                                    onClick={() => navigator.clipboard.writeText(answer)}
                                >
                                    <ClipboardCopy className="h-4 w-4" /> Copy Roadmap
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            </ToolPageShell>
        </>
    );
};

export default GenAI;


