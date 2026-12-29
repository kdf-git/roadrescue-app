"use client";

export const PHONE_DISPLAY = "(" + "973" + ") " + "795" + "-" + "2801";
export const TEL_HREF = "tel:+1" + "973" + "795" + "2801";

// Google Ads conversion action "Click to call" (id 7262054040) - website click label
const ADS_CALL_LABEL = "AW-11293874048/PiWiCJjN6IYbEICvq4kq";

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
    gtag("event", "conversion", { send_to: ADS_CALL_LABEL });
  }

  return (
    <a
      href={TEL_HREF}
      onClick={handleClick}
      className={className}
      aria-label={"Call The Road Rescue Team at " + PHONE_DISPLAY}
    >
      {children}
    </a>
  );
}
