# Google AdSense

## Site verification (`google-adsense-account` meta tag)

The root layout (`app/layout.tsx`) renders a static
`<meta name="google-adsense-account" content="ca-pub-...">` tag on every page
whenever `NEXT_PUBLIC_ADSENSE_CLIENT_ID` is set, independent of
`NEXT_PUBLIC_ADSENSE_ENABLED`, `NEXT_PUBLIC_ADSENSE_CONSENT_READY`, and
visitor advertising consent. This is the AdSense "Meta tag" verification
method from the "Connect your site" flow: it lets Google crawl and verify
`futurvion.in` for site ownership even though the official `adsbygoogle.js`
loader (`components/ads/adsense-script.tsx`) only loads on `/blog` after a
visitor grants advertising consent, which would otherwise make the
"AdSense code snippet" verification method unreliable (it would be absent
from the homepage entirely and absent everywhere for an unconsented crawl).
The meta tag only declares account ownership; it does not request, serve, or
unblock ads, and does not change any of the consent/placement gates below.

## Current behavior and safety gates

AdSense is disabled by default. The application loads Google’s official
AdSense script only within the `/blog` route segment. A reusable ad unit also
checks the current pathname against an exact `/blog` route-prefix allowlist on
every render, removing the unit during client-side
navigation to any other route. Ads appear only when all of the following are
true:

- `NEXT_PUBLIC_ADSENSE_ENABLED=true`
- A publisher ID is configured
- `NEXT_PUBLIC_ADSENSE_CONSENT_READY=true`
- A placement has a slot ID and is enabled

`NEXT_PUBLIC_ADSENSE_CONSENT_READY` is an operator-controlled deployment
guard, not a CMP and not proof of consent. Set it to `true` only after a
Google-certified CMP or another currently approved consent integration is
configured and tested for the jurisdictions you serve. The existing analytics
preference does not manage advertising consent. A separate advertising
opt-in is stored in the browser and must be granted before the AdSense script
is loaded; this is an additional fail-closed safeguard, not a certified CMP.
Never treat it as a substitute for an applicable CMP, and do not serve
personalized ads before required consent is obtained.

Google currently requires a Google-certified CMP integrated with the IAB
Transparency and Consent Framework (TCF) when serving personalized ads to
users in the EEA, UK, and Switzerland. Google notes that traffic from a
non-certified CMP may be eligible for non-personalized or limited ads where
supported; this application does not implement that alternative. Recheck
Google's current [publisher consent requirements](https://support.google.com/adsense/answer/13554116?hl=en)
and [CMP setup guidance](https://support.google.com/adsense/answer/7670013?hl=en)
before activation.

The code renders only explicit display ad units; it does not create pop-ups,
pop-unders, overlays, sticky ads, forced redirects, or click-triggered ads.
The AdSense account must also have Auto ads and all intrusive formats disabled:
dashboard settings can inject placements independently of this code.

## Account and ad-unit setup

1. Create or sign in to a Google AdSense account and add `futurvion.in` as a
   website.
2. Complete Google's site ownership and review process. Approval and ad
   serving are controlled by Google and are not verified by this repository.
3. In AdSense, create responsive **display** ad units for the placements you
   intend to use. Copy the publisher ID (`ca-pub-...`) and the slot IDs from
   those units. These identifiers are public; do not put account credentials
   or API secrets in `NEXT_PUBLIC_*` variables.
4. Configure the environment variables below in the deployment platform.
5. Configure and test the certified CMP and its consent signaling. Only after
   that, set `NEXT_PUBLIC_ADSENSE_CONSENT_READY=true`.
6. Deploy, verify the production behavior and consent flow, and check the
   AdSense account for policy or serving messages.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | AdSense publisher ID |
| `NEXT_PUBLIC_ADSENSE_ENABLED` | Global master switch; defaults to `false` |
| `NEXT_PUBLIC_ADSENSE_CONSENT_READY` | Explicit operator gate for a configured and tested consent integration; defaults to `false` |
| `NEXT_PUBLIC_ADSENSE_SLOT_BLOG_CONTENT` | Responsive in-content display unit |
| `NEXT_PUBLIC_ADSENSE_SLOT_BLOG_SIDEBAR` | Desktop article sidebar display unit |
| `NEXT_PUBLIC_ADSENSE_SLOT_BLOG_LISTING` | Blog listing display unit |
| `NEXT_PUBLIC_ADSENSE_SLOT_JOBS_LISTING` | Jobs listing display unit |
| `NEXT_PUBLIC_ADSENSE_SLOT_CONTENT_PAGE` | Reserved optional informational-page unit; currently disabled |

Empty slot values safely omit the corresponding unit. These public IDs are
compiled into the client bundle, so configure them before building/deploying.
Restart the development server after changing local environment values.

## Placement policy

- **Blog listing:** disabled (2026-11-30). The index is navigation rather than
  publisher content. The interval logic remains in `config/ads.ts` if this is
  deliberately re-enabled after the site has substantially more articles.
- **Blog articles:** one ad after the second major section, then after every
  three additional sections, only at explicit boundaries between complete
  sections. Short articles do not get an ad at the end. Paragraphs, headings,
  lists, tables, images, and code are not split.
- **Article sidebar:** one responsive display unit, shown only at viewport
  widths above 1100px. It is in normal document flow, not sticky or fixed.
- **Jobs listing and details:** disabled and excluded by the route guard
  (2026-11-30). Job content is aggregated from third-party career pages and the
  listing renders in the browser, which matches AdSense's low-value/scraped
  content criteria. Job detail pages are also `noindex, follow`.
- **All other routes:** the homepage, about, contact, services, solutions,
  work, legal pages, tools, jobs, admin, and any route outside `/blog` are
  excluded by the central route guard.

## Low value content review (2026-11-30)

AdSense rejected the site for "Low value content". Changes made in response:
ads restricted to original blog articles; aggregated job detail pages and the
illustrative `/work` concepts set to `noindex, follow` and removed from the
sitemap; visible bylines plus published/updated dates (and matching
`BlogPosting` dates and sitemap `lastmod`) from `data/blog.ts`; two new
original guides; usage guidance on the QR tool page; and the developer tools
listed in `/tools`. Before requesting another review, the owner should also
add real ownership/team details to `/about`, keep publishing original articles
on a regular schedule, expand the thin service pages, and allow time for
organic traffic. Approval remains Google's decision.

To adjust listing or article frequency, edit the central settings in
`config/ads.ts`. To add an article unit, place `InContentAd` between complete
article sections and supply the correct completed-section count. Keep the
article's existing content and structured data unchanged. To remove a
placement, remove its component call and, if no longer used, its slot setting.
Set the global switch to `false` to disable every placement and avoid loading
the script.

## AdSense dashboard settings

In the AdSense account, use manual display ad units and disable:

- Auto ads
- Vignette ads
- Anchor ads
- Side rail ads
- Other intrusive overlay formats

Verify these settings after account or site configuration changes. Disabling
Auto ads in application code is not sufficient if Auto ads remain enabled in
the AdSense dashboard.

## `ads.txt`

`public/ads.txt` declares `google.com, pub-8648787470136249, DIRECT, f08c47fec0942fa0`, matching the configured publisher ID and Google's documented seller-record format. Confirm it matches the record in the AdSense account. After deployment, check `https://futurvion.in/ads.txt` for the same record; production delivery of this update remains unverified.

## Privacy, consent, and legal review

Google and its partners may use cookies or similar technologies for
advertisement delivery, measurement, and personalization, subject to consent
and applicable settings. Review and update the privacy policy before
activation. Google requires publishers serving users in the EEA, UK, and
Switzerland to use a certified CMP for applicable ad consent requirements.
Confirm Google's current requirements, certified CMP status, consent-mode or
TCF signaling, non-personalized/personalized settings, and regional rules
directly with the providers and qualified legal counsel. This repository does
not claim a CMP certification or legal compliance.

The public privacy policy (`app/(studio)/privacy-policy/page.tsx`) carries the
AdSense-required disclosures: third-party vendors including Google use cookies
to serve ads based on prior visits, Google's advertising cookies enable it and
its partners to serve ads, and opt-out links to Google Ads Settings and
aboutads.info, plus a link to Google's partner-sites policy. Update
`config/legal.ts` (`legalLastUpdated`) whenever the privacy policy or terms
change.

## Production checklist and troubleshooting

- [ ] AdSense lists `futurvion.in` as **Ready** under Sites and has no serving
      restriction in the Policy center.
- [ ] Publisher ID and each intended slot ID are exact and match the account.
- [ ] A currently Google-certified CMP is configured and tested for applicable
      regions before `NEXT_PUBLIC_ADSENSE_CONSENT_READY` is enabled.
- [ ] Auto ads, vignette, anchor, side rail, and other overlay formats are off
      in the AdSense dashboard.
- [ ] Privacy policy and any required legal disclosures have been reviewed.
- [ ] `ads.txt` contains Google's exact publisher record and is reachable in
      production.
- [ ] The `google-adsense-account` meta tag is present on the deployed
      homepage (`view-source:https://futurvion.in/`) and AdSense's "Connect
      your site" verification passes.
- [ ] The production build has the intended environment values; the global
      switch is enabled only after all prior steps are complete.
- [ ] Long and short articles, desktop sidebar, mobile layout, ad-free blog
      listing and jobs pages, excluded routes, client-side navigation, and
      consent behavior have been checked in production.
- [ ] Check the browser network panel and AdSense dashboard for script,
      policy, consent, or serving errors. Ad blockers, unavailable inventory,
      and account review may prevent an ad from appearing; do not bypass
      blockers or simulate impressions.

Missing IDs, disabled placements, and the global off switch omit ad
containers. When AdSense reports that an individual request is unfilled, the
empty unit collapses instead of leaving a reserved blank ad area. A blocked or
failed script does not display a fake advertisement.

Creating an ad unit does not itself make Google serve ads. In AdSense, verify
the site is approved and marked **Ready** under **Sites**, review the Policy
center for restrictions, and confirm the production domain's `ads.txt` file
contains the exact seller declaration generated by AdSense. Ad serving and
inventory are controlled by Google; an approved unit can still return no ad.
The local seller record was updated on 2026-11-18. Deploy the update and verify the production response and AdSense crawl status.
