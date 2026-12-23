"use client";

import { useActionState, useEffect, useRef } from "react";
import { CircleCheck, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import { submitContact, type ContactState } from "@/app/actions/contact";

const initialState: ContactState = { status: "idle", message: "" };

const fieldBase =
  "w-full rounded-2xl border bg-white px-4 py-3.5 text-[16px] text-ink placeholder:text-muted/70 transition duration-200 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100";

function Field({
  id,
  label,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <p className="grid gap-2">
      <label htmlFor={id} className="text-[15px] font-bold text-ink">
        {label} {hint && <span className="font-medium text-muted">{hint}</span>}
      </label>
      {children}
      {error && (
        <span id={`${id}-error`} className="text-[13.5px] font-medium text-red-700">
          {error}
        </span>
      )}
    </p>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  // Stamped on the client (DOM write, no re-render) so the server can reject
  // instant submissions — a cheap, dependency-free bot filter.
  const stampRef = useRef<HTMLInputElement>(null);
  const stamp = () => {
    if (stampRef.current) stampRef.current.value = String(Date.now());
  };

  useEffect(stamp, []);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      stamp();
    }
  }, [state.status]);

  const v = state.values;
  const e = state.errors;

  return (
    <form ref={formRef} action={formAction} noValidate className="relative grid gap-5">
      <input ref={stampRef} type="hidden" name="rendered_at" defaultValue="" />
      {/* honeypot — hidden from people, tempting to bots */}
      <div aria-hidden className="absolute h-0 w-0 overflow-hidden opacity-0">
        <label htmlFor="contact-company">لا تملأ هذا الحقل</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Field id="contact-name" label="الاسم" error={e?.name}>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          maxLength={80}
          autoComplete="name"
          defaultValue={v?.name}
          placeholder="اكتب اسمك"
          aria-invalid={Boolean(e?.name)}
          aria-describedby={e?.name ? "contact-name-error" : undefined}
          className={`${fieldBase} ${e?.name ? "border-red-400" : "border-line"}`}
        />
      </Field>

      <Field id="contact-email" label="البريد الإلكتروني" error={e?.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          maxLength={160}
          autoComplete="email"
          dir="ltr"
          defaultValue={v?.email}
          placeholder="name@example.com"
          aria-invalid={Boolean(e?.email)}
          aria-describedby={e?.email ? "contact-email-error" : undefined}
          className={`${fieldBase} text-left ${e?.email ? "border-red-400" : "border-line"}`}
        />
      </Field>

      <Field id="contact-subject" label="العنوان" hint="(اختياري)" error={e?.subject}>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={120}
          defaultValue={v?.subject}
          placeholder="موضوع الرسالة"
          aria-invalid={Boolean(e?.subject)}
          aria-describedby={e?.subject ? "contact-subject-error" : undefined}
          className={`${fieldBase} ${e?.subject ? "border-red-400" : "border-line"}`}
        />
      </Field>

      <Field id="contact-message" label="الرسالة" error={e?.message}>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          maxLength={2000}
          defaultValue={v?.message}
          placeholder="اكتب رسالتك هنا..."
          aria-invalid={Boolean(e?.message)}
          aria-describedby={e?.message ? "contact-message-error" : undefined}
          className={`${fieldBase} resize-y ${e?.message ? "border-red-400" : "border-line"}`}
        />
      </Field>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-70">
          {pending ? (
            <>
              <LoaderCircle aria-hidden className="size-5 animate-spin" />
              جارٍ الإرسال...
            </>
          ) : (
            <>
              <Send aria-hidden className="size-5" />
              إرسال
            </>
          )}
        </button>
        <span className="text-[14px] text-muted">نرد عادةً خلال أيام العمل.</span>
      </div>

      <p aria-live="polite" role="status" className="min-h-6">
        {state.status === "success" && (
          <span className="flex items-start gap-2.5 rounded-2xl bg-green-100 px-4 py-3 text-[15px] font-bold text-green-900">
            <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0" />
            {state.message}
          </span>
        )}
        {state.status === "error" && (
          <span className="flex items-start gap-2.5 rounded-2xl bg-red-50 px-4 py-3 text-[15px] font-bold text-red-800 ring-1 ring-red-200">
            <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
            {state.message}
          </span>
        )}
      </p>
    </form>
  );
}
