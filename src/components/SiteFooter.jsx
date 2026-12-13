"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import FooterWater from './FooterWater';
import { services } from './services/data';
import { publicContact } from '@/lib/site';
import './HomeClosing.css';

const localServices = ['Delhi', 'Noida', 'Gurugram'].map(city => ({
  city,
  links: [
    [`Web development in ${city}`, '/services/website-development'],
    [`E-commerce development in ${city}`, '/services/ecommerce-development'],
    [`Google Ads management in ${city}`, '/services/google-ads'],
    [`Meta Ads management in ${city}`, '/services/meta-ads'],
    [`Local SEO services in ${city}`, '/services/seo-geo-services'],
    [`Video generation in ${city}`, '/services/video-generation'],
    [`Flipkart Ads in ${city}`, '/services/flipkart-ads'],
    [`ChatGPT Ads in ${city}`, '/services/chatgpt-ads'],
  ],
}));

export default function SiteFooter({ onProject }) {
  const router = useRouter();
  const openProject = onProject || (() => router.push('/#project'));
  return (
    <footer className="liquid-footer" aria-label="Dragon Media">
      <div className="liquid-footer-content">
        <div className="footer-main" data-reveal="up"><Link href="/" className="footer-logo" aria-label="Dragon Media home"><Image src="/dm-brand-logo.png" alt="Dragon Media" width={90} height={72} sizes="90px" /></Link><p>Built for your next chapter.<span>Websites, search visibility & paid campaigns for businesses across Delhi NCR.</span></p><button className="footer-project" onClick={openProject}>Discuss your requirements</button></div>
        <div className="footer-columns">
          <nav aria-label="Footer navigation"><h2>Explore</h2><Link href="/#strengths">About Dragon Media</Link><Link href="/#work">Our work</Link><Link href="/#our-promise">How we work</Link><Link href="/#faq">Frequently asked questions</Link><Link href="/services">Services & pricing</Link></nav>
          <nav aria-label="Main service pages"><h2>Our services</h2>{services.map(service => <Link href={`/services/${service.pageSlug}`} key={service.slug}>{service.title}</Link>)}</nav>
          <nav aria-label="Advertising services"><h2>Ads & growth</h2><Link href="/services/google-ads">Google & YouTube Ads</Link><Link href="/services/meta-ads">Instagram & Facebook Ads</Link><Link href="/services/conversion-tracking">Conversion tracking</Link><Link href="/services/website-development">Campaign landing pages</Link><Link href="/services/seo-geo-services">Local SEO & AI search visibility</Link></nav>
          <div className="footer-contact"><h2>Contact</h2>{publicContact.email && <a href={`mailto:${publicContact.email}`}>{publicContact.email}</a>}{publicContact.phone && <a href={`tel:${publicContact.phone.replace(/[^+\d]/g,'')}`}>{publicContact.phone}</a>}{publicContact.location && <address>{publicContact.mapUrl ? <a href={publicContact.mapUrl} target="_blank" rel="noopener noreferrer">{publicContact.location}</a> : publicContact.location}</address>}<p>Share what you need, your budget and your preferred timeline.</p><button onClick={openProject}>Prepare a project brief</button>{publicContact.socials.length > 0 && <nav className="footer-socials" aria-label="Social media">{publicContact.socials.map(social => <a href={social.url} key={social.name} target="_blank" rel="noopener noreferrer">{social.name}</a>)}</nav>}</div>
        </div>
        <section className="footer-service-index" aria-labelledby="footer-region-title">
          <div className="footer-region-intro"><p className="footer-eyebrow">DELHI NCR / DIGITAL SERVICES</p><h2 id="footer-region-title">Local reach. Connected growth.</h2><p>Planning a website or a local campaign? Explore web development, Google Ads, Meta Ads and search optimisation for your business in Delhi, Noida or Gurugram.</p></div>
          {localServices.map(({ city, links }) => <nav className="footer-city" aria-label={`Services for businesses in ${city}`} key={city}><h3>{city}</h3><ul>{links.map(([title, href]) => <li key={title}><Link href={href} aria-label={title}><span className="footer-keyword-full">{title}</span><span className="footer-keyword-short" aria-hidden="true">{title.replace(` in ${city}`, '').replace('E-commerce development', 'E-commerce').replace(' management', '').replace(' services', '')}</span></Link></li>)}</ul></nav>)}
        </section>
        <div className="footer-bottom"><span>© Dragon Media</span><span>Websites · Apps · Marketing · Design</span></div>
      </div>
      <FooterWater />
    </footer>
  );
}
