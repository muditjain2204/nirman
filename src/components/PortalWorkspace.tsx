"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  Clock,
  CreditCard,
  ExternalLink,
  FolderKanban,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  Send,
  Shield,
  User as UserIcon,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getWhatsAppUrl } from "@/config/site";
import type { EnquiryRecord, EnquiryStatus, PaymentRecord } from "@/lib/db";
import { EnquiryStatusTracker } from "@/components/EnquiryStatusTracker";
import { SectionPill } from "@/components/SectionPill";
import { ScrollReveal, SPRING_UPLIFT } from "@/components/ScrollMotion";
import { m } from "framer-motion";

interface PortalWorkspaceProps {
  user: {
    id: string;
    name: string;
    email: string;
    companyName?: string | null;
    role?: string | null;
  };
  isAdmin: boolean;
  initialEnquiries: EnquiryRecord[];
  initialPayments: PaymentRecord[];
}

const STATUS_META: Record<
  EnquiryStatus,
  { label: string; className: string }
> = {
  new: {
    label: "Delivered",
    className: "border-[#ff633e]/40 bg-[#ff633e]/15 text-[#ff633e]",
  },
  in_review: {
    label: "Seen by Owner",
    className: "border-[#32AFFF]/40 bg-[#32AFFF]/15 text-[#65C8FF]",
  },
  quoted: {
    label: "Quoted",
    className: "border-amber-400/40 bg-amber-400/15 text-amber-300",
  },
  active: {
    label: "In Production",
    className: "border-emerald-400/40 bg-emerald-400/15 text-emerald-300",
  },
  completed: {
    label: "Completed",
    className: "border-white/25 bg-white/10 text-[#f7f5f0]",
  },
};

export function PortalWorkspace({
  user,
  isAdmin,
  initialEnquiries,
  initialPayments,
}: PortalWorkspaceProps) {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(initialEnquiries);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replyStatusNote, setReplyStatusNote] = useState<Record<string, string>>({});
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await authClient.signOut();
      router.push("/sign-in");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  const handleStatusChange = async (id: string, nextStatus: EnquiryStatus) => {
    setUpdatingId(id);
    try {
      const response = await fetch(`/api/portal/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        enquiry?: EnquiryRecord;
      };
      if (response.ok && data.ok && data.enquiry) {
        setEnquiries((prev) =>
          prev.map((item) => (item.id === id ? data.enquiry! : item))
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSendReply = async (id: string) => {
    const replyText = (replyDrafts[id] ?? "").trim();
    if (!replyText) return;

    setUpdatingId(id);
    setReplyStatusNote((prev) => ({ ...prev, [id]: "" }));
    try {
      const response = await fetch(`/api/portal/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ replyText }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        enquiry?: EnquiryRecord;
        emailed?: boolean;
      };
      if (response.ok && data.ok && data.enquiry) {
        setEnquiries((prev) =>
          prev.map((item) => (item.id === id ? data.enquiry! : item))
        );
        setReplyDrafts((prev) => ({ ...prev, [id]: "" }));
        setReplyStatusNote((prev) => ({
          ...prev,
          [id]: data.emailed
            ? "Marked as Seen by Owner & reply emailed to client."
            : "Marked as Seen by Owner & saved to tracker.",
        }));
      }
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <section className="relative min-h-[75vh] bg-[#130c08] py-14 text-[#f7f5f0] lg:py-20">
      <div
        aria-hidden="true"
        className="editorial-grid-lines pointer-events-none absolute inset-0 mx-auto max-w-[1440px] opacity-40"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top Workspace Header */}
        <ScrollReveal yOffset={20}>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <SectionPill
                  label={isAdmin ? "Studio Admin Workspace" : "Client Portal"}
                  tone="dark"
                />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-emerald-300 uppercase">
                  <Shield className="h-3 w-3" aria-hidden="true" />
                  <span>Neon Postgres Connected</span>
                </span>
              </div>

              <h1 className="mt-4 text-3xl leading-[1.06] font-semibold tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
                Welcome back,{" "}
                <span className="text-[#ff633e]">{user.name}.</span>
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#a69f96]">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#ff633e]" aria-hidden="true" />
                  {user.email}
                </span>
                {user.companyName ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-[#ff633e]" aria-hidden="true" />
                    {user.companyName}
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1.5 font-mono uppercase">
                  <UserIcon className="h-3.5 w-3.5 text-[#ff633e]" aria-hidden="true" />
                  Role: {isAdmin ? "Admin" : "Client"}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {isAdmin ? (
                <Link
                  href="/portal/custom-build"
                  className="btn-electric-hover inline-flex items-center gap-2 rounded-full border border-[#f24e1e]/40 bg-[#f24e1e]/15 px-4 py-2.5 text-xs font-semibold text-[#ff633e]"
                >
                  <span>Custom Build Console</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
              <Link
                href="/checkout"
                className="btn-electric-hover inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-[#f7f5f0]"
              >
                <CreditCard className="h-3.5 w-3.5 text-[#ff633e]" aria-hidden="true" />
                <span>Pay Online</span>
              </Link>
              <Link
                href="/contact"
                className="btn-orange-electric inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
              >
                <span>New Project Brief</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={getWhatsAppUrl(`Hi Nirman Studio, checking in from Portal (${user.email}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-electric-hover inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-[#f7f5f0]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                <span>WhatsApp Support</span>
              </a>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="btn-electric-hover inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-[#a69f96] disabled:opacity-60"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{signingOut ? "Signing out..." : "Sign Out"}</span>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Enquiries / Project Briefs List */}
        <div className="mt-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FolderKanban className="h-4 w-4 text-[#ff633e]" aria-hidden="true" />
              <h2 className="text-lg font-semibold tracking-tight text-[#f7f5f0]">
                {isAdmin
                  ? `All Client Project Briefs (${enquiries.length})`
                  : `Your Submitted Project Briefs (${enquiries.length})`}
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[#a69f96]">
              Synced with Neon Postgres (`enquiries`)
            </span>
          </div>

          {enquiries.length === 0 ? (
            <div className="rounded-[24px] border border-dashed border-white/15 bg-[#1a110c] p-10 text-center">
              <p className="text-base font-medium text-[#f7f5f0]">
                No project enquiries linked to {user.email} yet.
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#a69f96]">
                Submit a brief using the project enquiry form and it will automatically
                show up here with live status updates.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f24e1e] px-5 py-2.5 text-xs font-semibold text-[#f7f5f0] transition-colors hover:bg-[#ff633e]"
              >
                <span>Submit Your First Brief</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {enquiries.map((item) => {
                const statusInfo = STATUS_META[item.status] ?? STATUS_META.new;
                const seen = Boolean(
                  item.ownerSeenAt || item.status !== "new" || item.ownerReply
                );
                return (
                  <m.article
                    key={item.id}
                    whileHover={{ y: -4, transition: SPRING_UPLIFT }}
                    className="flex flex-col justify-between rounded-[22px] border border-white/12 bg-[#1a110c] p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#ff633e]">
                          {item.referenceId}
                        </span>
                        <span
                          className={`rounded-full border px-3 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase ${statusInfo.className}`}
                        >
                          {statusInfo.label}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#f7f5f0]">
                        {item.businessName} — {item.requiredService}
                      </h3>
                      <p className="mt-1 text-xs text-[#a69f96]">
                        {item.fullName} · {item.email} · {item.whatsapp}
                      </p>

                      <p className="mt-4 rounded-xl border border-white/10 bg-[#130c08] p-4 text-sm leading-relaxed text-[#f7f5f0]/85">
                        {item.projectDescription}
                      </p>

                      {/* Two-Stage Live Scroller Indicator */}
                      <div className="mt-4">
                        <EnquiryStatusTracker
                          tone="dark"
                          initialState={{
                            referenceId: item.referenceId,
                            delivered: true,
                            seen,
                            ownerReply: item.ownerReply,
                            ownerSeenAt: item.ownerSeenAt,
                            createdAt: item.createdAt,
                          }}
                        />
                      </div>

                      {/* Admin Reply Box: Replying automatically marks enquiry Seen & emails client */}
                      {isAdmin ? (
                        <div className="mt-4 rounded-xl border border-white/10 bg-[#130c08] p-4">
                          <label
                            htmlFor={`reply-${item.id}`}
                            className="block font-mono text-[10px] tracking-[0.12em] text-[#ff633e] uppercase"
                          >
                            Reply to Client (Marks as Seen &amp; Emails Client)
                          </label>
                          <textarea
                            id={`reply-${item.id}`}
                            rows={2}
                            value={replyDrafts[item.id] ?? ""}
                            onChange={(e) =>
                              setReplyDrafts((prev) => ({
                                ...prev,
                                [item.id]: e.target.value,
                              }))
                            }
                            placeholder={
                              item.ownerReply
                                ? "Send an updated reply..."
                                : "Thanks for reaching out! We reviewed your brief and..."
                            }
                            className="mt-2 w-full rounded-lg border border-white/15 bg-[#1a110c] px-3 py-2 text-base sm:text-xs text-[#f7f5f0] placeholder:text-[#a69f96]/55 focus:border-[#ff633e] focus:outline-none"
                          />
                          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] text-emerald-300">
                              {replyStatusNote[item.id] || ""}
                            </span>
                            <button
                              type="button"
                              disabled={
                                updatingId === item.id ||
                                !(replyDrafts[item.id] ?? "").trim()
                              }
                              onClick={() => void handleSendReply(item.id)}
                              className="btn-orange-electric inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {updatingId === item.id ? (
                                <Loader2
                                  className="h-3.5 w-3.5 animate-spin"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              <span>Send Reply &amp; Mark Seen</span>
                            </button>
                          </div>
                        </div>
                      ) : null}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-[#a69f96]">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#f7f5f0]">
                          {item.estimatedBudget}
                        </span>
                        <span className="font-mono text-[11px]">{item.industry}</span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {new Date(item.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.existingWebsite ? (
                          <a
                            href={
                              item.existingWebsite.startsWith("http")
                                ? item.existingWebsite
                                : `https://${item.existingWebsite}`
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-[11px] text-[#f7f5f0] hover:border-[#ff633e]"
                          >
                            <span>Site</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : null}

                        {isAdmin ? (
                          <select
                            aria-label={`Update status for ${item.businessName}`}
                            value={item.status}
                            disabled={updatingId === item.id}
                            onChange={(e) =>
                              handleStatusChange(
                                item.id,
                                e.target.value as EnquiryStatus
                              )
                            }
                            className="rounded-full border border-white/15 bg-[#130c08] px-3 py-1 font-mono text-base sm:text-[11px] text-[#f7f5f0] focus:border-[#ff633e] focus:outline-none disabled:opacity-50"
                          >
                            <option value="new">Delivered</option>
                            <option value="in_review">Seen by Owner</option>
                            <option value="quoted">Quoted</option>
                            <option value="active">In Production</option>
                            <option value="completed">Completed</option>
                          </select>
                        ) : null}
                      </div>
                    </div>
                  </m.article>
                );
              })}
            </div>
          )}
        </div>

        {/* Razorpay Payments Section */}
        <div className="mt-14 border-t border-white/10 pt-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CreditCard className="h-4 w-4 text-[#ff633e]" aria-hidden="true" />
              <h2 className="text-lg font-semibold tracking-tight text-[#f7f5f0]">
                {isAdmin
                  ? `Razorpay Payments (${initialPayments.length})`
                  : `Your Payments (${initialPayments.length})`}
              </h2>
            </div>
            <Link
              href="/checkout"
              className="font-mono text-[11px] text-[#ff633e] uppercase hover:underline"
            >
              Book Package / Pay Online →
            </Link>
          </div>

          {initialPayments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#1a110c] p-7 text-center text-sm text-[#a69f96]">
              No Razorpay payment records recorded yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {initialPayments.map((payment) => (
                <div
                  key={payment.id}
                  className="rounded-2xl border border-white/12 bg-[#1a110c] p-5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[#ff633e]">{payment.receipt}</span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                        payment.status === "paid"
                          ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                          : payment.status === "failed"
                            ? "border-[#ff633e]/40 bg-[#ff633e]/15 text-[#ff633e]"
                            : "border-white/20 bg-white/10 text-[#a69f96]"
                      }`}
                    >
                      {payment.status}
                    </span>
                  </div>
                  <p className="mt-3 text-base font-semibold text-[#f7f5f0]">
                    ₹{Math.round(payment.amountPaise / 100).toLocaleString("en-IN")} ·{" "}
                    {payment.packageName}
                  </p>
                  <p className="mt-1 text-[#a69f96]">{payment.paymentType}</p>
                  <p className="mt-2 truncate text-[#f7f5f0]/80">
                    {payment.customerName} ({payment.customerEmail})
                  </p>
                  {payment.razorpayPaymentId ? (
                    <p className="mt-2 font-mono text-[11px] text-[#a69f96]">
                      Payment ID: {payment.razorpayPaymentId}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
