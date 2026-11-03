import { STUDIO_KNOWLEDGE } from "./chatbotKnowledge";

export type ChatMessage = {
  role: "user" | "model" | "assistant";
  text: string;
};

export async function askGemini(history: ChatMessage[], newMessage: string): Promise<string> {
  const apiKey =
    import.meta.env.VITE_GEMINI_API_KEY ||
    import.meta.env.GEMINI_API_KEY ||
    "";

  if (!apiKey) {
    return "Our concierge is currently offline. Please reach out to us directly on Instagram @abel_look or via email at Abellook2022@gmail.com.";
  }

  // Format messages into Google Gemini API format
  const formattedContents = [
    {
      role: "user",
      parts: [
        {
          text: `[SYSTEM INSTRUCTION & KNOWLEDGE BASE]\n${STUDIO_KNOWLEDGE}\n\nFORMATTING REQUIREMENT: Format responses with a neat title, proper double newlines between paragraphs, and clean indented bullet points. Do not cram sentences together. Keep answers refined, readable, and structured.`,
        },
      ],
    },
    {
      role: "model",
      parts: [
        {
          text: "Understood. I will structure every response with clean titles, well-spaced paragraphs, elegant bullets, and zero cramped text, keeping with Abel Look's luxury editorial standards.",
        },
      ],
    },
    ...history.slice(-6).map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.text }],
    })),
    {
      role: "user",
      parts: [{ text: newMessage }],
    },
  ];

  // Supported active models for this API key: gemini-3.5-flash-lite, gemini-3.5-flash, gemini-3.1-flash-lite
  const models = [
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
    "gemini-3.1-flash-lite",
  ];

  for (const model of models) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: formattedContents,
            generationConfig: {
              temperature: 0.5,
              maxOutputTokens: 450,
            },
          }),
        }
      );

      if (!response.ok) {
        continue;
      }

      const data = await response.json();
      const candidate = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (candidate) {
        return candidate.trim();
      }
    } catch {
      // Continue to next model fallback
    }
  }

  return "I apologize, but I am unable to connect at this instant. Please feel free to message us on Instagram @abel_look or call +1 (587) 719-3435.";
}
