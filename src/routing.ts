import { tools } from "@/features/toolbox/catalog";

export function isUtilityHost(hostname: string, port: string) {
  const host = hostname.toLowerCase();
  return host === "utility.futurvion.in" || host === "utility.localhost" ||
    (port === "3001" && ["localhost", "127.0.0.1", "[::1]"].includes(host));
}

export function utilityRoute(path: string): "home" | "privacy" | string | null {
  if (path === "/") return "home";
  if (path === "/privacy") return "privacy";
  return tools.find(tool => path === `/tools/${tool.slug}`)?.slug ?? null;
}
