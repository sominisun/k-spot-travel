import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

// Newsletter signup ("The K Edit Weekly").
// The form is rendered only when the Resend audience is configured. This
// endpoint keeps the same contract for direct requests.
export async function POST(request: NextRequest) {
  let email = "";
  try {
    const body = await request.json();
    email = typeof body.email === "string" ? body.email.trim() : "";
  } catch {
    return NextResponse.json({ ok: false, error: "bad-request" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid-email" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const audience = process.env.RESEND_AUDIENCE_ID;
  if (key && audience) {
    try {
      const res = await fetch(`https://api.resend.com/audiences/${audience}/contacts`, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ email, unsubscribed: false }),
      });
      if (res.ok || res.status === 409) {
        return NextResponse.json({ ok: true });
      }
    } catch {
      /* fall through to the local queue */
    }
  }

  return NextResponse.json({ ok: false, error: "newsletter-not-configured" }, { status: 503 });
}
