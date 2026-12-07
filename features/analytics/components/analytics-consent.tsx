import { useCallback, useEffect, useState } from "react";
import { initializeThirdPartyAnalytics, trackPageView, updateThirdPartyConsent } from "@/lib/analytics";
import { advertisingConsentChangedEvent, advertisingConsentKey } from "@/lib/ads-consent";

const consentKey = "futurvion_analytics_consent";

export function AnalyticsConsent({ enabled, adsEnabled = false }: { enabled: boolean; adsEnabled?: boolean }) {
  const [choice, setChoice] = useState<"allow" | "deny">(() => {
    try { return localStorage.getItem(consentKey) === "deny" ? "deny" : "allow"; } catch { return "deny"; }
  });
  const [adsChoice, setAdsChoice] = useState<"allow" | "deny" | null>(() => {
    try { const saved = localStorage.getItem(advertisingConsentKey); return saved === "allow" || saved === "deny" ? saved : null; } catch { return "deny"; }
  });
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(consentKey)) localStorage.setItem(consentKey, choice);
    } catch { /* Browser storage is optional. */ }
    const open = () => setPreferencesOpen(true);
    window.addEventListener("futurvion:open-analytics-preferences", open);
    return () => window.removeEventListener("futurvion:open-analytics-preferences", open);
  }, [choice]);

  useEffect(() => {
    if (!enabled || choice !== "allow") return;
    initializeThirdPartyAnalytics(import.meta.env.VITE_GA_MEASUREMENT_ID || import.meta.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, import.meta.env.VITE_CLARITY_PROJECT_ID || import.meta.env.NEXT_PUBLIC_CLARITY_PROJECT_ID);
    trackPageView(window.location.pathname);
  }, [choice, enabled]);

  const saveAnalytics = useCallback((value: "allow" | "deny") => {
    try { localStorage.setItem(consentKey, value); } catch { value = "deny"; }
    setChoice(value);
    updateThirdPartyConsent(value === "allow");
    setPreferencesOpen(false);
  }, []);

  const saveAds = useCallback((value: "allow" | "deny") => {
    try { localStorage.setItem(advertisingConsentKey, value); } catch { value = "deny"; }
    setAdsChoice(value);
    window.dispatchEvent(new Event(advertisingConsentChangedEvent));
    setPreferencesOpen(false);
  }, []);

  if (!enabled && !adsEnabled) return null;
  const needsAdsChoice = adsEnabled && adsChoice === null;
  if (!needsAdsChoice && !preferencesOpen) return null;

  return <section className="consent-banner" role="dialog" aria-labelledby="privacy-preferences-title" aria-describedby="privacy-preferences-copy">
    <div className="consent-banner-copy">
      <h2 id="privacy-preferences-title">Privacy choices</h2>
      <p id="privacy-preferences-copy">
        {enabled && "Analytics are on by default and can be turned off here. "}
        {adsEnabled && "Advertising on blog articles runs only if you allow it. "}
        <a href="/privacy-policy">Read the privacy policy</a>
      </p>
    </div>
    <div className="consent-banner-actions">
      {preferencesOpen && enabled && <button type="button" onClick={() => saveAnalytics(choice === "deny" ? "allow" : "deny")}>{choice === "deny" ? "Turn analytics on" : "Turn analytics off"}</button>}
      {adsEnabled && <><button type="button" onClick={() => saveAds("deny")}>Reject advertising</button><button className="consent-allow-button" type="button" onClick={() => saveAds("allow")}>Allow advertising</button></>}
      {preferencesOpen && <button type="button" onClick={() => setPreferencesOpen(false)}>Close</button>}
    </div>
  </section>;
}

export function AnalyticsPreferencesButton({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;
  return <button type="button" className="analytics-preferences-button" onClick={() => window.dispatchEvent(new Event("futurvion:open-analytics-preferences"))}>Manage privacy preferences</button>;
}
