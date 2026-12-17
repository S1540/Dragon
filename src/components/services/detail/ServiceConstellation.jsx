"use client";
import Link from 'next/link';
import CapabilityOrbit from './CapabilityOrbit';
import { serviceVisuals } from '@/lib/services/visuals';
import { useEffect, useRef, useState } from 'react';
import { serviceBreakdown } from '@/lib/service-navigation';
import { serviceHref } from '@/lib/services/routes';

const brandColors={Flipkart:'#ffdb36',googleads:'#fbbc04',meta:'#6aa9ff',ChatGPT:'#a2ffe6',Blinkit:'#f8d72c',googleanalytics:'#f9ab00',instagram:'#fa78b5',LinkedIn:'#70b5f9',facebook:'#75a8ff',figma:'#c79bff',react:'#61dafb',nodedotjs:'#8cc84b',postgresql:'#83b5df',shopify:'#95bf47',woocommerce:'#ba8bdb',stripe:'#a29cff',paypal:'#73a9ed',wordpress:'#68b9db',firebase:'#ffca28',blender:'#f5a365',youtube:'#ff7777',android:'#87dfac',google:'#8ab4f8',googlesearchconsole:'#8ab4f8'};
const capabilityBrands={'marketplace-ads':'Flipkart','social-publishing':'LinkedIn','social-media':'instagram',community:'facebook'};
const webIds=['frontend','backend','apis','database','authentication','motion-websites','wordpress','hosting'];
export default function ServiceConstellation({ service }){
 const root=useRef(null);
 const [paused,setPaused]=useState(false);
 const allItems=service.slug==='web'?service.capabilities.map((title,index)=>({title,id:webIds[index],href:serviceHref(webIds[index])})):serviceBreakdown(service.slug,service.pageSlug);
 const ordered=service.slug==='marketing' ? ['google-ads','meta-ads','chatgpt-ads','marketplace-ads','blinkit-ads','measurement','social-media','social-publishing'].map(id=>allItems.find(item=>item.id===id)).filter(Boolean) : allItems;
 const items=ordered.slice(0,8).map(item=>{const brand=capabilityBrands[item.id] || serviceVisuals(item.id)[0]?.id;return {...item,brand,color:brandColors[brand] || '#a6deef'};});
 useEffect(()=>{
  const node=root.current,media=matchMedia('(prefers-reduced-motion: reduce)');let visible=false;
  const sync=()=>{node.dataset.running=String(visible&&!document.hidden&&!media.matches&&!paused);};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)node.dataset.revealed='true';sync();},{threshold:.15});observer.observe(node);
  media.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  return()=>{observer.disconnect();media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);};
 },[paused]);
 return <section ref={root} className="service-cosmos" aria-labelledby="scope-heading" data-running="false">
  <div className="service-cosmos-stars" aria-hidden="true"/>
  <div className="service-section-heading"><p className="service-eyebrow">CONNECTED CAPABILITIES</p><h2 id="scope-heading">{service.slug==='web'?'Your website. One connected universe.':`Connected ${service.label.toLowerCase()} services.`}</h2><p>{service.description}</p></div>
  <div className="service-cosmos-map">
   <CapabilityOrbit ids={items.map(item => item.brand).filter(Boolean)} paused={paused} />
   <svg className="service-cosmos-connections" viewBox="0 0 1000 430" preserveAspectRatio="none" aria-hidden="true">{items.map((item,i) => { const points=[[180,80],[500,40],[820,80],[860,235],[760,365],[500,390],[240,365],[140,235]]; const [x,y]=points[i]; return <path key={item.title} d={`M500 215 Q${(500+x)/2} ${y-40} ${x} ${y}`} />; })}</svg>
   <div className="service-cosmos-center" aria-hidden="true"><span>ONE CONNECTED</span><strong>{service.slug==='web'?'Website':service.label}</strong><span>EXPERIENCE</span></div>
   <ul className="service-cosmos-services">{items.map((item,index)=><li key={item.title} data-slot={index} style={{'--brand-color':item.color,'--reveal-delay':`${index*18}ms`}}><Link href={item.href}><i aria-hidden="true"/><span>{item.title}</span><b aria-hidden="true">↗</b></Link></li>)}</ul>
  </div>
  <div className="service-cosmos-bottom"><p>Choose the capabilities your project needs. Your proposal confirms the deliverables included in the agreed scope.</p><button type="button" onClick={()=>setPaused(!paused)} aria-label={paused?'Resume space animation':'Pause space animation'}>{paused?'Play motion':'Pause motion'}</button></div>
 </section>;
}
