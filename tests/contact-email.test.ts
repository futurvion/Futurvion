import { describe, expect, it } from "vitest";
import { buildEnquiryMailto } from "@/lib/contact-email";

describe("email enquiry draft", () => {
  it("includes the validated form fields in a mailto draft", () => {
    const url = buildEnquiryMailto({
      name: "Asha Example",
      email: "asha@example.com",
      company: "Example Co",
      phone: "",
      service: "web-development",
      budget: "",
      description: "We need a new website for our company.",
    }, "hello@futurvion.in");
    const parsed = new URL(url);
    expect(parsed.protocol).toBe("mailto:");
    expect(parsed.pathname).toBe("hello@futurvion.in");
    expect(parsed.searchParams.get("subject")).toBe("Project enquiry from Asha Example");
    expect(parsed.searchParams.get("body")).toContain("We need a new website for our company.");
    expect(parsed.searchParams.get("body")).toContain("Company: Example Co");
  });
});
