import Anthropic from "@anthropic-ai/sdk";
import { BRIEF_MODEL } from "./config";

// Returns the reply text only when the model finished cleanly; a truncated or refused reply returns null.
export async function askClaude(
  system: string,
  messages: Anthropic.Beta.BetaMessageParam[],
  maxTokens: number
): Promise<string | null> {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  try {
    const res = await client.beta.messages.create({
      model: BRIEF_MODEL,
      max_tokens: maxTokens,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: [{ model: "claude-opus-4-8" }],
      system,
      messages,
    });
    if (res.stop_reason !== "end_turn") {
      console.error("brief: unexpected stop_reason", res.stop_reason);
      return null;
    }
    const text = res.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    return text || null;
  } catch (err) {
    if (err instanceof Anthropic.APIError) {
      console.error(`brief: Anthropic API error ${err.status}`, err.message);
    } else {
      console.error("brief: request failed", err);
    }
    return null;
  }
}
