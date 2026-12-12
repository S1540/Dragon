"use client";

import { useEffect } from 'react';

export default function ClickParticles() {
  useEffect(() => {
    const bursts = new Map();
    const remove = burst => {
      clearTimeout(bursts.get(burst));
      burst.remove();
      bursts.delete(burst);
    };
    const scatter = event => {
      if (!event.detail || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (bursts.size >= 6) remove(bursts.keys().next().value);
      const burst = document.createElement('div');
      burst.className = 'click-particles';
      burst.setAttribute('aria-hidden', 'true');
      burst.style.left = `${event.clientX}px`;
      burst.style.top = `${event.clientY}px`;
      (event.target.closest('dialog[open]') || document.body).appendChild(burst);
      bursts.set(burst, setTimeout(() => remove(burst), 700));
      const animations = Array.from({ length: 8 }, (_, index) => {
        const dot = document.createElement('i');
        burst.appendChild(dot);
        const angle = index * Math.PI / 4;
        const distance = index % 2 ? 29 : 37;
        return dot.animate([
          { transform: 'translate(-50%, -50%) scale(1)', opacity: .95 },
          { transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance}px)) scale(.15)`, opacity: 0 },
        ], { duration: 580, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }).finished.catch(() => {});
      });
      Promise.all(animations).then(() => remove(burst));
    };
    document.addEventListener('click', scatter);
    return () => {
      document.removeEventListener('click', scatter);
      for (const burst of bursts.keys()) remove(burst);
    };
  }, []);
  return null;
}
