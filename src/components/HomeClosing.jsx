"use client";

import SiteFooter from './SiteFooter';
import { useState } from 'react';
import HowWeWork from './HowWeWork';
import StructuredData from './StructuredData';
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
    <SiteFooter onProject={onProject} />
  </>;
}
