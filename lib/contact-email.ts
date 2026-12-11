import { services } from "@/data/services";

export function buildEnquiryMailto(data: Record<string, FormDataEntryValue>, recipient: string) {
  const selectedService = services.find(item => item.slug === data.service)?.title || "Not sure yet";
  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || "Not provided"}`,
    `Phone: ${data.phone || "Not provided"}`,
    `Service: ${selectedService}`,
    `Budget: ${data.budget || "Prefer to discuss"}`,
    "",
    String(data.description),
  ].join("\n");
  return `mailto:${recipient}?subject=${encodeURIComponent(`Project enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`;
}
