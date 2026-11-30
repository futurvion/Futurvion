import { tools as developerTools, utilityOrigin } from "@/features/toolbox/catalog";

export type ToolIcon = "qr" | "image" | "file" | "text" | "code" | "tools";

export type ToolDefinition = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  icon: ToolIcon;
  available: boolean;
  featured: boolean;
  route: string;
  tags: string[];
};

export const toolRegistry: ToolDefinition[] = [
  {
    id: "qr-code-generator",
    name: "QR Code Generator",
    slug: "qr-generator",
    description:
      "Generate custom QR codes instantly for URLs, text, contact information, Wi-Fi credentials, and more.",
    category: "Productivity",
    icon: "qr",
    available: true,
    featured: true,
    route: "/tools/qr-generator",
    tags: ["qr", "productivity", "wifi", "links", "contacts"],
  },
  // Developer utilities are served from the utility subdomain; list them here so
  // the main directory reflects every tool Futurvion publishes.
  ...developerTools.map((tool): ToolDefinition => ({
    id: tool.slug,
    name: tool.name,
    slug: tool.slug,
    description: tool.description,
    category: tool.category,
    icon: "code",
    available: true,
    featured: false,
    route: `${utilityOrigin}/tools/${tool.slug}`,
    tags: ["developer", ...tool.category.toLowerCase().split(" ")],
  })),
];

export const availableTools = toolRegistry.filter((tool) => tool.available);
