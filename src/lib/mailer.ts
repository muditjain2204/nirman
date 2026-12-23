import nodemailer, { type Transporter } from "nodemailer";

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

export interface OwnerReplyEmailPayload {
  referenceId: string;
  clientEmail: string;
  clientName: string;
  businessName: string;
  replyText: string;
}

export interface PaymentReceiptEmailPayload {
  receipt: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  packageName: string;
  paymentType: string;
  amountInr: number;
  customerName: string;
  customerEmail: string;
  customerWhatsapp: string | null;
}

export interface CustomQuotationEmailPayload {
  referenceId: string;
  clientName: string;
  businessName: string;
  clientEmail: string;
  phone: string;
  whatsapp: string;
  businessCategory: string;
  projectTypeLabel: string;
  approxBudget: string;
  preferredTimeline: string;
  specialRequirements: string;
  selectedCount: number;
  developmentSubtotalInr: number;
  sharedDeductionInr: number;
  discountInr: number;
  finalTotalInr: number;
  plainSummary: string;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getSmtpTransport(): {
  transporter: Transporter;
  user: string;
} | null {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;

  const host = process.env.SMTP_HOST || "smtp.zoho.in";
  const port = Number(process.env.SMTP_PORT || "465");

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  return { transporter, user };
}

/**
 * Sends an instant notification email via Zoho (or configured SMTP) when a visitor submits an enquiry.
 * Fails gracefully if SMTP credentials are not configured yet so DB persistence is never blocked.
 */
export async function sendEnquiryNotification(
  payload: EnquiryEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  const smtp = getSmtpTransport();
  if (!smtp) {
    return { sent: false, reason: "SMTP credentials not configured" };
  }

  const recipients = (
    process.env.ENQUIRY_TO_EMAIL ||
    process.env.ADMIN_EMAILS ||
    smtp.user
  )
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);

  if (recipients.length === 0) {
    return { sent: false, reason: "No recipient addresses configured" };
  }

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
    ``,
    `Reply & mark as Seen by Owner in Studio Portal: https://nirmanstudio.app/portal`,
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
        Reply &amp; mark this brief as Seen by Owner: <a href="https://nirmanstudio.app/portal" style="color: #ff633e;">Open Studio Portal</a>
      </p>
    </div>
  `;

  try {
    await smtp.transporter.sendMail({
      from: `Nirman Studio Enquiries <${smtp.user}>`,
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

/**
 * Emails the client directly when the studio owner replies in the portal and marks their enquiry as seen.
 */
export async function sendOwnerReplyEmail(
  payload: OwnerReplyEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  const smtp = getSmtpTransport();
  if (!smtp) {
    return { sent: false, reason: "SMTP credentials not configured" };
  }

  const subject = `Re: Your Nirman Studio Enquiry (${payload.referenceId}) — ${payload.businessName}`;
  const text = [
    `Hi ${payload.clientName},`,
    ``,
    `Your enquiry (${payload.referenceId}) has been reviewed by Nirman Studio:`,
    ``,
    payload.replyText,
    ``,
    `Track your enquiry status live: https://nirmanstudio.app/contact?ref=${encodeURIComponent(payload.referenceId)}`,
    ``,
    `— Nirman Studio`,
    `agency@nirmanstudio.app`,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #130c08; color: #f7f5f0; padding: 28px; border-radius: 16px;">
      <p style="margin: 0; font-size: 11px; letter-spacing: 0.14em; color: #ff633e; text-transform: uppercase;">
        Nirman Studio · Owner Update (${escapeHtml(payload.referenceId)})
      </p>
      <h2 style="margin: 10px 0 6px; font-size: 20px; color: #f7f5f0;">
        Hi ${escapeHtml(payload.clientName)}, we&apos;ve reviewed your enquiry.
      </h2>
      <div style="margin-top: 16px; padding: 16px; background: #1a110c; border: 1px solid rgba(255,255,255,0.12); border-radius: 12px;">
        <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #f7f5f0; white-space: pre-wrap;">${escapeHtml(payload.replyText)}</p>
      </div>
      <p style="margin: 20px 0 0; font-size: 12px; color: #a69f96;">
        Just reply to this email to continue the conversation, or check your status anytime at
        <a href="https://nirmanstudio.app/contact?ref=${encodeURIComponent(payload.referenceId)}" style="color: #65C8FF;">nirmanstudio.app</a>.
      </p>
    </div>
  `;

  try {
    await smtp.transporter.sendMail({
      from: `Nirman Studio <${smtp.user}>`,
      to: payload.clientEmail,
      replyTo: smtp.user,
      subject,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error("Failed to send owner reply email via SMTP:", err);
    return { sent: false, reason: "SMTP send failed" };
  }
}

/**
 * Emails both the client and Nirman Studio when a Razorpay payment verifies cleanly.
 */
export async function sendPaymentConfirmationEmail(
  payload: PaymentReceiptEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  const smtp = getSmtpTransport();
  if (!smtp) {
    return { sent: false, reason: "SMTP credentials not configured" };
  }

  const adminRecipients = (
    process.env.ENQUIRY_TO_EMAIL ||
    process.env.ADMIN_EMAILS ||
    smtp.user
  )
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);

  const formattedAmount = `₹${payload.amountInr.toLocaleString("en-IN")}`;
  const subject = `[Nirman Studio] Payment Confirmed (${formattedAmount}) — ${payload.packageName}`;

  const text = [
    `Payment Confirmed — Nirman Studio`,
    `Receipt: ${payload.receipt}`,
    `Package: ${payload.packageName} (${payload.paymentType})`,
    `Amount Paid: ${formattedAmount} INR`,
    `Razorpay Payment ID: ${payload.razorpayPaymentId}`,
    `Razorpay Order ID: ${payload.razorpayOrderId}`,
    `Customer: ${payload.customerName} (${payload.customerEmail})`,
    payload.customerWhatsapp ? `WhatsApp: ${payload.customerWhatsapp}` : "",
    ``,
    `View payment history in Portal: https://nirmanstudio.app/portal`,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #130c08; color: #f7f5f0; padding: 28px; border-radius: 16px;">
      <p style="margin: 0; font-size: 11px; letter-spacing: 0.14em; color: #4ADE80; text-transform: uppercase;">
        Payment Confirmed · Razorpay Verified
      </p>
      <h2 style="margin: 10px 0 6px; font-size: 22px; color: #f7f5f0;">
        Thank you, ${escapeHtml(payload.customerName)} — ${escapeHtml(formattedAmount)} received.
      </h2>
      <p style="margin: 0 0 18px; font-size: 13px; color: #a69f96;">
        ${escapeHtml(payload.packageName)} · ${escapeHtml(payload.paymentType)}
      </p>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px; background: #1a110c; border-radius: 12px;">
        <tr><td style="padding: 10px 14px; color: #a69f96;">Receipt</td><td style="padding: 10px 14px; font-family: monospace;">${escapeHtml(payload.receipt)}</td></tr>
        <tr><td style="padding: 10px 14px; color: #a69f96;">Payment ID</td><td style="padding: 10px 14px; font-family: monospace;">${escapeHtml(payload.razorpayPaymentId)}</td></tr>
        <tr><td style="padding: 10px 14px; color: #a69f96;">Order ID</td><td style="padding: 10px 14px; font-family: monospace;">${escapeHtml(payload.razorpayOrderId)}</td></tr>
        <tr><td style="padding: 10px 14px; color: #a69f96;">Amount</td><td style="padding: 10px 14px; color: #ff633e; font-weight: 600;">${escapeHtml(formattedAmount)} INR</td></tr>
      </table>
      <p style="margin: 20px 0 0; font-size: 12px; color: #a69f96;">
        Track your project anytime in your <a href="https://nirmanstudio.app/portal" style="color: #65C8FF;">Client Portal</a>.
      </p>
    </div>
  `;

  try {
    await smtp.transporter.sendMail({
      from: `Nirman Studio Billing <${smtp.user}>`,
      to: payload.customerEmail,
      bcc: adminRecipients.join(", "),
      replyTo: smtp.user,
      subject,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error("Failed to send payment confirmation email:", err);
    return { sent: false, reason: "SMTP send failed" };
  }
}

/**
 * Emails Nirman Studio when a visitor or admin submits a Custom Build quotation enquiry.
 */
export async function sendCustomQuotationNotification(
  payload: CustomQuotationEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  const smtp = getSmtpTransport();
  if (!smtp) {
    return { sent: false, reason: "SMTP credentials not configured" };
  }

  const recipients = (
    process.env.ENQUIRY_TO_EMAIL ||
    process.env.ADMIN_EMAILS ||
    smtp.user
  )
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);

  if (recipients.length === 0) {
    return { sent: false, reason: "No recipient addresses configured" };
  }

  const cleanPhone = payload.whatsapp.replace(/\D/g, "");
  const whatsappLink = cleanPhone ? `https://wa.me/${cleanPhone}` : "";
  const formattedFinal = `₹${payload.finalTotalInr.toLocaleString("en-IN")}`;
  const subject = `[Nirman Studio] Custom Build Quotation ${payload.referenceId} (${formattedFinal}) — ${payload.businessName}`;

  const text = [
    payload.plainSummary,
    "",
    `Client Phone: ${payload.phone}`,
    `WhatsApp: ${payload.whatsapp}${whatsappLink ? ` (${whatsappLink})` : ""}`,
    `Email: ${payload.clientEmail}`,
    `Business Category: ${payload.businessCategory}`,
    `Approximate Budget: ${payload.approxBudget || "Not specified"}`,
    `Preferred Timeline: ${payload.preferredTimeline || "Not specified"}`,
    payload.specialRequirements ? `Special Requirements:\n${payload.specialRequirements}` : "",
    "",
    "Manage quotation in Admin Console: https://nirmanstudio.app/portal/custom-build",
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 640px; margin: 0 auto; background: #130c08; color: #f7f5f0; padding: 28px; border-radius: 16px;">
      <p style="margin: 0; font-size: 11px; letter-spacing: 0.14em; color: #ff633e; text-transform: uppercase;">
        Nirman Studio · Custom Build Quotation
      </p>
      <h2 style="margin: 8px 0 4px; font-size: 22px; color: #f7f5f0;">
        ${escapeHtml(payload.businessName)} (${escapeHtml(payload.referenceId)})
      </h2>
      <p style="margin: 0 0 18px; font-size: 13px; color: #a69f96;">
        ${escapeHtml(payload.projectTypeLabel)} · ${payload.selectedCount} selected items · Final Quote: <strong style="color: #ff633e;">${escapeHtml(formattedFinal)}</strong>
      </p>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px; background: #1a110c; border-radius: 12px;">
        <tr><td style="padding: 8px 14px; color: #a69f96; width: 160px;">Client Name</td><td style="padding: 8px 14px;">${escapeHtml(payload.clientName)}</td></tr>
        <tr><td style="padding: 8px 14px; color: #a69f96;">Email</td><td style="padding: 8px 14px;"><a href="mailto:${escapeHtml(payload.clientEmail)}" style="color: #65C8FF;">${escapeHtml(payload.clientEmail)}</a></td></tr>
        <tr><td style="padding: 8px 14px; color: #a69f96;">Phone / WhatsApp</td><td style="padding: 8px 14px;">${escapeHtml(payload.phone)} / ${escapeHtml(payload.whatsapp)}${whatsappLink ? ` · <a href="${escapeHtml(whatsappLink)}" style="color: #4ADE80;">WhatsApp</a>` : ""}</td></tr>
        <tr><td style="padding: 8px 14px; color: #a69f96;">Category</td><td style="padding: 8px 14px;">${escapeHtml(payload.businessCategory)}</td></tr>
        <tr><td style="padding: 8px 14px; color: #a69f96;">Approx Budget</td><td style="padding: 8px 14px;">${escapeHtml(payload.approxBudget || "—")}</td></tr>
        <tr><td style="padding: 8px 14px; color: #a69f96;">Timeline</td><td style="padding: 8px 14px;">${escapeHtml(payload.preferredTimeline || "—")}</td></tr>
      </table>
      ${
        payload.specialRequirements
          ? `<div style="margin-top: 16px; padding: 14px; background: #1a110c; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px;">
              <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 0.12em; color: #ff633e; text-transform: uppercase;">Special Requirements</p>
              <p style="margin: 0; font-size: 13px; line-height: 1.5; white-space: pre-wrap;">${escapeHtml(payload.specialRequirements)}</p>
            </div>`
          : ""
      }
      <p style="margin: 18px 0 0; font-size: 12px; color: #a69f96;">
        Open quotation console: <a href="https://nirmanstudio.app/portal/custom-build" style="color: #ff633e;">nirmanstudio.app/portal/custom-build</a>
      </p>
    </div>
  `;

  try {
    await smtp.transporter.sendMail({
      from: `Nirman Studio Quotations <${smtp.user}>`,
      to: recipients.join(", "),
      replyTo: payload.clientEmail,
      subject,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error("Failed to send custom quotation email via SMTP:", err);
    return { sent: false, reason: "SMTP send failed" };
  }
}
