import { NextRequest, NextResponse } from "next/server";
import {
  MAX_QUESTIONS,
  isSector,
  nextQuestionPrompt,
  parseTranscript,
  toClaudeMessages,
} from "@/lib/brief/config";
import { askClaude } from "@/lib/brief/claude";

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

  const text = await askClaude(nextQuestionPrompt(sector, asked), toClaudeMessages(sector, transcript), 4000);

  if (!text || text.startsWith("DONE")) return NextResponse.json({ done: true });
  return NextResponse.json({ done: false, question: text });
}
