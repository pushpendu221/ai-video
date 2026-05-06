// configs/providers/gemini.js
import { GoogleGenAI } from "@google/genai";

export async function generateWithGemini(
  prompt,
  retries = 3,
  timeoutMs = 30000,
) {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const withTimeout = (promise) =>
    Promise.race([
      promise,
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Gemini timeout")), timeoutMs),
      ),
    ]);

  try {
    const response = await withTimeout(
      ai.models.generateContentStream({
        model: "gemma-4-31b-it",
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
      }),
    );

    let fullText = "";
    for await (const chunk of response) {
      if (chunk.text) fullText += chunk.text;
    }

    if (!fullText.trim().startsWith("{")) {
      throw new Error("Gemini returned invalid JSON");
    }

    return fullText;
  } catch (err) {
    if (err.status === 429 && retries > 0) {
      await sleep(2000);
      return generateWithGemini(prompt, retries - 1, timeoutMs);
    }

    throw err;
  }
}
