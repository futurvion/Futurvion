"use client";

import { useEffect } from "react";
import { adsConfig } from "@/config/ads";

export const adsenseReadyEvent = "futurvion:adsense-ready";

const hasConfiguredSlot = Object.values(adsConfig.placements).some(
  placement => placement.enabled && Boolean(placement.slot),
);

declare global {
  interface Window {
    __futurvionAdSenseReady?: boolean;
  }
}

export function AdSenseScript() {
  useEffect(() => {
    if (!adsConfig.enabled || !adsConfig.publisherId || !hasConfiguredSlot) return;
    if (document.getElementById("futurvion-adsense")) return;
    const script = document.createElement("script");
    script.id = "futurvion-adsense";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adsConfig.publisherId)}`;
    script.onload = () => { window.__futurvionAdSenseReady = true; window.dispatchEvent(new Event(adsenseReadyEvent)); };
    script.onerror = () => { window.__futurvionAdSenseReady = false; };
    document.head.append(script);
  }, []);

  return null;
}
