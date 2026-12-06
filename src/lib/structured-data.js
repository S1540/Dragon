import { services, pricingNote } from "@/components/services/data";
import { site, absoluteUrl } from "./site";

export const organization = {
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: absoluteUrl("/DMlogo.png"),
  description:
    "Website development, e-commerce, mobile apps, digital marketing, SEO, creative design and business automation for small businesses and startups.",
};

export function serviceSchema(service) {
  const url = absoluteUrl(`/services/${service.pageSlug}`);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.title,
    url,
    description: `${service.description} Indicative starting estimate: ${service.price} INR. ${pricingNote}`,
    provider: { "@id": organization["@id"] },
    // A negotiable estimate is not a fixed product price or a guaranteed minimum.
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "INR",
      description: `Starting estimate ${service.price}. ${pricingNote}`,
      seller: { "@id": organization["@id"] },
    },
  };
}

export function catalogSchema(path = "/") {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": organization["@id"] },
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        "@id": `${absoluteUrl(path)}#services`,
        name: "Dragon Media services",
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.title,
          url: absoluteUrl(`/services/${service.pageSlug}`),
        })),
      },
      ...services.map(serviceSchema),
    ],
  };
}
