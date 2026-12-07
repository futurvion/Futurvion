import Link from "@/components/shared/link";
import { QRGenerator } from "@/components/tools/qr-generator";
import { siteStyles } from "@/config/styles";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Free QR Code Generator Online",
  "Create free QR codes for websites, text, Wi‑Fi, email, phone numbers, SMS, and contacts. Customize and download QR codes in PNG and SVG formats.",
  "/tools/qr-generator",
);

const codeTypes: [string, string][] = [
  ["URL / Website", "Opens a web page. The most flexible choice, because you can update the page without reprinting the code."],
  ["Plain text", "Shows a short message, reference number, or instruction without opening anything."],
  ["Email", "Opens a new email with the address, and optionally a subject and message, filled in."],
  ["Phone number", "Offers to call the number. Include the country code for codes used by visitors from abroad."],
  ["SMS", "Opens a text message to your number, optionally with a pre-written message the person can edit."],
  ["Wi‑Fi", "Lets people join a network without typing the password. Anyone who scans or photographs it gets the password, so use a guest network."],
  ["Contact / vCard", "Saves a name, phone, email, organization, and website to the phone’s contacts in one step."],
];

export default function QRGeneratorPage() {
  return (
    <>
      <QRGenerator />
      <section className={`${siteStyles.pageSection} page-section`} aria-labelledby="qr-guide-title">
        <div className={`${siteStyles.container} content-prose`}>
          <h2 id="qr-guide-title">How to use the QR code generator</h2>
          <ol>
            <li>Choose the type of code above, such as a website link or Wi‑Fi network.</li>
            <li>Fill in the fields. The generator checks the input—for example, that an email address or phone number is valid—before creating the code.</li>
            <li>Adjust colors, size, error correction, and margin if you need to. The defaults (black on white, medium error correction, and a four-module margin) suit most uses.</li>
            <li>Download an SVG for print or a PNG for screens, then scan the downloaded file with your phone before sharing it.</li>
          </ol>
          <p>
            Codes are created in your browser. The details you type are not
            uploaded to Futurvion to generate the image. The code does not
            expire and does not depend on a redirect service: it contains your
            content directly, so it keeps working as long as that content
            (for example, your web page) stays the same.
          </p>

          <h2>Which type of QR code should you use?</h2>
          <ul>
            {codeTypes.map(([name, detail]) => (
              <li key={name}>
                <strong>{name}:</strong> {detail}
              </li>
            ))}
          </ul>

          <h2>Tips for codes that scan the first time</h2>
          <ul>
            <li><strong>Keep content short.</strong> Longer links and contact cards produce denser codes that need a larger print size.</li>
            <li><strong>Keep strong contrast.</strong> Use a dark foreground on a light background; pale or inverted colors fail on some phones.</li>
            <li><strong>Leave the margin.</strong> Keep at least four modules of empty space around the code, and do not place text or images inside it.</li>
            <li><strong>Size for the distance.</strong> As a rough guide, make the code at least one tenth as wide as the scanning distance, and no smaller than about 2 cm for handheld items.</li>
            <li><strong>Use higher error correction for wear or logos.</strong> Q or H recovers more damage but adds density, so increase the printed size too.</li>
            <li><strong>Test at the final size.</strong> Scan a printed proof with more than one phone, in the lighting where it will be used.</li>
          </ul>
          <p>
            For a fuller explanation of sizes, error correction, file formats,
            and testing, read{" "}
            <Link href="/blog/qr-codes-that-scan-reliably">how to make QR codes that scan reliably</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
