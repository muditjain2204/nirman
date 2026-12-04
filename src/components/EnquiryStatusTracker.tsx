"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Eye, RefreshCw, Send } from "lucide-react";
import { SPRING_UPLIFT } from "@/components/ScrollMotion";

export interface TrackingViewState {
  referenceId: string;
  delivered: boolean;
  seen: boolean;
  ownerReply: string | null;
  ownerSeenAt: string | null;
  createdAt?: string | null;
}

interface EnquiryStatusTrackerProps {
  initialState: TrackingViewState;
  tone?: "light" | "dark";
  autoPoll?: boolean;
}

export function EnquiryStatusTracker({
  initialState,
  tone = "light",
  autoPoll = false,
}: EnquiryStatusTrackerProps) {
  const [polledState, setPolledState] = useState<TrackingViewState | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const tracking =
    polledState &&
    polledState.referenceId === initialState.referenceId &&
    (!initialState.seen || polledState.seen) &&
    (!initialState.ownerReply || Boolean(polledState.ownerReply))
      ? polledState
      : initialState;

  const fetchLatest = useCallback(async () => {
    if (!tracking.referenceId) return;
    setRefreshing(true);
    try {
      const response = await fetch(
        `/api/enquiry/status?ref=${encodeURIComponent(tracking.referenceId)}`,
        { cache: "no-store" }
      );
      if (!response.ok) return;
      const data = (await response.json()) as {
        ok?: boolean;
        tracking?: TrackingViewState;
      };
      if (data.ok && data.tracking) {
        setPolledState(data.tracking);
      }
    } catch {
      // Silent retry on next poll interval
    } finally {
      setRefreshing(false);
    }
  }, [tracking.referenceId]);

  useEffect(() => {
    if (!autoPoll || !tracking.referenceId) return;
    if (tracking.seen && tracking.ownerReply) return;

    const timer = window.setInterval(() => {
      void fetchLatest();
    }, 8000);

    return () => window.clearInterval(timer);
  }, [autoPoll, fetchLatest, tracking.ownerReply, tracking.referenceId, tracking.seen]);

  const isLight = tone === "light";
  const seen = tracking.seen;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 ${
        isLight
          ? "border-[#171717]/12 bg-[#f7f5f0] text-[#171717]"
          : "border-white/10 bg-[#130c08] text-[#f7f5f0]"
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span
          className={`font-mono text-[10px] tracking-[0.14em] uppercase ${
            isLight ? "text-[#59544e]" : "text-[#a69f96]"
          }`}
        >
          Live Enquiry Tracker · {tracking.referenceId}
        </span>
        <button
          type="button"
          onClick={() => void fetchLatest()}
          disabled={refreshing}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
            isLight
              ? "border-[#171717]/15 text-[#171717]/75 hover:border-[#f24e1e] hover:text-[#f24e1e]"
              : "border-white/15 text-[#a69f96] hover:border-[#ff633e] hover:text-[#f7f5f0]"
          }`}
        >
          <RefreshCw
            className={`h-3 w-3 ${refreshing ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          <span>{refreshing ? "Checking" : "Refresh"}</span>
        </button>
      </div>

      {/* Interactive Scroller Pill Switch Structure */}
      <div
        role="status"
        aria-live="polite"
        className={`relative grid grid-cols-2 rounded-full border p-1 ${
          isLight
            ? "border-[#171717]/12 bg-[#e8e6e1]"
            : "border-white/10 bg-[#1a110c]"
        }`}
      >
        {/* Sliding active capsule */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ x: seen ? "100%" : "0%" }}
          transition={SPRING_UPLIFT}
          className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#f24e1e] shadow-[0_6px_18px_-4px_rgba(242,78,30,0.55)]"
        />

        <div
          className={`relative z-10 flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-center text-xs font-semibold transition-colors ${
            !seen
              ? "text-[#f7f5f0]"
              : isLight
                ? "text-[#171717]/70"
                : "text-[#f7f5f0]/75"
          }`}
        >
          <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">Enquiry Delivered</span>
        </div>

        <div
          className={`relative z-10 flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-center text-xs font-semibold transition-colors ${
            seen
              ? "text-[#f7f5f0]"
              : isLight
                ? "text-[#59544e]"
                : "text-[#a69f96]"
          }`}
        >
          <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">Seen by Owner</span>
        </div>
      </div>

      {/* Stage Status Message */}
      <div className="mt-3.5 flex items-start gap-2.5 text-xs leading-relaxed">
        <CheckCircle2
          className={`mt-0.5 h-4 w-4 shrink-0 ${
            seen ? "text-emerald-500" : "text-[#f24e1e]"
          }`}
          aria-hidden="true"
        />
        <div>
          <p className="font-semibold">
            {seen
              ? "Your enquiry has been seen by the owner."
              : "Your enquiry has been delivered."}
          </p>
          <p className={isLight ? "mt-0.5 text-[#59544e]" : "mt-0.5 text-[#a69f96]"}>
            {seen
              ? tracking.ownerSeenAt
                ? `Reviewed on ${new Date(tracking.ownerSeenAt).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}.`
                : "Our team has reviewed your brief."
              : "Saved securely and queued for owner review. This updates automatically once the owner replies."}
          </p>
        </div>
      </div>

      {tracking.ownerReply ? (
        <div
          className={`mt-3 rounded-xl border p-3.5 text-xs leading-relaxed ${
            isLight
              ? "border-[#f24e1e]/25 bg-white text-[#171717]"
              : "border-[#ff633e]/30 bg-[#1a110c] text-[#f7f5f0]"
          }`}
        >
          <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#f24e1e] uppercase">
            Owner Reply
          </span>
          <p className="mt-1 whitespace-pre-wrap">{tracking.ownerReply}</p>
        </div>
      ) : null}
    </div>
  );
}
