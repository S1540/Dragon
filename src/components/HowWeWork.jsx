"use client";

import { useEffect, useRef } from 'react';

const steps = [
  ['Your pathway', 'Choose what your business needs.', 'Need a better website, an online store, an app or more customer enquiries? We review your goals and what you already have, then recommend a practical starting point within your budget.', 'You get: clear priorities and a recommended scope.'],
  ['Your plan', 'Know the cost and the timeline.', 'Before work starts, we agree what is included, the delivery stages, payment milestones and review dates. Hosting, paid tools and advertising spend are listed separately where needed.', 'You get: an agreed proposal, with costs explained.'],
  ['Your progress', 'See the work before it goes live.', 'Review designs and working previews at agreed checkpoints. Share feedback, approve the direction and understand how any extra requests affect the budget or delivery date.', 'You get: visible progress and time to give feedback.'],
  ['Your launch', 'Go live with a clear handover.', 'We check the agreed features, mobile experience and key customer journeys before launch. We then hand over the agreed files and account access, with guidance and support options explained.', 'You get: a tested delivery and a plan for what comes next.'],
];

export default function HowWeWork() {
  const root = useRef(null);
  useEffect(() => {
    const section = root.current;
    const rows = [...section.querySelectorAll('.process-step')];
    const track = section.querySelector('.process-track');
    let frame = 0;
    const update = () => {
      frame = 0;
      const first = rows[0].getBoundingClientRect();
      const last = rows[rows.length - 1].getBoundingClientRect();
      const focal = window.innerHeight * .57;
      track.style.height = `${last.top - first.top}px`;
      const progress = Math.max(0, Math.min(1, (focal - first.top - 32) / (last.top - first.top)));
      track.style.setProperty('--progress', progress);
      section.style.setProperty('--journey-progress', progress);
      const reached = Math.max(0, Math.min(3, Math.floor(progress * 3 + .15)));
      section.querySelector('.pathway-current').textContent = steps[reached][0];
      section.querySelector('.pathway-count').textContent = `0${reached + 1} / 04`;
      rows.forEach(row => {
        const active = row.getBoundingClientRect().top + 32 <= focal;
        row.dataset.reached = String(active);
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(section);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, []);
  return <section id="our-promise" className="home-process" ref={root} aria-labelledby="process-title">
    <div className="closing-heading" data-reveal="up"><p className="closing-kicker">A CLEAR PATHWAY</p><h2 id="process-title">How we work</h2><p>What will it cost? When will it be ready? What happens next? Here is how we keep your project clear.</p></div>
    <div className="process-layout"><aside className="process-aside" aria-label="Project pathway"><div className="pathway-orbit" aria-hidden="true"><svg viewBox="0 0 180 180"><circle cx="90" cy="90" r="77" /><circle className="pathway-ring" cx="90" cy="90" r="77" pathLength="1" /></svg><span className="pathway-count">01 / 04</span></div><span className="process-aside-label">YOUR PROJECT, STEP BY STEP</span><p className="pathway-current">Your pathway</p><p className="pathway-caption">Clear scope. Visible progress. A confident handover.</p></aside><div className="process-steps"><div className="process-track" aria-hidden="true"><i /></div>{steps.map(([label, title, text, outcome], index) => <article className="process-step" key={label}><span className="process-node" aria-hidden="true">0{index + 1}</span><div className="process-copy" data-reveal="up"><p className="process-label">{label}</p><h3>{title}</h3><p className="process-description">{text}</p><span className="process-outcome">{outcome}</span></div></article>)}</div></div>
  </section>;
}
