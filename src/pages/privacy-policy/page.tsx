import { site } from "@/config/site";
import { PageHero } from "@/components/shared/page-hero";
import { siteStyles } from "@/config/styles";
import { AnalyticsPreferencesButton } from "@/features/analytics/components/analytics-consent";
import { legalLastUpdated } from "@/config/legal";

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
        <p>When configured, Google AdSense may show ads on blog articles. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the internet.</p>
        <p>You can opt out of personalized advertising in <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>, or opt out of some third-party vendors’ use of cookies for personalized advertising at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>. You can also review <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from sites that use its services</a>.</p>
        <p>This site does not display its own advertising-choice popup or store an advertising preference. Any required regional consent message must be configured with the advertising provider.</p>
        <AnalyticsPreferencesButton enabled={analyticsEnabled} />
        <h2>Hosting</h2>
        <p>The hosting provider may process IP addresses, request paths, device information, and logs needed to serve and secure this website. External links and email apps have their own privacy practices.</p>
        <h2>Contact</h2>
        <p>For privacy questions, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
    </section>
  </>;
}
