// configs/aiModel.js

import { generateWithGemini } from "./providers/gemini";
import { generateWithOpenAI } from "./providers/openai";
import { generateWithOpenRouter } from "./providers/openrouter";
export async function generateAIContent(
  prompt,
  {
    provider = "openai", // 👈 default
    retries = 3,
    timeoutMs = 30000,
  } = {},
) {
  switch (provider) {
    case "openai":
      return generateWithOpenAI(prompt, retries, timeoutMs);

    case "gemini":
      return generateWithGemini(prompt, retries, timeoutMs);
    case "openrouter":
      return generateWithOpenRouter(prompt, retries, timeoutMs);

    default:
      throw new Error(`Unsupported provider: ${provider}`);
  }
}
