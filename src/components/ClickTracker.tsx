"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Visitor + click tracker.
 *
 * - One page-view record per page load (and per client-side route change).
 * - One record per click on a WhatsApp button (wa.me / api.whatsapp.com) or a
 *   phone link (tel:).
 *
 * No cookies and no personal data. The "visitor" is a random id kept in
 * sessionStorage, so it lasts for one tab session and is gone when the tab
 * closes. Counting never blocks the link: if a send fails, the click still works.
 */
const ENDPOINT =
  process.env.NEXT_PUBLIC_CLICKS_URL ||
  "https://clicks-hub.msdfvsdfsd.workers.dev/t";

const ID_RE = /^[A-Za-z0-9_-]{6,40}$/;
const STORAGE_KEY = "_tv";
const SEEN_KEY = "_ts";

type ClickType = "whatsapp" | "phone";

function visitorId(): string {
  try {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    if (saved && ID_RE.test(saved)) return saved;
    const raw =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
    const id = raw.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 24) || "anon";
    window.sessionStorage.setItem(STORAGE_KEY, id);
    return id;
  } catch {
    // storage blocked (private mode, some browsers): count the view, no visitor id
    return "anon";
  }
}

/**
 * Where the visit came from: utm_source when present, otherwise the referring
 * host for an external referrer. Same-site navigation and direct visits return
 * an empty string, which the counter records as direct.
 */
function source(): string {
  try {
    const utm = new URLSearchParams(window.location.search).get("utm_source");
    if (utm) return utm.toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, 40);
    // A second page in the same tab session is a move inside the site, even
    // when the browser still reports the original external referrer.
    if (window.sessionStorage.getItem(SEEN_KEY)) return "internal";
    if (document.referrer) {
      const from = new URL(document.referrer).hostname.replace(/^www\./, "");
      const self = window.location.hostname.replace(/^www\./, "");
      if (from && from !== self) return from.slice(0, 40);
      if (from === self) return "internal";
    }
  } catch {
    // no referrer information available: count it as direct
  }
  return "";
}

/** Marks the tab session as having already seen a page. */
function markSeen() {
  try {
    window.sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // storage blocked: every view keeps its own referrer-based source
  }
}

const BOT_RE =
  /bot|crawl|spider|slurp|headless|phantom|preview|lighthouse|pagespeed|monitor|uptime|curl|wget|python-requests|facebookexternalhit|embedly|scrapy/i;

/** Crawlers and previewers that run JavaScript are not visitors. */
function isLikelyBot(): boolean {
  const ua = navigator.userAgent || "";
  return BOT_RE.test(ua) || (navigator as Navigator & { webdriver?: boolean }).webdriver === true;
}

function send(payload: Record<string, string>) {
  const body = JSON.stringify({ ...payload, s: "elmotaheda" });
  try {
    if (navigator.sendBeacon?.(ENDPOINT, body)) return;
  } catch {
    // fall through to fetch
  }
  try {
    void fetch(ENDPOINT, { method: "POST", body, keepalive: true });
  } catch {
    // counting must never get in the way of the page or the click
  }
}

function classify(href: string): ClickType | null {
  const value = href.trim().toLowerCase();
  if (value.startsWith("tel:")) return "phone";
  if (
    value.includes("wa.me/") ||
    value.includes("api.whatsapp.com") ||
    value.startsWith("whatsapp://")
  ) {
    return "whatsapp";
  }
  return null;
}

/** Sends a GA4 event alongside the internal counter, when Analytics is loaded. */
function trackEvent(type: ClickType, page: string) {
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== "function") return;
  try {
    gtag("event", type === "whatsapp" ? "whatsapp_click" : "phone_click", {
      page_path: page,
      link_url: type === "whatsapp" ? "whatsapp" : "tel",
    });
  } catch {
    // analytics must never block the click
  }
}

export function ClickTracker() {
  const pathname = usePathname();

  // Page views: once per load, and again on every client-side route change.
  useEffect(() => {
    if (isLikelyBot()) return;
    send({
      p: window.location.pathname || pathname,
      t: "view",
      u: visitorId(),
      r: source(),
    });
    markSeen();
  }, [pathname]);

  // Clicks on WhatsApp buttons and phone links.
  useEffect(() => {
    const onClick = (event: Event) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const type = classify(anchor.getAttribute("href") ?? "");
      if (type) {
        send({
          p: window.location.pathname,
          t: type,
          u: visitorId(),
          r: source(),
        });
        trackEvent(type, window.location.pathname);
      }
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}

export default ClickTracker;
