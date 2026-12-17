import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import {
  BRIEF_MODEL,
  isSector,
  parseTranscript,
  summaryPrompt,
  toClaudeMessages,
  type BriefMessage,
  type Sector,
} from "@/lib/brief/config";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function clean(v: unknown, max = 200) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

async function summarise(sector: Sector, transcript: BriefMessage[]) {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  try {
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const transcriptText = transcript
      .map((m) => `${m.role === "assistant" ? "Question" : "Visitor"}: ${m.content}`)
      .join("\n\n");
    const res = await anthropic.messages.create({
      model: BRIEF_MODEL,
      max_tokens: 700,
      system: summaryPrompt(sector),
      messages: [
        ...toClaudeMessages(sector, []),
        { role: "assistant", content: "Understood. Send the conversation." },
        { role: "user", content: `<conversation>\n${transcriptText}\n</conversation>` },
      ],
    });
    return res.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim() || null;
  } catch (err) {
    console.error("brief summary failed", err);
    return null;
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const sector = body?.sector;
  const transcript = parseTranscript(body?.transcript);
  const name = clean(body?.name);
  const email = clean(body?.email);
  const phone = clean(body?.phone, 40);
  const company = clean(body?.company);

  if (clean(body?.website)) return NextResponse.json({ success: true });

  if (!isSector(sector) || !transcript || transcript.length < 2 || !name || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please add your name and a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured");
    return NextResponse.json({ error: "Email is not configured" }, { status: 500 });
  }

  const summary = await summarise(sector, transcript);
  const label = sector === "marine" ? "Marine" : "Energy";

  const contactRows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "Not given"],
    [sector === "marine" ? "Company / vessel" : "Company", company || "Not given"],
  ];

  const html = `
<div style="font-family:Arial,sans-serif;font-size:14px;color:#0f1b2d;max-width:640px">
  <h2 style="margin:0 0 4px;color:#0b1b33">New ${label} brief from the website</h2>
  <p style="margin:0 0 18px;color:#4b5a6e">Reply to this email to answer ${esc(name)} directly.</p>
  <table style="border-collapse:collapse;margin-bottom:20px">
    ${contactRows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:4px 16px 4px 0;color:#8a6a35;font-size:12px;text-transform:uppercase;letter-spacing:.08em">${k}</td><td style="padding:4px 0">${esc(v)}</td></tr>`
      )
      .join("")}
  </table>
  ${
    summary
      ? `<h3 style="margin:0 0 8px;color:#0b1b33">Brief</h3><div style="white-space:pre-wrap;background:#f2f4f7;padding:14px 16px;border-left:3px solid #b08d57;margin-bottom:20px">${esc(summary)}</div>`
      : ""
  }
  <h3 style="margin:0 0 8px;color:#0b1b33">Full conversation</h3>
  ${transcript
    .map((m) =>
      m.role === "assistant"
        ? `<p style="margin:14px 0 4px;color:#4b5a6e"><strong>Q:</strong> ${esc(m.content)}</p>`
        : `<p style="margin:0 0 4px;white-space:pre-wrap"><strong>A:</strong> ${esc(m.content)}</p>`
    )
    .join("")}
</div>`;

  const text = [
    `New ${label} brief from the website`,
    "",
    ...contactRows.map(([k, v]) => `${k}: ${v}`),
    "",
    summary ? `BRIEF\n${summary}\n` : "",
    "FULL CONVERSATION",
    ...transcript.map((m) => `${m.role === "assistant" ? "Q" : "A"}: ${m.content}`),
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEAD_EMAIL_FROM || "Safe T Website <onboarding@resend.dev>",
      to: (process.env.LEAD_EMAIL_TO || "admin@safetconsultancy.co.uk").split(",").map((s) => s.trim()),
      reply_to: email,
      subject: `${label} brief: ${name}${company ? ` (${company})` : ""}`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "Could not send" }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
