import { ToolsDirectory } from "@/components/tools/tools-directory";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Free Online Tools",
  "Free online tools from Futurvion: a QR code generator plus browser-based developer utilities for JSON, JWTs, cron expressions, regex, and Base64.",
  "/tools",
);

export default function ToolsPage() {
  return <ToolsDirectory />;
}
