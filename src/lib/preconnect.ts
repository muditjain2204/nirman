const warmedOrigins = new Set<string>();

/**
 * Lazily injects dns-prefetch + preconnect hints once per external origin when
 * a user hovers or focuses a live project link, shaving DNS + TLS latency on click.
 */
export function warmExternalOrigin(url: string): void {
  if (typeof document === "undefined") return;
  let origin: string;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return;
    origin = parsed.origin;
  } catch {
    return;
  }

  if (warmedOrigins.has(origin) || origin === window.location.origin) return;
  warmedOrigins.add(origin);

  const dns = document.createElement("link");
  dns.rel = "dns-prefetch";
  dns.href = origin;
  document.head.appendChild(dns);

  const pre = document.createElement("link");
  pre.rel = "preconnect";
  pre.href = origin;
  pre.crossOrigin = "anonymous";
  document.head.appendChild(pre);
}
