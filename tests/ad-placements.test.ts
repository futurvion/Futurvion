import { afterEach, describe, expect, it, vi } from "vitest";
import { createAdsConfig, isAdAllowed } from "@/config/ads";
import {
  listingAdPositions,
  shouldPlaceArticleAd,
} from "@/lib/ad-placements";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe("AdSense configuration", () => {
  it("keeps ads disabled without the explicit global switch and consent readiness", () => {
    const config = createAdsConfig({
      NEXT_PUBLIC_ADSENSE_CLIENT_ID: "ca-pub-test",
      NEXT_PUBLIC_ADSENSE_SLOT_BLOG_CONTENT: "123",
    });

    expect(config.enabled).toBe(false);
  });

  it("requires a publisher ID and consent readiness before enabling ads", () => {
    const baseEnvironment = {
      NEXT_PUBLIC_ADSENSE_ENABLED: "true",
      NEXT_PUBLIC_ADSENSE_CONSENT_READY: "true",
    };

    expect(createAdsConfig(baseEnvironment).enabled).toBe(false);
    expect(
      createAdsConfig({
        ...baseEnvironment,
        NEXT_PUBLIC_ADSENSE_CLIENT_ID: "ca-pub-test",
      }).enabled,
    ).toBe(false);
    expect(
      createAdsConfig({
        ...baseEnvironment,
        NEXT_PUBLIC_ADSENSE_CLIENT_ID: "ca-pub-test",
        NEXT_PUBLIC_ADSENSE_SLOT_BLOG_CONTENT: "123",
      }).enabled,
    ).toBe(true);
  });

  it("keeps optional placements independently disabled when configured that way", () => {
    const config = createAdsConfig({});

    expect(config.placements.contentPage.enabled).toBe(false);
    expect(config.placements.blogContent.enabled).toBe(true);
    expect(config.placements.blogContent.slot).toBe("");
    expect(config.placements.blogListing.interval).toBe(2);
  });

  it("keeps blog listing pages ad-free", () => {
    const config = createAdsConfig({});

    expect(config.placements.blogListing.enabled).toBe(false);
    expect(config.placements.blogSidebar.enabled).toBe(true);
  });

  it.each([
    ["/", false],
    ["/about", false],
    ["/contact", false],
    ["/services", false],
    ["/services/web-development", false],
    ["/solutions", false],
    ["/solutions/automation", false],
    ["/work", false],
    ["/work/example", false],
    ["/privacy-policy", false],
    ["/terms", false],
    ["/toolbox-internal/tools/json-formatter", false],
    ["/admin/login", false],
    ["/blog", true],
    ["/blog/", true],
    ["/blog/what-are-ai-agents", true],
    ["/jobs", false],
    ["/jobs/example-job", false],
    ["/blogging", false],
    ["/jobs-archive", false],
  ])("restricts ad eligibility for %s", (pathname, expected) => {
    expect(isAdAllowed(pathname)).toBe(expected);
  });

  it("removes eligibility when client navigation leaves an allowed section", () => {
    let pathname = "/blog";
    expect(isAdAllowed(pathname)).toBe(true);

    pathname = "/";
    expect(isAdAllowed(pathname)).toBe(false);

    pathname = "/services";
    expect(isAdAllowed(pathname)).toBe(false);
  });
});

describe("custom placement frequency", () => {
  it("places listing ads at intervals without an initial or trailing ad", () => {
    expect(listingAdPositions(3, 4)).toEqual([]);
    expect(listingAdPositions(4, 4)).toEqual([]);
    expect(listingAdPositions(4, 2)).toEqual([2]);
    expect(listingAdPositions(20, 6)).toEqual([6, 12, 18]);
    expect(listingAdPositions(9, 4)).toEqual([4, 8]);
    expect(listingAdPositions(13, 6)).toEqual([6, 12]);
    expect(listingAdPositions(9, 0)).toEqual([]);
  });

  it("places article ads only at configured boundaries before another section", () => {
    expect(shouldPlaceArticleAd(1, 6, 2, 3)).toBe(false);
    expect(shouldPlaceArticleAd(2, 6, 2, 3)).toBe(true);
    expect(shouldPlaceArticleAd(4, 6, 2, 3)).toBe(false);
    expect(shouldPlaceArticleAd(5, 6, 2, 3)).toBe(true);
    expect(shouldPlaceArticleAd(6, 6, 2, 3)).toBe(false);
  });
});

describe("AdUnit rendering", () => {
  it("renders a configured blog unit without an advertising preference", async () => {
    vi.stubEnv("VITE_ADSENSE_ENABLED", "true");
    vi.stubEnv("VITE_ADSENSE_CONSENT_READY", "true");
    vi.stubEnv("VITE_ADSENSE_CLIENT_ID", "ca-pub-test");
    vi.stubEnv("VITE_ADSENSE_SLOT_BLOG_CONTENT", "1234567890");
    vi.stubGlobal("window", {
      location: { pathname: "/blog/what-are-ai-agents" },
      localStorage: { getItem: () => { throw new Error("Ad units should not read an advertising preference"); } },
    });
    vi.resetModules();
    const { AdUnit } = await import("@/components/ads/ad-unit");
    const { createElement } = await import("react");
    const { renderToStaticMarkup } = await import("react-dom/server");

    const markup = renderToStaticMarkup(createElement(AdUnit, { placement: "blogContent" }));
    expect(markup).toContain('class="adsbygoogle"');
  });

  it("omits a unit when the publisher configuration is disabled", async () => {
    vi.stubEnv("NEXT_PUBLIC_ADSENSE_ENABLED", "false");
    vi.resetModules();
    const { AdUnit } = await import("@/components/ads/ad-unit");
    const { createElement } = await import("react");
    const { renderToStaticMarkup } = await import("react-dom/server");

    expect(
      renderToStaticMarkup(
        createElement(AdUnit, { placement: "blogContent" }),
      ),
    ).toBe("");
  });

  it("omits a unit when its slot ID is missing", async () => {
    vi.stubEnv("NEXT_PUBLIC_ADSENSE_ENABLED", "true");
    vi.stubEnv("NEXT_PUBLIC_ADSENSE_CONSENT_READY", "true");
    vi.stubEnv("NEXT_PUBLIC_ADSENSE_CLIENT_ID", "ca-pub-test");
    vi.resetModules();
    const { AdUnit } = await import("@/components/ads/ad-unit");
    const { createElement } = await import("react");
    const { renderToStaticMarkup } = await import("react-dom/server");

    expect(
      renderToStaticMarkup(
        createElement(AdUnit, { placement: "blogContent" }),
      ),
    ).toBe("");
  });

});
