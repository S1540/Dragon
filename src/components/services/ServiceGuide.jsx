import Link from 'next/link';
import { serviceBreakdown, serviceGuides } from '@/lib/service-navigation';
import { services } from './data';
import ServiceJourney from './detail/ServiceJourney';
import ServiceScopeList from './detail/ServiceScopeList';
import ServicePlans from './detail/ServicePlans';
import { servicePlans } from '@/lib/services/plans';

export function ServiceScope({ service }) {
 const plans = servicePlans[service.slug];
 const items = serviceBreakdown(service.slug, service.pageSlug);
 return <section className={`service-guide-section${service.slug === 'web' ? ' dm-web-pricing' : ''}`} data-service={service.slug} id="specialisms" aria-labelledby="specialisms-title">
  <div className="service-section-heading">
   <p className="service-eyebrow">01 / {plans?.label ?? 'SERVICES & CAPABILITIES'}</p>
   <h2 id="specialisms-title">{plans?.title ?? `What ${service.label.toLowerCase()} includes.`}</h2>
   {plans ? (plans.intro && <p>{plans.intro}</p>) : <p>Explore the specialist services that make up a complete {service.label.toLowerCase()} project. Each has its own scope, technical requirements and delivery plan. Choose the parts you need now, or combine them into one coordinated project. Follow a service link for its full details.</p>}
  </div>
  {plans ? <ServicePlans plans={plans} /> : <ServiceScopeList items={items} />}
  {service.slug === 'marketing' && <p className="service-platform-note">Ad account access, geography and platform approvals are checked before a campaign is scoped. Media spend is separate from management. <a href="https://ads.openai.com/">ChatGPT Ads availability</a> <a href="https://brands.blinkit.com/">Blinkit Brand Central</a> <a href="https://advertising.flipkart.com/">Flipkart Ads</a></p>}
 </section>;
}
export function ServiceDelivery({ service }) {
 const guide = serviceGuides[service.slug];
 return <>
  <section id="delivery" className="service-guide-section" aria-labelledby="delivery-title">
   <div className="service-section-heading"><p className="service-eyebrow">02 / FROM BRIEF TO HANDOVER</p><h2 id="delivery-title">How we deliver your project.</h2><p>{guide.outcome} Follow the stages from the first conversation to launch and handover. Each stage has a clear purpose, review point and agreed next step.</p></div>
   <ServiceJourney label="PROJECT DELIVERY" items={[
    ['Discover', 'Share the goal, existing setup and constraints. We identify the essential scope and the questions to resolve.'],
    ['Agree', 'Review deliverables, exclusions, milestones, costs and responsibilities before approving the proposal.'],
    ['Create & review', 'Review the agreed milestones, give consolidated feedback and approve changes before they expand the scope.'],
    ['Launch & learn', 'Complete the agreed checks, hand over access and assets, then confirm any ongoing support or reporting.'],
   ].map(([title,description])=>({title,description}))} />
   <div className="service-handover-grid"><div><h3>Deliverables to agree</h3><ul>{guide.deliverables.map(text => <li key={text}>{text}</li>)}</ul></div><div><h3>Helpful to bring to the first call</h3><ul>{guide.prepare.map(text => <li key={text}>{text}</li>)}</ul></div></div>
   <div className="service-success"><span className="service-eyebrow">WHAT SUCCESS LOOKS LIKE</span><p>{guide.measure}</p></div>
  </section>
 </>;
}
export function RelatedServices({ service }) {
 const guide = serviceGuides[service.slug];
 return <section className="service-guide-section" aria-labelledby="related-title"><div className="service-section-heading"><p className="service-eyebrow">BUILD ON THE FOUNDATION</p><h2 id="related-title">Useful next steps.</h2><p>Add these when they solve a real need. You do not have to start with everything.</p></div><div className="service-related-grid">{guide.related.map(slug => {
  const related = services.find(entry => entry.slug === slug);
  return <Link key={slug} href={`/services/${related.pageSlug}`}><span>{related.label}</span></Link>;
 })}</div></section>;
}
