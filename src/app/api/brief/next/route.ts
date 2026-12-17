import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import {
  BRIEF_MODEL,
  MAX_QUESTIONS,
  isSector,
  nextQuestionPrompt,
  parseTranscript,
  toClaudeMessages,
} from "@/lib/brief/config";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const sector = body?.sector;
  const transcript = parseTranscript(body?.transcript);

  if (!isSector(sector) || !transcript || transcript.length === 0 || transcript.at(-1)?.role !== "user") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const asked = transcript.filter((m) => m.role === "assistant").length;
  if (asked >= MAX_QUESTIONS) return NextResponse.json({ done: true });

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ done: true });
  }

  try {
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const res = await anthropic.messages.create({
      model: BRIEF_MODEL,
      max_tokens: 200,
      system: nextQuestionPrompt(sector, asked),
      messages: toClaudeMessages(sector, transcript),
    });
    const text = res.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();

    if (!text || text === "DONE" || text.startsWith("DONE")) return NextResponse.json({ done: true });
    return NextResponse.json({ done: false, question: text });
  } catch (err) {
    console.error("brief/next failed", err);
    return NextResponse.json({ done: true });
  }
}
