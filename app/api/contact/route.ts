import { SITE } from "@/lib/site";

// Sends contact-form enquiries through Resend (https://resend.com).
// Set RESEND_API_KEY in the Vercel project settings; CONTACT_FROM must be an address on a
// domain verified in Resend. Without a key the route answers 503 and the form falls back
// to the visitor's mail app.
const FROM = process.env.CONTACT_FROM ?? "Ratu Bagus website <website@ratubagus.com>";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "Email sending is not configured" }, { status: 503 });

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  // Bots fill the hidden field; pretend success so they don't retry
  if (clean(data.website, 200)) return Response.json({ ok: true });

  const first = clean(data.first, 80);
  const last = clean(data.last, 80);
  const email = clean(data.email, 200);
  const phone = clean(data.phone, 40);
  const enquiry = clean(data.enquiry, 5000);
  if (!first || !last || !enquiry || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please fill in every required field" }, { status: 422 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: [SITE.email.website],
      reply_to: email,
      subject: `Enquiry from ${first} ${last}`,
      text: [enquiry, "", `— ${first} ${last}`, email, phone].filter(Boolean).join("\n"),
    }),
  });

  if (!res.ok) return Response.json({ error: "Could not send" }, { status: 502 });
  return Response.json({ ok: true });
}
