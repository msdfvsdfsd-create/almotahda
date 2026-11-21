import { NextResponse } from "next/server";
import {
  getClientIp,
  isSpam,
  rateLimit,
  validateEmail,
} from "@/lib/api";


/**
 * Newsletter signup endpoint — validated + honeypot + rate-limited.
 * Stores the address in ./data/newsletter/subscribers.txt when no ESP is
 * configured (swap in Resend/Audience via RESEND_API_KEY for production).
 */
export async function POST(request: Request) {
  const ip = getClientIp(request.headers);

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "عدد كبير من المحاولات. حاول لاحقًا." },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }

  let payload: { email?: unknown; website?: unknown };
  try {
    payload = (await request.json()) as typeof payload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "طلب غير صالح." },
      { status: 400 },
    );
  }

  if (isSpam(payload.website)) {
    return NextResponse.json({ ok: true });
  }

  const email = validateEmail(payload.email);
  if (!email.ok) {
    return NextResponse.json(
      { ok: false, error: email.error },
      { status: 422 },
    );
  }

  try {
    const apiKey = process.env.RESEND_API_KEY;
    const listId = process.env.RESEND_AUDIENCE_ID;
    if (apiKey && listId) {
      const res = await fetch(
        `https://api.resend.com/audiences/${listId}/contacts`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: email.value }),
        },
      );
      // 409 = already subscribed — treat as success.
      if (!res.ok && res.status !== 409) throw new Error(`Resend: ${res.status}`);
    } else {
      const { mkdir, appendFile, readFile } = await import("node:fs/promises");
      const { join } = await import("node:path");
      const dir = join(process.cwd(), "data", "newsletter");
      await mkdir(dir, { recursive: true });
      const file = join(dir, "subscribers.txt");
      let existing = "";
      try {
        existing = await readFile(file, "utf8");
      } catch {
        /* first run */
      }
      if (!existing.includes(email.value)) {
        await appendFile(file, `${email.value}\n`, "utf8");
      }
      console.info(`[newsletter] new subscriber: ${email.value}`);
    }
  } catch (err) {
    console.error("[newsletter] signup failed:", err);
    return NextResponse.json(
      { ok: false, error: "تعذّر الاشتراك حاليًا، جرّب لاحقًا." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
