import Link from "next/link";
import { notFound } from "next/navigation";
import { findSpecialist } from "@/lib/services/catalog";
import { specialistFAQs } from "@/lib/services/content";
import { specialistSchema } from "@/lib/structured-data";
import StructuredData from "@/components/StructuredData";
import ServiceFAQ from "../ServiceFAQ";
import ServiceScene from "./ServiceScene";
import ServiceHeroCopy from "./ServiceHeroCopy";
import ServiceConstellation from "./ServiceConstellation";
import ServiceRegions from "./ServiceRegions";
import ServiceRecommendations from "./ServiceRecommendations";
import ProjectReadiness from "./ProjectReadiness";
import WebsiteTypes from "./WebsiteTypes";
import { serviceBreakdown } from "@/lib/service-navigation";
import ServiceScopeList from "./ServiceScopeList";
import { absoluteUrl } from "@/lib/site";

export default function SpecialistPage({ slug }) {
  const service = findSpecialist(slug);
  if (!service) notFound();
  const faqs = specialistFAQs(service);
  return (
    <main id="service-content" className="service-content">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            specialistSchema(service),
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                ["Home", "/"],
                ["Services", "/services"],
                [
                  service.parent.label,
                  service.parent
                    ? `/services/${service.parent.pageSlug}`
                    : "/services",
                ],
                [service.title, service.href],
              ].map(([name, path], index) => ({
                "@type": "ListItem",
                position: index + 1,
                name,
                item: absoluteUrl(path),
              })),
            },
            {
              "@type": "FAQPage",
              mainEntity: faqs.map(([name, text]) => ({
                "@type": "Question",
                name,
                acceptedAnswer: { "@type": "Answer", text },
              })),
            },
          ],
        }}
      />
      <ServiceScene title={service.title} serviceKey={service.id}>
        <nav className="service-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/services">Services</Link>
          <span>/</span>
          <Link href={`/services/${service.parent.pageSlug}`}>
            {service.parent.label}
          </Link>
          <span>/</span>
          <span aria-current="page">{service.title}</span>
        </nav>
        <ServiceHeroCopy title={service.title} description={service.description} />
      </ServiceScene>

      <section
        id="specialisms"
        className="service-guide-section"
        aria-labelledby="scope-title"
      >
        <div className="service-section-heading">
          <p className="service-eyebrow">01 / SERVICE SCOPE</p>
          <h2 id="scope-title">
            What your {service.title.toLowerCase()} project includes.
          </h2>
          <p>{service.audience}</p>
        </div>
        <ServiceScopeList
          items={service.scope.map(([title, description]) => ({
            title,
            description,
          }))}
        />
      </section>
      <WebsiteTypes service={service.parent} items={serviceBreakdown(service.parent.slug, service.parent.pageSlug)} />
      <ServiceConstellation service={service.parent} />
      <ProjectReadiness service={service} />

      <ServiceRecommendations ids={service.related} />
      <section
        className="service-detail-section service-faq"
        aria-labelledby="faq-heading"
      >
        <div className="closing-heading">
          <p className="closing-kicker">BEFORE WE BEGIN</p>
          <h2 id="faq-heading">Frequently asked questions</h2>
        </div>
        <ServiceFAQ items={faqs} emitSchema={false} />
      </section>
      <ServiceRegions title={service.title} />

    </main>
  );
}
