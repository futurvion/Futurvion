import { afterEach, describe, expect, it, vi } from "vitest";
import {
  hasAnalyticsConsent,
  trackEvent,
  trackPageView,
} from "@/lib/analytics";

afterEach(() => {
  vi.resetModules();
  vi.unstubAllGlobals();
});

describe("analytics helpers", () => {
  it("enables analytics by default unless the visitor opted out", () => {
    vi.stubGlobal("window", {
      localStorage: { getItem: () => null },
    });

    expect(hasAnalyticsConsent()).toBe(true);

    vi.stubGlobal("window", {
      localStorage: { getItem: () => "deny" },
    });

    expect(hasAnalyticsConsent()).toBe(false);
  });

  it("does not send events after analytics has been rejected", () => {
    const gtag = vi.fn();
    const clarity = vi.fn();
    vi.stubGlobal("window", {
      localStorage: { getItem: () => "deny" },
      gtag,
      clarity,
    });

    trackEvent("contact_submit", {});

    expect(gtag).not.toHaveBeenCalled();
    expect(clarity).not.toHaveBeenCalled();
  });

  it("shows advertising controls without an initial analytics allow prompt", async () => {
    vi.stubGlobal("localStorage", { getItem: () => null });
    const { AnalyticsConsent } = await import(
      "@/features/analytics/components/analytics-consent"
    );
    const { createElement } = await import("react");
    const { renderToStaticMarkup } = await import("react-dom/server");

    const markup = renderToStaticMarkup(
      createElement(AnalyticsConsent, { enabled: true, adsEnabled: true }),
    );

    expect(markup).toContain("Reject advertising");
    expect(markup).toContain("Allow advertising");
    expect(markup).not.toContain("Allow analytics");
    expect(markup).not.toContain("Reject analytics");
  });

  it("sends typed event names and only the supplied non-sensitive parameters", () => {
    const gtag = vi.fn();
    const clarity = vi.fn();
    vi.stubGlobal("window", {
      localStorage: { getItem: () => "allow" },
      gtag,
      clarity,
    });

    trackEvent("service_view", { service_slug: "web-development" });

    expect(gtag).toHaveBeenCalledWith("event", "service_view", { service_slug: "web-development" });
    expect(clarity).toHaveBeenCalledWith("event", "service_view");
  });

  it("sends path-only page views without query or fragment values", () => {
    const gtag = vi.fn();
    vi.stubGlobal("window", {
      localStorage: { getItem: () => "allow" },
      location: { origin: "https://futurvion.example" },
      gtag,
    });
    vi.stubGlobal("document", {
      referrer: "https://search.example/results?private=term#top",
    });

    trackPageView("/services/ai-automation?email=private@example.com#details");

    expect(gtag).toHaveBeenCalledWith("event", "page_view", {
      page_path: "/services/ai-automation",
      page_location: "https://futurvion.example/services/ai-automation",
      page_title: "/services/ai-automation",
      page_referrer: "https://search.example/results",
    });
    expect(JSON.stringify(gtag.mock.calls)).not.toContain("private");
  });
});
