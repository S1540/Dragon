"use client";
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function PageMotion() {
 const pathname = usePathname();
 useEffect(() => {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window)) return;
  const animations = new Set();
  const revealed = new WeakSet();
  const full = 'polygon(0% 0%,100% 0%,100% 100%,0% 100%)';
  const selector = '[data-reveal], .service-page-intro > *, .service-detail-section, .service-catalog-card, .service-page-cta, .service-section-heading, .service-breakdown-card, .service-process li, .service-handover-grid > div, .service-related-grid > a, #services h2, #strengths h2, #work h2, .dm-work-tabs, .dm-work-caption';
  function choreography(element) {
   const heading = element.matches('h2, .closing-heading, .service-section-heading, .service-page-intro > h1');
   if (heading) return {
    duration:1050,
    frames:[
     { opacity:.1, clipPath:'polygon(0% 0%,12% 0%,0% 100%,0% 100%)', transform:'translate3d(0,8px,0)', filter:'blur(2px)' },
     { opacity:1, clipPath:'polygon(0% 0%,100% 0%,96% 100%,0% 100%)', transform:'translate3d(0,0,0)', filter:'blur(0px)', offset:.78 },
     { opacity:1, clipPath:full, transform:'translate3d(0,0,0)', filter:'blur(0px)' },
    ],
   };
   if (element.matches('.dm-work-tabs')) return {
    duration:800,
    frames:[
     { opacity:0, clipPath:'inset(0 48% 0 48%)', transform:'translate3d(0,8px,0)' },
     { opacity:1, clipPath:'inset(0 0 0 0)', transform:'translate3d(0,0,0)' },
    ],
   };
   if (element.matches('.process-copy, .service-process li')) return {
    duration:850,
    frames:[
     { opacity:0, clipPath:'inset(0 0 92% 0)', transform:'translate3d(0,-8px,0)' },
     { opacity:1, clipPath:'inset(0 0 0 0)', transform:'translate3d(0,0,0)' },
    ],
   };
   const side = element.dataset.reveal === 'right' ? 1 : -1;
   const distance = Math.min(22, window.innerWidth * .035);
   return {
    duration:950,
    frames:[
     { opacity:0, clipPath:'polygon(0% 10%,100% 0%,100% 90%,0% 100%)', transform:`perspective(1200px) translate3d(${side * distance}px,12px,0) rotateY(${side * -3}deg) scale(.985)` },
     { opacity:1, clipPath:full, transform:'perspective(1200px) translate3d(0,-1px,0) rotateY(0deg) scale(1)', offset:.8 },
     { opacity:1, clipPath:full, transform:'perspective(1200px) translate3d(0,0,0) rotateY(0deg) scale(1)' },
    ],
   };
  }
  const observer = new IntersectionObserver(entries => {
   entries.forEach((entry, index) => {
    if (!entry.isIntersecting || media.matches || revealed.has(entry.target)) return;
    observer.unobserve(entry.target);
    revealed.add(entry.target);
    const { frames, duration } = choreography(entry.target);
    const animation = entry.target.animate(frames, { duration, delay:Math.min(index,3)*55, easing:'cubic-bezier(.16,1,.3,1)', fill:'backwards' });
    animations.add(animation);
    animation.finished.catch(() => {}).finally(() => animations.delete(animation));
   });
  }, { threshold:0, rootMargin:'0px 0px -36px 0px' });
  const sync = () => {
   observer.disconnect();
   if (media.matches) { animations.forEach(animation => animation.cancel()); return; }
   document.querySelectorAll(selector).forEach(element => {
    if (!revealed.has(element) && !element.closest('.dm-service-browser')) observer.observe(element);
   });
  };
  sync();
  media.addEventListener('change', sync);
  return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()); media.removeEventListener('change', sync); };
 }, [pathname]);
 return null;
}

