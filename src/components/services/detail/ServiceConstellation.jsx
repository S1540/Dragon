"use client";
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { serviceBreakdown } from '@/lib/service-navigation';
import { serviceHref } from '@/lib/services/routes';

const webIds=['frontend','backend','apis','database','authentication','motion-websites','wordpress','hosting'];
export default function ServiceConstellation({ service }){
 const root=useRef(null);
 const [paused,setPaused]=useState(false);
 const items=service.slug==='web'?service.capabilities.map((title,index)=>({title,href:serviceHref(webIds[index])})):serviceBreakdown(service.slug,service.pageSlug).slice(0,8);
 useEffect(()=>{
  const node=root.current,media=matchMedia('(prefers-reduced-motion: reduce)');let visible=false;
  const sync=()=>{node.dataset.running=String(visible&&!document.hidden&&!media.matches&&!paused);};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)node.dataset.revealed='true';sync();},{threshold:.15});observer.observe(node);
  media.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  return()=>{observer.disconnect();media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);};
 },[paused]);
 return <section ref={root} className="service-cosmos" aria-labelledby="scope-heading" data-running="false">
  <div className="service-cosmos-stars" aria-hidden="true"/>
  <div className="service-section-heading"><p className="service-eyebrow">CONNECTED CAPABILITIES</p><h2 id="scope-heading">{service.slug==='web'?'Every layer of your website. Connected.':`The parts behind your ${service.label.toLowerCase()}.`}</h2><p>{service.description}</p></div>
  <div className="service-cosmos-map">
   <div className="service-cosmos-universe" aria-hidden="true"><div className="service-cosmos-sun"/><div className="service-planet-orbit service-planet-orbit-one"><i/></div><div className="service-planet-orbit service-planet-orbit-two"><i/></div><div className="service-planet-orbit service-planet-orbit-three"><i/></div></div>
   <svg className="service-cosmos-connections" viewBox="0 0 1000 430" preserveAspectRatio="none" aria-hidden="true"><path d="M500 215L180 80M500 215L500 40M500 215L820 80M500 215L860 235M500 215L760 365M500 215L500 390M500 215L240 365M500 215L140 235"/></svg>
   <div className="service-cosmos-center" aria-hidden="true"><span>ONE CONNECTED</span><strong>{service.slug==='web'?'Website':service.label}</strong><span>EXPERIENCE</span></div>
   <ul className="service-cosmos-services">{items.map((item,index)=><li key={item.title} data-slot={index} style={{'--reveal-delay':`${index*18}ms`}}><Link href={item.href}><i aria-hidden="true"/><span>{item.title}</span><b aria-hidden="true">↗</b></Link></li>)}</ul>
  </div>
  <div className="service-cosmos-bottom"><p>Choose the capabilities your project needs. Your proposal confirms the deliverables included in the agreed scope.</p><button type="button" onClick={()=>setPaused(!paused)} aria-label={paused?'Resume space animation':'Pause space animation'}>{paused?'Play motion':'Pause motion'}</button></div>
 </section>;
}
