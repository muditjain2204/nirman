import { siteConfig } from "@/config/site";
import type { ShopifyAddonItem } from "@/config/shopify/addons";
import type { ShopifyPlanConfig } from "@/config/shopify/plans";
import {
  formatShopifyInr,
  type ShopifyQuoteCalculation,
} from "@/config/shopify/pricing";

function esc(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Opens a branded A4 printable Shopify quotation view with zero extra dependencies.
 */
export function openShopifyQuotationPrintView(input: {
  plan: ShopifyPlanConfig;
  selectedAddons: ShopifyAddonItem[];
  includeMaintenance: boolean;
  extraProductCount: number;
  extraProductRate: number;
  calc: ShopifyQuoteCalculation;
}): boolean {
  const win = window.open("", "_blank", "width=960,height=1100");
  if (!win) return false;

  const issuedDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const logoUrl = `${window.location.origin}/images/nirman-logo.png`;

  const addonRows = input.selectedAddons
    .map((addon) => {
      let amountText = addon.priceDisplay;
      if (addon.isPerUnit) {
        amountText = `${input.extraProductCount} × ${formatShopifyInr(
          input.extraProductRate
        )} = ${formatShopifyInr(input.extraProductCount * input.extraProductRate)}`;
      }
      return `
      <tr>
        <td style="padding:8px 10px;border-bottom:1px solid #e8e6e1;">
          <strong>${esc(addon.title)}</strong>
          <div style="font-size:11px;color:#59544e;">${esc(addon.recurringNote)}</div>
        </td>
        <td style="padding:8px 10px;border-bottom:1px solid #e8e6e1;text-align:right;font-family:monospace;white-space:nowrap;">
          ${esc(amountText)}
        </td>
      </tr>`;
    })
    .join("");

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Nirman Studio — Shopify Basic Quotation</title>
  <style>
    @page { size: A4; margin: 16mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #171717; margin: 0; background: #fff; }
    .wrap { max-width: 820px; margin: 0 auto; padding: 20px; }
    .no-print { display: flex; justify-content: flex-end; margin-bottom: 14px; }
    @media print { .no-print { display: none !important; } .wrap { padding: 0; } }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="no-print">
      <button onclick="window.print()" style="background:#f24e1e;color:#fff;border:none;padding:10px 18px;border-radius:999px;font-weight:600;cursor:pointer;">Print / Save as PDF</button>
    </div>

    <header style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #130c08;padding-bottom:16px;margin-bottom:20px;">
      <div style="display:flex;align-items:center;gap:12px;">
        <img src="${esc(logoUrl)}" alt="Nirman Studio" style="width:44px;height:44px;border-radius:10px;" />
        <div>
          <h1 style="margin:0;font-size:20px;">NIRMAN STUDIO</h1>
          <p style="margin:2px 0 0;font-size:11px;color:#59544e;font-family:monospace;">WE BUILD. YOU GROW. · https://nirmanstudio.app</p>
        </div>
      </div>
      <div style="text-align:right;">
        <p style="margin:0;font-size:11px;font-family:monospace;color:#f24e1e;font-weight:700;text-transform:uppercase;">Shopify Quotation</p>
        <p style="margin:4px 0 0;font-size:12px;color:#59544e;">Issued: ${esc(issuedDate)}</p>
        <p style="margin:2px 0 0;font-size:11px;color:#59544e;">Plan: ${esc(input.plan.name)}</p>
      </div>
    </header>

    <section style="background:#f7f5f0;border:1px solid #e8e6e1;border-radius:12px;padding:14px 16px;margin-bottom:20px;font-size:12px;">
      <strong style="display:block;font-size:14px;">${esc(input.plan.packageName)}</strong>
      <p style="margin:4px 0 0;color:#59544e;">Includes ${input.plan.includedSubscriptionMonths} months of Shopify Basic subscription coverage (Nirman Studio package benefit, not a Shopify free trial) and ${input.plan.includedMaintenanceMonths} month complimentary maintenance.</p>
    </section>

    <table style="width:100%;border-collapse:collapse;font-size:12px;">
      <thead>
        <tr style="background:#130c08;color:#f7f5f0;">
          <th style="padding:10px;text-align:left;">Package / Selected Add-on</th>
          <th style="padding:10px;text-align:right;width:180px;">Estimated Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="padding:10px;border-bottom:1px solid #e8e6e1;">
            <strong>${esc(input.plan.packageName)}</strong>
            <div style="font-size:11px;color:#59544e;">Design, setup, payment gateway, manual COD, basic shipping, basic SEO, testing, launch training, 3 months Shopify Basic subscription &amp; Month 1 maintenance.</div>
          </td>
          <td style="padding:10px;border-bottom:1px solid #e8e6e1;text-align:right;font-family:monospace;font-weight:700;">${esc(formatShopifyInr(input.plan.basePackagePrice))}</td>
        </tr>
        ${addonRows}
      </tbody>
    </table>

    <div style="display:flex;justify-content:flex-end;margin-top:20px;">
      <table style="width:360px;border-collapse:collapse;font-size:12px;">
        <tr><td style="padding:6px 0;color:#59544e;">One-Time Initial Investment</td><td style="padding:6px 0;text-align:right;font-family:monospace;font-weight:700;font-size:15px;color:#f24e1e;">${esc(formatShopifyInr(input.calc.oneTimeInitialTotal))}</td></tr>
        <tr><td style="padding:6px 0;color:#59544e;">Shopify Subscription (Month 4+)</td><td style="padding:6px 0;text-align:right;font-family:monospace;">${esc(formatShopifyInr(input.calc.shopifyMonthlyFromMonth4))}/mo</td></tr>
        <tr><td style="padding:6px 0;color:#59544e;">Optional Maintenance (Month 2+)</td><td style="padding:6px 0;text-align:right;font-family:monospace;">${input.includeMaintenance ? `${esc(formatShopifyInr(input.calc.maintenanceMonthly))}/mo` : "Not selected"}</td></tr>
        <tr><td style="padding:6px 0;color:#59544e;">Combined Recurring (Month 4+)</td><td style="padding:6px 0;text-align:right;font-family:monospace;font-weight:600;">${esc(formatShopifyInr(input.calc.combinedMonthlyFromMonth4))}/mo</td></tr>
        <tr style="border-top:2px solid #130c08;">
          <td style="padding:10px 0;font-weight:700;">Estimated First-Year Total (Monthly Billing)</td>
          <td style="padding:10px 0;text-align:right;font-family:monospace;font-weight:700;font-size:15px;">${esc(formatShopifyInr(input.calc.estimatedFirstYearTotal))}</td>
        </tr>
      </table>
    </div>

    ${
      input.calc.customQuoteItems.length > 0
        ? `<div style="margin-top:14px;padding:12px;border:1px dashed #f24e1e;border-radius:10px;font-size:11px;">
            <strong>Items Quoted Separately:</strong> ${esc(input.calc.customQuoteItems.map((i) => i.title).join(", "))}
          </div>`
        : ""
    }

    <footer style="margin-top:24px;border-top:1px solid #e8e6e1;padding-top:12px;font-size:11px;color:#59544e;line-height:1.55;">
      <p style="margin:0;"><strong>Subscription Coverage:</strong> First 3 months of Shopify Basic begin from the agreed subscription activation date. From Month 4 onwards, you pay Shopify directly at Shopify's applicable rates (reference: ${esc(formatShopifyInr(input.plan.shopifyMonthlyPrice))}/mo or ${esc(formatShopifyInr(input.plan.shopifyAnnualMonthlyEquivalent))}/mo annual equivalent billed annually, plus applicable taxes).</p>
      <p style="margin:6px 0 0;"><strong>Exclusions:</strong> Domain purchase/renewal, premium themes, paid apps, payment gateway fees, Shopify 2% third-party transaction fee, courier/COD/RTO charges, SMS/WhatsApp usage fees, ads, business email hosting, and applicable taxes are excluded from fixed estimates above.</p>
      <p style="margin:6px 0 0;color:#171717;font-weight:600;">Final pricing, product upload allowance, and timelines are subject to mutual scope approval. Agency rates shown are proposed Nirman Studio fees, not official Shopify charges.</p>
      <p style="margin:8px 0 0;font-family:monospace;">${esc(siteConfig.contact.email)} · WhatsApp: ${esc(siteConfig.contact.whatsappDisplay)} · https://nirmanstudio.app</p>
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
