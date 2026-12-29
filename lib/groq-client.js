export async function askGroq({ prompt, system }) {
  const response = await fetch("/api/groq", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, system }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || `Groq request failed (${response.status})`);
  }
  return data.text;
}
