"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const links = [{ href:'/', label:'Home' }, { href:'/services', label:'Services' }, { href:'/#work', label:'Our work' }];
export default function ServiceHeader() {
  const [open, setOpen] = useState(false);
  const root = useRef(null), toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = event => {
      if (event.type === 'keydown' && event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
      else if (event.type === 'pointerdown' && !root.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 761px)');
    const resize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismiss);
    desktop.addEventListener('change', resize);
    return () => { document.removeEventListener('keydown', dismiss); document.removeEventListener('pointerdown', dismiss); desktop.removeEventListener('change', resize); };
  }, [open]);
  return <div ref={root} className="service-navigation" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <header className="service-site-header">
      <Link href="/" aria-label="Dragon Media home"><Image src="/dm-brand-logo.png" alt="" width={60} height={48} priority /></Link>
      <nav className="service-desktop-nav" aria-label="Main navigation">{links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
      <div className="service-header-actions">
        <Link className="service-button" href="/#project">Let’s talk <span aria-hidden="true">↗</span></Link>
        <button ref={toggle} type="button" className="service-menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="service-mobile-navigation" onClick={() => setOpen(value => !value)}><span className="service-menu-icon" data-open={open} aria-hidden="true"><i /><i /><i /></span></button>
      </div>
    </header>
    <div id="service-mobile-navigation" className="service-mobile-menu" data-open={open} aria-hidden={!open} inert={!open}>
      <div className="service-mobile-menu-inner"><nav aria-label="Mobile navigation">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<span aria-hidden="true">↗</span></Link>)}</nav></div>
    </div>
  </div>;
}
