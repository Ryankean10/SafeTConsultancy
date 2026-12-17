"use client";

import { useEffect, useRef, useState } from "react";
import { MAX_QUESTIONS, OPENERS, type BriefMessage, type Sector } from "@/lib/brief/config";

type Phase = "chat" | "thinking" | "contact" | "sending" | "sent" | "error";

export default function BriefAssistant({ sector }: { sector: Sector }) {
  const [messages, setMessages] = useState<BriefMessage[]>([{ role: "assistant", content: OPENERS[sector] }]);
  const [answer, setAnswer] = useState("");
  const [phase, setPhase] = useState<Phase>("chat");
  const [contact, setContact] = useState({ name: "", email: "", phone: "", company: "", website: "" });
  const [error, setError] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const asked = messages.filter((m) => m.role === "assistant").length;
  const answered = messages.filter((m) => m.role === "user").length;

  useEffect(() => {
    if (!started.current) {
      started.current = true;
      return;
    }
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, phase]);

  async function sendAnswer(e: React.FormEvent) {
    e.preventDefault();
    const text = answer.trim();
    if (!text || phase !== "chat") return;
    const transcript: BriefMessage[] = [...messages, { role: "user", content: text }];
    setMessages(transcript);
    setAnswer("");

    if (asked >= MAX_QUESTIONS) {
      setPhase("contact");
      return;
    }

    setPhase("thinking");
    try {
      const res = await fetch("/api/brief/next", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sector, transcript }),
      });
      const data = await res.json();
      if (data.done || !data.question) {
        setPhase("contact");
      } else {
        setMessages([...transcript, { role: "assistant", content: data.question }]);
        setPhase("chat");
      }
    } catch {
      setPhase("contact");
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setPhase("sending");
    const transcript = messages.at(-1)?.role === "assistant" ? messages.slice(0, -1) : messages;
    try {
      const res = await fetch("/api/brief/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sector, transcript, ...contact }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setPhase("sent");
      } else if (res.status === 400) {
        setError(data.error ?? "Please check your details.");
        setPhase("contact");
      } else {
        setPhase("error");
      }
    } catch {
      setPhase("error");
    }
  }

  function mailtoFallback() {
    const body = [
      ...messages.map((m) => `${m.role === "assistant" ? "Q" : "A"}: ${m.content}`),
      "",
      `Name: ${contact.name}`,
      `Phone: ${contact.phone}`,
      `Company: ${contact.company}`,
    ].join("\n");
    const subject = sector === "marine" ? "Brief for Safe T Consultancy" : "Bespoke platform enquiry";
    return `mailto:admin@safetconsultancy.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  if (phase === "sent") {
    return (
      <div className="brief brief-done" role="status">
        <span className="eyebrow">Brief received</span>
        <h3>Thanks{contact.name ? `, ${contact.name.split(" ")[0]}` : ""}.</h3>
        <p>I have everything I need to get started. I will read it properly and come back to you at {contact.email}, usually within one working day.</p>
      </div>
    );
  }

  return (
    <div className="brief" aria-label="Quick brief">
      <div className="brief-head">
        <span className="t">Quick brief</span>
        <span className="brief-count">
          {phase === "contact" || phase === "sending" || phase === "error"
            ? "Last step"
            : `Question ${Math.min(asked, MAX_QUESTIONS)} of up to ${MAX_QUESTIONS}`}
        </span>
      </div>

      <div className="brief-log" aria-live="polite">
        {messages.map((m, i) => (
          <p key={i} className={m.role === "assistant" ? "brief-q" : "brief-a"}>
            {m.content}
          </p>
        ))}
        {phase === "thinking" && <p className="brief-q brief-typing">Typing&hellip;</p>}
        {(phase === "contact" || phase === "sending" || phase === "error") && (
          <p className="brief-q">That gives me a good picture. Where should I send my reply?</p>
        )}
        <div ref={endRef} />
      </div>

      {(phase === "chat" || phase === "thinking") && (
        <form className="brief-form" onSubmit={sendAnswer}>
          <label className="sr-only" htmlFor={`brief-answer-${sector}`}>Your answer</label>
          <textarea
            id={`brief-answer-${sector}`}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
            rows={3}
            maxLength={2000}
            placeholder="Type your answer"
            disabled={phase === "thinking"}
          />
          <div className="actions">
            <button className="btn" type="submit" disabled={phase === "thinking" || !answer.trim()}>
              Send answer
            </button>
            {answered > 0 && (
              <button className="btn btn-ghost" type="button" onClick={() => setPhase("contact")} disabled={phase === "thinking"}>
                Finish and send
              </button>
            )}
          </div>
        </form>
      )}

      {(phase === "contact" || phase === "sending" || phase === "error") && (
        <form className="brief-form brief-contact" onSubmit={submit}>
          <div className="brief-fields">
            <label>
              <span>Name</span>
              <input required value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} autoComplete="name" />
            </label>
            <label>
              <span>Email</span>
              <input required type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} autoComplete="email" />
            </label>
            <label>
              <span>Phone (optional)</span>
              <input type="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} autoComplete="tel" />
            </label>
            <label>
              <span>{sector === "marine" ? "Company or vessel (optional)" : "Company (optional)"}</span>
              <input value={contact.company} onChange={(e) => setContact({ ...contact, company: e.target.value })} autoComplete="organization" />
            </label>
            <label className="brief-hp" aria-hidden="true">
              <span>Website</span>
              <input tabIndex={-1} autoComplete="off" value={contact.website} onChange={(e) => setContact({ ...contact, website: e.target.value })} />
            </label>
          </div>
          {error && <p className="brief-error">{error}</p>}
          {phase === "error" && (
            <p className="brief-error">
              That did not send. Please <a className="link" href={mailtoFallback()}>email it instead</a>; your answers will be filled in.
            </p>
          )}
          <div className="actions">
            <button className="btn" type="submit" disabled={phase === "sending"}>
              {phase === "sending" ? "Sending\u2026" : "Send brief"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
