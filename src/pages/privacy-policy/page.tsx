import { site } from "@/config/site";
import { PageHero } from "@/components/shared/page-hero";
import { pageMetadata } from "@/lib/seo";
import { siteStyles } from "@/config/styles";
import { AnalyticsPreferencesButton } from "@/features/analytics/components/analytics-consent";
import { adsConfig } from "@/config/ads";
import { legalLastUpdated } from "@/config/legal";

export const metadata = pageMetadata("Privacy policy", "How Futurvion handles email enquiries, browser tools, analytics, and advertising.", "/privacy-policy");

export default function PrivacyPage() {
  const analyticsEnabled = Boolean(import.meta.env.VITE_GA_MEASUREMENT_ID || import.meta.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || import.meta.env.VITE_CLARITY_PROJECT_ID || import.meta.env.NEXT_PUBLIC_CLARITY_PROJECT_ID);
  return <>
    <PageHero orb={false} eyebrow="PRIVACY" title={<>Privacy <em>policy.</em></>}>
      <p>What this website uses and the choices available to you.</p>
    </PageHero>
    <section className={`${siteStyles.pageSection} page-section`}>
      <div className={`${siteStyles.container} content-prose`}>
        <p><strong>Last updated:</strong> {legalLastUpdated}</p>
        <h2>Contact enquiries</h2>
        <p>The contact page prepares an email draft in your email app. The website does not submit or store that form. Your email provider handles the message when you send it, and we use the information you send to reply to your enquiry.</p>
        <h2>Free tools</h2>
        <p>The QR generator and developer tools process your input in your browser. Tool inputs are not submitted to a Futurvion API or saved by this site. Copying or downloading output uses your browser and device.</p>
        <h2>Analytics</h2>
        <p>When configured, Google Analytics and Microsoft Clarity may collect website usage information. Analytics are on by default unless you turn them off in privacy preferences. Your choice is saved in your browser. This version of the site does not run its former first-party analytics database endpoint.</p>
        <h2>Advertising</h2>
        <p>When configured, Google AdSense may show ads on blog articles after you allow advertising. Rejecting advertising prevents the AdSense script from loading through this site. Advertising has a separate choice from analytics. Google and its partners may use cookies and similar technologies according to their policies. You can review <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from partner sites</a> and <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</p>
        <AnalyticsPreferencesButton enabled={analyticsEnabled || adsConfig.enabled} />
        <h2>Hosting</h2>
        <p>The hosting provider may process IP addresses, request paths, device information, and logs needed to serve and secure this website. External links and email apps have their own privacy practices.</p>
        <h2>Contact</h2>
        <p>For privacy questions, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
    </section>
  </>;
}
