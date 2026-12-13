"use client";
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export default function ServiceJourney({ items, label='PROJECT DELIVERY' }) {
 const root = useRef(null);
 const [active, setActive] = useState(0);
 useEffect(() => {
  const node = root.current;
  const rows = [...node.querySelectorAll('.service-journey-step')];
  let frame = 0;
  let visible = false;
  const update = () => {
   frame = 0;
   if (!visible || !rows.length) return;
   const positions = rows.map(row => row.getBoundingClientRect().top + 32);
   node.style.setProperty('--journey-length',`${positions.at(-1)-positions[0]}px`);
   const focus = window.innerHeight * .45;
   if(window.innerWidth>900){
    const bounds=node.getBoundingClientRect();
    const progress=Math.max(0,Math.min(1,(window.innerHeight*.7-bounds.top)/Math.max(1,bounds.height)));
    node.style.setProperty('--journey-progress',progress);
    setActive(Math.min(items.length-1,Math.floor(progress*items.length)));
    return;
   }
   const progress = Math.max(0,Math.min(1,(focus-positions[0])/Math.max(1,positions.at(-1)-positions[0])));
   node.style.setProperty('--journey-progress',progress);
   let index = 0;
   positions.forEach((position,i) => { if(position <= focus) index = i; });
   setActive(index);
  };
  const schedule = () => { if(!frame && visible) frame = requestAnimationFrame(update); };
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); });
  observer.observe(node);
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll',schedule); window.removeEventListener('resize',schedule); };
 },[items]);
 return <div className="service-journey" ref={root}>
  <aside className="service-journey-aside" aria-hidden="true"><span className="service-eyebrow">{label}</span><div className="service-journey-count"><span>{String(active+1).padStart(2,'0')}</span><small>/ {String(items.length).padStart(2,'0')}</small></div><div className="service-journey-meter"><i /></div><p>{items[active]?.title}</p><span className="service-journey-hint">From first conversation to handover ↓</span></aside>
  <div className="service-journey-steps"><div className="service-journey-track" aria-hidden="true"><i /></div>{items.map((item,index) => <article id={item.id} className="service-journey-step" data-reached={index<=active} key={item.id || item.title}><span className="service-journey-node" aria-hidden="true">{String(index+1).padStart(2,'0')}</span><div className="service-journey-copy" data-reveal="up"><h3>{item.title}</h3><p>{item.description}</p>{item.href && <Link href={item.href}>Explore {item.title.toLowerCase()} <span aria-hidden="true">↗</span></Link>}</div></article>)}</div>
 </div>;
}
