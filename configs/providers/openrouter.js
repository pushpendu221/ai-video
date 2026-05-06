// configs/providers/openrouter.js
import axios from "axios";

export async function generateWithOpenRouter(
  prompt,
  retries = 3,
  timeoutMs = 30000,
) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "baidu/cobuddy:free", // ✅ free model
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000", // required
          "X-Title": "AI Video Generator", // optional
        },
        timeout: timeoutMs,
      },
    );

    const text = response.data?.choices?.[0]?.message?.content || "";
    console.log("OpenRouter response:", text);
    if (!text) {
      throw new Error("Empty response from OpenRouter");
    }

    return text;
  } catch (err) {
    const status = err.response?.status;

    if (status === 429 && retries > 0) {
      await sleep(1000 * Math.pow(2, 3 - retries));
      return generateWithOpenRouter(prompt, retries - 1, timeoutMs);
    }

    throw err;
  }
}
