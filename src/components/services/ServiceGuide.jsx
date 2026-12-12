import Link from 'next/link';
import { serviceBreakdown, serviceGuides } from '@/lib/service-navigation';
import { services } from './data';

export function ServiceScope({ service }) {
 const items = serviceBreakdown(service.slug, service.pageSlug);
 return <section className="service-guide-section" id="specialisms" aria-labelledby="specialisms-title">
  <div className="service-section-heading"><p className="service-eyebrow">01 / FIND YOUR FIT</p><h2 id="specialisms-title">Choose the help you actually need.</h2><p>Start with one focused requirement or combine a few. We agree the deliverables before work begins.</p></div>
  <div className="service-breakdown-grid">{items.map((item, index) => <article id={item.id} key={item.id} className="service-breakdown-card"><span className="service-card-number">{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.description}</p><Link href="/#project">Discuss this scope </Link></article>)}</div>
  {service.slug === 'marketing' && <p className="service-platform-note">Ad account access, geography and platform approvals are checked before a campaign is scoped. Media spend is separate from management. <a href="https://ads.openai.com/">ChatGPT Ads availability</a> <a href="https://brands.blinkit.com/">Blinkit Brand Central</a> <a href="https://advertising.flipkart.com/">Flipkart Ads</a></p>}
 </section>;
}
export function ServiceDelivery({ service }) {
 const guide = serviceGuides[service.slug];
 return <>
  <section id="delivery" className="service-guide-section" aria-labelledby="delivery-title">
   <div className="service-section-heading"><p className="service-eyebrow">02 / FROM BRIEF TO HANDOVER</p><h2 id="delivery-title">Know what happens next.</h2><p>{guide.outcome}</p></div>
   <ol className="service-process">{[
    ['Discover', 'Share the goal, existing setup and constraints. We identify the essential scope and the questions to resolve.'],
    ['Agree', 'Review deliverables, exclusions, milestones, costs and responsibilities before approving the proposal.'],
    ['Create & review', 'Review the agreed milestones, give consolidated feedback and approve changes before they expand the scope.'],
    ['Launch & learn', 'Complete the agreed checks, hand over access and assets, then confirm any ongoing support or reporting.'],
   ].map(([title, text], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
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
