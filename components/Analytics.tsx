"use client";

import { useEffect } from "react";
import { GoogleAnalytics, sendGAEvent } from "@next/third-parties/google";

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const enabled = process.env.NODE_ENV === "production" && !!gaId;



export default function Analytics() {
  useEffect(() => {
    if (!enabled) return;
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest('a[href^="tel:"]')) {
        sendGAEvent("event", "phone_click");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return enabled ? <GoogleAnalytics gaId={gaId!} /> : null;
}