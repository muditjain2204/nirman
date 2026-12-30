import {
  BarChart3,
  CheckCircle2,
  LayoutGrid,
  ShoppingCart,
  Smartphone,
  Store,
} from "lucide-react";

/**
 * Generic illustrative storefront, mobile, cart, and admin dashboard mockup.
 * Zero industry-specific examples and zero fabricated sales metrics.
 */
export function ShopifyHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Main Browser Storefront Frame */}
      <div className="overflow-hidden rounded-[22px] border border-white/15 bg-[#1a110c] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.75)]">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#130c08] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff633e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#95BF47]" />
          </div>
          <span className="rounded-full bg-white/5 px-3 py-0.5 font-mono text-[10px] text-[#a69f96]">
            yourbusiness.in
          </span>
          <Store className="h-3.5 w-3.5 text-[#95BF47]" aria-hidden="true" />
        </div>

        <div className="bg-[#f7f5f0] p-4 text-[#171717]">
          {/* Storefront Header Bar */}
          <div className="flex items-center justify-between border-b border-[#171717]/10 pb-2.5">
            <span className="font-mono text-[11px] font-bold tracking-wider uppercase">
              Online Store
            </span>
            <div className="flex items-center gap-3 text-[10px] text-[#59544e]">
              <span>Products</span>
              <span>Collections</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#130c08] px-2 py-0.5 font-mono text-[9px] text-[#f7f5f0]">
                <ShoppingCart className="h-2.5 w-2.5 text-[#ff633e]" aria-hidden="true" />
                Cart
              </span>
            </div>
          </div>

          {/* Product Listing Grid */}
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {[
              { name: "Product A", tag: "Collection" },
              { name: "Product B", tag: "Featured" },
              { name: "Product C", tag: "New" },
            ].map((item, idx) => (
              <div
                key={item.name}
                className="rounded-xl border border-[#171717]/10 bg-white p-2"
              >
                <div
                  className={`flex h-16 items-center justify-center rounded-lg ${
                    idx === 1
                      ? "bg-gradient-to-br from-[#f24e1e]/15 to-[#ff633e]/10"
                      : "bg-[#e8e6e1]"
                  }`}
                >
                  <LayoutGrid className="h-5 w-5 text-[#59544e]/60" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-[11px] font-semibold text-[#171717]">
                  {item.name}
                </p>
                <p className="font-mono text-[9px] text-[#59544e]">{item.tag}</p>
              </div>
            ))}
          </div>

          {/* Bottom Split: Admin Dashboard & Mobile Preview */}
          <div className="mt-3 grid grid-cols-12 gap-2.5">
            <div className="col-span-7 rounded-xl bg-[#130c08] p-3 text-[#f7f5f0]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-wider text-[#95BF47] uppercase">
                  <BarChart3 className="h-3 w-3" aria-hidden="true" />
                  Admin Dashboard
                </span>
                <span className="font-mono text-[9px] text-[#a69f96]">Live View</span>
              </div>
              <div className="mt-2.5 flex h-12 items-end gap-1.5">
                {[36, 52, 44, 68, 58, 76, 88].map((h, i) => (
                  <span
                    key={i}
                    className={`flex-1 rounded-t ${
                      i === 6 ? "bg-[#95BF47]" : i === 3 ? "bg-[#ff633e]" : "bg-[#32AFFF]/55"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[9px] text-[#a69f96]">
                <span>Orders · Inventory</span>
                <span>Sales Reports</span>
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#171717]/10 bg-white p-2.5">
              <div className="flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-[#f24e1e]" aria-hidden="true" />
                <span className="font-mono text-[9px] font-semibold uppercase">
                  Mobile Ready
                </span>
              </div>
              <div className="mt-1.5 space-y-1">
                {["Responsive Catalog", "Secure Checkout", "Order Tracking"].map((label) => (
                  <div
                    key={label}
                    className="flex items-center gap-1 text-[10px] text-[#59544e]"
                  >
                    <CheckCircle2
                      className="h-3 w-3 shrink-0 text-[#008060]"
                      aria-hidden="true"
                    />
                    <span className="truncate">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Floating Plan Pill */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 font-mono text-[10px] text-[#a69f96]">
        <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1">
          Illustrative Generic Mockup
        </span>
        <span className="rounded-full border border-[#95BF47]/35 bg-[#95BF47]/10 px-3 py-1 text-[#b7e268]">
          Storefront · Cart · Admin · Analytics
        </span>
      </div>
    </div>
  );
}
