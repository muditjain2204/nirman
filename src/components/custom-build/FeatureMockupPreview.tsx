"use client";

import Image from "next/image";
import {
  Bell,
  CheckCircle2,
  CreditCard,
  MapPin,
  Package,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  TrendingUp,
  Users,
} from "lucide-react";
import type { PreviewKey } from "@/data/custom-build-catalog";

interface FeatureMockupPreviewProps {
  previewKey: PreviewKey;
  imageUrl?: string | null;
  title?: string;
  size?: "sm" | "lg";
}

function BrowserChrome({
  url,
  children,
  size,
}: {
  url: string;
  children: React.ReactNode;
  size: "sm" | "lg";
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-[#171717]/15 bg-[#f7f5f0] text-[#171717] shadow-sm ${
        size === "lg" ? "w-full" : "h-36 w-full"
      }`}
    >
      <div className="flex items-center gap-1.5 border-b border-[#171717]/10 bg-[#e8e6e1] px-2.5 py-1.5">
        <span className="h-2 w-2 rounded-full bg-[#f24e1e]" />
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span className="ml-2 truncate rounded bg-white/80 px-2 py-0.5 font-mono text-[9px] text-[#59544e]">
          {url}
        </span>
      </div>
      <div className={size === "lg" ? "h-[360px] overflow-hidden" : "h-[112px] overflow-hidden"}>
        {children}
      </div>
    </div>
  );
}

function PhoneChrome({
  children,
  size,
  title,
}: {
  children: React.ReactNode;
  size: "sm" | "lg";
  title?: string;
}) {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#130c08] via-[#1a110c] to-[#271810] p-2">
      <div
        className={`relative overflow-hidden rounded-[20px] border-2 border-white/20 bg-[#f7f5f0] text-[#171717] shadow-lg ${
          size === "lg" ? "h-[400px] w-[210px]" : "h-[126px] w-[72px] rounded-[12px]"
        }`}
      >
        <div
          className={`mx-auto mt-1 rounded-full bg-[#171717] ${
            size === "lg" ? "h-3.5 w-16" : "h-1.5 w-6"
          }`}
        />
        {title && size === "lg" ? (
          <div className="mt-1 border-b border-[#171717]/10 px-3 py-1.5 text-[10px] font-semibold text-[#171717]">
            {title}
          </div>
        ) : null}
        <div className={size === "lg" ? "h-[346px] overflow-hidden p-2.5" : "h-[110px] overflow-hidden p-1"}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function FeatureMockupPreview({
  previewKey,
  imageUrl,
  title,
  size = "sm",
}: FeatureMockupPreviewProps) {
  const isLg = size === "lg";

  if (imageUrl) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-[#171717]/15 bg-[#130c08] ${
          isLg ? "h-[380px] w-full" : "h-36 w-full"
        }`}
      >
        <Image
          src={imageUrl}
          alt={title || "Feature preview"}
          fill
          sizes={isLg ? "(max-width: 768px) 100vw, 800px" : "280px"}
          className="object-cover"
          unoptimized
        />
      </div>
    );
  }

  // WEBSITE MOCKUPS
  if (previewKey.startsWith("web-")) {
    switch (previewKey) {
      case "web-homepage":
        return (
          <BrowserChrome url="yourbrand.in" size={size}>
            <div className="relative h-full w-full">
              <Image
                src="/images/projects/maa-laxmi-store.png"
                alt="Editorial e-commerce homepage preview"
                fill
                sizes={isLg ? "800px" : "280px"}
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#130c08]/90 via-[#130c08]/40 to-transparent p-2.5 text-[#f7f5f0]">
                <p className={`font-semibold ${isLg ? "text-base" : "text-[10px]"}`}>
                  Editorial Storefront Hero
                </p>
                {isLg ? (
                  <p className="mt-1 text-xs text-white/80">
                    Banners, category rails, bestsellers, and mobile-first navigation.
                  </p>
                ) : null}
              </div>
            </div>
          </BrowserChrome>
        );
      case "web-listing":
        return (
          <BrowserChrome url="yourbrand.in/shop/sarees" size={size}>
            <div className={`grid h-full grid-cols-12 gap-2 ${isLg ? "p-4" : "p-2"}`}>
              <div className="col-span-3 space-y-1.5 rounded-lg bg-[#e8e6e1] p-1.5">
                <div className={`font-mono font-semibold text-[#59544e] ${isLg ? "text-[10px]" : "text-[7px]"}`}>
                  FILTERS
                </div>
                {["Banarasi", "Silk", "Bridal", "Under ₹5k"].map((chip) => (
                  <div
                    key={chip}
                    className={`rounded bg-white px-1.5 py-0.5 text-[#171717] ${
                      isLg ? "text-[10px]" : "truncate text-[6px]"
                    }`}
                  >
                    {chip}
                  </div>
                ))}
              </div>
              <div className="col-span-9 grid grid-cols-3 gap-1.5">
                {[
                  { img: "/images/projects/maa-laxmi-store.png", name: "Royal Silk", price: "₹4,990" },
                  { img: "/images/projects/vastraa-couture.png", name: "Ivory Kurta", price: "₹3,450" },
                  { img: "/images/projects/kanak-fine-jewels.png", name: "Kundan Set", price: "₹8,200" },
                ].map((item) => (
                  <div key={item.name} className="overflow-hidden rounded-lg border border-[#171717]/10 bg-white">
                    <div className={`relative w-full ${isLg ? "h-48" : "h-14"}`}>
                      <Image src={item.img} alt={item.name} fill sizes="200px" className="object-cover" />
                    </div>
                    <div className="p-1">
                      <p className={`truncate font-semibold ${isLg ? "text-xs" : "text-[7px]"}`}>{item.name}</p>
                      <p className={`font-mono text-[#f24e1e] ${isLg ? "text-[11px]" : "text-[7px]"}`}>{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </BrowserChrome>
        );
      case "web-detail":
        return (
          <BrowserChrome url="yourbrand.in/product/royal-silk" size={size}>
            <div className={`grid h-full grid-cols-2 gap-3 ${isLg ? "p-5" : "p-2"}`}>
              <div className="relative overflow-hidden rounded-lg border border-[#171717]/10">
                <Image
                  src="/images/projects/vastraa-couture.png"
                  alt="Product detail preview"
                  fill
                  sizes="400px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <span className={`rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-emerald-700 ${isLg ? "text-[10px]" : "text-[6px]"}`}>
                    IN STOCK
                  </span>
                  <p className={`mt-1 font-semibold ${isLg ? "text-lg" : "text-[9px]"}`}>
                    Handloom Festive Set
                  </p>
                  <p className={`font-mono font-bold text-[#f24e1e] ${isLg ? "mt-1 text-base" : "text-[8px]"}`}>
                    ₹3,890 <span className="font-normal text-[#59544e] line-through">₹4,990</span>
                  </p>
                  <div className="mt-2 flex gap-1">
                    {["S", "M", "L", "XL"].map((s, idx) => (
                      <span
                        key={s}
                        className={`rounded border px-1.5 py-0.5 font-mono ${
                          idx === 1 ? "border-[#171717] bg-[#171717] text-white" : "border-[#171717]/20"
                        } ${isLg ? "text-xs" : "text-[6px]"}`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`rounded-full bg-[#f24e1e] text-center font-semibold text-white ${isLg ? "py-2 text-xs" : "py-1 text-[7px]"}`}>
                  Add to Cart
                </div>
              </div>
            </div>
          </BrowserChrome>
        );
      case "web-cart":
        return (
          <BrowserChrome url="yourbrand.in/cart" size={size}>
            <div className={`grid h-full grid-cols-12 gap-2 ${isLg ? "p-5" : "p-2"}`}>
              <div className="col-span-7 space-y-2">
                {["Royal Banarasi Saree", "Festive Gift Box"].map((item, i) => (
                  <div key={item} className="flex items-center justify-between rounded-lg border border-[#171717]/10 bg-white p-2">
                    <div>
                      <p className={`font-semibold ${isLg ? "text-sm" : "text-[7px]"}`}>{item}</p>
                      <p className={`font-mono text-[#59544e] ${isLg ? "text-xs" : "text-[6px]"}`}>Qty: {i === 0 ? "1" : "2"}</p>
                    </div>
                    <span className={`font-mono font-bold text-[#171717] ${isLg ? "text-sm" : "text-[7px]"}`}>
                      {i === 0 ? "₹4,990" : "₹1,400"}
                    </span>
                  </div>
                ))}
              </div>
              <div className="col-span-5 flex flex-col justify-between rounded-lg bg-[#130c08] p-2.5 text-[#f7f5f0]">
                <div>
                  <p className={`font-mono text-[#ff633e] uppercase ${isLg ? "text-[10px]" : "text-[6px]"}`}>Summary</p>
                  <p className={`mt-1 font-mono font-bold ${isLg ? "text-xl" : "text-[10px]"}`}>₹6,390</p>
                  {isLg ? (
                    <div className="mt-3 rounded border border-white/20 bg-white/5 px-2 py-1 text-[11px] text-white/70">
                      Coupon: FESTIVE10
                    </div>
                  ) : null}
                </div>
                <div className={`rounded-full bg-[#f24e1e] text-center font-semibold text-white ${isLg ? "py-2 text-xs" : "py-1 text-[6px]"}`}>
                  Checkout
                </div>
              </div>
            </div>
          </BrowserChrome>
        );
      case "web-checkout":
        return (
          <BrowserChrome url="yourbrand.in/checkout" size={size}>
            <div className={`grid h-full grid-cols-12 gap-2 ${isLg ? "p-5" : "p-2"}`}>
              <div className="col-span-7 space-y-1.5 rounded-lg border border-[#171717]/10 bg-white p-2">
                <p className={`font-semibold ${isLg ? "text-sm" : "text-[7px]"}`}>Delivery &amp; Payment</p>
                <div className={`rounded border border-[#f24e1e]/40 bg-[#f24e1e]/5 px-2 py-1 ${isLg ? "text-xs" : "text-[6px]"}`}>
                  UPI / GPay / PhonePe (Razorpay)
                </div>
                <div className={`rounded border border-[#171717]/10 px-2 py-1 ${isLg ? "text-xs" : "text-[6px]"}`}>
                  Debit / Credit Card · NetBanking
                </div>
                <div className={`rounded border border-[#171717]/10 px-2 py-1 ${isLg ? "text-xs" : "text-[6px]"}`}>
                  Cash on Delivery (COD)
                </div>
              </div>
              <div className="col-span-5 flex flex-col justify-between rounded-lg bg-[#e8e6e1] p-2">
                <div className="space-y-1">
                  <div className={`flex justify-between ${isLg ? "text-xs" : "text-[6px]"}`}>
                    <span>Items</span>
                    <span>₹6,390</span>
                  </div>
                  <div className={`flex justify-between ${isLg ? "text-xs" : "text-[6px]"}`}>
                    <span>GST (5%)</span>
                    <span>₹320</span>
                  </div>
                  <div className={`flex justify-between border-t border-[#171717]/15 pt-1 font-bold ${isLg ? "text-sm" : "text-[7px]"}`}>
                    <span>Total</span>
                    <span>₹6,710</span>
                  </div>
                </div>
                <div className={`rounded-full bg-[#171717] text-center font-semibold text-white ${isLg ? "py-2 text-xs" : "py-1 text-[6px]"}`}>
                  Pay Now
                </div>
              </div>
            </div>
          </BrowserChrome>
        );
      case "web-profile":
        return (
          <BrowserChrome url="yourbrand.in/account" size={size}>
            <div className={`grid h-full grid-cols-12 gap-2 ${isLg ? "p-5" : "p-2"}`}>
              <div className="col-span-4 rounded-lg bg-[#130c08] p-2 text-[#f7f5f0]">
                <div className={`font-semibold ${isLg ? "text-sm" : "text-[7px]"}`}>Priya Sharma</div>
                <div className={`mt-1 space-y-1 text-[#a69f96] ${isLg ? "text-xs" : "text-[6px]"}`}>
                  <div className="text-[#ff633e]">My Orders</div>
                  <div>Saved Addresses</div>
                  <div>Wishlist</div>
                </div>
              </div>
              <div className="col-span-8 space-y-1.5">
                {["#NS-4821 · Delivered", "#NS-4899 · Shipped"].map((order) => (
                  <div key={order} className="flex items-center justify-between rounded-lg border border-[#171717]/10 bg-white px-2.5 py-2">
                    <span className={`font-mono font-semibold ${isLg ? "text-xs" : "text-[6.5px]"}`}>{order}</span>
                    <CheckCircle2 className={`text-emerald-600 ${isLg ? "h-4 w-4" : "h-3 w-3"}`} />
                  </div>
                ))}
              </div>
            </div>
          </BrowserChrome>
        );
      case "web-admin":
      case "web-analytics":
        return (
          <BrowserChrome url="admin.yourbrand.in/overview" size={size}>
            <div className={`flex h-full flex-col justify-between bg-[#130c08] text-[#f7f5f0] ${isLg ? "p-5" : "p-2"}`}>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Revenue", val: "₹4.8L" },
                  { label: "Orders", val: "312" },
                  { label: "Customers", val: "1,240" },
                ].map((k) => (
                  <div key={k.label} className="rounded-lg border border-white/10 bg-[#1a110c] p-2">
                    <p className={`font-mono text-[#a69f96] uppercase ${isLg ? "text-[10px]" : "text-[6px]"}`}>{k.label}</p>
                    <p className={`font-mono font-bold text-[#ff633e] ${isLg ? "text-xl" : "text-[10px]"}`}>{k.val}</p>
                  </div>
                ))}
              </div>
              <div className={`flex items-end gap-1.5 rounded-lg border border-white/10 bg-[#1a110c] px-2 pt-3 pb-2 ${isLg ? "h-40" : "h-12"}`}>
                {[38, 52, 46, 68, 82, 74, 96, 88].map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t ${i === 6 ? "bg-[#f24e1e]" : "bg-[#32AFFF]/70"}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </BrowserChrome>
        );
      case "web-inventory":
        return (
          <BrowserChrome url="admin.yourbrand.in/inventory" size={size}>
            <div className={`space-y-1.5 ${isLg ? "p-5" : "p-2"}`}>
              {[
                { sku: "SAR-012", name: "Crimson Banarasi", stock: "24 in stock", ok: true },
                { sku: "JWL-041", name: "Kundan Choker", stock: "3 left (Low)", ok: false },
                { sku: "SWT-008", name: "Kaju Katli 1kg", stock: "58 in stock", ok: true },
              ].map((row) => (
                <div key={row.sku} className="flex items-center justify-between rounded-lg border border-[#171717]/10 bg-white px-2.5 py-1.5">
                  <div>
                    <p className={`font-semibold ${isLg ? "text-sm" : "text-[7px]"}`}>{row.name}</p>
                    <p className={`font-mono text-[#59544e] ${isLg ? "text-[11px]" : "text-[6px]"}`}>{row.sku}</p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono ${
                      row.ok ? "bg-emerald-100 text-emerald-700" : "bg-[#f24e1e]/15 text-[#f24e1e]"
                    } ${isLg ? "text-[11px]" : "text-[6px]"}`}
                  >
                    {row.stock}
                  </span>
                </div>
              ))}
            </div>
          </BrowserChrome>
        );
      case "web-orders":
        return (
          <BrowserChrome url="admin.yourbrand.in/orders" size={size}>
            <div className={`space-y-1.5 ${isLg ? "p-5" : "p-2"}`}>
              {[
                { id: "#ORD-901", user: "Ananya Verma", status: "Paid · Packed", color: "bg-[#32AFFF]/15 text-[#0369a1]" },
                { id: "#ORD-902", user: "Rohan Mehta", status: "Out for Delivery", color: "bg-amber-100 text-amber-800" },
                { id: "#ORD-903", user: "Kavita Nair", status: "Delivered", color: "bg-emerald-100 text-emerald-700" },
              ].map((row) => (
                <div key={row.id} className="flex items-center justify-between rounded-lg border border-[#171717]/10 bg-white px-2.5 py-1.5">
                  <span className={`font-mono font-semibold ${isLg ? "text-xs" : "text-[6.5px]"}`}>
                    {row.id} · {row.user}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 font-mono ${row.color} ${isLg ? "text-[11px]" : "text-[5.5px]"}`}>
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </BrowserChrome>
        );
      case "web-customers":
        return (
          <BrowserChrome url="admin.yourbrand.in/customers" size={size}>
            <div className={`space-y-1.5 ${isLg ? "p-5" : "p-2"}`}>
              {[
                { name: "Aditi Joshi", meta: "12 orders · ₹42,800 LTV" },
                { name: "Siddharth Rao", meta: "7 orders · ₹19,400 LTV" },
                { name: "Meera Patel", meta: "4 orders · ₹11,950 LTV" },
              ].map((c) => (
                <div key={c.name} className="flex items-center gap-2 rounded-lg border border-[#171717]/10 bg-white px-2.5 py-1.5">
                  <Users className={`shrink-0 text-[#f24e1e] ${isLg ? "h-4 w-4" : "h-3 w-3"}`} />
                  <div className="min-w-0">
                    <p className={`truncate font-semibold ${isLg ? "text-sm" : "text-[7px]"}`}>{c.name}</p>
                    <p className={`truncate font-mono text-[#59544e] ${isLg ? "text-xs" : "text-[6px]"}`}>{c.meta}</p>
                  </div>
                </div>
              ))}
            </div>
          </BrowserChrome>
        );
      case "web-coupons":
      case "web-marketing":
        return (
          <BrowserChrome url="admin.yourbrand.in/coupons" size={size}>
            <div className={`grid h-full grid-cols-2 gap-2 ${isLg ? "p-5" : "p-2"}`}>
              {[
                { code: "DIWALI15", desc: "15% off · Min ₹2,500" },
                { code: "WELCOME200", desc: "₹200 flat off · 1st order" },
              ].map((c) => (
                <div key={c.code} className="flex flex-col justify-center rounded-lg border border-dashed border-[#f24e1e] bg-[#f24e1e]/5 p-2">
                  <div className="flex items-center gap-1">
                    <Tag className={`text-[#f24e1e] ${isLg ? "h-4 w-4" : "h-2.5 w-2.5"}`} />
                    <span className={`font-mono font-bold text-[#f24e1e] ${isLg ? "text-sm" : "text-[7px]"}`}>{c.code}</span>
                  </div>
                  <p className={`mt-1 text-[#59544e] ${isLg ? "text-xs" : "text-[6px]"}`}>{c.desc}</p>
                </div>
              ))}
            </div>
          </BrowserChrome>
        );
      case "web-seo":
        return (
          <BrowserChrome url="nirmanstudio.app/seo-ready" size={size}>
            <div className={`flex h-full flex-col justify-center gap-2 bg-white ${isLg ? "p-5" : "p-2"}`}>
              <div className="flex items-center gap-2">
                <TrendingUp className={`text-emerald-600 ${isLg ? "h-5 w-5" : "h-3.5 w-3.5"}`} />
                <span className={`font-semibold text-[#171717] ${isLg ? "text-base" : "text-[8px]"}`}>
                  Core Web Vitals &amp; Schema Ready
                </span>
              </div>
              <div className="flex gap-2">
                {["Sitemap XML", "JSON-LD", "OG Cards", "Speed"].map((b) => (
                  <span key={b} className={`rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-emerald-700 ${isLg ? "text-xs" : "text-[6px]"}`}>
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </BrowserChrome>
        );
      default:
        return (
          <BrowserChrome url="yourbrand.in/marketplace" size={size}>
            <div className={`relative h-full w-full`}>
              <Image
                src="/images/projects/lakkadhaara-furniture.png"
                alt="Advanced marketplace preview"
                fill
                sizes={isLg ? "800px" : "280px"}
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#130c08]/95 to-transparent p-2.5 text-[#f7f5f0]">
                <span className={`font-mono text-[#ff633e] uppercase ${isLg ? "text-xs" : "text-[7px]"}`}>
                  Enterprise · Multi-Vendor &amp; Integrations
                </span>
              </div>
            </div>
          </BrowserChrome>
        );
    }
  }

  // MOBILE APP MOCKUPS
  switch (previewKey) {
    case "app-splash":
      return (
        <PhoneChrome size={size}>
          <div className="flex h-full flex-col items-center justify-center rounded-lg bg-[#130c08] text-center text-[#f7f5f0]">
            <div className={`flex items-center justify-center rounded-xl bg-[#f24e1e] font-display font-bold text-white ${isLg ? "h-16 w-16 text-3xl" : "h-7 w-7 text-xs"}`}>
              N
            </div>
            <p className={`mt-2 font-mono font-semibold tracking-widest uppercase ${isLg ? "text-xs" : "text-[5px]"}`}>
              Brand App
            </p>
            {isLg ? <p className="mt-1 text-[10px] text-[#a69f96]">Android · Play Store Ready</p> : null}
          </div>
        </PhoneChrome>
      );
    case "app-homepage":
      return (
        <PhoneChrome size={size} title="Discover">
          <div className="space-y-1.5">
            <div className={`relative overflow-hidden rounded-lg ${isLg ? "h-32" : "h-11"}`}>
              <Image src="/images/projects/kamal-sweets.jpg" alt="App home banner" fill sizes="200px" className="object-cover" />
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className={`relative overflow-hidden rounded ${isLg ? "h-24" : "h-8"}`}>
                <Image src="/images/projects/sugandh-parfumerie.jpg" alt="Featured" fill sizes="120px" className="object-cover" />
              </div>
              <div className={`relative overflow-hidden rounded ${isLg ? "h-24" : "h-8"}`}>
                <Image src="/images/projects/kanak-fine-jewels.png" alt="New drop" fill sizes="120px" className="object-cover" />
              </div>
            </div>
          </div>
        </PhoneChrome>
      );
    case "app-listing":
      return (
        <PhoneChrome size={size} title="Catalog">
          <div className="flex items-center gap-1 rounded-md border border-[#171717]/15 bg-white px-1.5 py-0.5 text-[#59544e]">
            <Search className={isLg ? "h-3 w-3" : "h-2 w-2"} />
            <span className={isLg ? "text-[10px]" : "text-[5px]"}>Search products...</span>
          </div>
          <div className="mt-1.5 grid grid-cols-2 gap-1">
            {["Silk", "Cotton", "Bridal", "Gift"].map((item) => (
              <div key={item} className="rounded bg-white p-1 shadow-xs">
                <div className={`rounded bg-[#e8e6e1] ${isLg ? "h-20" : "h-6"}`} />
                <p className={`mt-0.5 font-semibold ${isLg ? "text-[10px]" : "text-[5px]"}`}>{item}</p>
              </div>
            ))}
          </div>
        </PhoneChrome>
      );
    case "app-detail":
      return (
        <PhoneChrome size={size} title="Product Details">
          <div className={`relative overflow-hidden rounded-lg ${isLg ? "h-44" : "h-14"}`}>
            <Image src="/images/projects/vastraa-couture.png" alt="App product detail" fill sizes="200px" className="object-cover" />
          </div>
          <p className={`mt-1.5 font-semibold ${isLg ? "text-xs" : "text-[6px]"}`}>Designer Festive Wear</p>
          <p className={`font-mono font-bold text-[#f24e1e] ${isLg ? "text-xs" : "text-[6px]"}`}>₹3,499</p>
          <div className={`mt-2 rounded-full bg-[#f24e1e] text-center font-semibold text-white ${isLg ? "py-1.5 text-[10px]" : "py-0.5 text-[5px]"}`}>
            Add to Cart
          </div>
        </PhoneChrome>
      );
    case "app-cart":
      return (
        <PhoneChrome size={size} title="My Cart">
          <div className="space-y-1.5">
            {["Item 1 · ₹1,999", "Item 2 · ₹899"].map((row) => (
              <div key={row} className="flex items-center gap-1 rounded bg-white p-1.5">
                <ShoppingBag className={`shrink-0 text-[#f24e1e] ${isLg ? "h-3.5 w-3.5" : "h-2 w-2"}`} />
                <span className={`truncate font-mono ${isLg ? "text-[10px]" : "text-[5px]"}`}>{row}</span>
              </div>
            ))}
          </div>
          <div className={`mt-2 rounded-full bg-[#171717] text-center font-semibold text-white ${isLg ? "py-1.5 text-[10px]" : "py-0.5 text-[5px]"}`}>
            Checkout · ₹2,898
          </div>
        </PhoneChrome>
      );
    case "app-checkout":
      return (
        <PhoneChrome size={size} title="Checkout">
          <div className="space-y-1.5">
            <div className="flex items-start gap-1 rounded border border-[#171717]/10 bg-white p-1.5">
              <MapPin className={`shrink-0 text-[#f24e1e] ${isLg ? "h-3.5 w-3.5" : "h-2 w-2"}`} />
              <span className={isLg ? "text-[10px]" : "text-[5px]"}>Saved Home Address</span>
            </div>
            <div className={`rounded bg-[#e8e6e1] p-1.5 font-mono ${isLg ? "text-[10px]" : "text-[5px]"}`}>
              Total Payable: ₹2,898
            </div>
          </div>
        </PhoneChrome>
      );
    case "app-payment":
      return (
        <PhoneChrome size={size} title="Razorpay Pay">
          <div className="space-y-1.5">
            {["UPI (GPay/PhonePe)", "Debit/Credit Card", "Cash on Delivery"].map((opt, idx) => (
              <div
                key={opt}
                className={`flex items-center gap-1 rounded border p-1.5 ${
                  idx === 0 ? "border-[#f24e1e] bg-[#f24e1e]/10" : "border-[#171717]/10 bg-white"
                }`}
              >
                <CreditCard className={`shrink-0 text-[#f24e1e] ${isLg ? "h-3 w-3" : "h-2 w-2"}`} />
                <span className={`truncate ${isLg ? "text-[10px]" : "text-[5px]"}`}>{opt}</span>
              </div>
            ))}
          </div>
        </PhoneChrome>
      );
    case "app-profile":
      return (
        <PhoneChrome size={size} title="Account">
          <div className="rounded-lg bg-[#130c08] p-2 text-center text-[#f7f5f0]">
            <p className={`font-semibold ${isLg ? "text-xs" : "text-[5.5px]"}`}>Aarav Singh</p>
            {isLg ? <p className="text-[10px] text-[#a69f96]">+91 98XXX XXXXX</p> : null}
          </div>
          <div className={`mt-1.5 space-y-1 ${isLg ? "text-[10px]" : "text-[5px]"}`}>
            <div className="rounded bg-white px-2 py-1">Orders &amp; Tracking</div>
            <div className="rounded bg-white px-2 py-1">Saved Addresses</div>
            <div className="rounded bg-white px-2 py-1">Support</div>
          </div>
        </PhoneChrome>
      );
    case "app-tracking":
      return (
        <PhoneChrome size={size} title="Order Tracking">
          <div className="space-y-2 p-1">
            {["Confirmed", "Packed", "Shipped", "Delivered"].map((step, i) => (
              <div key={step} className="flex items-center gap-1.5">
                <span
                  className={`rounded-full ${i < 3 ? "bg-[#f24e1e]" : "bg-[#171717]/20"} ${
                    isLg ? "h-3 w-3" : "h-1.5 w-1.5"
                  }`}
                />
                <span className={`font-mono ${isLg ? "text-[10px]" : "text-[5px]"}`}>{step}</span>
              </div>
            ))}
          </div>
        </PhoneChrome>
      );
    case "app-notifications":
      return (
        <PhoneChrome size={size} title="Alerts">
          <div className="space-y-1.5">
            {["Order #881 Confirmed", "Dispatched via Courier", "Weekend Offer Live"].map((msg) => (
              <div key={msg} className="flex items-start gap-1 rounded border border-[#171717]/10 bg-white p-1.5">
                <Bell className={`shrink-0 text-[#f24e1e] ${isLg ? "h-3 w-3" : "h-2 w-2"}`} />
                <span className={`truncate ${isLg ? "text-[10px]" : "text-[5px]"}`}>{msg}</span>
              </div>
            ))}
          </div>
        </PhoneChrome>
      );
    case "app-admin":
      return (
        <PhoneChrome size={size} title="Admin Panel">
          <div className="space-y-1.5">
            <div className="rounded bg-[#130c08] p-2 text-[#f7f5f0]">
              <p className={`font-mono text-[#ff633e] ${isLg ? "text-xs" : "text-[6px]"}`}>₹1.9L Sales</p>
              <p className={`text-[#a69f96] ${isLg ? "text-[10px]" : "text-[5px]"}`}>Web Console Synced</p>
            </div>
            <div className="flex items-center gap-1 rounded bg-white p-1.5">
              <Package className={`text-[#f24e1e] ${isLg ? "h-3 w-3" : "h-2 w-2"}`} />
              <span className={isLg ? "text-[10px]" : "text-[5px]"}>42 Active SKUs</span>
            </div>
          </div>
        </PhoneChrome>
      );
    case "app-deploy":
      return (
        <PhoneChrome size={size} title="Release">
          <div className="flex h-full flex-col items-center justify-center gap-1.5 text-center">
            <ShieldCheck className={`text-emerald-600 ${isLg ? "h-10 w-10" : "h-4 w-4"}`} />
            <p className={`font-semibold ${isLg ? "text-xs" : "text-[5.5px]"}`}>Signed APK / AAB</p>
            <p className={`font-mono text-[#59544e] ${isLg ? "text-[10px]" : "text-[4.5px]"}`}>Play Store Ready</p>
          </div>
        </PhoneChrome>
      );
    default:
      return (
        <PhoneChrome size={size} title="Pro Modules">
          <div className="flex h-full flex-col items-center justify-center gap-1.5 text-center">
            <Sparkles className={`text-[#f24e1e] ${isLg ? "h-10 w-10" : "h-4 w-4"}`} />
            <p className={`font-semibold ${isLg ? "text-xs" : "text-[5.5px]"}`}>Custom Workflows</p>
          </div>
        </PhoneChrome>
      );
  }
}
