import { NextResponse } from "next/server";

export async function POST(request) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GROQ_API_KEY is not set in .env.local" },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  const system =
    typeof body.system === "string" ? body.system.trim() : "You are a helpful AI assistant.";
  if (!prompt) {
    return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
  }

  const models = [
    "openai/gpt-oss-20b",
    "openai/gpt-oss-120b",
    "qwen/qwen3.8-27b",
  ];
  let data;
  let groqResponse;
  let lastError;

  for (const model of models) {
    groqResponse = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: system },
            { role: "user", content: prompt },
          ],
          temperature: 0.7,
          max_tokens: 4096,
        }),
      }
    );
    data = await groqResponse.json();
    if (groqResponse.ok) break;
    lastError =
      data?.error?.message ||
      `Groq API request failed (${groqResponse.status})`;
  }

  if (!groqResponse?.ok) {
    return NextResponse.json(
      { error: lastError || "Groq API request failed" },
      { status: groqResponse?.status || 502 }
    );
  }

  const text = data?.choices?.[0]?.message?.content;
  if (!text) {
    return NextResponse.json(
      { error: "Groq returned an empty response" },
      { status: 502 }
    );
  }
  return NextResponse.json({ text });
}
