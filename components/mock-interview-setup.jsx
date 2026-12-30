"use client";

import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function MockInterviewSetup() {
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push("/ai-mock-interview/interview");
  };

  return (
    <Card className="ai-glass mx-auto w-full max-w-lg rounded-2xl border border-white/10 p-6 shadow-xl">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-white">
          Launch a Mock Interview Session
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Optionally note your role details below and start the voice-based
          interview room.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="interview-name"
            className="block text-sm font-medium text-slate-300"
          >
            Your Name
          </label>
          <Input
            id="interview-name"
            type="text"
            placeholder="Enter your name"
            className="mt-1"
          />
        </div>
        <div>
          <label
            htmlFor="interview-skills"
            className="block text-sm font-medium text-slate-300"
          >
            Your Skills
          </label>
          <Input
            id="interview-skills"
            type="text"
            placeholder="e.g., Java, Spring Boot, React"
            className="mt-1"
          />
        </div>
        <div>
          <label
            htmlFor="interview-jd"
            className="block text-sm font-medium text-slate-300"
          >
            Job Description
          </label>
          <Input
            id="interview-jd"
            type="text"
            placeholder="Paste a short role summary"
            className="mt-1"
          />
        </div>
        <Button type="submit" className="w-full">
          Create Mock Interview
        </Button>
      </form>
    </Card>
  );
}
