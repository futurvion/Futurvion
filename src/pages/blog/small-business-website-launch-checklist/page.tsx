import Link from "@/components/shared/link";
import { InContentAd, SidebarAd } from "@/components/ads/ad-unit";
import { canRenderAd } from "@/config/ads";
import { ArticleMeta } from "@/components/shared/article-meta";
import { BlogPostingJsonLd } from "@/components/shared/blog-posting-json-ld";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageHero } from "@/components/shared/page-hero";
import { siteStyles } from "@/config/styles";
import { pageMetadata } from "@/lib/seo";

const title = "Small Business Website Launch Checklist";
const heading = "Website Launch Checklist";
const description =
  "A step-by-step pre-launch and post-launch checklist covering content, forms, mobile layout, speed, search setup, privacy, security, and redirects.";
const path = "/blog/small-business-website-launch-checklist";
const totalSections = 11;

export const metadata = pageMetadata(title, description, path, "article");

export default function WebsiteLaunchChecklistPage() {
  return (
    <>
      <BlogPostingJsonLd
        headline={title}
        description={description}
        path={path}
        articleSection="Websites"
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: heading, path },
        ]}
      />
      <div className="blog-article-page blog-article-page-compact-title">
        <PageHero eyebrow="Websites" title={heading}>
          <ArticleMeta path={path} />
        </PageHero>
      </div>
      <section className={`${siteStyles.pageSection} page-section`}>
        <div className={`${siteStyles.container} blog-article-layout${canRenderAd("blogSidebar") ? " blog-article-layout--with-sidebar" : ""}`}>
        <article className="content-prose blog-article">
          <p>
            <strong>
              Most launch problems are small and easy to prevent: a contact
              form that sends to an old inbox, a page still blocked from search
              engines, a phone number that cannot be tapped, or old links that
              now lead nowhere.
            </strong>{" "}
            This checklist is written for business owners and small teams
            launching a new website or a redesign. Work through it a week
            before launch, again on launch day, and once more after the first
            month.
          </p>
          <p>
            It does not assume a particular platform. The same checks apply
            whether the site is built on a website builder, a content
            management system, or custom code.
          </p>

          <h2>1. Confirm the purpose of each page</h2>
          <p>
            Before checking details, decide what a visitor should be able to
            do. For most small businesses that is one main action—call,
            book, request a quote, buy, or visit—and every important page
            should make that action easy to find.
          </p>
          <ul>
            <li>Each page has a clear reason to exist and a single main heading that says what it is about.</li>
            <li>The main action appears near the top of key pages and again after the supporting information.</li>
            <li>Navigation labels use words customers use, such as “Prices” or “Book a visit”, rather than internal names.</li>
            <li>Pages that no longer have a purpose are removed or merged instead of being left thin or empty.</li>
          </ul>

          <h2>2. Check every piece of content</h2>
          <ul>
            <li>
              Remove placeholder text, sample images, “coming soon” sections,
              and test pages. Unfinished pages make a business look inactive
              and can be indexed by search engines.
            </li>
            <li>
              Make business details consistent everywhere: name, address,
              phone number, email, opening hours, and prices should match your
              Google Business Profile and other listings.
            </li>
            <li>
              Proofread headings, buttons, and image captions as carefully as
              body text. Ask someone who did not write the copy to read it.
            </li>
            <li>
              Confirm you have the right to use every photo, illustration,
              font, and testimonial. Label sample or illustrative work clearly
              rather than presenting it as completed client work.
            </li>
            <li>
              Add descriptive alternative text to meaningful images, and leave
              decorative images without it so screen readers skip them.
            </li>
          </ul>

          <InContentAd completedSections={2} totalSections={totalSections} />
          <h2>3. Test forms and contact paths end to end</h2>
          <p>
            A form that looks fine but never delivers messages is one of the
            most expensive launch mistakes, because it fails silently.
          </p>
          <ol>
            <li>Submit every form with real-looking details and confirm the message arrives at the right inbox.</li>
            <li>Check the spam folder, and check the message on the device the team actually reads it on.</li>
            <li>Confirm the visitor sees a clear success message and knows when to expect a reply.</li>
            <li>Try invalid input—an empty required field, a mistyped email—and confirm the error explains how to fix it.</li>
            <li>Tap phone numbers and email addresses on a phone to confirm they open the dialler and mail app.</li>
            <li>Test booking widgets, maps, chat tools, and payment pages in a real transaction or test mode.</li>
          </ol>
          <p>
            If the website sends email from your domain, ask whoever manages
            your domain to set up SPF, DKIM, and DMARC records. They help mail
            providers trust your messages, so notifications are less likely
            to land in spam.
          </p>

          <h2>4. Review the site on phones and with a keyboard</h2>
          <ul>
            <li>Open every key page on at least one small phone and one tablet, not only in a resized desktop browser.</li>
            <li>Check that text is readable without zooming and nothing scrolls sideways.</li>
            <li>Make sure buttons and links are large enough to tap and are not crowded together.</li>
            <li>Press Tab through each page: every link and form field should be reachable and show a visible focus outline.</li>
            <li>Check color contrast for text over images and colored backgrounds.</li>
            <li>Turn on your phone’s larger text setting and confirm layouts still hold together.</li>
          </ul>

          <h2>5. Make it fast enough</h2>
          <p>
            Slow pages lose visitors, especially on mobile data. Google’s Core
            Web Vitals give useful targets: the main content should appear
            within about 2.5 seconds (Largest Contentful Paint), the page
            should respond to taps within about 200 milliseconds (Interaction
            to Next Paint), and the layout should not jump around while loading
            (Cumulative Layout Shift below 0.1).
          </p>
          <ul>
            <li>Resize images to the size they are displayed at and compress them; modern formats such as WebP or AVIF are usually smaller.</li>
            <li>Load images further down the page only when visitors scroll to them.</li>
            <li>Remove unused plugins, tracking scripts, fonts, and widgets.</li>
            <li>Set width and height on images and embeds so space is reserved before they load.</li>
            <li>Test key pages with PageSpeed Insights and focus first on the issues it lists for mobile.</li>
          </ul>

          <InContentAd completedSections={5} totalSections={totalSections} />
          <h2>6. Prepare for search engines</h2>
          <ul>
            <li>
              <strong>Remove launch blockers.</strong> Development sites are
              often hidden with a <code>noindex</code> tag or a robots.txt rule
              that disallows everything. Check both are gone on the live site.
            </li>
            <li>
              <strong>Pick one address.</strong> Choose either the{" "}
              <code>www</code> or non-<code>www</code> version, use HTTPS, and
              permanently redirect the other versions to it.
            </li>
            <li>
              <strong>Write unique titles and descriptions.</strong> Each
              page’s title should describe that page, not repeat the business
              name alone.
            </li>
            <li>
              <strong>Publish a sitemap</strong> and submit it in Google Search
              Console. Verify the site there so you can see indexing problems
              and search queries.
            </li>
            <li>
              <strong>Update your Google Business Profile</strong> with the new
              website address if it changed.
            </li>
          </ul>

          <h2>7. Protect old links during a redesign</h2>
          <p>
            If you are replacing an existing website, its old addresses may be
            in search results, emails, printed material, QR codes, and other
            sites’ links. Removing them without a plan sends visitors to error
            pages.
          </p>
          <ol>
            <li>Export a list of the old site’s pages, including any that receive traffic or links.</li>
            <li>Map each old address to the most relevant new page.</li>
            <li>Set up permanent (301 or 308) redirects for each one; avoid sending everything to the homepage.</li>
            <li>After launch, test a sample of old links and watch Search Console for “not found” errors.</li>
          </ol>

          <h2>8. Cover privacy and legal basics</h2>
          <p>
            If the site collects personal data through forms, analytics, or
            advertising, publish a privacy policy that explains what you
            collect, why, how long you keep it, and how people can contact
            you. Depending on where you and your visitors are, laws such as
            India’s Digital Personal Data Protection Act or the EU’s GDPR may
            set specific requirements, including consent before some cookies
            are used. Check what applies to your business, and get
            professional advice where needed.
          </p>
          <p>
            Also check terms of sale or service where relevant, cookie or
            consent settings, and that the business name and contact details
            are easy to find.
          </p>

          <h2>9. Secure the domain, hosting, and accounts</h2>
          <ul>
            <li>Confirm the HTTPS certificate is valid and renews automatically.</li>
            <li>Turn on automatic renewal and a registrar lock for the domain, and keep the renewal email address current.</li>
            <li>Use unique passwords and two-step verification for the hosting, domain, website admin, and email accounts.</li>
            <li>Remove test users and former contributors who no longer need access.</li>
            <li>Set up backups and test restoring one, so you know recovery works before you need it.</li>
            <li>Record where everything is hosted and who has access, and store it somewhere the business controls.</li>
          </ul>

          <h2>10. Launch day and the first 30 days</h2>
          <ol>
            <li>Repeat the form, phone, and payment tests on the live address.</li>
            <li>Confirm analytics is recording visits and the key actions you care about, such as enquiries or bookings.</li>
            <li>Set up a simple uptime check that alerts you if the site goes down.</li>
            <li>Share the new site with customers, and update email signatures, social profiles, and printed material.</li>
            <li>After a week and again after a month, review Search Console, analytics, and enquiries for anything unexpected.</li>
            <li>Schedule a regular review—quarterly works for many businesses—to update prices, team details, and content.</li>
          </ol>

          <h2>Printable summary</h2>
          <ul>
            <li>Every page has a purpose and a clear next step.</li>
            <li>No placeholder content; business details match other listings.</li>
            <li>Forms deliver to the right inbox and show clear confirmation and errors.</li>
            <li>Pages work on phones and with a keyboard.</li>
            <li>Key pages load quickly on mobile.</li>
            <li>No launch-blocking <code>noindex</code> or robots rules; one HTTPS address; sitemap submitted.</li>
            <li>Old addresses redirect to the most relevant new pages.</li>
            <li>Privacy information matches what the site actually collects.</li>
            <li>Domain, certificate, accounts, and backups are secured and documented.</li>
            <li>Analytics, uptime checks, and a review schedule are in place.</li>
          </ul>

          <h2>Related reading</h2>
          <p>
            If printed material will point to the new site, read{" "}
            <Link href="/blog/qr-codes-that-scan-reliably">
              how to make QR codes that scan reliably
            </Link>{" "}
            and create codes with the{" "}
            <Link href="/tools/qr-generator">free QR code generator</Link>.
            Planning a new site or redesign? Learn how we approach{" "}
            <Link href="/services/web-development">websites and digital experiences</Link>{" "}
            or <Link href="/contact?service=web-development">tell us about your project</Link>.
          </p>
          <p>
            <Link href="/blog">Browse all articles</Link>
          </p>
        </article>
        <div className="blog-article-sidebar">
          <SidebarAd />
        </div>
        </div>
      </section>
    </>
  );
}
