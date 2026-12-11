import { useCallback, useEffect, useState } from "react";
import { initializeThirdPartyAnalytics, trackPageView, updateThirdPartyConsent } from "@/lib/analytics";

const consentKey = "futurvion_analytics_consent";

export function AnalyticsConsent({ enabled }: { enabled: boolean }) {
  const [choice, setChoice] = useState<"allow" | "deny">(() => {
    try { return localStorage.getItem(consentKey) === "deny" ? "deny" : "allow"; } catch { return "deny"; }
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

  if (!enabled) return null;
  if (!preferencesOpen) return null;

  return <section className="consent-banner" role="dialog" aria-labelledby="privacy-preferences-title" aria-describedby="privacy-preferences-copy">
    <div className="consent-banner-copy">
      <h2 id="privacy-preferences-title">Privacy choices</h2>
      <p id="privacy-preferences-copy">
        Analytics are on by default and can be turned off here.{" "}
        <a href="/privacy-policy">Read the privacy policy</a>
      </p>
    </div>
    <div className="consent-banner-actions">
      <button type="button" onClick={() => saveAnalytics(choice === "deny" ? "allow" : "deny")}>{choice === "deny" ? "Turn analytics on" : "Turn analytics off"}</button>
      <button type="button" onClick={() => setPreferencesOpen(false)}>Close</button>
    </div>
  </section>;
}

export function AnalyticsPreferencesButton({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;
  return <button type="button" className="analytics-preferences-button" onClick={() => window.dispatchEvent(new Event("futurvion:open-analytics-preferences"))}>Manage privacy preferences</button>;
}
