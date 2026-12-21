import { NextRequest, NextResponse } from "next/server";
import { notifyOperator } from "@/lib/notify";

export const runtime = "nodejs";

// Contact form -> configured operator inbox. Local logs are diagnostic only
// and never count as successful delivery.
export async function POST(request: NextRequest) {
  let email = "";
  let message = "";
  let topic = "";
  let locale = "en";
  try {
    const body = await request.json();
    email = typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";
    message = typeof body.message === "string" ? body.message.trim().slice(0, 2000) : "";
    topic = typeof body.topic === "string" ? body.topic.trim().slice(0, 60) : "";
    locale = typeof body.locale === "string" ? body.locale : "en";
  } catch {
    return NextResponse.json({ ok: false, error: "bad-request" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || message.length < 5) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const { delivered } = await notifyOperator({
    kind: `contact${topic ? ` · ${topic}` : ""}`,
    subject: `[K-SPOT contact] ${email} (${locale})`,
    text: `From: ${email} (${locale})${topic ? `\nTopic: ${topic}` : ""}\n\n${message}`,
    logFile: "contact.jsonl",
    logEntry: { email, topic, message, locale },
  });
  if (!delivered) {
    return NextResponse.json({ ok: false, error: "inbox-not-configured" }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
