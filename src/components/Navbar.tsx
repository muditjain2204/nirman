"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  MessageCircle,
  UserCheck,
  X,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { ACTIVE_SERVICES } from "@/data/services";
import { trackEvent } from "@/lib/analytics";

export function Navbar() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#130c08]/92 backdrop-blur-md"
          : "border-b border-white/[0.08] bg-[#130c08]/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Nirman Studio Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#f24e1e] text-[#f7f5f0] transition-transform duration-200 group-hover:scale-105">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 14V2H5.2L10.8 9.8V2H14V14H10.8L5.2 6.2V14H2Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-[0.14em] text-[#f7f5f0] uppercase">
              {siteConfig.name}
            </span>
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#a69f96] uppercase">
              {siteConfig.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {siteConfig.navItems.map((item) => {
            const active = isActive(item.href);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium tracking-tight transition-colors ${
                      active || servicesOpen
                        ? "bg-white/[0.08] text-[#f7f5f0]"
                        : "text-[#f7f5f0]/75 hover:text-[#f7f5f0]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180 text-[#ff633e]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {servicesOpen ? (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 28,
                          mass: 0.72,
                        }}
                        className="absolute top-full left-0 mt-2.5 w-[560px] overflow-hidden rounded-[30px] border border-[#171717]/12 bg-white/95 p-5 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-2xl"
                      >
                        <div className="relative z-10">
                          <div className="mb-3 flex items-center justify-between border-b border-[#171717]/10 px-1 pb-2.5">
                            <span className="font-mono text-[11px] tracking-[0.14em] text-[#59544e] uppercase">
                              Core Capabilities
                            </span>
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-[#f24e1e] transition-colors hover:bg-[#11100F] hover:text-[#65C8FF]"
                            >
                              All Services
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            {ACTIVE_SERVICES.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                onClick={() => {
                                  setServicesOpen(false);
                                  trackEvent("service_view", { label: service.title });
                                }}
                                className="group relative rounded-2xl border border-transparent p-3.5 transition-all duration-200 hover:border-[#32AFFF]/80 hover:bg-[#11100F] hover:shadow-[0_10px_24px_-6px_rgba(50,175,255,0.45),inset_0_1px_0_rgba(184,235,255,0.28)]"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-mono text-[10px] text-[#f24e1e] transition-colors duration-200 group-hover:text-[#65C8FF]">
                                    {service.index}
                                  </span>
                                  <ArrowUpRight className="h-3.5 w-3.5 text-[#59544e] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#32AFFF] group-hover:opacity-100" />
                                </div>
                                <p className="mt-1.5 text-sm font-medium text-[#171717] transition-colors duration-200 group-hover:text-[#B8EBFF]">
                                  {service.title}
                                </p>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenus}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium tracking-tight transition-colors ${
                  active
                    ? "bg-white/[0.08] text-[#f7f5f0]"
                    : "text-[#f7f5f0]/75 hover:text-[#f7f5f0]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href={session?.user ? "/portal" : "/sign-in"}
            onClick={() =>
              trackEvent("cta_click", {
                label: session?.user ? "navbar_portal" : "navbar_sign_in",
              })
            }
            className="btn-orange-electric inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-tight"
          >
            {session?.user ? (
              <>
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Portal</span>
              </>
            ) : (
              <span>Login</span>
            )}
          </Link>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { label: "navbar" })}
            aria-label="Chat with Nirman Studio on WhatsApp"
            className="btn-electric-hover inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#f7f5f0]/90"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <Link
            href={session?.user ? "/portal" : "/sign-up"}
            onClick={() =>
              trackEvent("cta_click", {
                label: session?.user ? "navbar_portal_cta" : "navbar_get_started",
              })
            }
            className="btn-orange-electric group inline-flex items-center gap-2.5 rounded-full py-1.5 pr-1.5 pl-4 text-sm font-semibold tracking-tight"
          >
            <span>{session?.user ? "Open Portal" : "Get Started"}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f7f5f0] text-[#f24e1e] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#32AFFF] group-hover:text-[#08131B]">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="-my-1 flex items-center gap-0 lg:hidden">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { label: "mobile_header" })}
            aria-label="WhatsApp"
            className="flex h-11 w-11 items-center justify-center text-[#ff633e]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
              <MessageCircle className="h-4 w-4" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center text-[#f7f5f0]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#130c08] lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
              <div className="flex flex-col gap-1">
                {siteConfig.navItems.map((item) => {
                  const active = isActive(item.href);
                  if (item.hasDropdown) {
                    return (
                      <div key={item.href} className="border-b border-white/[0.06] py-2">
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                          aria-expanded={mobileServicesOpen}
                          className="flex w-full items-center justify-between py-2 text-left text-base font-medium text-[#f7f5f0]"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 text-[#ff633e] transition-transform ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {mobileServicesOpen ? (
                          <div className="mt-1 mb-2 flex flex-col gap-1.5 pl-3">
                            <Link
                              href="/services"
                              onClick={closeMenus}
                              className="py-1.5 text-sm font-medium text-[#ff633e]"
                            >
                              All Services Overview
                            </Link>
                            {ACTIVE_SERVICES.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                onClick={closeMenus}
                                className="py-1.5 text-sm text-[#f7f5f0]/80 hover:text-[#f7f5f0]"
                              >
                                {service.title}
                              </Link>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenus}
                      className={`border-b border-white/[0.06] py-3.5 text-base font-medium ${
                        active ? "text-[#ff633e]" : "text-[#f7f5f0]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href={session?.user ? "/portal" : "/sign-in"}
                  onClick={() => setMobileOpen(false)}
                  className="btn-orange-electric inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                >
                  {session?.user ? (
                    <>
                      <UserCheck className="h-4 w-4" />
                      <span>Open Client Portal</span>
                    </>
                  ) : (
                    <span>Login</span>
                  )}
                </Link>
                <Link
                  href={session?.user ? "/portal" : "/sign-up"}
                  onClick={() => setMobileOpen(false)}
                  className="btn-orange-electric inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                >
                  <span>{session?.user ? "Open Portal" : "Get Started"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-electric-hover inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-[#f7f5f0]"
                >
                  <MessageCircle className="h-4 w-4 text-[#4ADE80]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
