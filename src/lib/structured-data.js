import { services, pricingNote } from "@/components/services/data";
import { site, absoluteUrl } from "./site";
import { specialistServices, regions } from "./services/catalog";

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
    areaServed: regions.map((region) => ({
      "@type": "City",
      name: region.name,
    })),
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

export function specialistSchema(service) {
  const url = absoluteUrl(service.href);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.title,
    url,
    description: service.description,
    provider: organization,
    areaServed: regions.map((region) => ({
      "@type": "City",
      name: region.name,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title} scope`,
      itemListElement: service.scope.map(([name, description]) => ({
        "@type": "Service",
        name,
        description,
      })),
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
        itemListElement: [
          ...services.map((service) => ({
            title: service.title,
            href: `/services/${service.pageSlug}`,
          })),
          ...specialistServices,
        ].map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.title,
          url: absoluteUrl(service.href),
        })),
      },
      ...services.map(serviceSchema),
    ],
  };
}
