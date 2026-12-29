"use client";

import { useEffect } from "react";

// Google Ads conversion action "Website call click" (id 7968436220, WEBPAGE)
const ADS_CALL_LABEL = "AW-11293874048/6eN-CPzf0tcdEICvq4kq";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type Props = {
  eventName?: string;
  label?: string;
};

export default function TelClickTracker({ eventName = "call_click", label = "call_now_page" }: Props) {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const link = target?.closest ? target.closest('a[href^="tel:"]') : null;
      if (!link) return;
      const gtag = window.gtag;
      if (typeof gtag !== "function") return;
      gtag("event", eventName, {
        event_category: "engagement",
        event_label: label,
        link_url: link.getAttribute("href") || "",
      });
      gtag("event", "conversion", {
        send_to: ADS_CALL_LABEL,
        value: 1,
        currency: "MYR",
      });
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [eventName, label]);

  return null;
}
