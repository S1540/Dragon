"use client";
import Link from 'next/link';
import { useId, useRef } from 'react';

export default function RelatedCarousel({ items }) {
 const rail = useRef(null);
 const id = useId();
 const slide = direction => {
  const node = rail.current;
  node.scrollBy({ left:direction * (node.firstElementChild.getBoundingClientRect().width + 18), behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
 };
 return <section className="service-guide-section service-recommendations" aria-labelledby={`${id}-title`}>
  <div className="service-recommendation-heading"><div className="service-section-heading"><p className="service-eyebrow">CONNECT THE NEXT PIECE</p><h2 id={`${id}-title`}>Explore more services.</h2><p>Related expertise to take your next step.</p></div><div className="service-rail-controls"><button onClick={() => slide(-1)} aria-label="Previous suggested services" aria-controls={`${id}-rail`}>←</button><button onClick={() => slide(1)} aria-label="Next suggested services" aria-controls={`${id}-rail`}>→</button></div></div>
  <div className="service-related-rail" ref={rail} id={`${id}-rail`} tabIndex={0} role="region" aria-label="Suggested services; scroll to explore">{items.map((item,index) => <Link className="service-related-card" data-reveal="right" href={item.href} key={item.href}><span className="service-card-number">0{index+1} / EXPLORE</span><h3>{item.title}</h3><p>{item.description}</p><span className="service-related-action">View service <span aria-hidden="true">↗</span></span></Link>)}</div>
 </section>;
}
