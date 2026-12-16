"use client";

import { useEffect } from "react";

/**
 * Click tracker for WhatsApp buttons and phone links.
 *
 * Every click on an <a href="https://wa.me/..."> / api.whatsapp.com / tel: link
 * sends one record (page path + link type) to the Cloudflare Worker that keeps
 * the counts. No cookies, no localStorage, no visitor identifier, and the send
 * never blocks or changes the link itself: if it fails, the visitor still goes
 * to WhatsApp or the dialer as usual.
 */
const ENDPOINT =
  process.env.NEXT_PUBLIC_CLICKS_URL ||
  "https://almotahda-clicks.msdfvsdfsd.workers.dev/t";

type ClickType = "whatsapp" | "phone";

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

export function ClickTracker() {
  useEffect(() => {
    const send = (type: ClickType) => {
      const body = JSON.stringify({ p: window.location.pathname, t: type });
      try {
        if (navigator.sendBeacon?.(ENDPOINT, body)) return;
      } catch {
        // fall through to fetch
      }
      try {
        void fetch(ENDPOINT, { method: "POST", body, keepalive: true });
      } catch {
        // counting must never get in the way of the click
      }
    };

    const onClick = (event: Event) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const type = classify(anchor.getAttribute("href") ?? "");
      if (type) send(type);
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
