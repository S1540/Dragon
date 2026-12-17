"use client";
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function PageMotion() {
 const pathname = usePathname();
 useEffect(() => {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const animations = new Set();
  const revealed = new WeakSet();
  let observed = new WeakSet();
  const full = 'polygon(0% 0%,100% 0%,100% 100%,0% 100%)';
  const selector = '.hero-copy > *, .dm-stage-copy > *, .dm-orbit, [data-reveal], .service-page-intro > *, .service-detail-section, .service-catalog-card, .service-page-cta, .service-section-heading, .service-breakdown-card, .service-process li, .service-handover-grid > div, .service-related-grid > a, #services h2, #strengths h2, #work h2, .dm-work-tabs, .dm-work-caption, .dm-strengths-navigation, .dm-strengths-story, .home-faq-list, .footer-columns > *, .footer-service-index > *, .footer-bottom';
  function choreography(element) {
   if (element.matches('.hero-copy > *, .service-page-intro > :not(h1), .dm-orbit, .dm-plan')) return {
    duration:800,
    frames:[{ opacity:.3, transform:'translate3d(0,12px,0)' }, { opacity:1, transform:'translate3d(0,0,0)' }],
   };
   // Shorter travel on touch screens keeps scrolling light and copy readable.
   if (window.innerWidth < 768) return {
    duration:650,
    frames:[{ opacity:0, transform:'translate3d(0,14px,0)' }, { opacity:1, transform:'translate3d(0,0,0)' }],
   };
   if (element.closest('footer') || element.matches('.home-faq-list, .dm-strengths-navigation, .dm-strengths-story')) return {
    duration:850,
    frames:[{ opacity:0, transform:'translate3d(0,22px,0)' }, { opacity:1, transform:'translate3d(0,0,0)' }],
   };
   const heading = element.matches('h2, .dm-stage-copy h1, .closing-heading, .service-section-heading, .service-page-intro > h1');
   if (heading) return {
    duration:950,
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
   const side = element.dataset.reveal === 'right' ? 1 : element.dataset.reveal === 'left' ? -1 : 0;
   const distance = 18;
   return {
    duration:900,
    frames:[
     { opacity:0, clipPath:'polygon(0% 3%,100% 0%,100% 97%,0% 100%)', transform:`perspective(1200px) translate3d(${side * distance}px,18px,0) rotateY(${side * -1.5}deg) scale(.99)` },
     { opacity:1, clipPath:full, transform:'perspective(1200px) translate3d(0,0,0) rotateY(0deg) scale(1)' },
    ],
   };
  }
  const observer = new IntersectionObserver(entries => {
   entries.filter(entry => entry.isIntersecting).sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left).forEach((entry, index) => {
    if (!entry.isIntersecting || media.matches || revealed.has(entry.target)) return;
    observer.unobserve(entry.target);
    revealed.add(entry.target);
    const { frames, duration } = choreography(entry.target);
    const animation = entry.target.animate(frames, { duration, delay:Math.min(index,3)*75, easing:'cubic-bezier(.22,1,.36,1)', fill:'backwards' });
    animations.add(animation);
    animation.finished.catch(() => {}).finally(() => animations.delete(animation));
   });
  }, { threshold:0, rootMargin:'0px 0px -36px 0px' });
  const register = (root = document) => {
   if (media.matches) return;
   const elements = [...(root.matches?.(selector) ? [root] : []), ...root.querySelectorAll(selector)];
   elements.forEach(element => {
    // Animate one layer per section; previews own their own choreography.
    if (revealed.has(element) || observed.has(element) || element.closest('.dm-service-browser') || element.parentElement?.closest(selector)) return;
    observed.add(element);
    observer.observe(element);
   });
  };
  const sync = () => {
   observer.disconnect();
   observed = new WeakSet();
   if (media.matches) animations.forEach(animation => animation.cancel());
   else register();
  };
  // Route streaming and expanded service lists can add content after mount.
  const mutations = new MutationObserver(records => {
   records.forEach(record => record.addedNodes.forEach(node => {
    if (node.nodeType === 1) register(node);
   }));
  });
  mutations.observe(document.body, { childList:true, subtree:true });
  sync();
  media.addEventListener('change', sync);
  return () => { mutations.disconnect(); observer.disconnect(); animations.forEach(animation => animation.cancel()); media.removeEventListener('change', sync); };
 }, [pathname]);
 return null;
}
