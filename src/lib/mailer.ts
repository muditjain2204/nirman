import nodemailer from "nodemailer";

export interface EnquiryEmailPayload {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  industry: string;
  requiredService: string;
  estimatedBudget: string;
  projectDescription: string;
  existingWebsite: string | null;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Sends an instant notification email via Zoho (or configured SMTP) when a visitor submits an enquiry.
 * Fails gracefully if SMTP credentials are not configured yet so DB persistence is never blocked.
 */
export async function sendEnquiryNotification(
  payload: EnquiryEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    return { sent: false, reason: "SMTP credentials not configured" };
  }

  const host = process.env.SMTP_HOST || "smtp.zoho.in";
  const port = Number(process.env.SMTP_PORT || "465");
  const recipients = (
    process.env.ENQUIRY_TO_EMAIL ||
    process.env.ADMIN_EMAILS ||
    user
  )
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);

  if (recipients.length === 0) {
    return { sent: false, reason: "No recipient addresses configured" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const cleanPhone = payload.whatsapp.replace(/\D/g, "");
  const whatsappLink = cleanPhone ? `https://wa.me/${cleanPhone}` : "";

  const subject = `[Nirman Studio] New Enquiry ${payload.referenceId} — ${payload.businessName}`;

  const text = [
    `New Project Enquiry (${payload.referenceId})`,
    `Submitted: ${payload.submittedAt}`,
    ``,
    `Name: ${payload.fullName}`,
    `Business: ${payload.businessName}`,
    `Email: ${payload.email}`,
    `WhatsApp: ${payload.whatsapp}${whatsappLink ? ` (${whatsappLink})` : ""}`,
    `Industry: ${payload.industry}`,
    `Service: ${payload.requiredService}`,
    `Budget: ${payload.estimatedBudget}`,
    `Existing Website: ${payload.existingWebsite || "None provided"}`,
    ``,
    `Project Description:`,
    payload.projectDescription,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 640px; margin: 0 auto; background: #130c08; color: #f7f5f0; padding: 28px; border-radius: 16px;">
      <div style="border-bottom: 1px solid rgba(255,255,255,0.12); padding-bottom: 16px; margin-bottom: 20px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.14em; color: #ff633e; text-transform: uppercase;">
          Nirman Studio · New Project Enquiry
        </p>
        <h2 style="margin: 8px 0 0; font-size: 22px; color: #f7f5f0;">
          ${escapeHtml(payload.businessName)} (${escapeHtml(payload.referenceId)})
        </h2>
      </div>

      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 6px 0; color: #a69f96; width: 150px;">Client Name</td><td style="padding: 6px 0;">${escapeHtml(payload.fullName)}</td></tr>
        <tr><td style="padding: 6px 0; color: #a69f96;">Email</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(payload.email)}" style="color: #65C8FF;">${escapeHtml(payload.email)}</a></td></tr>
        <tr><td style="padding: 6px 0; color: #a69f96;">WhatsApp</td><td style="padding: 6px 0;">${escapeHtml(payload.whatsapp)}${whatsappLink ? ` · <a href="${escapeHtml(whatsappLink)}" style="color: #4ADE80;">Open WhatsApp</a>` : ""}</td></tr>
        <tr><td style="padding: 6px 0; color: #a69f96;">Industry</td><td style="padding: 6px 0;">${escapeHtml(payload.industry)}</td></tr>
        <tr><td style="padding: 6px 0; color: #a69f96;">Service</td><td style="padding: 6px 0;">${escapeHtml(payload.requiredService)}</td></tr>
        <tr><td style="padding: 6px 0; color: #a69f96;">Budget</td><td style="padding: 6px 0; color: #ff633e; font-weight: 600;">${escapeHtml(payload.estimatedBudget)}</td></tr>
        <tr><td style="padding: 6px 0; color: #a69f96;">Website</td><td style="padding: 6px 0;">${payload.existingWebsite ? escapeHtml(payload.existingWebsite) : "—"}</td></tr>
      </table>

      <div style="margin-top: 20px; padding: 16px; background: #1a110c; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px;">
        <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 0.12em; color: #ff633e; text-transform: uppercase;">Project Brief</p>
        <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #f7f5f0; white-space: pre-wrap;">${escapeHtml(payload.projectDescription)}</p>
      </div>

      <p style="margin: 20px 0 0; font-size: 12px; color: #a69f96;">
        View &amp; manage all enquiries inside your Studio Portal: https://nirmanstudio.app/portal
      </p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `Nirman Studio Enquiries <${user}>`,
      to: recipients.join(", "),
      replyTo: payload.email,
      subject,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error("Failed to send enquiry email via SMTP:", err);
    return { sent: false, reason: "SMTP send failed" };
  }
}
