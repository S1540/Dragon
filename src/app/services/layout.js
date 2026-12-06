import Link from 'next/link';
import Image from 'next/image';
import { services } from '@/components/services/data';
import './services-pages.css';

export default function ServicesLayout({ children }) {
  return <div className="service-site">
    <a className="skip-link" href="#service-content">Skip to content</a>
    <header className="service-site-header">
      <Link href="/" aria-label="Dragon Media home"><Image src="/dm-brand-logo.png" alt="" width={60} height={48} priority /></Link>
      <nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/services">Services</Link><Link href="/#work">Our work</Link></nav>
      <Link className="service-button" href="/#project">Let’s talk <span aria-hidden="true">↗</span></Link>
    </header>
    {children}
    <footer className="service-site-footer">
      <Link href="/" className="service-footer-brand">Dragon Media</Link>
      <p>Digital services for small businesses and startups. Scope and pricing agreed around your requirements.</p>
      <nav aria-label="Explore our services">{services.map(service => <Link key={service.slug} href={`/services/${service.pageSlug}`}>{service.label}</Link>)}</nav>
      <Link href="/#project">Discuss your requirements ↗</Link>
    </footer>
  </div>;
}
