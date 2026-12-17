import { validate } from "@/lib/inquiry";

// Delivery via Resend's REST API (no SDK). Set RESEND_API_KEY, INQUIRY_TO and
// INQUIRY_FROM (a sender on a verified domain). Without them, dev logs the inquiry
// and production refuses with 503 so the visitor is told to email instead of a lead
// silently vanishing.
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, errors: { form: "Malformed request." } }, { status: 400 });
  }
  const v = validate(body);
  if (!v.ok) return Response.json(v, { status: 422 });
  const d = v.data;

  const text = [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Company: ${d.company || "—"}`,
    `Services: ${d.services.join(", ") || "—"}`,
    `Budget: ${d.budget || "—"}`,
    "",
    d.message,
  ].join("\n");

  const { RESEND_API_KEY: key, INQUIRY_TO: to, INQUIRY_FROM: from } = process.env;
  if (!key || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[inquiry] (not delivered: RESEND_API_KEY / INQUIRY_TO / INQUIRY_FROM unset)\n" + text);
      return Response.json({ ok: true, dev: true });
    }
    return Response.json({ ok: false, errors: { form: "Our inbox is not connected yet." } }, { status: 503 });
  }

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, reply_to: d.email, subject: `Project inquiry: ${d.name}${d.company ? ` (${d.company})` : ""}`, text }),
  });
  if (!r.ok) {
    console.error("[inquiry] delivery failed", r.status, await r.text());
    return Response.json({ ok: false, errors: { form: "Delivery failed." } }, { status: 502 });
  }
  return Response.json({ ok: true });
}
