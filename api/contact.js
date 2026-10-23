// Vercel serverless function: POST /api/contact → sends the message via Resend.
//
// Env vars (Vercel → Settings → Environment Variables):
//   RESEND_API_KEY      required — from resend.com/api-keys
//   CONTACT_TO_EMAIL    required — where messages are delivered (your inbox)
//   CONTACT_FROM_EMAIL  optional — verified sender, e.g. "Portfolio <hello@yourdomain.com>".
//                       Defaults to Resend's test sender, which can only deliver to
//                       the email address your Resend account was created with.

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function validate(input) {
  const data = {
    name: String(input?.name ?? "").trim(),
    email: String(input?.email ?? "").trim(),
    message: String(input?.message ?? "").trim(),
  };
  const errors = {};
  if (!data.name) errors.name = "Please enter your name.";
  else if (data.name.length > LIMITS.name) errors.name = "Name is too long.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  else if (data.email.length > LIMITS.email) errors.email = "Email is too long.";
  if (data.message.length < 10) errors.message = "Message should be at least 10 characters.";
  else if (data.message.length > LIMITS.message) errors.message = "Message is too long (max 5000 characters).";
  return { data, errors };
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: "Invalid request." });
  }

  // Honeypot: real visitors never see or fill this field. Pretend success so bots move on.
  if (body?.company) return json(200, { ok: true });

  const { data, errors } = validate(body);
  if (Object.keys(errors).length) return json(422, { error: "Please fix the highlighted fields.", errors });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("contact: RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return json(500, { error: "The contact form isn't configured yet. Please reach out via GitHub." });
  }

  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#0a0a0a">
      <p style="margin:0 0 4px"><strong>${escapeHtml(data.name)}</strong> &lt;${escapeHtml(data.email)}&gt;</p>
      <p style="margin:0 0 16px;color:#6e6e6e;font-size:13px">via portfolio contact form</p>
      <div style="white-space:pre-wrap;border-left:3px solid #ff5c00;padding-left:12px">${escapeHtml(data.message)}</div>
    </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: data.email,
        subject: `Portfolio message from ${data.name}`,
        html,
        text: `${data.name} <${data.email}>\n\n${data.message}`,
      }),
    });

    if (!res.ok) {
      console.error("contact: Resend responded", res.status, await res.text());
      return json(502, { error: "Couldn't send your message right now. Please try again in a minute." });
    }
    return json(200, { ok: true });
  } catch (err) {
    console.error("contact: request to Resend failed", err);
    return json(502, { error: "Couldn't send your message right now. Please try again in a minute." });
  }
}
