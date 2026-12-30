
"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Mic, MicOff, Brain, Wand2, Sparkles, Copy, Check } from "lucide-react";
import { askGroq } from "@/lib/groq-client";

async function fetchAIResponse(promptContent) {
  try {
    return await askGroq({
      system:
        "You are an experienced technical interviewer conducting a mock interview. Ask one question at a time, wait for the user's spoken response, and then proceed to the next question. Keep the tone professional and concise.",
      prompt: promptContent,
    });
  } catch (error) {
    console.error("Error fetching AI response:", error);
    return "Sorry, I encountered an error. Please try again.";
  }
}

function AIAssistantAnimation({ isListening, isSpeaking }) {
  return (
    <div className="relative w-1/4">
      <div
        className={
          `absolute inset-0 bg-gradient-to-b from-cyan-500 to-purple-600 blur-xl opacity-20 ` +
          `${isListening || isSpeaking ? "scale-110" : "scale-100"} transition-transform duration-500`
        }
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full h-full">
          <div className="w-full h-full border-4 border-cyan-400 bg-gray-800 flex items-center justify-center">
            <Image
              src="/images/AI_Interviewer.png"
              alt="AI mock interviewer visual assistant"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover rounded-lg"
            />
          </div>
          <div className="absolute inset-0 border-4 border-purple-500" />
          <div className="absolute inset-0 border-4 border-cyan-400" />
          <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400 to-purple-500 blur-xl opacity-20" />
        </div>
      </div>

      {(isListening || isSpeaking) && (
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-1 bg-gradient-to-t from-cyan-400 to-purple-500 rounded-full animate-sound-wave"
              style={{
                height: `${Math.random() * 24 + 8}px`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: "system",
      text: "Initializing interview session...",
    },
  ]);
  const [recognition, setRecognition] = useState(null);
  const [interviewActive, setInterviewActive] = useState(true);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const containerRef = useRef(null);

  // Initialize speech recognition on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const newRecognition = new SpeechRecognition();
        newRecognition.continuous = true;
        newRecognition.interimResults = false;
        newRecognition.lang = "en-US";

        newRecognition.onresult = (event) => {
          for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
              const transcript = event.results[i][0].transcript.trim();
              handleUserTranscript(transcript);
            }
          }
        };

        newRecognition.onerror = (event) => {
          console.error("Speech recognition error:", event.error);
          setIsListening(false);
        };

        setRecognition(newRecognition);
      }
    }
  }, []);

  // Auto‐scroll chat container to bottom when messages change
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  // On initial load, fetch the first interview question
  useEffect(() => {
    if (messages.length === 1 && interviewActive) {
      askNextQuestion("Let's begin the mock interview. Please ask the first question.");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages, interviewActive]);

  // Toggle speech recognition on/off
  const toggleListening = () => {
    if (!recognition || !interviewActive) return;
    if (!isListening) {
      try {
        recognition.start();
        setIsListening(true);
      } catch (e) {
        console.warn("Recognition start error:", e);
      }
    } else {
      recognition.stop();
      setIsListening(false);
    }
  };


  const handleUserTranscript = async (transcript) => {
    if (!interviewActive) return;

    // Show user text in chat
    setMessages((prev) => [...prev, { type: "user", text: transcript }]);

    // Stop listening while we fetch & speak
    recognition.stop();
    setIsListening(false);

    // Fetch the AI’s next question/response
    const aiReply = await fetchAIResponse(transcript);

 
    setMessages((prev) => [...prev, { type: "system", text: aiReply }]);

    // Speak the AI’s reply
    speak(aiReply);
  };

  // Use Web Speech API to speak text
  const speak = (text) => {
    setIsSpeaking(true);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => {
      setIsSpeaking(false);
      // Once done speaking, resume listening if interview is still active
      if (interviewActive && recognition) {
        try {
          recognition.start();
          setIsListening(true);
        } catch (e) {
          console.warn("Recognition restart error:", e);
        }
      }
    };
    // Ensure recognition is stopped before we speak
    if (recognition && isListening) {
      recognition.stop();
      setIsListening(false);
    }
    window.speechSynthesis.speak(utterance);
  };

  // Fetch “next question” when there’s no direct user prompt (e.g., on start)
  const askNextQuestion = async (prompt) => {
    const aiReply = await fetchAIResponse(prompt);
    setMessages((prev) => [...prev, { type: "system", text: aiReply }]);
    speak(aiReply);
  };

  // End the interview session
  const endInterview = () => {
    setInterviewActive(false);
    if (recognition) {
      recognition.stop();
    }
    setIsListening(false);
    setMessages((prev) => [
      ...prev,
      { type: "system", text: "The interview has ended. Thank you for participating!" },
    ]);
  };

  return (
    <main className="ai-page ai-grid min-h-screen w-full px-4 pb-16 pt-28 text-white flex flex-col items-center">
      <div className="text-center relative top-5">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
          AI Mock Interview
        </h1>
        <p className="text-gray-400 mt-2">
          {interviewActive
            ? isListening
              ? "Listening..."
              : isSpeaking
              ? "Speaking..."
              : "Ready to continue"
            : "Interview concluded"}
        </p>
      </div>

      <div className="ai-glass mx-auto mt-5 w-full max-w-6xl rounded-3xl border border-white/10 py-8 px-4 flex flex-col md:flex-row justify-evenly gap-6 relative">
        <AIAssistantAnimation isListening={isListening} isSpeaking={isSpeaking} />

        <div className="bg-white/[0.035] border border-white/10 rounded-2xl shadow-xl w-full md:w-1/2 relative flex flex-col">
          <div ref={containerRef} className="h-80 overflow-y-auto p-2">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex items-start space-x-3 ${
                  msg.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.type === "system" && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
                    <Brain className="w-4 h-4 text-white" />
                  </div>
                )}
                <div
                  className={`rounded-lg p-4 max-w-[80%] ${
                    msg.type === "system" ? "bg-gray-700" : "bg-gradient-to-r from-cyan-500 to-purple-600"
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.type === "system" && (
                    <button
                      type="button"
                      title="Copy AI response"
                      onClick={() => {
                        navigator.clipboard.writeText(msg.text);
                        setCopiedIndex(idx);
                        setTimeout(() => setCopiedIndex(null), 1200);
                      }}
                      className="mt-3 inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white"
                    >
                      {copiedIndex === idx ? (
                        <><Check className="h-3 w-3" /> Copied</>
                      ) : (
                        <><Copy className="h-3 w-3" /> Copy response</>
                      )}
                    </button>
                  )}
                </div>
                {msg.type === "user" && (
                  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                    <Wand2 className="w-4 h-4 text-purple-400" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Controls: Listen button */}
          <div className="border-t border-white/10 p-4 bg-transparent">
            <div className="flex justify-center space-x-4">
              <button
                type="button"
                onClick={toggleListening}
                disabled={!interviewActive}
                aria-label={isListening ? "Stop listening" : "Start listening"}
                className={`p-4 rounded-full transition-all duration-300 ${
                  isListening
                    ? "bg-gradient-to-r from-red-500 to-pink-500 animate-pulse"
                    : "bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500"
                } ${!interviewActive ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {isListening ? (
                  <MicOff className="w-6 h-6 text-white" />
                ) : (
                  <Mic className="w-6 h-6 text-white" />
                )}
              </button>
              {isListening && (
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-purple-400 animate-spin" />
                  <span className="text-purple-400">Listening to you...</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={endInterview}
        className="mt-10 px-6 py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl shadow-lg shadow-violet-950/30 hover:from-violet-400 hover:to-fuchsia-400 transition-colors duration-300"
        disabled={!interviewActive}
      >
        End Interview
      </button>

      <div className="mt-10 text-gray-400 text-sm text-center w-4/5">
        <p>
          This AI Mock Interview is designed to help you practice your interview skills. The AI interviewer will ask questions via speech, and you can respond by speaking. Press the mic button to start or stop listening.
        </p>
        <p className="mt-2">
          <strong>Note:</strong> This is a mock interview system. Please do not share any personal or sensitive information.
        </p>
      </div>
    </main>
  );
}
