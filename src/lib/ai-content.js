import { serviceSearchFAQs } from "./services/search-intent";
import { services, pricingNote } from "@/components/services/data";
import { serviceDetails } from "./service-details";
import { site, absoluteUrl } from "./site";
import { specialistServices, regions } from "./services/catalog";
import { specialistFAQs } from "./services/content";
import { serviceBreakdown } from "./service-navigation";

export function aiOverview() {
  return [
    "# Dragon Media",
    "",
    "> Digital services for small businesses and startups: website development, e-commerce, mobile apps, digital marketing, SEO and GEO, creative design and business automation.",
    "",
    `Website: ${site.url}`,
    "",
    "## Pricing context",
    "",
    "Amounts are indicative starting estimates in INR. They are not fixed quotes, guaranteed minimums, or promises that every listed capability is included.",
    pricingNote,
    "No monthly billing period is implied. Engagement duration, billing, deliverables and third-party costs are agreed in the proposal.",
    "",
    "## Service pages",
    "",
    ...services.map(
      (service) =>
        `- [${service.title}](${absoluteUrl(`/services/${service.pageSlug}`)}): Starting estimate ${service.price}. ${serviceDetails[service.slug].summary}`,
    ),
    "",
    "## Dedicated specialist services",
    "",
    ...specialistServices.map(
      (service) =>
        `- [${service.title}](${absoluteUrl(service.href)}): ${service.description}`,
    ),
    "",
    "## Service areas",
    "",
    `Projects for businesses in ${regions.map((region) => region.name).join(", ")}. Service-area references do not represent office addresses.`,
    "",
    "## Choosing a service",
    "Compare service scope, budget, account ownership, review milestones and ongoing support. Advertising management fees and media spend are separate; paid ads do not purchase organic AI recommendations.",
    "",
    "## Crawlable references",
    `- [XML sitemap](${absoluteUrl("/sitemap.xml")}): Canonical service pages, including Amazon Ads and Meesho Ads.`,
    "",
    "## More information",
    "",
    "## Project enquiries",
    "",
    "Use the Let’s talk form to share your name, email, mobile number, budget, city and selected or custom service. A successful submission receives a confirmation. Unsuccessful requests do not show a successful confirmation.",
    "",
    `- [Home](${absoluteUrl("/")}): Agency introduction and work showcase.`,
    `- [All services](${absoluteUrl("/services")}): Compare services and indicative pricing.`,
    `- [Detailed service text](${absoluteUrl("/llms-full.txt")}): Plain-text descriptions, scope factors and questions from the service pages.`,
    "",
    "The website does not promise specific search rankings, indexing, AI citations or campaign results.",
    "",
  ].join("\n");
}

export function aiFullContent() {
  return [
    "# Dragon Media — services and pricing",
    "",
    `Source: ${site.url}`,
    "",
    pricingNote,
    "",
    "## Service areas",
    `Projects for businesses in ${regions.map(region => region.name).join(", ")}. These are service areas, not office addresses.`,
    "",
    "## Enquiries",
    "",
    "The Let’s talk form accepts contact details, a custom budget, city, service or custom enquiry topic, and an optional project message. It asks for consent to respond. Only confirmed submissions show the thank-you confirmation; unsuccessful requests retain the form details for a retry.",
    "",
    ...services.flatMap((service) => {
      const detail = serviceDetails[service.slug];
      return [
        `## ${service.title}`,
        "",
        `Source: ${absoluteUrl(`/services/${service.pageSlug}`)}`,
        "",
        `Indicative starting estimate: ${service.price} INR. ${pricingNote}`,
        "",
        detail.summary,
        "",
        service.description,
        "",
        `Who this is for: ${detail.audience}`,
        "",
        detail.approach,
        "",
        "### Available service areas",
        "",
        ...service.capabilities.map((item) => `- ${item}`),
        "",
        "### Explore dedicated services",
        "",
        ...serviceBreakdown(service.slug, service.pageSlug).map(
          (item) =>
            `- [${item.title}](${absoluteUrl(item.href)}): ${item.description}`,
        ),
        "",
        "Available service areas are not an all-inclusive package. Your proposal defines the agreed deliverables.",
        "",
        "### What affects the final quote?",
        "",
        ...detail.factors.map((item) => `- ${item}`),
        "",
        "### Questions",
        "",
        ...[...detail.faqs, ...serviceSearchFAQs(service)].flatMap(([question, answer]) => [
          `#### ${question}`,
          "",
          answer,
          "",
        ]),
      ];
    }),
    ...specialistServices.flatMap((service) => [
      `## ${service.title}`,
      "",
      `Source: ${absoluteUrl(service.href)}`,
      "",
      `Parent service: ${absoluteUrl(`/services/${service.parent.pageSlug}`)}`,
      "",
      service.description,
      "",
      `Who this is for: ${service.audience}`,
      "",
      `Tools and scope: ${service.tools.join(", ")}`,
      "",
      ...service.scope.flatMap(([title, text]) => [
        `### ${title}`,
        "",
        text,
        "",
      ]),
      "Pricing is quoted after scope review. Third-party costs and ongoing support are agreed separately.",
      "",
      `Service areas: ${regions.map((region) => region.name).join(", ")}. These are target service areas, not office addresses.`,
      "",
      "### Questions",
      "",
      ...specialistFAQs(service).flatMap(([question, answer]) => [
        `#### ${question}`,
        "",
        answer,
        "",
      ]),
    ]),
  ].join("\n");
}
