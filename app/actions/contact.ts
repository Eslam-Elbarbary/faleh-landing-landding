"use server";

import { headers } from "next/headers";
import { contactEmails } from "@/components/site-data";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  /** Field-level messages, keyed by input name. */
  errors?: Partial<Record<"name" | "email" | "subject" | "message", string>>;
  /** Values echoed back so a rejected submission is not retyped. */
  values?: { name: string; email: string; subject: string; message: string };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const LIMITS = { name: 80, email: 160, subject: 120, message: 2000 } as const;

/** Per-instance throttle: 3 submissions per IP per 10 minutes. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

function clean(value: FormDataEntryValue | null, max: number) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max + 1) : "";
}

/** Strips CR/LF so user input can never inject extra mail headers. */
function headerSafe(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: clean(formData.get("name"), LIMITS.name),
    email: clean(formData.get("email"), LIMITS.email),
    subject: clean(formData.get("subject"), LIMITS.subject),
    message: typeof formData.get("message") === "string" ? String(formData.get("message")).trim().slice(0, LIMITS.message + 1) : "",
  };

  // --- spam protection -----------------------------------------------------
  // 1) honeypot: a hidden field real people never fill in
  if (clean(formData.get("company"), 100) !== "") {
    return { status: "error", message: "تعذّر إرسال الرسالة. يرجى المحاولة مرة أخرى.", values };
  }
  // 2) submissions faster than a human can type are rejected
  const renderedAt = Number(formData.get("rendered_at"));
  if (Number.isFinite(renderedAt) && renderedAt > 0 && Date.now() - renderedAt < 3000) {
    return { status: "error", message: "تم الإرسال بسرعة غير معتادة. يرجى المحاولة مرة أخرى.", values };
  }
  // 3) per-IP throttle
  const headerList = await headers();
  const ip = (headerList.get("x-forwarded-for")?.split(",")[0] ?? headerList.get("x-real-ip") ?? "unknown").trim();
  if (rateLimited(ip)) {
    return { status: "error", message: "تم استقبال عدة رسائل من جهازك. يرجى المحاولة بعد قليل.", values };
  }

  // --- server-side validation ---------------------------------------------
  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "يرجى كتابة الاسم (حرفان على الأقل).";
  else if (values.name.length > LIMITS.name) errors.name = `الاسم طويل جدًا (الحد ${LIMITS.name} حرفًا).`;

  if (!EMAIL_RE.test(values.email)) errors.email = "يرجى كتابة بريد إلكتروني صحيح.";
  else if (values.email.length > LIMITS.email) errors.email = "البريد الإلكتروني طويل جدًا.";

  if (values.subject.length > LIMITS.subject) errors.subject = `العنوان طويل جدًا (الحد ${LIMITS.subject} حرفًا).`;

  if (values.message.length < 10) errors.message = "يرجى كتابة رسالة لا تقل عن 10 أحرف.";
  else if (values.message.length > LIMITS.message) errors.message = `الرسالة طويلة جدًا (الحد ${LIMITS.message} حرفًا).`;

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "يرجى مراجعة الحقول المظللة.", errors, values };
  }

  // --- delivery ------------------------------------------------------------
  // Credentials live only on the server. Nothing here is exposed to the browser.
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL ?? contactEmails.formRecipient;

  if (!apiKey || !from) {
    // Not configured: say so honestly rather than reporting a false success.
    console.error("[contact] email delivery is not configured (RESEND_API_KEY / CONTACT_FROM_EMAIL missing)");
    return {
      status: "error",
      message: `خدمة إرسال الرسائل غير مُفعّلة على الخادم حاليًا. يرجى مراسلتنا مباشرة على ${contactEmails.formRecipient}`,
      values,
    };
  }

  const subject = headerSafe(values.subject || `رسالة جديدة من موقع فالح — ${values.name}`);
  const text = [
    `الاسم: ${values.name}`,
    `البريد الإلكتروني: ${values.email}`,
    values.subject ? `العنوان: ${values.subject}` : null,
    "",
    values.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: headerSafe(from),
        to: [headerSafe(to)],
        reply_to: headerSafe(values.email),
        subject,
        text,
      }),
    });

    if (!response.ok) {
      console.error("[contact] delivery failed", response.status, await response.text().catch(() => ""));
      return {
        status: "error",
        message: `تعذّر إرسال رسالتك الآن. يرجى المحاولة لاحقًا أو مراسلتنا على ${contactEmails.formRecipient}`,
        values,
      };
    }
  } catch (error) {
    console.error("[contact] delivery error", error);
    return {
      status: "error",
      message: `تعذّر الاتصال بخدمة البريد. يرجى المحاولة لاحقًا أو مراسلتنا على ${contactEmails.formRecipient}`,
      values,
    };
  }

  return { status: "success", message: "تم إرسال رسالتك بنجاح. سنعاود التواصل معك قريبًا." };
}
