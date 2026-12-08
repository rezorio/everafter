import { stepFields, summarise, validate, type Inquiry } from "@/lib/inquiry";

// shortcut: no database, rate limit or spam filter. Inquiries are only emailed (when
// RESEND_API_KEY and INQUIRY_TO are set); add storage and a limit before real clients use it.
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body))
    return Response.json({ error: "We couldn't read that. Please try again." }, { status: 400 });

  const data = body as Inquiry;
  const errors = validate(data);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 400 });

  const { RESEND_API_KEY, INQUIRY_TO, INQUIRY_FROM = "EverAfter <onboarding@resend.dev>" } = process.env;
  if (!RESEND_API_KEY || !INQUIRY_TO) return Response.json({ sent: false });

  const details = stepFields.flat().map((field) => `${field}: ${[data[field]].flat().join(", ")}`);
  const email = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: INQUIRY_FROM,
      to: INQUIRY_TO,
      reply_to: data.email.trim(),
      subject: `Inquiry from ${data.name.trim()}`,
      text: [summarise(data), "", ...details].join("\n"),
    }),
  }).catch(() => null);

  if (!email?.ok) {
    console.error("Resend failed", email?.status);
    return Response.json({ error: "We couldn't send that just now. Please try again." }, { status: 502 });
  }
  return Response.json({ sent: true });
}
