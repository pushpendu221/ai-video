import { generateAIContent } from "@/configs/aiModel";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { prompt, provider } = await req.json();
    console.log(prompt);
    const result = await generateAIContent(prompt, {
      provider,
    });
    // console.log(result);
    return NextResponse.json({ success: true, data: JSON.parse(result) });
  } catch (err) {
    console.error(err); // 👈 IMPORTANT for debugging

    return NextResponse.json(
      { success: false, error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
