"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./OurWork.css";
import WorkWall from './WorkWall';

const tabs = ["Creatives", "Websites & Apps", "Marketing", "SEO & GEO"];
const placeholders = [
  "/previews/dragon-hero.jpg",
  "/previews/dragon-project.jpg",
  "/previews/dragon-expertise.jpg",
];

function Icon({ index }) {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {index === 0 && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8" cy="8" r="1" />
          <path d="m3 17 6-6 4 4 3-3 5 5" />
        </>
      )}
      {index === 1 && (
        <>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8m-4-4v4" />
        </>
      )}
      {index === 2 && (
        <>
          <path d="m14 6 6-3v18l-6-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 0v12M6 18l2 4h3l-2-4" />
        </>
      )}
      {index === 3 && (
        <>
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6" />
        </>
      )}
    </svg>
  );
}

export default function OurWork() {
  const [active, setActive] = useState(0);
  const [wallReady, setWallReady] = useState(false);
  const buttons = useRef([]);
  const section = useRef(null);
  const [enableWall, setEnableWall] = useState(false);
  const [mobileWall, setMobileWall] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 601px)');
    let near = false;
    let lastMobile = !desktop.matches;
    const sync = () => {
      const mobile = !desktop.matches;
      if (lastMobile !== mobile) setWallReady(false);
      lastMobile = mobile; setMobileWall(mobile);
      setEnableWall(previous => previous || near);
    };
    const observer = new IntersectionObserver(([entry]) => { near = entry.isIntersecting; sync(); }, { rootMargin:'400px' });
    observer.observe(section.current); desktop.addEventListener('change', sync);
    return () => { observer.disconnect(); desktop.removeEventListener('change', sync); };
  }, []);
  const preview = useRef(null);
  const [opened, setOpened] = useState(null);
  const [motionPaused, setMotionPaused] = useState(false);
  useEffect(() => {
    const sync = event => setMotionPaused(Boolean(event.detail?.paused));
    window.addEventListener('dragon:preview-toggle', sync);
    return () => window.removeEventListener('dragon:preview-toggle', sync);
  }, []);
  function openImage(number, category = active) {
    setOpened({ src:category === 0 ? `/Showcaseimages/${number}.png` : placeholders[(number + category) % placeholders.length], alt: `${tabs[category]} artwork ${number}` });
  }
  useEffect(() => {
    if (!opened) return;
    preview.current.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [opened]);

  function select(index) {
    setActive(index);
    const button = buttons.current[index], list = button?.parentElement;
    if (list && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left:button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2,
        behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  }
  function navigate(event, index) {
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : event.key === "ArrowLeft"
          ? (index + tabs.length - 1) % tabs.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? tabs.length - 1
              : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
    buttons.current[next]?.focus({ preventScroll:true });
  }

  return (
    <section ref={section} id="work" className="dm-work" aria-labelledby="work-title">
      <div className="dm-work-inner">
        <header className="dm-work-heading">
          <h2 id="work-title">Our Work</h2>
        </header>
        <div
          className="dm-work-tabs"
          role="tablist"
          aria-label="Work categories"
        >
          {tabs.map((label, index) => (
            <button
              key={label}
              ref={(element) => {
                buttons.current[index] = element;
              }}
              id={`work-tab-${index}`}
              role="tab"
              type="button"
              aria-selected={active === index}
              aria-controls={`work-panel-${index}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => navigate(event, index)}
            >
              <Icon index={index} />
              {label}
            </button>
          ))}
        </div>
        <div className="dm-work-gallery" data-solid={wallReady} id={`work-panel-${active}`} role="tabpanel" aria-labelledby={`work-tab-${active}`} data-paused={Boolean(opened) || motionPaused}>
          {enableWall && <WorkWall key={mobileWall ? 'mobile' : 'desktop'} mobile={mobileWall} active={active} onReady={setWallReady} onOpen={openImage} paused={Boolean(opened) || motionPaused} />}
          <div className="dm-work-marquee" aria-label={`${tabs[active]} artwork`}>
            {[0, 1].map(row => <div className="dm-work-marquee-viewport" key={row}><div className="dm-work-marquee-row" style={{ '--direction': row ? 'reverse' : 'normal' }}>
              {[0, 1].map(copy => <div className="dm-work-marquee-set" key={copy} aria-hidden={copy === 1}>
                {Array.from({length:6}, (_, column) => column * 2 + row + 1).map(number => <button className="dm-work-card" type="button" key={number} tabIndex={copy ? -1 : 0} onClick={() => openImage(number)} aria-label={`Open ${tabs[active]} artwork ${number}`}><Image src={active === 0 ? `/Showcaseimages/${number}.png` : placeholders[(number + active) % placeholders.length]} alt={`${tabs[active]} artwork ${number}`} width={432} height={540} sizes="(max-width:600px) 45vw, 18vw" /></button>)}
              </div>)}
            </div></div>)}
          </div>
          <svg className="dm-work-wall-frame" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
            <path d="M 2 12 Q 600 115 1198 12 L 1198 588 Q 600 485 2 588 Z" />
          </svg>
        </div>
        <p className="dm-work-caption">A glimpse of the creative, campaign, and brand work<br className="dm-work-break" /> we craft for growing businesses.</p>
        <div className="dm-work-endmark" role="group" aria-label="Work category shortcuts">
          {tabs.map((label, index) => <button key={label} type="button" aria-label={`Show ${label}`} aria-current={active === index ? 'true' : undefined} aria-controls={`work-panel-${index}`} onClick={() => select(index)} />)}
        </div>
      </div>
      <dialog ref={preview} className="dm-work-lightbox" aria-label="Original artwork preview" onClose={() => setOpened(null)} onClick={event => { if (event.target === event.currentTarget) preview.current.close(); }}>
        <button type="button" className="dm-work-lightbox-close" aria-label="Close image preview" onClick={() => preview.current.close()}>×</button>
        {opened && <Image key={opened.src} src={opened.src} alt={opened.alt} width={1600} height={1600} unoptimized className="dm-work-original" />}
      </dialog>
    </section>
  );
}
