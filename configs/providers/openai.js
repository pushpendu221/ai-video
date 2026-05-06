// configs/providers/openai.js
import axios from "axios";

export async function generateWithOpenAI(
  prompt,
  retries = 3,
  timeoutMs = 30000,
) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        timeout: timeoutMs,
      },
    );

    const text = response.data?.choices?.[0]?.message?.content || "";

    if (!text.trim().startsWith("{")) {
      throw new Error("OpenAI returned invalid JSON");
    }

    return text;
  } catch (err) {
    const status = err.response?.status;

    if (status === 429 && retries > 0) {
      await sleep(1000 * Math.pow(2, 3 - retries)); // exponential backoff
      return generateWithOpenAI(prompt, retries - 1, timeoutMs);
    }

    if (err.code === "ECONNABORTED") {
      throw new Error("OpenAI timeout");
    }

    throw err;
  }
}
