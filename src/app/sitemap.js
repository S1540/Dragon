import { services } from '@/components/services/data';
import { absoluteUrl } from '@/lib/site';
import { specialistServices } from '@/lib/services/catalog';

export default function sitemap() {
  return ['/', '/services', ...services.map(service => `/services/${service.pageSlug}`), ...specialistServices.map(service => service.href)]
    .map(path => ({ url: absoluteUrl(path) }));
}
