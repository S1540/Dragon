import Link from 'next/link';

const types = [
 ['Business & corporate websites','Service information, company stories, enquiries and multi-page content.','business-website-development'],
 ['Campaign landing pages','Focused offers, clear forms and measurable campaign journeys.','business-website-development'],
 ['E-commerce stores','Product catalogues, collections, carts, payments and order workflows.','ecommerce-development'],
 ['SaaS & customer portals','Accounts, role-based dashboards, connected data and subscription workflows.','custom-web-app-development'],
 ['Booking & service platforms','Availability, appointment requests, customer accounts and notifications.','custom-web-app-development'],
 ['Directories & marketplaces','Searchable listings, submissions, moderation and multi-role workflows.','custom-web-app-development'],
 ['Education & membership sites','Structured learning content, member access and progress workflows.','authentication-development'],
 ['Editorial & content websites','Reusable publishing templates, categories and manageable content updates.','wordpress-development'],
 ['Portfolios & immersive launches','Distinctive visuals, thoughtful animation and selected interactive 3D.','animated-3d-websites'],
 ['Internal dashboards & tools','Team access, reports, approvals and operational integrations.','backend-development'],
];
export default function WebsiteTypes() {
 return <section className="service-guide-section" aria-labelledby="website-types-title"><div className="service-section-heading"><p className="service-eyebrow">THE RIGHT WEBSITE FOR YOUR BUSINESS</p><h2 id="website-types-title">From a first page<br />to a connected platform.</h2><p>Choose the experience around your audience and operations. These are project directions we can scope, rather than features bundled into one starting estimate.</p></div><div className="service-breakdown-grid">{types.map(([title,text,slug]) => <article className="service-breakdown-card" key={title}><h3>{title}</h3><p>{text}</p><Link href={`/services/${slug}`}>Explore the relevant service ↗</Link></article>)}</div><p className="service-architecture-note">A complete build connects <strong>design → frontend → backend → APIs → database → authentication → deployment</strong>. We also plan content editing, search foundations, analytics, accessibility, testing and ongoing care around your actual requirements.</p></section>;
}
