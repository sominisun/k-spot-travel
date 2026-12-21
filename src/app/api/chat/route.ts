import { NextRequest, NextResponse } from "next/server";
import { logChat } from "@/lib/chat-log";
import { sanitizeCompanionContext } from "@/lib/companion-context";
import { companionAnswer } from "@/lib/companion-answer";
import { isLocale } from "@/i18n/config";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const raw = await request.text();
    if (raw.length > 20000) return NextResponse.json({ error: "Message too long" }, { status: 413 });
    const body = JSON.parse(raw);
    const locale = isLocale(body.locale) ? body.locale : "en";
    const context = sanitizeCompanionContext(body.context);
    const messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter((m: unknown): m is { role: string; text: string } => Boolean(m && typeof m === "object" && "role" in m && "text" in m && (m.role === "user" || m.role === "assistant") && typeof m.text === "string"))
      .slice(-10);
    const questions = messages.filter((m: { role: string }) => m.role === "user").map((m: { text: string }) => m.text.trim());
    const question = questions.pop();
    if (!question) return NextResponse.json({ error: "No user message" }, { status: 400 });
    if (messages.some((m: { text: string }) => m.text.length > 6000) || question.length > 1200) return NextResponse.json({ error: "Message too long" }, { status: 413 });
    const answer = companionAnswer(question, locale, context, questions);
    void logChat({ ts: new Date().toISOString(), kind: "question", locale, question, answer: answer.reply, matched: answer.topic ? "search" : "none" });
    return NextResponse.json(answer);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
