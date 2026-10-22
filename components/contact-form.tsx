"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import { Arrow } from "./ui";

const field =
  "peer w-full rounded-xl border border-line bg-white px-4 pt-6 pb-2 text-base text-ink outline-none transition-[border-color,box-shadow] placeholder-transparent focus:border-saffron focus:ring-4 focus:ring-saffron/15";
const label =
  "pointer-events-none absolute left-4 top-2 text-xs font-semibold text-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-saffron";

function Field({ name, text, type = "text", required = false, autoComplete }: { name: string; text: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <div className="relative">
      <input id={name} name={name} type={type} required={required} autoComplete={autoComplete} placeholder={text} className={field} />
      <label htmlFor={name} className={label}>
        {text}
        {required && <span className="text-kiln"> *</span>}
      </label>
    </div>
  );
}

type Status = { state: "idle" | "sending" | "sent" | "fallback"; note?: string };

/**
 * Posts to /api/contact. If the server can't send (no mail key configured, or an error),
 * it falls back to the visitor's mail app and says so plainly, with the address to copy.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (res.ok) {
        form.reset();
        setStatus({ state: "sent" });
        return;
      }
    } catch {
      // network error — fall through to the mail app
    }
    const name = `${d.first} ${d.last}`.trim();
    const body = [d.enquiry, "", `— ${name}`, d.email, d.phone].filter((l, i) => l || i < 3).join("\n");
    window.location.href = `mailto:${SITE.email.website}?subject=${encodeURIComponent(`Enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
    setStatus({ state: "fallback", note: `We couldn’t send it from here, so we opened your email app. If nothing opened, write to ${SITE.email.website}.` });
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
      <Field name="first" text="First name" required autoComplete="given-name" />
      <Field name="last" text="Last name" required autoComplete="family-name" />
      <Field name="email" text="Email" type="email" required autoComplete="email" />
      <Field name="phone" text="Telephone" type="tel" autoComplete="tel" />
      <div className="relative sm:col-span-2">
        <textarea id="enquiry" name="enquiry" required rows={6} placeholder="Your enquiry" className={`${field} resize-y`} />
        <label htmlFor="enquiry" className={label}>
          Your enquiry<span className="text-kiln"> *</span>
        </label>
      </div>
      {/* Honeypot: hidden from people, filled by bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-ember px-7 text-[0.95rem] font-semibold text-white transition-colors hover:bg-kiln disabled:opacity-60"
        >
          {status.state === "sending" ? "Sending…" : "Send enquiry"}
          <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
        <p className={`text-sm ${status.state === "sent" ? "font-semibold text-ink" : "text-muted"}`} aria-live="polite">
          {status.state === "sent" ? "Thank you — your enquiry has been sent. We’ll reply by email." : status.note ?? "We usually reply within a few days."}
        </p>
      </div>
    </form>
  );
}
