import SiteFooter from '@/components/SiteFooter';
import ServiceQuickActions from '@/components/services/detail/ServiceQuickActions';
import ServiceHeader from '@/components/services/ServiceHeader';
import './services-pages.css';
import '@/components/services/detail/ServiceExperience.css';
import '@/components/services/detail/ServicePlans.css';

export default function ServicesLayout({ children }) {
  return <div className="service-site">
    <a className="skip-link" href="#service-content">Skip to content</a>
    <ServiceHeader />
    {children}
    <ServiceQuickActions />
    <SiteFooter />
  </div>;
}
