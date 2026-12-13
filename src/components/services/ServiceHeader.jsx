"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { serviceMenuGroups, extraServices } from '@/lib/service-navigation';
import './ServiceHeader.css';

function ServiceDropdown({ open, mobileOpen, servicesOpen, children }) {
  const element = useRef(null);
  const previous = useRef({ open:false, mobile:false, services:false, height:0 });
  useLayoutEffect(() => {
    const menu = element.current;
    const last = previous.current;
    const wasOpen = last.open;
    menu.dataset.exitingMobile = String(!open && last.mobile);
    menu.dataset.exitingServices = String(!open && last.services);
    previous.current = { open, mobile:mobileOpen, services:servicesOpen, height:menu.getBoundingClientRect().height };
    if (!open && !wasOpen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { menu.hidden = !open; return; }
    menu.hidden = false;
    if (wasOpen && open) {
      const height = menu.getBoundingClientRect().height;
      const resize = menu.animate([{height:`${last.height}px`},{height:`${height}px`}],{duration:300,easing:'cubic-bezier(.22,1,.36,1)'});
      return () => resize.cancel();
    }
    const animation = menu.animate(open ? [
      { opacity:0, transform:'translateY(-10px) scale(.985)', offset:0 },
      { opacity:1, transform:'translateY(3px) scale(1.003)', offset:.74 },
      { opacity:1, transform:'translateY(0) scale(1)', offset:1 },
    ] : [
      { opacity:1, transform:'translateY(0) scale(1)' },
      { opacity:0, transform:'translateY(-7px) scale(.99)' },
    ], { duration:open ? 440 : 170, easing:open ? 'cubic-bezier(.22,.75,.22,1)' : 'ease-in', fill:'both' });
    animation.finished.then(() => { menu.hidden = !open; animation.cancel(); }).catch(() => {});
    return () => animation.cancel();
  }, [open, mobileOpen, servicesOpen]);
  return <div ref={element} id="dm-navigation-dropdown" className="dm-dropdown" hidden={!open} inert={!open} aria-hidden={!open}>{children}</div>;
}

export default function ServiceHeader({ onProject }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const root = useRef(null), desktopService = useRef(null), mobileService = useRef(null), menuToggle = useRef(null);
  const home = Boolean(onProject);
  const close = () => { setMenuOpen(false); setServicesOpen(false); };
  useEffect(() => {
    if (!home) return;
    const scroll = () => setScrolled(window.scrollY > 40);
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => window.removeEventListener('scroll', scroll);
  }, [home]);
  useEffect(() => {
    const dismiss = event => {
      if (event.type === 'keydown' && event.key === 'Escape') {
        if (servicesOpen) { setServicesOpen(false); (menuOpen ? mobileService : desktopService).current?.focus(); }
        else if (menuOpen) { setMenuOpen(false); menuToggle.current?.focus(); }
      } else if (event.type === 'pointerdown' && !root.current?.contains(event.target)) {
        setMenuOpen(false); setServicesOpen(false);
      }
    };
    const media = window.matchMedia('(min-width: 901px)');
    const resize = () => { setMenuOpen(false); setServicesOpen(false); };
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismiss);
    media.addEventListener('change', resize);
    return () => { document.removeEventListener('keydown', dismiss); document.removeEventListener('pointerdown', dismiss); media.removeEventListener('change', resize); };
  }, [menuOpen, servicesOpen]);
  const project = () => { close(); onProject?.(); };
  const homeHref = home ? '#top' : '/';
  return <header ref={root} className={home ? `site-header dm-original-header${scrolled ? ' header-scrolled' : ''}` : 'service-site-header dm-original-header dm-service-header'} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }} onPointerLeave={event => { if (event.pointerType === 'mouse' && !root.current?.contains(document.activeElement)) setServicesOpen(false); }}>
    <Link href={homeHref} className="brand brand-artwork" aria-label="Dragon Media home" onClick={close}><Image className="dm-brand-logo" src="/dm-brand-logo.png" alt="" width={60} height={48} sizes="60px" priority /></Link>
    <nav className="navigation dm-desktop-navigation" aria-label="Main navigation">
      <Link href={homeHref} onClick={close}>Home</Link>
      <Link href={home ? '#strengths' : '/#strengths'} onClick={close}>About</Link>
      <button ref={desktopService} aria-expanded={servicesOpen} aria-controls="dm-services-panel" onPointerEnter={event=>{if(event.pointerType==='mouse')setServicesOpen(true);}} onClick={event=>{if(event.detail===0)setServicesOpen(value=>!value);else setServicesOpen(true);}}>Services</button>
      <Link href={home ? '#work' : '/#work'} onClick={close}>Our work</Link>
    </nav>
    {home ? <button className="header-cta" onClick={project}>Let’s talk </button> : <Link className="header-cta" href="/#project" onClick={close}>Let’s talk </Link>}
    <button className="menu-toggle" ref={menuToggle} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="dm-navigation-dropdown" onClick={() => { setMenuOpen(!menuOpen); setServicesOpen(false); }}><span className="sr-only">{menuOpen ? 'Close' : 'Menu'}</span><span className="menu-icon" aria-hidden="true"><i /><i /><i /></span></button>
    <ServiceDropdown open={servicesOpen || menuOpen} mobileOpen={menuOpen} servicesOpen={servicesOpen}>
      <nav className="dm-mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen}>
        <Link href={homeHref} onClick={close}>Home</Link><Link href={home ? '#strengths' : '/#strengths'} onClick={close}>About</Link>
        <button ref={mobileService} aria-expanded={servicesOpen} aria-controls="dm-services-panel" onClick={() => setServicesOpen(value => !value)}>Services</button>
        <Link href={home ? '#work' : '/#work'} onClick={close}>Our work</Link>
        {home ? <button onClick={project}>Let’s talk</button> : <Link href="/#project" onClick={close}>Let’s talk</Link>}
      </nav>
      <div id="dm-services-panel" className="dm-mega" hidden={!servicesOpen}>
        <div className="dm-mega-top"><span className="dm-mega-title">EXPLORE OUR SERVICES</span><nav className="dm-trending-strip" aria-label="Trending services"><span className="dm-trending-label">Trending</span><div>{extraServices.map(item => <Link key={item.title} href={item.href} onClick={close}>{item.title}</Link>)}</div></nav><Link className="dm-mega-all" href="/services" onClick={close}>All services</Link></div>
        <div className="dm-mega-columns">{serviceMenuGroups.map(group => <section className="dm-mega-column" key={group.title}><h2><Link href={group.href} onClick={close}>{group.title} </Link></h2><ul>{group.items.map(item => <li key={item.id}><Link href={item.href} onClick={close}>{item.title}</Link></li>)}</ul></section>)}</div>
      </div>
    </ServiceDropdown>
  </header>;
}
