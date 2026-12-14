const RECIPIENT = "sales@arabiansteelco.com";
const MAX_BODY_BYTES = 12_000;

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function textField(value, maxLength) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return trimmed.length <= maxLength ? trimmed : "";
}

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const contentLength = Number(request.headers["content-length"] ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return response.status(413).json({ error: "Enquiry is too large." });
  }

  const body = request.body && typeof request.body === "object" ? request.body : {};
  if (textField(body.website, 200)) {
    return response.status(200).json({ ok: true });
  }

  const name = textField(body.name, 120);
  const email = textField(body.email, 254);
  const organization = textField(body.organization, 160);
  const message = textField(body.message, 3000);

  if (!name || !isValidEmail(email) || message.length < 10 || message.length > 3000) {
    return response.status(400).json({ error: "Please check the required enquiry fields." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !sender) {
    return response.status(503).json({ error: "Enquiry delivery is not configured." });
  }

  const plainText = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${organization || "Not provided"}`,
    "",
    message,
  ].join("\n");
  const html = [
    `<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
    `<p><strong>Company:</strong> ${escapeHtml(organization || "Not provided")}</p>`,
    `<p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
  ].join("");

  try {
    const delivery = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(12_000),
      body: JSON.stringify({
        from: sender,
        to: [RECIPIENT],
        reply_to: email,
        subject: `Website enquiry from ${name}`,
        text: plainText,
        html,
      }),
    });

    if (!delivery.ok) {
      return response.status(502).json({ error: "The email provider could not deliver your enquiry." });
    }

    return response.status(201).json({ ok: true });
  } catch {
    return response.status(502).json({ error: "The email provider could not deliver your enquiry." });
  }
}
