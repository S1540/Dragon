import Link from "next/link";
import { notFound } from "next/navigation";
import { findSpecialist } from "@/lib/services/catalog";
import { specialistFAQs } from "@/lib/services/content";
import { specialistSchema } from "@/lib/structured-data";
import StructuredData from "@/components/StructuredData";
import ServiceFAQ from "../ServiceFAQ";
import ServiceScene from "./ServiceScene";
import ServiceRegions from "./ServiceRegions";
import ServiceRecommendations from "./ServiceRecommendations";
import ServiceJourney from "./ServiceJourney";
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
        <section className="dm-stage-copy" aria-labelledby="service-title">
          <h1 id="service-title">{service.title}</h1>
          <div className="dm-stage-actions">
            <Link className="service-button" href="/#project">Discuss your project ↗</Link>
          </div>
        </section>
      </ServiceScene>
      <div className="dm-service-context" data-reveal="up">
        <p>{service.description}</p>
        <div className="service-tools">
          {service.tools.map(tool => <span key={tool}>{tool}</span>)}
        </div>
      </div>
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
      <section
        id="delivery"
        className="service-guide-section"
        aria-labelledby="delivery-title"
      >
        <div className="service-section-heading">
          <p className="service-eyebrow">02 / FROM PLAN TO HANDOVER</p>
          <h2 id="delivery-title">How we deliver your project.</h2>
          <p>{service.guide.outcome}</p>
        </div>
        <ServiceJourney
          items={[
            [
              "Discover",
              "Review your audience, existing setup and essential outcome.",
            ],
            [
              "Define",
              `Agree the ${service.title.toLowerCase()} scope, responsibilities, costs and review milestones.`,
            ],
            [
              "Create",
              "Work through the agreed deliverables with previews and feedback at the right points.",
            ],
            [
              "Handover",
              "Verify the scope, organise access and files, and agree the next support needs.",
            ],
          ].map(([title, description]) => ({ title, description }))}
        />
        <div className="service-handover-grid">
          <div>
            <h3>What to bring</h3>
            <ul>
              {service.guide.prepare.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>How we evaluate the work</h3>
            <p>{service.guide.measure}</p>
          </div>
        </div>
      </section>
      <section
        className="service-detail-section service-budget"
        aria-labelledby="budget-heading"
      >
        <h2 id="budget-heading">Plan a scope that fits.</h2>
        <p>
          Cost depends on the deliverables, your existing setup, integrations
          and review requirements. Share your priorities and launch date for a
          tailored proposal.
        </p>
        <ul className="service-cost-factors">
          {service.scope.map(([title]) => (
            <li key={title}>{title}</li>
          ))}
        </ul>
        <p className="service-muted">
          Subscriptions, hosting, advertising spend and external licences are
          itemised separately where relevant.
        </p>
      </section>
      <ServiceRegions title={service.title} />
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
      <ServiceRecommendations ids={service.related} />
      <section className="service-page-cta" aria-labelledby="discuss-heading">
        <p className="service-eyebrow">LET’S MAKE THE NEXT STEP CLEAR</p>
        <h2 id="discuss-heading">Your idea. A practical plan.</h2>
        <p>
          Tell us what you need from {service.title.toLowerCase()}. We’ll help
          define the work, the connections and the next step.
        </p>
        <Link className="service-button" href="/#project">
          Start a project brief ↗
        </Link>
      </section>
    </main>
  );
}
