"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Layout, Layers, Palette, RefreshCw, Share2 } from "lucide-react";
import { BUTTERY_EASE, ScrollReveal, SPRING_UPLIFT } from "@/components/ScrollMotion";
import { ActionPillButton, SectionPill } from "@/components/SectionPill";
import { ACTIVE_SERVICES, ServiceItem } from "@/data/services";
import { trackEvent } from "@/lib/analytics";

const SERVICE_ICONS: Record<string, typeof Globe> = {
  "business-website-development": Globe,
  "landing-page-development": Layout,
  "website-redesign": RefreshCw,
  "instagram-management": Share2,
  "facebook-management": Layers,
  "social-media-creative-design": Palette,
};

function ServiceBentoCard({ service, idx }: { service: ServiceItem; idx: number }) {
  const Icon = SERVICE_ICONS[service.slug] ?? Globe;
  const isOrange = service.tone === "orange";

  return (
    <motion.article
      initial={{ opacity: 0, y: 32, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: "some" }}
      transition={{ duration: 0.65, delay: idx * 0.05, ease: BUTTERY_EASE }}
      whileHover={{ y: -6, transition: SPRING_UPLIFT }}
      className={`group relative flex min-h-[340px] flex-col justify-between rounded-[22px] p-6 transition-shadow duration-300 hover:shadow-[0_22px_45px_-16px_rgba(0,0,0,0.55)] sm:p-7 ${
        isOrange
          ? "bg-[#f24e1e] text-[#f7f5f0]"
          : "bg-[#f7f5f0] text-[#171717]"
      }`}
    >
      {/* Top Title + Circular Action Arrow (ref2 signature) */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span
            className={`font-mono text-[11px] tracking-[0.14em] uppercase ${
              isOrange ? "text-[#f7f5f0]/80" : "text-[#f24e1e]"
            }`}
          >
            {service.index} · {service.category === "web" ? "Web Build" : "Social Brand"}
          </span>
          <h3 className="mt-2 text-2xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-[1.7rem]">
            {service.title}
          </h3>
        </div>

        <Link
          href={`/services/${service.slug}`}
          onClick={() => trackEvent("service_view", { label: service.title })}
          aria-label={`Learn more about ${service.title}`}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 group-hover:rotate-6 ${
            isOrange
              ? "bg-[#f7f5f0] text-[#f24e1e]"
              : "bg-[#171717] text-[#f7f5f0]"
          }`}
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Minimalist Architectural Visual / Icon Motif */}
      <div
        className={`my-5 flex items-center justify-between border-y py-3.5 ${
          isOrange ? "border-white/20" : "border-[#171717]/10"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-lg ${
              isOrange ? "bg-black/15 text-[#f7f5f0]" : "bg-[#e8e6e1] text-[#171717]"
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span
            className={`font-mono text-[11px] uppercase ${
              isOrange ? "text-[#f7f5f0]/90" : "text-[#59544e]"
            }`}
          >
            {service.timeline}
          </span>
        </div>
        <span
          className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
            isOrange ? "text-[#f7f5f0]/80" : "text-[#59544e]"
          }`}
        >
          Custom Scope
        </span>
      </div>

      {/* Description + Deliverables + Learn More */}
      <div>
        <p
          className={`text-sm leading-relaxed ${
            isOrange ? "text-[#f7f5f0]/92" : "text-[#59544e]"
          }`}
        >
          {service.shortDescription}
        </p>

        <ul className="mt-4 space-y-1.5">
          {service.deliverables.slice(0, 3).map((item) => (
            <li
              key={item}
              className={`flex items-center gap-2 text-xs ${
                isOrange ? "text-[#f7f5f0]/90" : "text-[#171717]/80"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1 w-1 rounded-full ${
                  isOrange ? "bg-[#f7f5f0]" : "bg-[#f24e1e]"
                }`}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 pt-2">
          <Link
            href={`/services/${service.slug}`}
            onClick={() => trackEvent("service_view", { label: service.title })}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase transition-opacity hover:opacity-80 ${
              isOrange ? "text-[#f7f5f0]" : "text-[#171717]"
            }`}
          >
            <span>Learn More</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export function ServicesBentoSection() {
  const [s1, s2, s3, s4, s5, s6] = ACTIVE_SERVICES;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top Row matching ref2 composition */}
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="pt-1">
            <SectionPill label="Services" tone="dark" />
          </div>

          <h2
            id="services-heading"
            className="max-w-3xl text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-right lg:text-[4rem]"
          >
            <span className="text-[#ff633e]">How we build</span>{" "}
            <span className="text-[#f7f5f0]">high-performing digital presence</span>
          </h2>
        </ScrollReveal>

        {/* Staggered Asymmetric Bento Grid (4-col desktop, inspired directly by ref2!) */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Row 1: Card 1, Card 2, Floating Editorial Copy, Card 3 */}
          {s1 ? <ServiceBentoCard service={s1} idx={0} /> : null}
          {s2 ? <ServiceBentoCard service={s2} idx={1} /> : null}

          <div className="flex min-h-[200px] items-center justify-center p-6 text-center md:col-span-2 lg:col-span-1">
            <p className="max-w-[200px] text-base leading-snug font-medium tracking-tight text-[#f7f5f0]/80">
              You don&apos;t need everything —{" "}
              <span className="text-[#ff633e]">just what actually converts.</span>
            </p>
          </div>

          {s3 ? <ServiceBentoCard service={s3} idx={2} /> : null}

          {/* Row 2: Editorial Intro + CTA in Col 1-2 (on dark), Card 4 & Card 5 in Col 3-4, plus Card 6 */}
          <div className="flex flex-col justify-end p-2 py-6 lg:col-span-1">
            <p className="text-sm leading-relaxed text-[#f7f5f0]/75">
              We pair focused website builds with disciplined social brand systems—giving
              your business one unmistakable visual voice from search to Instagram.
            </p>
            <div className="mt-6">
              <ActionPillButton
                href="/services"
                label="Explore all services"
                variant="dark-outline"
              />
            </div>
          </div>

          {s4 ? <ServiceBentoCard service={s4} idx={3} /> : null}
          {s5 ? <ServiceBentoCard service={s5} idx={4} /> : null}
          {s6 ? <ServiceBentoCard service={s6} idx={5} /> : null}
        </div>
      </div>
    </section>
  );
}
