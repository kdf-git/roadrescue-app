"use client";

export const PHONE_DISPLAY = "(" + "973" + ") " + "795" + "-" + "2801";
export const TEL_HREF = "tel:+1" + "973" + "795" + "2801";

// Google Ads conversion action "Website call click" (id 7968436220, WEBPAGE)
const ADS_CALL_LABEL = "AW-11293874048/6eN-CPzf0tcdEICvq4kq";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type Props = {
  children: React.ReactNode;
  className?: string;
  position: string;
};

export default function CallButton({ children, className, position }: Props) {
  function handleClick() {
    const gtag = window.gtag;
    if (typeof gtag !== "function") return;
    gtag("event", "jump_start_call_click", {
      event_category: "engagement",
      event_label: position,
      link_url: TEL_HREF,
    });
    gtag("event", "conversion", {
      send_to: ADS_CALL_LABEL,
      value: 1,
      currency: "MYR",
    });
  }

  return (
    <a href={TEL_HREF} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
