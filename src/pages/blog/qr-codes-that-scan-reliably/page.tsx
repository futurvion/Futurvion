import Link from "@/components/shared/link";
import { InContentAd, SidebarAd } from "@/components/ads/ad-unit";
import { canRenderAd } from "@/config/ads";
import { ArticleMeta } from "@/components/shared/article-meta";
import { BlogPostingJsonLd } from "@/components/shared/blog-posting-json-ld";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageHero } from "@/components/shared/page-hero";
import { siteStyles } from "@/config/styles";
import { pageMetadata } from "@/lib/seo";

const title = "How to Make QR Codes That Scan Reliably";
const heading = "QR Codes That Scan Reliably";
const description =
  "Choose the right QR content, size, contrast, quiet zone, and error correction, then test print and screen codes before they reach customers.";
const path = "/blog/qr-codes-that-scan-reliably";
const totalSections = 11;

export const metadata = pageMetadata(title, description, path, "article");

export default function QrCodesThatScanReliablyPage() {
  return (
    <>
      <BlogPostingJsonLd
        headline={title}
        description={description}
        path={path}
        articleSection="Practical guides"
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: heading, path },
        ]}
      />
      <div className="blog-article-page blog-article-page-compact-title">
        <PageHero eyebrow="Practical guides" title={heading}>
          <ArticleMeta path={path} />
        </PageHero>
      </div>
      <section className={`${siteStyles.pageSection} page-section`}>
        <div className={`${siteStyles.container} blog-article-layout${canRenderAd("blogSidebar") ? " blog-article-layout--with-sidebar" : ""}`}>
        <article className="content-prose blog-article">
          <p>
            <strong>
              Most QR codes that fail do so for predictable reasons: too much
              data, too small a print size, too little contrast, a missing
              margin, or a destination page that does not work on a phone.
            </strong>{" "}
            Each of these can be checked before anything is printed. This guide
            explains the decisions behind a dependable code and ends with a
            checklist you can use on menus, packaging, posters, business cards,
            and screens.
          </p>
          <p>
            You can follow along with the{" "}
            <Link href="/tools/qr-generator">free Futurvion QR code generator</Link>,
            which creates codes in your browser and lets you set the error
            correction level, margin, colors, and download format discussed
            below.
          </p>

          <h2>1. Decide what the code should do</h2>
          <p>
            A QR code is a container for a short piece of text. Phones recognize
            some formats and offer a matching action. The most common types
            are:
          </p>
          <ul>
            <li>
              <strong>Website link:</strong> opens a page. This is the most
              flexible option because you can change the page later without
              reprinting the code.
            </li>
            <li>
              <strong>Wi‑Fi network:</strong> stores the network name,
              security type, and password in the form{" "}
              <code>WIFI:T:WPA;S:network-name;P:password;;</code>. Anyone who
              scans it, or photographs it, receives the password, so use it for
              a guest network rather than an internal one.
            </li>
            <li>
              <strong>Contact card (vCard):</strong> lets people save a name,
              phone number, email, and company in one step. Keep it to the
              fields people actually need, because every extra field makes the
              code denser.
            </li>
            <li>
              <strong>Email, phone, or SMS:</strong> pre-fills a message or
              starts a call. Useful for support signs, but the person still
              chooses whether to send or dial.
            </li>
            <li>
              <strong>Plain text:</strong> shows the text without an action.
              Suitable for short reference codes or instructions.
            </li>
          </ul>
          <p>
            If you are unsure, use a link. A link can lead to a contact page,
            a menu, or a booking form, and it gives you one place to fix
            mistakes after the code is printed.
          </p>

          <h2>2. Keep the content short</h2>
          <p>
            The more characters a code stores, the more small squares
            (modules) it needs. More modules at the same printed size means
            each square is smaller and harder for a camera to resolve. A
            300-character tracking link can produce a code that looks like
            static, while a short address scans easily from further away.
          </p>
          <p>
            Practical ways to shorten the content:
          </p>
          <ul>
            <li>
              Link to a short, readable path on your own domain, such as{" "}
              <code>yourbusiness.com/menu</code>, and keep any long campaign
              parameters behind a redirect on that page.
            </li>
            <li>
              Remove unnecessary tracking parameters, session IDs, and
              duplicated slashes from copied links.
            </li>
            <li>
              In contact cards, leave out a full postal address or notes when a
              link to your contact page would do the same job.
            </li>
          </ul>

          <InContentAd completedSections={2} totalSections={totalSections} />
          <h2>3. Static codes, “dynamic” codes, and who controls the link</h2>
          <p>
            Every QR code is static: the pattern always contains the same text.
            What some services call a “dynamic” QR code is a static code that
            points to a short link on the provider’s domain, which then
            redirects to your page. That makes it possible to change the
            destination or count scans, but the code only works while that
            service and your account remain active.
          </p>
          <p>
            For printed material that will stay in circulation, a safer pattern
            is a short link on a domain you own. You keep the ability to change
            the destination with a redirect, and the code does not depend on a
            third-party subscription. It also lets people see your own domain
            in the preview their camera shows before opening the link, which
            builds trust.
          </p>

          <h2>4. Choose an error correction level</h2>
          <p>
            QR codes include redundant data so that a partly damaged or covered
            code can still be read. The standard defines four levels. Higher
            levels recover more damage but add modules, which makes the code
            denser at the same size.
          </p>
          <div
            className="my-8 overflow-x-auto"
            role="region"
            aria-label="QR code error correction levels"
            tabIndex={0}
          >
            <table className="min-w-140 w-full border-collapse text-left">
              <caption className="mb-3 text-left font-semibold">
                Approximate share of the code that can be recovered
              </caption>
              <thead>
                <tr>
                  <th className="border-b p-3" scope="col">Level</th>
                  <th className="border-b p-3" scope="col">Recovery</th>
                  <th className="border-b p-3" scope="col">Typical use</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className="border-b p-3" scope="row">L (low)</th>
                  <td className="border-b p-3">About 7%</td>
                  <td className="border-b p-3">Screens and clean, controlled print where size is tight</td>
                </tr>
                <tr>
                  <th className="border-b p-3" scope="row">M (medium)</th>
                  <td className="border-b p-3">About 15%</td>
                  <td className="border-b p-3">A sensible default for most print and digital uses</td>
                </tr>
                <tr>
                  <th className="border-b p-3" scope="row">Q (quartile)</th>
                  <td className="border-b p-3">About 25%</td>
                  <td className="border-b p-3">Outdoor signs, packaging, surfaces that may be scuffed</td>
                </tr>
                <tr>
                  <th className="border-b p-3" scope="row">H (high)</th>
                  <td className="border-b p-3">About 30%</td>
                  <td className="border-b p-3">Codes with a small centered logo, or harsh conditions</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Start with M. Move to Q or H only when the code will be exposed to
            wear or when you place a logo over it, and then make the printed
            code larger to compensate for the extra density.
          </p>

          <h2>5. Size, distance, and the quiet zone</h2>
          <p>
            A common rule of thumb is that a code should be at least one tenth
            as wide as the distance it will be scanned from. A code read from
            about 30 cm away on a table card should be roughly 3 cm wide; a
            poster read from 2 metres needs about 20 cm. For anything held in
            the hand, avoid going below about 2 × 2 cm. Treat these figures as
            a starting point: denser codes need more room, and testing at the
            real distance is what counts.
          </p>
          <p>
            Leave an empty border around the code. The QR standard calls for a
            “quiet zone” at least four modules wide on every side. Designers
            often crop this margin to save space or place the code against a
            busy background, and cameras then struggle to find the edges.
            Keep the margin setting in your generator at four or more, and do
            not let text, borders, or images intrude on it after export.
          </p>

          <InContentAd completedSections={5} totalSections={totalSections} />
          <h2>6. Colors, contrast, and logos</h2>
          <ul>
            <li>
              <strong>Use dark modules on a light background.</strong> Black on
              white is most reliable. Brand colors work when the foreground is
              clearly darker than the background; pale or similar tones do
              not.
            </li>
            <li>
              <strong>Be careful with inverted codes.</strong> Light modules on
              a dark background are not supported by every scanner. Test
              thoroughly or avoid them for important uses.
            </li>
            <li>
              <strong>Avoid gradients, patterns, and transparency</strong>{" "}
              behind the modules, and avoid glossy or reflective finishes where
              lighting can wash out part of the code.
            </li>
            <li>
              <strong>Protect the three corner squares.</strong> These finder
              patterns tell the scanner where the code is and how it is
              oriented. A logo should sit in the center, cover only a small part
              of the code, and be paired with a higher error correction level.
            </li>
          </ul>

          <h2>7. Export in the right format</h2>
          <p>
            For print, download an <strong>SVG</strong>. It is a vector file,
            so it stays sharp at any size and printers can place it without
            blurring. For websites, presentations, and messages, a{" "}
            <strong>PNG</strong> is convenient; export it at a generous
            resolution rather than enlarging a small image later, which softens
            the edges of the modules.
          </p>
          <p>
            Keep the code square. Stretching it in a layout program distorts the
            grid, and some scanners will reject it. If the layout is tight,
            reduce the content instead of squeezing the shape.
          </p>

          <h2>8. Test before you publish or print</h2>
          <ol>
            <li>
              Scan with at least two phones, ideally one iPhone and one Android
              device, using the built-in camera app rather than a dedicated
              scanner.
            </li>
            <li>
              Test at the final size: print a proof on the actual paper or
              material, or view the screen version on the real display.
            </li>
            <li>
              Scan from the expected distance and angle, and in the real
              lighting—dim restaurants and bright windows both cause problems.
            </li>
            <li>
              Open the destination on mobile data, not only office Wi‑Fi.
              Confirm the page loads quickly over HTTPS, reads well on a small
              screen, and does what the printed call to action promised.
            </li>
            <li>
              After printing a full batch, scan a few copies from different
              points in the run to catch printing faults.
            </li>
          </ol>

          <h2>9. Help people trust and use the code</h2>
          <p>
            Tell people what will happen before they scan: “Scan to view the
            menu” or “Scan to join guest Wi‑Fi” is more inviting than an
            unexplained square. Print the short link next to the code so that
            anyone who cannot scan, or prefers not to, can type it instead.
          </p>
          <p>
            QR codes are also used in phishing, sometimes by placing a sticker
            over a legitimate code on a parking meter or poster. Using your own
            recognizable domain, checking public codes regularly, and never
            asking for passwords or payment details straight after a scan all
            reduce that risk for your customers.
          </p>

          <h2>Quick checklist</h2>
          <ul>
            <li>The code type matches the action you want people to take.</li>
            <li>The content is as short as possible, ideally a short link on your own domain.</li>
            <li>Error correction is M, or Q/H for logos and harsh conditions.</li>
            <li>The printed size suits the scanning distance, with a quiet zone of at least four modules.</li>
            <li>Dark modules on a light background, with the corner squares unobstructed.</li>
            <li>SVG for print, high-resolution PNG for screens, and no stretching.</li>
            <li>Tested on several phones, at the final size, distance, and lighting.</li>
            <li>A clear call to action and a readable short link appear beside the code.</li>
          </ul>

          <h2>Related reading</h2>
          <p>
            Create and download a code with the{" "}
            <Link href="/tools/qr-generator">QR code generator</Link>, then make
            sure the page it points to is ready with the{" "}
            <Link href="/blog/small-business-website-launch-checklist">
              small business website launch checklist
            </Link>
            . If you want help connecting printed campaigns to a website and
            measuring the enquiries they bring in, see our{" "}
            <Link href="/services/digital-marketing">digital marketing and growth service</Link>.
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
