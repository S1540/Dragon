import { absoluteUrl } from '@/lib/site';

export default function robots() {
  return {
    // Public pages and rendering assets stay crawlable. Search access does not guarantee indexing.
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'], allow: '/' },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
