import { siteConfig } from "@/config/site";
import type { QuotationProjectType } from "@/data/custom-build-catalog";
import {
  type AdditionalChargeLine,
  type CustomFeatureLine,
  formatInr,
  type QuotationCalculationResult,
} from "@/lib/custom-build-pricing";
import type { ClientInfoPayload } from "./ClientInfoModal";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Opens a branded A4 printable quotation window so users can immediately save
 * as a clean PDF using the browser print engine with zero extra JS bundle weight.
 */
export function openBrandedQuotationPrintView(input: {
  referenceId?: string;
  projectType: QuotationProjectType;
  client: ClientInfoPayload;
  calc: QuotationCalculationResult;
  customFeatures: CustomFeatureLine[];
  additionalCharges: AdditionalChargeLine[];
  discountLabel?: string;
}): boolean {
  const win = window.open("", "_blank", "width=960,height=1100");
  if (!win) return false;

  const issuedDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const validUntil = new Date(Date.now() + 14 * 86_400_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const projectLabel =
    input.projectType === "combined"
      ? "Combined Website + Mobile App"
      : input.projectType === "website"
        ? "Custom Website Development"
        : "Custom Mobile Application";

  const logoUrl = `${window.location.origin}/images/nirman-logo.png`;

  const rowsHtml = input.calc.items
    .map(
      (item, idx) => `
      <tr>
        <td style="padding:8px 10px;border-bottom:1px solid #e8e6e1;font-family:monospace;color:#59544e;">${idx + 1}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e8e6e1;">
          <strong>${escapeHtml(item.name)}</strong>
          <div style="font-size:11px;color:#59544e;">${escapeHtml(item.categoryName)}${
            input.projectType === "combined"
              ? ` · ${item.projectType === "website" ? "Website" : "Mobile App"}`
              : ""
          }</div>
        </td>
        <td style="padding:8px 10px;border-bottom:1px solid #e8e6e1;text-align:right;font-family:monospace;">
          ${
            item.deduplicatedAsShared
              ? `<span style="color:#047857;font-weight:600;">Included (Shared)</span>`
              : escapeHtml(formatInr(item.quotedPrice))
          }
        </td>
      </tr>`
    )
    .join("");

  const customRowsHtml = input.customFeatures
    .map(
      (c, idx) => `
      <tr>
        <td style="padding:8px 10px;border-bottom:1px solid #e8e6e1;font-family:monospace;color:#59544e;">C${idx + 1}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e8e6e1;">
          <strong>${escapeHtml(c.name)}</strong>
          <div style="font-size:11px;color:#59544e;">Custom Feature · ${escapeHtml(c.category)}</div>
        </td>
        <td style="padding:8px 10px;border-bottom:1px solid #e8e6e1;text-align:right;font-family:monospace;">
          ${escapeHtml(formatInr(c.priceInr))}
        </td>
      </tr>`
    )
    .join("");

  const chargeRowsHtml = input.additionalCharges
    .map(
      (c) => `
      <tr>
        <td style="padding:8px 10px;border-bottom:1px solid #e8e6e1;font-family:monospace;color:#59544e;">+</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e8e6e1;"><strong>${escapeHtml(c.label)}</strong><div style="font-size:11px;color:#59544e;">Additional Integration / Charge</div></td>
        <td style="padding:8px 10px;border-bottom:1px solid #e8e6e1;text-align:right;font-family:monospace;">${escapeHtml(formatInr(c.amountInr))}</td>
      </tr>`
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Nirman Studio Quotation ${escapeHtml(input.referenceId || "")}</title>
  <style>
    @page { size: A4; margin: 16mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #171717; background: #fff; margin: 0; padding: 0; }
    .container { max-width: 820px; margin: 0 auto; padding: 20px; }
    .no-print { margin-bottom: 16px; display: flex; justify-content: flex-end; gap: 8px; }
    @media print { .no-print { display: none !important; } .container { padding: 0; } }
  </style>
</head>
<body>
  <div class="container">
    <div class="no-print">
      <button onclick="window.print()" style="background:#f24e1e;color:#fff;border:none;padding:10px 18px;border-radius:999px;font-weight:600;cursor:pointer;">Save / Print as PDF</button>
    </div>

    <header style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #130c08;padding-bottom:16px;margin-bottom:20px;">
      <div style="display:flex;align-items:center;gap:12px;">
        <img src="${escapeHtml(logoUrl)}" alt="Nirman Studio" style="width:44px;height:44px;border-radius:10px;" />
        <div>
          <h1 style="margin:0;font-size:20px;letter-spacing:-0.02em;">NIRMAN STUDIO</h1>
          <p style="margin:2px 0 0;font-size:11px;color:#59544e;font-family:monospace;">WE BUILD. YOU GROW. · https://nirmanstudio.app</p>
        </div>
      </div>
      <div style="text-align:right;">
        <p style="margin:0;font-size:11px;font-family:monospace;color:#f24e1e;font-weight:700;text-transform:uppercase;">Project Quotation</p>
        <p style="margin:4px 0 0;font-family:monospace;font-size:13px;font-weight:700;">${escapeHtml(input.referenceId || "ESTIMATE-DRAFT")}</p>
        <p style="margin:2px 0 0;font-size:11px;color:#59544e;">Issued: ${escapeHtml(issuedDate)} · Valid until: ${escapeHtml(validUntil)}</p>
      </div>
    </header>

    <section style="display:grid;grid-template-columns:1fr 1fr;gap:16px;background:#f7f5f0;border:1px solid #e8e6e1;border-radius:12px;padding:14px 16px;margin-bottom:20px;font-size:12px;">
      <div>
        <p style="margin:0 0 6px;font-family:monospace;font-size:10px;color:#f24e1e;text-transform:uppercase;">Prepared For</p>
        <p style="margin:0;font-weight:700;font-size:14px;">${escapeHtml(input.client.businessName)}</p>
        <p style="margin:2px 0 0;">${escapeHtml(input.client.clientName)} (${escapeHtml(input.client.businessCategory)})</p>
        <p style="margin:2px 0 0;color:#59544e;">${escapeHtml(input.client.clientEmail)} · ${escapeHtml(input.client.phone)}</p>
      </div>
      <div>
        <p style="margin:0 0 6px;font-family:monospace;font-size:10px;color:#f24e1e;text-transform:uppercase;">Project Overview</p>
        <p style="margin:0;"><strong>Type:</strong> ${escapeHtml(projectLabel)}</p>
        <p style="margin:2px 0 0;"><strong>Estimated Timeline:</strong> ${escapeHtml(input.client.preferredTimeline || "TBD after scope review")}</p>
        <p style="margin:2px 0 0;"><strong>Selected Items:</strong> ${input.calc.selectedCount}</p>
      </div>
    </section>

    <table style="width:100%;border-collapse:collapse;font-size:12px;">
      <thead>
        <tr style="background:#130c08;color:#f7f5f0;">
          <th style="padding:10px;text-align:left;width:44px;">#</th>
          <th style="padding:10px;text-align:left;">Selected Feature / Deliverable</th>
          <th style="padding:10px;text-align:right;width:150px;">Amount (INR)</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
        ${customRowsHtml}
        ${chargeRowsHtml}
      </tbody>
    </table>

    <div style="margin-top:20px;display:flex;justify-content:flex-end;">
      <table style="width:320px;border-collapse:collapse;font-size:12px;">
        ${
          input.calc.sharedDeductionInr > 0
            ? `<tr><td style="padding:6px 0;color:#047857;">Shared Backend Deduction</td><td style="padding:6px 0;text-align:right;font-family:monospace;color:#047857;">-${escapeHtml(formatInr(input.calc.sharedDeductionInr))}</td></tr>`
            : ""
        }
        <tr><td style="padding:6px 0;color:#59544e;">Development Subtotal</td><td style="padding:6px 0;text-align:right;font-family:monospace;">${escapeHtml(formatInr(input.calc.developmentSubtotalInr))}</td></tr>
        ${
          input.calc.customFeaturesTotalInr > 0
            ? `<tr><td style="padding:6px 0;color:#59544e;">Custom Features</td><td style="padding:6px 0;text-align:right;font-family:monospace;">${escapeHtml(formatInr(input.calc.customFeaturesTotalInr))}</td></tr>`
            : ""
        }
        ${
          input.calc.additionalChargesTotalInr > 0
            ? `<tr><td style="padding:6px 0;color:#59544e;">Additional Integrations</td><td style="padding:6px 0;text-align:right;font-family:monospace;">${escapeHtml(formatInr(input.calc.additionalChargesTotalInr))}</td></tr>`
            : ""
        }
        ${
          input.calc.discountInr > 0
            ? `<tr><td style="padding:6px 0;color:#f24e1e;">Discount${input.discountLabel ? ` (${escapeHtml(input.discountLabel)})` : ""}</td><td style="padding:6px 0;text-align:right;font-family:monospace;color:#f24e1e;">-${escapeHtml(formatInr(input.calc.discountInr))}</td></tr>`
            : ""
        }
        <tr style="border-top:2px solid #130c08;">
          <td style="padding:10px 0;font-weight:700;font-size:15px;">Final Quotation</td>
          <td style="padding:10px 0;text-align:right;font-family:monospace;font-weight:700;font-size:16px;color:#f24e1e;">${escapeHtml(formatInr(input.calc.finalTotalInr))}</td>
        </tr>
      </table>
    </div>

    ${
      input.client.specialRequirements
        ? `<div style="margin-top:16px;padding:12px 14px;background:#f7f5f0;border-radius:10px;font-size:12px;">
            <strong style="display:block;margin-bottom:4px;font-size:11px;text-transform:uppercase;color:#59544e;">Special Requirements</strong>
            ${escapeHtml(input.client.specialRequirements)}
          </div>`
        : ""
    }

    <footer style="margin-top:26px;border-top:1px solid #e8e6e1;padding-top:14px;font-size:11px;color:#59544e;line-height:1.6;">
      <p style="margin:0;"><strong>Payment Terms:</strong> 40% advance to kick off discovery &amp; design, 30% on mid-build milestone approval, 30% prior to final deployment/handover (custom milestone terms available on agreement).</p>
      <p style="margin:4px 0 0;"><strong>Third-party Costs:</strong> Domain, cloud hosting, Google Play / Apple Developer accounts, SMS/OTP gateways, and third-party API subscriptions are billed directly by respective providers unless explicitly added above.</p>
      <p style="margin:6px 0 0;color:#171717;font-weight:600;">Final pricing and development timelines are subject to technical review, project scope and mutual approval.</p>
      <p style="margin:8px 0 0;font-family:monospace;">Contact: ${escapeHtml(siteConfig.contact.email)} · WhatsApp: ${escapeHtml(siteConfig.contact.whatsappDisplay)} · https://nirmanstudio.app</p>
    </footer>
  </div>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  return true;
}
