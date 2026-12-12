"use client";

import { useEffect, useRef } from 'react';
import './LiquidControls.css';

export default function LiquidControls() {
  const control = useRef(null);
  useEffect(() => {
    const button = control.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0,window.scrollY / distance)) : 0;
      button.style.setProperty('--page-progress', progress);
      button.dataset.visible = String(window.scrollY > 450);
      button.tabIndex = window.scrollY > 450 ? 0 : -1;
      button.setAttribute('aria-hidden', String(window.scrollY <= 450));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const hover = event => {
      if(event.pointerType !== 'mouse') return;
      const target = event.target.closest('button, .primary-button, .secondary-button, .header-cta, .service-button');
      if (!target || target === button) return;
      const bounds = target.getBoundingClientRect();
      target.style.setProperty('--liquid-x', `${event.clientX - bounds.left}px`);
      target.style.setProperty('--liquid-y', `${event.clientY - bounds.top}px`);
    };
    const size = new ResizeObserver(schedule); size.observe(document.body);
    window.addEventListener('scroll', schedule, { passive:true }); window.addEventListener('resize',schedule);
    document.addEventListener('pointerover',hover,{ passive:true }); update();
    return () => { cancelAnimationFrame(frame); size.disconnect(); window.removeEventListener('scroll',schedule); window.removeEventListener('resize',schedule); document.removeEventListener('pointerover',hover); };
  }, []);
  const top = () => window.scrollTo({ top:0, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  return <button ref={control} className="water-top" type="button" aria-label="Back to top" data-visible="false" onClick={top}><span className="water-top-fill" aria-hidden="true"><i /><i /></span><svg width="21" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20V5M6 11l6-6 6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg></button>;
}
