"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  type AnalyticsEventName,
  type AnalyticsPayload,
  trackEvent,
} from "@/lib/analytics";

interface TrackedLinkProps {
  href: string;
  eventName: AnalyticsEventName;
  eventPayload?: AnalyticsPayload;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

/** Client leaf Link wrapper that fires analytics events from Server Components. */
export function TrackedLink({
  href,
  eventName,
  eventPayload,
  className,
  ariaLabel,
  children,
}: TrackedLinkProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      onClick={() => trackEvent(eventName, eventPayload)}
      className={className}
    >
      {children}
    </Link>
  );
}

/** Client leaf external anchor wrapper that fires analytics events from Server Components. */
export function TrackedExternalLink({
  href,
  eventName,
  eventPayload,
  className,
  ariaLabel,
  children,
}: TrackedLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => trackEvent(eventName, eventPayload)}
      className={className}
    >
      {children}
    </a>
  );
}
