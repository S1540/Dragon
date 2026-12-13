"use client";
import { useId, useState } from 'react';
import StructuredData from '@/components/StructuredData';

export default function ServiceFAQ({ items, emitSchema = true }) {
  const [open, setOpen] = useState(null);
  const id = useId();
  return <>{emitSchema && <StructuredData data={{'@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(([name,text]) => ({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}} />}<div className="service-faq-list">{items.map(([question, answer], index) => {
    const expanded = open === index;
    const buttonId = `${id}-question-${index}`, panelId = `${id}-answer-${index}`;
    return <div key={question} className="service-faq-item" data-open={expanded}>
      <h3><button id={buttonId} type="button" aria-expanded={expanded} aria-controls={panelId} onClick={() => setOpen(expanded ? null : index)}><span className="faq-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span><span>{question}</span><span className="service-faq-icon" aria-hidden="true" /></button></h3>
      <div id={panelId} className="service-faq-answer" role="region" aria-labelledby={buttonId} aria-hidden={!expanded} inert={!expanded}><div><p>{answer}</p></div></div>
    </div>;
  })}</div></>;
}
