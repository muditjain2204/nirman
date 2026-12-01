import {
  Calendar,
  Camera,
  Check,
  CreditCard,
  Film,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Video,
  Wrench,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

export function ServiceShowcaseModules({ service }: { service: ServiceItem }) {
  if (service.slug === "instagram-management") {
    return (
      <div className="mt-14 space-y-10 border-t border-[#171717]/12 pt-12">
        {/* Core Instagram Pillars */}
        {service.featureHighlights ? (
          <div>
            <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
              Included Service Capabilities
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              End-to-End Showroom Reel Production
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {service.featureHighlights.map((item, idx) => {
                const Icons = [Share2, Camera, Film];
                const Icon = Icons[idx] ?? Camera;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#171717]/12 bg-white p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f24e1e]/10 text-[#f24e1e]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-[#59544e]">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[#171717]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Monthly Content Schedule Visual Timeline */}
        {service.scheduleNotes ? (
          <div className="rounded-[24px] border border-[#171717]/12 bg-[#130c08] p-7 text-[#f7f5f0] sm:p-9">
            <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-[#ff633e] uppercase">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Monthly Content Schedule</span>
                </span>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Consistent Weekly Reel Cadence
                </h3>
              </div>
              <div className="rounded-full border border-[#ff633e]/40 bg-[#f24e1e]/15 px-4 py-1.5 font-mono text-xs font-semibold text-[#ff633e]">
                Total: ~5–6 Reels / Month
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {service.scheduleNotes.map((slot, idx) => (
                <div
                  key={slot.week}
                  className="relative flex flex-col justify-between rounded-2xl border border-white/12 bg-[#1d1410] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] tracking-[0.12em] text-[#a69f96] uppercase">
                        {slot.week}
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f24e1e] font-mono text-[10px] font-bold text-[#f7f5f0]">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-3 text-xl font-semibold text-[#ff633e]">
                      {slot.output}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#f7f5f0]/80">
                      {slot.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {service.premiumOfferNote ? (
              <div className="mt-7 rounded-2xl border border-[#ff633e]/50 bg-gradient-to-r from-[#f24e1e] to-[#ff633e] p-6 text-[#f7f5f0] sm:p-7">
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                  <div className="max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#130c08] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#f7f5f0] uppercase">
                      <Sparkles className="h-3 w-3 text-[#ff633e]" aria-hidden="true" />
                      <span>{service.premiumOfferNote.badge}</span>
                    </span>
                    <h4 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                      {service.premiumOfferNote.headline}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#f7f5f0]/95">
                      {service.premiumOfferNote.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 lg:flex-col lg:items-end">
                    {service.premiumOfferNote.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-full border border-white/35 bg-black/20 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#f7f5f0]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }

  if (service.slug === "facebook-management") {
    return (
      <div className="mt-14 space-y-8 border-t border-[#171717]/12 pt-12">
        <div>
          <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
            Facebook Content Production &amp; Distribution
          </span>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            From Shop Floor Shoot to Regular Page Publishing
          </h2>
        </div>

        {service.featureHighlights ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {service.featureHighlights.map((item, idx) => {
              const Icons = [Share2, Video, Film];
              const Icon = Icons[idx] ?? Video;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#171717]/12 bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f24e1e]/10 text-[#f24e1e]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#59544e]">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#171717]/12 bg-[#e8e6e1]/75 p-6 sm:grid-cols-3">
          {[
            { label: "New Arrivals", text: "Video spotlights introducing fresh inventory as it reaches your showroom." },
            { label: "Featured Products", text: "Promotional reels highlighting flagship items, craftsmanship, and offers." },
            { label: "Shop Updates", text: "Consistent posts sharing timings, seasonal displays, and store announcements." },
          ].map((pillar) => (
            <div key={pillar.label} className="rounded-xl bg-white p-4">
              <p className="font-mono text-xs font-semibold text-[#f24e1e] uppercase">
                {pillar.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#59544e]">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>

        {service.premiumOfferNote ? (
          <div className="rounded-[24px] bg-[#130c08] p-7 text-[#f7f5f0] sm:p-8">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f24e1e] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#f7f5f0] uppercase">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>{service.premiumOfferNote.badge}</span>
                </span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                  {service.premiumOfferNote.headline}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a69f96]">
                  {service.premiumOfferNote.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 lg:flex-col lg:items-end">
                {service.premiumOfferNote.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="rounded-full border border-white/20 bg-white/[0.05] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#ff633e]"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  if (service.slug === "landing-page-development") {
    return (
      <div className="mt-14 space-y-10 border-t border-[#171717]/12 pt-12">
        {/* Visual Shop / Showroom Landing Page Preview Mockup */}
        <div className="overflow-hidden rounded-[24px] border border-[#171717]/15 bg-[#130c08] text-[#f7f5f0]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff633e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            </div>
            <span className="font-mono text-[11px] text-[#a69f96]">
              yourshowroom.nirman.site · Mobile-Responsive Landing Page Preview
            </span>
            <span className="rounded-full border border-white/20 px-2.5 py-0.5 font-mono text-[10px] text-[#ff633e] uppercase">
              Digital Identity
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#ff633e] uppercase">
                  Showroom Digital Storefront
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Everything a local buyer checks before visiting or messaging.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#a69f96]">
                  Cleanly presents your shop address, real interior &amp; product media,
                  featured or upcoming arrivals, direct WhatsApp/call actions, and optional
                  online checkout.
                </p>
              </div>

              {/* Simulated Interactive Wireframe Tiles */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/12 bg-[#1c130e] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#ff633e]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>1. Shop / Showroom Address</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#f7f5f0]/80">
                    Full street address, landmark pin, and store hours prominently visible.
                  </p>
                </div>

                <div className="rounded-xl border border-white/12 bg-[#1c130e] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#ff633e]">
                    <Camera className="h-4 w-4" aria-hidden="true" />
                    <span>2. Shop Images &amp; Videos</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#f7f5f0]/80">
                    Curated interior photos and showroom walk-through videos.
                  </p>
                </div>

                <div className="rounded-xl border border-white/12 bg-[#1c130e] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#ff633e]">
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>3. Product Showcase</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#f7f5f0]/80">
                    Available items, new arrivals &amp; upcoming product previews.
                  </p>
                </div>

                <div className="rounded-xl border border-white/12 bg-[#1c130e] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#ff633e]">
                    <CreditCard className="h-4 w-4" aria-hidden="true" />
                    <span>5. Optional Payment Add-On</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#f7f5f0]/80">
                    Online payment collection available as an optional add-on.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Mini Mobile Preview Card */}
            <div className="rounded-2xl border border-white/15 bg-[#f7f5f0] p-5 text-[#171717] lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[#171717]/10 pb-3">
                <span className="font-mono text-[11px] font-bold tracking-wider uppercase">
                  YOUR SHOP / SHOWROOM
                </span>
                <span className="rounded-full bg-[#f24e1e] px-2.5 py-0.5 font-mono text-[10px] text-[#f7f5f0]">
                  MOBILE READY
                </span>
              </div>

              <div className="mt-4 rounded-xl bg-[#171717] p-4 text-[#f7f5f0]">
                <p className="font-mono text-[10px] text-[#ff633e] uppercase">
                  Now Open · New Collection Live
                </p>
                <p className="mt-1 text-base font-semibold">
                  Showroom Photos, Reels &amp; Featured Stock
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
                  <span className="rounded-md bg-white/10 py-2">New Arrivals</span>
                  <span className="rounded-md bg-white/10 py-2">Available</span>
                  <span className="rounded-md bg-white/10 py-2">Upcoming</span>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between rounded-lg bg-[#e8e6e1] px-3 py-2">
                  <span className="flex items-center gap-2 font-medium">
                    <Phone className="h-3.5 w-3.5 text-[#f24e1e]" />
                    <span>Call / WhatsApp / Email</span>
                  </span>
                  <span className="font-mono text-[10px] text-[#59544e]">1-Tap CTA</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[#e8e6e1] px-3 py-2">
                  <span className="flex items-center gap-2 font-medium">
                    <MessageCircle className="h-3.5 w-3.5 text-[#f24e1e]" />
                    <span>Latest Business Updates</span>
                  </span>
                  <span className="font-mono text-[10px] text-[#59544e]">Always Fresh</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[#f24e1e]/30 bg-[#f24e1e]/10 px-3 py-2">
                  <span className="flex items-center gap-2 font-medium text-[#171717]">
                    <Wrench className="h-3.5 w-3.5 text-[#f24e1e]" />
                    <span>Monthly Maintenance &amp; Bug Fixes</span>
                  </span>
                  <span className="font-mono text-[10px] text-[#f24e1e]">
                    Separate Plan
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* All 6 Numbered Features + Maintenance Note */}
        {service.featureHighlights ? (
          <div>
            <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
              Professional Business Landing Page Features
            </span>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {service.featureHighlights.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-[#171717]/12 bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#f24e1e]">
                      {feat.number}
                    </span>
                    {feat.badge ? (
                      <span className="rounded-full bg-[#e8e6e1] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#171717]">
                        {feat.badge}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-[#171717]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>

            {service.maintenanceNote ? (
              <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-[#171717]/12 bg-[#e8e6e1]/75 p-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <Wrench
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#f24e1e]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#171717]">
                      Website Maintenance &amp; Monthly Updates
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#59544e]">
                      {service.maintenanceNote}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-[#171717]/15 bg-white px-3 py-1 font-mono text-[10px] font-semibold text-[#171717] uppercase">
                  Monthly Charges Separate
                </span>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }

  if (service.slug === "business-website-development") {
    const starterVsBusiness = [
      {
        capability: "Instagram & Facebook Setup + Reels",
        starter: "Included in Starter Pack",
        business: "Included (All Starter Pack features carried forward)",
      },
      {
        capability: "Website Architecture",
        starter: "Business Landing Page (address, visuals, products, contact)",
        business: "Complete Multi-Page Business Website Development",
      },
      {
        capability: "Payment Gateway Integration",
        starter: "Optional add-on (extra charge)",
        business: "Included — Direct online customer payments",
      },
      {
        capability: "Shipping & Delivery Integration",
        starter: "Not included",
        business: "Included — Product dispatch & delivery workflows",
      },
      {
        capability: "SEO Optimization",
        starter: "Basic on-page structure",
        business: "1 dedicated type of SEO optimization included",
      },
    ];

    return (
      <div className="mt-14 space-y-10 border-t border-[#171717]/12 pt-12">
        {/* Additional Business Website Solutions */}
        {service.featureHighlights ? (
          <div>
            <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
              Added On Top Of Starter Pack
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Complete Business Website Functionalities
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {service.featureHighlights.map((item, idx) => {
                const Icons = [CreditCard, Truck, Search];
                const Icon = Icons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#171717]/12 bg-white p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f24e1e]/10 text-[#f24e1e]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      {item.badge ? (
                        <span className="rounded-full bg-[#e8e6e1] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#171717]">
                          {item.badge}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[#171717]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Starter Pack vs Business Website Comparison Layout */}
        <div className="overflow-hidden rounded-[24px] border border-[#171717]/12 bg-white">
          <div className="border-b border-[#171717]/10 bg-[#130c08] px-6 py-5 text-[#f7f5f0]">
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#ff633e] uppercase">
              Feature Comparison
            </span>
            <h3 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
              Starter Pack vs Business Website
            </h3>
          </div>

          <div className="divide-y divide-[#171717]/10">
            <div className="hidden grid-cols-12 bg-[#e8e6e1]/70 px-6 py-3 font-mono text-[11px] font-semibold text-[#59544e] uppercase md:grid">
              <div className="col-span-4">Capability</div>
              <div className="col-span-4">Starter Pack</div>
              <div className="col-span-4 text-[#f24e1e]">Business Website</div>
            </div>

            {starterVsBusiness.map((row) => (
              <div
                key={row.capability}
                className="grid grid-cols-1 gap-3 px-6 py-4 text-sm md:grid-cols-12 md:items-center"
              >
                <div className="font-semibold text-[#171717] md:col-span-4">
                  {row.capability}
                </div>
                <div className="text-xs text-[#59544e] md:col-span-4">
                  <span className="mr-1 font-mono font-semibold text-[#171717] md:hidden">
                    Starter:
                  </span>
                  {row.starter}
                </div>
                <div className="flex items-start gap-2 text-xs font-medium text-[#171717] md:col-span-4">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f24e1e]"
                    aria-hidden="true"
                  />
                  <span>{row.business}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
