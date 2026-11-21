import { NextResponse } from "next/server";
import {
  getClientIp,
  isSpam,
  rateLimit,
  validateEmail,
  validatePhone,
  validateText,
} from "@/lib/api";


/**
 * Contact form endpoint.
 * - Hand-rolled validation (name, Egyptian phone, email, message, service)
 * - Honeypot + per-IP rate limiting
 * - Delivery: Resend when RESEND_API_KEY is set, otherwise the message is
 *   persisted to ./data/contact/ (and logged) so nothing is lost locally.
 */

type Payload = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  service?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
};

async function deliver(body: string, subject: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (apiKey && to) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "almotahda.com <onboarding@resend.dev>",
        to: [to],
        subject,
        text: body,
      }),
    });
    if (!res.ok) throw new Error(`Resend error: ${res.status}`);
    return "email";
  }

  // Fallback: append to a local file (self-hosted / dev environments).
  const { mkdir, appendFile } = await import("node:fs/promises");
  const { join } = await import("node:path");
  const dir = join(process.cwd(), "data", "contact");
  await mkdir(dir, { recursive: true });
  const file = join(dir, `${new Date().toISOString().slice(0, 10)}.log`);
  await appendFile(file, `\n--- ${new Date().toISOString()} ---\n${body}\n`, "utf8");
  console.info(`[contact] ${subject}\n${body}`);
  return "file";
}

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "عدد كبير من المحاولات. حاول مرة أخرى بعد قليل." },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }

  let payload: Payload;
  try {
    payload = (await request.json()) as Payload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "طلب غير صالح." },
      { status: 400 },
    );
  }

  if (isSpam(payload.website)) {
    // Pretend success so bots learn nothing.
    return NextResponse.json({ ok: true });
  }

  const name = validateText(payload.name, {
    label: "الاسم",
    min: 2,
    max: 80,
  });
  const phone = validatePhone(payload.phone);
  const email = validateEmail(payload.email);
  const service = validateText(payload.service ?? "غير محدد", {
    label: "الخدمة",
    min: 1,
    max: 80,
  });
  const message = validateText(payload.message, {
    label: "الرسالة",
    min: 10,
    max: 2000,
  });

  const errors = [name, phone, email, service, message].filter(
    (r) => !r.ok,
  );
  if (errors.length > 0) {
    const first = errors[0] as { ok: false; error: string };
    return NextResponse.json(
      { ok: false, error: first.error },
      { status: 422 },
    );
  }

  const value = (r: { ok: boolean; value?: string }) => (r.ok ? r.value ?? "" : "");
  const text = [
    "طلب جديد من موقع almotahda.com",
    "",
    `الاسم: ${value(name)}`,
    `الهاتف: ${value(phone)}`,
    `البريد: ${value(email)}`,
    `الخدمة المطلوبة: ${value(service)}`,
    "",
    "الرسالة:",
    value(message),
  ].join("\n");

  try {
    await deliver(text, `طلب خدمة جديد — ${value(name)} (almotahda.com)`);
  } catch (err) {
    console.error("[contact] delivery failed:", err);
    return NextResponse.json(
      { ok: false, error: "تعذّر إرسال الرسالة. جرّب الاتصال المباشر." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
