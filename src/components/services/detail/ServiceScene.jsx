"use client";
import { useEffect, useId, useRef, useState } from 'react';

export default function ServiceScene({ title, tools, variant = 'web' }) {
 const root = useRef(null);
 const gradient = useId();
 const [paused, setPaused] = useState(false);
 useEffect(() => {
  const node = root.current;
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  const sync = () => { node.dataset.running = String(visible && !document.hidden && !media.matches && !paused); };
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  observer.observe(node);
  media.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  return () => { observer.disconnect(); media.removeEventListener('change',sync); document.removeEventListener('visibilitychange',sync); };
 },[paused]);
 return <div ref={root} className="service-scene" data-variant={variant} data-running="false">
  <div className="service-scene-label"><span>DESIGNED AS ONE CONNECTED SYSTEM</span><button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume service illustration' : 'Pause service illustration'}>{paused ? 'Play' : 'Pause'}</button></div>
  <div className="service-scene-space" aria-hidden="true">
   <div className="service-core-glow" />
   <div className="service-orb"><svg viewBox="0 0 300 300"><defs><radialGradient id={gradient}><stop offset="0%" stopColor="#123d46" stopOpacity=".3" /><stop offset="80%" stopColor="#76c6cf" stopOpacity=".08" /><stop offset="100%" stopColor="#9ef8ef" stopOpacity=".24" /></radialGradient></defs><circle cx="150" cy="150" r="112" fill={`url(#${gradient})`} /><g fill="none" stroke="currentColor"><circle cx="150" cy="150" r="112" /><ellipse cx="150" cy="150" rx="66" ry="112" /><ellipse cx="150" cy="150" rx="24" ry="112" /><ellipse cx="150" cy="150" rx="112" ry="38" /><ellipse cx="150" cy="150" rx="112" ry="78" /></g></svg><div className="service-orb-ring service-orb-ring-one" /><div className="service-orb-ring service-orb-ring-two" /><i className="service-orb-satellite" /></div>
   {tools.slice(0,3).map((tool,index) => <div className={`service-orb-label service-orb-label-${index}`} key={tool}><span>0{index+1} / {['EXPERIENCE','CONNECTION','FOUNDATION'][index]}</span><b>{tool}</b></div>)}
  </div>
  <div className="service-scene-caption"><span>{title}</span><span>Strategy → Build → Evolve</span></div>
 </div>;
}

