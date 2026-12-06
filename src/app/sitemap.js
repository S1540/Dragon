import { services } from '@/components/services/data';
import { absoluteUrl } from '@/lib/site';

export default function sitemap() {
  return ['/', '/services', ...services.map(service => `/services/${service.pageSlug}`)]
    .map(path => ({ url: absoluteUrl(path) }));
}
