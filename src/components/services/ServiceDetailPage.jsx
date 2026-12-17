import { serviceSearchFAQs } from "@/lib/services/search-intent";
import Link from "next/link";
import { ServiceScope } from "./ServiceGuide";
import ProjectReadiness from "./detail/ProjectReadiness";
import { serviceBreakdown } from "@/lib/service-navigation";
import ServiceScene from "./detail/ServiceScene";
import ServiceRegions from "./detail/ServiceRegions";
import ServiceRecommendations from "./detail/ServiceRecommendations";
import WebsiteTypes from "./detail/WebsiteTypes";
import ServiceConstellation from "./detail/ServiceConstellation";
import ServiceFAQ from "./ServiceFAQ";
import { notFound } from "next/navigation";
import { services, pricingNote } from "@/components/services/data";
import ServiceHeroCopy from "./detail/ServiceHeroCopy";
import StructuredData from "@/components/StructuredData";
import { serviceDetails } from "@/lib/service-details";
import { organization, serviceSchema } from "@/lib/structured-data";
import { site, absoluteUrl, pageMetadata } from "@/lib/site";

export function serviceMetadata(slug) {
  const service = services.find((item) => item.pageSlug === slug);
  if (!service) notFound();
  return pageMetadata(
    `${service.title} from ${service.price} | Dragon Media`,
    `${service.label} for businesses in Delhi, Noida & Gurugram. ${service.capabilities.slice(0, 3).join(", ")}. Explore scope, starting estimates and project options with Dragon Media.`,
    `/services/${slug}`,
  );
}

export default function ServiceDetailPage({ slug }) {
  const service = services.find((item) => item.pageSlug === slug);
  if (!service) notFound();
  const details = serviceDetails[service.slug];
  const path = `/services/${slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      serviceSchema(service),
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl(path)}#webpage`,
        url: absoluteUrl(path),
        name: details.title,
        description: details.summary,
        mainEntity: { "@id": `${absoluteUrl(path)}#service` },
        publisher: { "@id": `${site.url}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: absoluteUrl("/services"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: absoluteUrl(path),
          },
        ],
      },
    ],
  };
  return (
    <main id="service-content" className="service-content">
      <StructuredData data={schema} />
      <ServiceScene title={service.label} serviceKey={service.slug}>
        <nav className="service-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/services">Services</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{service.label}</span>
        </nav>
        <ServiceHeroCopy title={service.title} description={details.summary} price={service.price} />
      </ServiceScene>

      <ServiceScope service={service} />
      <WebsiteTypes service={service} items={serviceBreakdown(service.slug, service.pageSlug)} />
      <ServiceConstellation service={service} />
      {/* <div className="service-audience-section">
        <section
          className="service-detail-section"
          aria-labelledby="audience-heading"
        >
          <h2 id="audience-heading">Who this is for</h2>
          <p>{details.audience}</p>
          <h3>How we approach the work</h3>
          <p>{details.approach}</p>
        </section>
      </div> */}
      <ProjectReadiness service={service} />
      <ServiceRecommendations category={service.slug} />
      <section
        className="service-detail-section service-faq"
        aria-labelledby="faq-heading"
      >
        <div className="closing-heading">
          <p className="closing-kicker">BEFORE WE BEGIN</p>
          <h2 id="faq-heading">Frequently asked questions</h2>
        </div>
        <ServiceFAQ
          items={[
            [
              `How much do ${service.label.toLowerCase()} services cost?`,
              `The indicative starting estimate is ${service.price}. ${pricingNote}`,
            ],
            ...details.faqs,
            ...serviceSearchFAQs(service),
            [
              "How long will the work take?",
              "The schedule depends on the agreed scope, access, content readiness and review rounds. We confirm milestones in the proposal. Share any launch deadline early so we can assess a smaller first phase if needed.",
            ],
            [
              "What happens if I need changes?",
              "Your proposal should state the included review rounds and how feedback is collected. New features, extra assets or a change of direction are estimated and approved before additional work begins.",
            ],
            [
              "Who owns the accounts, files and final work?",
              "Agree ownership, source files and handover access in writing. Business accounts should be set up under your business where possible; third-party assets and software remain subject to their own licences.",
            ],
            [
              "What support is available after delivery?",
              "Confirm the handover, any defect-resolution period, ongoing updates and response expectations in your proposal. Maintenance, campaign management and new work are scoped separately unless explicitly included.",
            ],
          ]}
        />
      </section>
      <ServiceRegions title={service.label} />

    </main>
  );
}
