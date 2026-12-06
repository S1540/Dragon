import Link from 'next/link';
import ServiceHeader from '@/components/services/ServiceHeader';
import { services } from '@/components/services/data';
import './services-pages.css';

export default function ServicesLayout({ children }) {
  return <div className="service-site">
    <a className="skip-link" href="#service-content">Skip to content</a>
    <ServiceHeader />
    {children}
    <footer className="service-site-footer">
      <Link href="/" className="service-footer-brand">Dragon Media</Link>
      <p>Digital services for small businesses and startups. Scope and pricing agreed around your requirements.</p>
      <nav aria-label="Explore our services">{services.map(service => <Link key={service.slug} href={`/services/${service.pageSlug}`}>{service.label}</Link>)}</nav>
      <Link href="/#project">Discuss your requirements ↗</Link>
    </footer>
  </div>;
}
