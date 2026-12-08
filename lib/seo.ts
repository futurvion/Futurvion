import { site } from "@/config/site";
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: `${site.url}${site.logo}`,
    email: site.email,
    description: site.description,
    ...(site.socials.length ? { sameAs: site.socials.map(s => s.url) } : {}),
  };
}
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: "Futurvion.in",
    url: site.url,
    publisher: { "@id": `${site.url}/#organization` },
  };
}
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: `${site.url}${item.path}` })) };
}
export function serviceJsonLd(name: string, description: string, path: string) {
  return { "@context": "https://schema.org", "@type": "Service", name, description, url: `${site.url}${path}`, provider: { "@id": `${site.url}/#organization` } };
}
