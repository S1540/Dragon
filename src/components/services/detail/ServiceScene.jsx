"use client";
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { serviceVisuals } from '@/lib/services/visuals';

export default function ServiceScene({ title, variant='web', serviceKey }) {
 const root=useRef(null);
 const [paused,setPaused]=useState(false);
 const logos=serviceVisuals(serviceKey || variant);
 useEffect(()=>{
  const node=root.current,media=window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false;
  const sync=()=>{node.dataset.running=String(visible && !document.hidden && !media.matches && !paused);};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});
  observer.observe(node);media.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  return()=>{observer.disconnect();media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);};
 },[paused]);
 return <div ref={root} className="service-scene service-logo-scene" data-variant={variant} data-running="false">
  <div className="service-scene-label"><span>THE TOOLS BEHIND THE WORK</span><button type="button" onClick={()=>setPaused(!paused)} aria-label={paused?'Resume service illustration':'Pause service illustration'}>{paused?'Play':'Pause'}</button></div>
  <div className="service-logo-field" role="group" aria-label={`Relevant tools and platforms for ${title}`}>
   <svg className="service-logo-connections" viewBox="0 0 420 400" aria-hidden="true"><path d="M80 75Q210 110 210 195T340 315M335 80Q240 130 210 195T80 305M65 185Q210 195 355 200"/><circle cx="210" cy="195" r="104"/></svg>
   {logos.map((logo,index)=><figure className="service-floating-logo" data-slot={index} key={logo.id} style={{'--logo-delay':`${index*-1.3}s`,'--logo-duration':`${6+index*.6}s`}}>{logo.src?<Image src={logo.src} alt="" width={index===0?66:42} height={index===0?66:42} unoptimized/>:<span className="service-brand-wordmark">{logo.label}</span>}<figcaption>{logo.label}</figcaption></figure>)}
  </div>
  <div className="service-scene-caption"><span>{title}</span><span>Selected to fit your project</span></div>
 </div>;
}
