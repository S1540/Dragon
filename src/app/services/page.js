import Link from 'next/link';
import { services } from '@/components/services/data';
import PricingNote from '@/components/services/PricingNote';
import StructuredData from '@/components/StructuredData';
import { pageMetadata } from '@/lib/site';
import { catalogSchema } from '@/lib/structured-data';
import { serviceGroups } from '@/lib/service-navigation';

export const metadata = pageMetadata(
  'Affordable Digital Services for Small Businesses | Dragon Media',
  'Compare website, e-commerce, mobile app, marketing, SEO and design services. Starting estimates from ₹15,000, with negotiable pricing based on your requirements.',
  '/services',
);

export default function ServiceIndex() {
  return <main id="service-content" className="service-content">
    <StructuredData data={catalogSchema('/services')} />
    <nav className="service-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span></nav>
    <section className="service-page-intro" aria-labelledby="services-heading">
      <p className="service-eyebrow">DRAGON MEDIA / SERVICES</p>
      <h1 id="services-heading">Digital services.<br /><em>Built for your budget.</em></h1>
      <p>Affordable website development, online stores, mobile apps, marketing and creative services for small businesses and startups. Explore the options, then discuss the scope that fits your business.</p>
      <PricingNote id="catalog-pricing-note" />
    </section>
    <section className="service-guide-section" aria-labelledby="choose-service-title">
      <div className="service-section-heading"><p className="service-eyebrow">START WITH YOUR GOAL</p><h2 id="choose-service-title">Find the right starting point.</h2><p>Build a digital experience, reach new customers, stay present or tell a better story. Explore the scope before choosing a service.</p></div>
      <div className="service-breakdown-grid">{serviceGroups.map((group, index) => <article className="service-breakdown-card" key={group.title}><span className="service-card-number">0{index + 1}</span><h3>{group.title}</h3><p>{group.description}</p><Link href={group.href}>Explore the options <span aria-hidden="true">&#8599;</span></Link></article>)}</div>
    </section>
    <div className="service-section-heading"><p className="service-eyebrow">SERVICES &amp; STARTING ESTIMATES</p><h2>Plan the scope. Understand the cost.</h2><p>Compare the service areas below. Your proposal separates agreed deliverables, ongoing costs and optional additions.</p></div>
    <div className="service-catalog">
      {services.map((service, index) => <article key={service.slug} className="service-catalog-card">
        <span className="service-eyebrow">0{index + 1}</span>
        <h2><Link href={`/services/${service.pageSlug}`}>{service.title}</Link></h2>
        <p>{service.description}</p>
        <p className="service-price" aria-describedby="catalog-pricing-note"><span>Starting at</span><strong>{service.price}</strong><small>Indicative estimate · negotiable scope</small></p>
        <Link className="service-text-link" href={`/services/${service.pageSlug}`}>Explore {service.label} <span aria-hidden="true">↗</span></Link>
      </article>)}
    </div>
  </main>;
}
