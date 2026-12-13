"use client";
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const destinations=[['#service-title','Overview'],['#specialisms','Services & scope'],['#website-types-title','Website types'],['#scope-heading','Connected capabilities'],['#audience-heading','Who this is for'],['#delivery','Delivery process'],['#cost-heading, #budget-heading','Budget & estimate'],['#regional-heading','Your city'],['#faq-heading','Questions & answers'],['.service-recommendations','Related services']];
function QuickActions(){
 const root=useRef(null),trigger=useRef(null),drag=useRef(null),position=useRef(null);
 const [open,setOpen]=useState(false),[links,setLinks]=useState([]);
 const place=(x,y)=>{
  const node=root.current;
  const left=Math.max(8,Math.min(innerWidth-60,x)),top=Math.max(8,Math.min(innerHeight-110,y));
  position.current={x:left,y:top};
  Object.assign(node.style,{left:`${left}px`,top:`${top}px`,right:'auto'});
  node.dataset.side=left<innerWidth/2?'left':'right';node.dataset.vertical=top>innerHeight/2?'above':'below';
  const panelWidth=Math.min(260,innerWidth-24);
  const panelLeft=Math.max(12,Math.min(innerWidth-panelWidth-12,left+48-panelWidth));
  node.style.setProperty('--quick-panel-offset',`${panelLeft-left}px`);
  node.style.setProperty('--quick-panel-max',`${Math.max(120,top>innerHeight/2?top-22:innerHeight-top-100)}px`);
 };
 const save=()=>{try{localStorage.setItem('dm-quick-position',JSON.stringify(position.current));}catch{}};
 useEffect(()=>{
  try{const saved=JSON.parse(localStorage.getItem('dm-quick-position'));if(Number.isFinite(saved?.x)&&Number.isFinite(saved?.y))place(saved.x,saved.y);}catch{}
  const resize=()=>{if(position.current)place(position.current.x,position.current.y);};
  const dismiss=event=>{if(event.type==='keydown' && event.key==='Escape'){setOpen(false);if(root.current?.contains(document.activeElement))trigger.current?.focus();}else if(event.type==='pointerdown'&&!root.current?.contains(event.target))setOpen(false);};
  window.addEventListener('resize',resize);document.addEventListener('pointerdown',dismiss);document.addEventListener('keydown',dismiss);
  return()=>{window.removeEventListener('resize',resize);document.removeEventListener('pointerdown',dismiss);document.removeEventListener('keydown',dismiss);};
 },[]);
 const toggle=()=>{
  const bounds=root.current.getBoundingClientRect();place(bounds.left,bounds.top);
  if(!open){setLinks(destinations.flatMap(([selector,label])=>{const node=[...document.querySelectorAll(selector)].find(el=>el.checkVisibility());if(!node)return[];if(!node.id)node.id='related-services';return[{id:node.id,label}];}));}
  setOpen(!open);
 };
 return <div className="service-quick" ref={root} data-side="right" data-vertical="above">
  <button className="service-quick-move" aria-label="Move quick actions; drag or use arrow keys" title="Drag to move · arrow keys also move" onPointerDown={event=>{const r=root.current.getBoundingClientRect();drag.current={dx:event.clientX-r.left,dy:event.clientY-r.top};event.currentTarget.setPointerCapture(event.pointerId);setOpen(false);}} onPointerMove={event=>{if(drag.current)place(event.clientX-drag.current.dx,event.clientY-drag.current.dy);}} onPointerUp={()=>{drag.current=null;save();}} onPointerCancel={()=>{drag.current=null;save();}} onKeyDown={event=>{const step={ArrowUp:[0,-20],ArrowDown:[0,20],ArrowLeft:[-20,0],ArrowRight:[20,0]}[event.key];if(step){event.preventDefault();const r=root.current.getBoundingClientRect();place(r.left+step[0],r.top+step[1]);save();}}}><span aria-hidden="true">⠿</span></button>
  <button ref={trigger} className="service-quick-toggle" aria-label="Page quick actions" aria-controls="service-quick-panel" aria-expanded={open} onClick={toggle}><svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true"><path d="M8 6h12M8 12h9M8 18h12" stroke="currentColor" strokeWidth="1.4"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/></svg><span>Jump</span></button>
  {open && <nav className="service-quick-panel" id="service-quick-panel" aria-label="Page sections"><div><span>ON THIS PAGE</span><button onClick={()=>{setOpen(false);trigger.current?.focus();}} aria-label="Close quick actions">×</button></div>{links.map(link=><a key={link.id} href={`#${link.id}`} onClick={event=>{event.preventDefault();const target=document.getElementById(link.id);target?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});target?.setAttribute('tabindex','-1');target?.focus({preventScroll:true});setOpen(false);}}>{link.label}<span aria-hidden="true">↗</span></a>)}<button className="service-quick-enquiry" onClick={()=>{setOpen(false);window.dispatchEvent(new CustomEvent('dragon:enquiry'));}}>Discuss your project ↗</button><p>Drag the grip to move this control.</p></nav>}
 </div>;
}
export default function ServiceQuickActions(){const pathname=usePathname();return <QuickActions key={pathname}/>;}
