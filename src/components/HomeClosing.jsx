"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import HowWeWork from './HowWeWork';
import FooterWater from './FooterWater';
import StructuredData from './StructuredData';
import { serviceMenuGroups } from '@/lib/service-navigation';
import { services } from './services/data';
import { publicContact } from '@/lib/site';
import './HomeClosing.css';

const questions = [
  ['Where do we start?', 'Tell us what your business does, who your customers are and what you want to improve. You can share an existing website or a new idea. We help identify the right service and a manageable first phase.'],
  ['How much will my project cost?', 'Our service pages show starting estimates. Your proposal confirms the features, deliverables, payment milestones and timeline. Hosting, software subscriptions, advertising spend and other ongoing costs are explained separately where applicable.'],
  ['Can you improve my existing website or brand?', 'Yes. We can review your current website, store or brand and discuss what should stay and what needs to change. The scope may be a focused improvement, a redesign or a new build, depending on your goals.'],
  ['How long does a project take?', 'The delivery time depends on the features, content, integrations and review rounds. We agree a timeline before starting and explain what we need from you to keep each milestone on track.'],
  ['Will I be able to review the work?', 'Yes. We agree review points for designs, content or working previews. You can share feedback before approval. Extra features or changes outside the agreed scope are discussed before additional work begins.'],
  ['What happens after launch?', 'The handover covers the agreed files, account access and guidance. We explain which ongoing tasks you can manage and which may need support. Maintenance and marketing can be scoped separately.'],
  ['Can we start with a smaller budget?', 'Yes. We can prioritise the essential pages, features or campaign goals for a first phase. Additional work can be planned later, based on your priorities and what you learn from the initial release.'],
];
const footerServices = [...new Map(serviceMenuGroups.flatMap(group => [
  { title: group.title, href: group.href }, ...group.items,
]).map(item => [item.title, item])).values()];

export default function HomeClosing({ onProject }) {
  const [open, setOpen] = useState(null);
  return <>
    <HowWeWork />
    <section id="faq" className="home-faq" aria-labelledby="faq-title">
      <StructuredData data={{ '@context':'https://schema.org', '@type':'FAQPage', mainEntity:questions.map(([name,text]) => ({ '@type':'Question', name, acceptedAnswer:{ '@type':'Answer', text } })) }} />
      <div className="closing-heading" data-reveal="up"><p className="closing-kicker">BEFORE WE BEGIN</p><h2 id="faq-title">Frequently asked questions</h2></div>
      <div className="home-faq-list">{questions.map(([question, answer], index) => <article className="faq-item" data-open={open === index} key={question}>
        <h3><button id={`faq-question-${index}`} aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === index ? null : index)}><span className="faq-number">0{index + 1}</span><span>{question}</span><span className="faq-plus" aria-hidden="true" /></button></h3>
        <div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} aria-hidden={open !== index} inert={open !== index}><div><p>{answer}</p></div></div>
      </article>)}</div>
    </section>
    <footer className="liquid-footer" aria-label="Dragon Media">
      <div className="liquid-footer-content">
        <div className="footer-main"><Link href="/" className="footer-logo" aria-label="Dragon Media home"><Image src="/dm-brand-logo.png" alt="Dragon Media" width={90} height={72} sizes="90px" /></Link><p>Design, development & digital growth.<span>One connected team for your next move.</span></p><button className="footer-project" onClick={onProject}>Discuss your requirements</button></div>
        <div className="footer-columns">
          <nav aria-label="Footer navigation"><h2>Explore</h2><a href="#strengths">About Dragon Media</a><a href="#work">Our work</a><a href="#our-promise">How we work</a><a href="#faq">Frequently asked questions</a><Link href="/services">Services & pricing</Link></nav>
          <nav aria-label="Main service pages"><h2>Our services</h2>{services.map(service => <Link href={`/services/${service.pageSlug}`} key={service.slug}>{service.title}</Link>)}</nav>
          <div className="footer-contact"><h2>Contact</h2>{publicContact.email && <a href={`mailto:${publicContact.email}`}>{publicContact.email}</a>}{publicContact.phone && <a href={`tel:${publicContact.phone.replace(/[^+\d]/g,'')}`}>{publicContact.phone}</a>}{publicContact.location && <address>{publicContact.mapUrl ? <a href={publicContact.mapUrl} target="_blank" rel="noopener noreferrer">{publicContact.location}</a> : publicContact.location}</address>}<p>Share what you need, your budget and your preferred timeline.</p><button onClick={onProject}>Prepare a project brief</button>{publicContact.socials.length > 0 && <nav className="footer-socials" aria-label="Social media">{publicContact.socials.map(social => <a href={social.url} key={social.name} target="_blank" rel="noopener noreferrer">{social.name}</a>)}</nav>}</div>
        </div>
        <nav className="footer-service-index" aria-label="All digital services"><h2>Find the service you need</h2><ul>{footerServices.map(item => <li key={item.title}><Link href={item.href}>{item.title}</Link></li>)}</ul></nav>
        <div className="footer-bottom"><span>© Dragon Media</span><span>Websites · Apps · Marketing · Design</span></div>
      </div>
      <FooterWater />
    </footer>
  </>;
}
