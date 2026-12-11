export type AdPlacementName =
  | "blogContent"
  | "blogSidebar"
  | "blogListing"
  | "contentPage";

type AdsEnvironment = Record<string, string | undefined>;

export function createAdsConfig(environment: AdsEnvironment) {
  const publisherId = environment.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() ?? "";
  const placements = {
    blogContent: {
      enabled: true,
      slot: environment.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_CONTENT?.trim() ?? "",
      initialSection: 2,
      interval: 3,
    },
    blogSidebar: {
      enabled: true,
      slot: environment.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_SIDEBAR?.trim() ?? "",
      desktopOnly: true,
    },
    // Listing pages are navigation, not publisher content. Keep ads on articles only.
    blogListing: {
      enabled: false,
      slot: environment.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_LISTING?.trim() ?? "",
      interval: 2,
    },
    contentPage: {
      enabled: false,
      slot: environment.NEXT_PUBLIC_ADSENSE_SLOT_CONTENT_PAGE?.trim() ?? "",
    },
  } as const;
  const enabled =
    environment.NEXT_PUBLIC_ADSENSE_ENABLED === "true" &&
    environment.NEXT_PUBLIC_ADSENSE_CONSENT_READY === "true" &&
    Boolean(publisherId) &&
    Object.values(placements).some(
      placement => placement.enabled && Boolean(placement.slot),
    );

  return {
    enabled,
    publisherId,
    placements,
  } as const;
}

export const adsConfig = createAdsConfig({
  NEXT_PUBLIC_ADSENSE_CLIENT_ID: (import.meta.env.VITE_ADSENSE_CLIENT_ID ?? import.meta.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID),
  NEXT_PUBLIC_ADSENSE_ENABLED: (import.meta.env.VITE_ADSENSE_ENABLED ?? import.meta.env.NEXT_PUBLIC_ADSENSE_ENABLED),
  NEXT_PUBLIC_ADSENSE_CONSENT_READY:
    (import.meta.env.VITE_ADSENSE_CONSENT_READY ?? import.meta.env.NEXT_PUBLIC_ADSENSE_CONSENT_READY),
  NEXT_PUBLIC_ADSENSE_SLOT_BLOG_CONTENT:
    (import.meta.env.VITE_ADSENSE_SLOT_BLOG_CONTENT ?? import.meta.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_CONTENT),
  NEXT_PUBLIC_ADSENSE_SLOT_BLOG_SIDEBAR:
    (import.meta.env.VITE_ADSENSE_SLOT_BLOG_SIDEBAR ?? import.meta.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_SIDEBAR),
  NEXT_PUBLIC_ADSENSE_SLOT_BLOG_LISTING:
    (import.meta.env.VITE_ADSENSE_SLOT_BLOG_LISTING ?? import.meta.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_LISTING),
  NEXT_PUBLIC_ADSENSE_SLOT_CONTENT_PAGE:
    (import.meta.env.VITE_ADSENSE_SLOT_CONTENT_PAGE ?? import.meta.env.NEXT_PUBLIC_ADSENSE_SLOT_CONTENT_PAGE),
});

export function canRenderAd(placement: AdPlacementName): boolean {
  const config = adsConfig.placements[placement];
  return adsConfig.enabled && config.enabled && Boolean(config.slot);
}

const allowedRoutePrefixes = ["/blog"] as const;

export function isAdAllowed(pathname: string): boolean {
  const normalizedPathname =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  return allowedRoutePrefixes.some(
    route =>
      normalizedPathname === route ||
      normalizedPathname.startsWith(`${route}/`),
  );
}
