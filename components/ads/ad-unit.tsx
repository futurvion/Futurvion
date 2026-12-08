"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { usePathname } from "@/lib/pathname";
import {
  adsConfig,
  canRenderAd,
  isAdAllowed,
  type AdPlacementName,
} from "@/config/ads";
import { adsenseReadyEvent } from "@/components/ads/adsense-script";
import { shouldPlaceArticleAd } from "@/lib/ad-placements";

declare global {
  interface Window {
    adsbygoogle?: {
      push: (unit: Record<string, never>) => number;
    };
  }
}

const initializedUnits = new WeakSet<HTMLElement>();

// Matches the `min-width: 1101px` rule in src/styles/theme.css that shows the article sidebar.
const desktopQuery = "(min-width: 1101px)";

function subscribeToDesktop(onChange: () => void) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const matchesDesktop = () => window.matchMedia(desktopQuery).matches;

type AdUnitProps = {
  placement: AdPlacementName;
  className?: string;
  style?: CSSProperties;
};

export function AdUnit({ placement, className = "", style }: AdUnitProps) {
  const pathname = usePathname();
  const elementRef = useRef<HTMLModElement>(null);
  const placementConfig = adsConfig.placements[placement];
  const routeAllowed = isAdAllowed(pathname);
  const isDesktop = useSyncExternalStore(subscribeToDesktop, matchesDesktop, () => false);
  // A hidden <ins> has no width, which makes adsbygoogle.push() throw. Only mount
  // desktop-only placements when they are visible.
  const visible = !("desktopOnly" in placementConfig && placementConfig.desktopOnly) || isDesktop;

  useEffect(() => {
    const element = elementRef.current;
    if (!routeAllowed || !visible || !element || !canRenderAd(placement)) {
      return;
    }

    const initialize = () => {
      if (
        !element.isConnected ||
        initializedUnits.has(element) ||
        !window.adsbygoogle
      ) {
        return;
      }

      initializedUnits.add(element);
      try {
        window.adsbygoogle.push({});
      } catch (error) {
        // An ad failure must never unmount the article that contains it.
        console.warn("AdSense could not fill this ad unit.", error);
      }
    };

    if (window.__futurvionAdSenseReady) initialize();
    window.addEventListener(adsenseReadyEvent, initialize);

    return () => window.removeEventListener(adsenseReadyEvent, initialize);
  }, [pathname, placement, routeAllowed, visible]);

  if (
    !routeAllowed ||
    !visible ||
    !canRenderAd(placement) ||
    !placementConfig.slot
  ) {
    return null;
  }

  return (
    <aside
      className={`ad-unit ad-unit--${placement} ${className}`.trim()}
      aria-label="Advertisement"
    >
      <span className="ad-unit-label">Advertisements</span>
      <ins
        ref={elementRef}
        className="adsbygoogle"
        style={{ display: "block", ...style }}
        data-ad-client={adsConfig.publisherId}
        data-ad-slot={placementConfig.slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}

export function InContentAd({
  completedSections,
  totalSections,
}: {
  completedSections: number;
  totalSections: number;
}) {
  const { initialSection, interval } = adsConfig.placements.blogContent;
  if (
    !canRenderAd("blogContent") ||
    !shouldPlaceArticleAd(
      completedSections,
      totalSections,
      initialSection,
      interval,
    )
  ) {
    return null;
  }

  return <AdUnit placement="blogContent" />;
}

export function SidebarAd() {
  return <AdUnit placement="blogSidebar" />;
}

export function ListingAd({
  placement = "blogListing",
}: {
  placement?: "blogListing";
}) {
  return <AdUnit placement={placement} />;
}
