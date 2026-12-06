import { services, pricingNote } from '@/components/services/data';
import { serviceDetails } from './service-details';
import { site, absoluteUrl } from './site';

export function aiOverview() {
  return [
    '# Dragon Media', '',
    '> Digital services for small businesses and startups: website development, e-commerce, mobile apps, digital marketing, SEO and GEO, creative design and business automation.', '',
    `Website: ${site.url}`, '',
    '## Pricing context', '',
    'Amounts are indicative starting estimates in INR. They are not fixed quotes, guaranteed minimums, or promises that every listed capability is included.',
    pricingNote,
    'No monthly billing period is implied. Engagement duration, billing, deliverables and third-party costs are agreed in the proposal.', '',
    '## Service pages', '',
    ...services.map(service => `- [${service.title}](${absoluteUrl(`/services/${service.pageSlug}`)}): Starting estimate ${service.price}. ${serviceDetails[service.slug].summary}`), '',
    '## More information', '',
    `- [Home](${absoluteUrl('/')}): Agency introduction and work showcase.`,
    `- [All services](${absoluteUrl('/services')}): Compare services and indicative pricing.`,
    `- [Detailed service text](${absoluteUrl('/llms-full.txt')}): Plain-text descriptions, scope factors and questions from the service pages.`, '',
    'The website does not promise specific search rankings, indexing, AI citations or campaign results.', '',
  ].join('\n');
}

export function aiFullContent() {
  return [
    '# Dragon Media — services and pricing', '', `Source: ${site.url}`, '', pricingNote, '',
    ...services.flatMap(service => {
      const detail = serviceDetails[service.slug];
      return [
        `## ${service.title}`, '', `Source: ${absoluteUrl(`/services/${service.pageSlug}`)}`, '',
        `Indicative starting estimate: ${service.price} INR. ${pricingNote}`, '',
        service.description, '', `Who this is for: ${detail.audience}`, '', detail.approach, '',
        '### Available service areas', '', ...service.capabilities.map(item => `- ${item}`), '',
        'Available service areas are not an all-inclusive package. Your proposal defines the agreed deliverables.', '',
        '### What affects the final quote?', '', ...detail.factors.map(item => `- ${item}`), '',
        '### Questions', '', ...detail.faqs.flatMap(([question, answer]) => [`#### ${question}`, '', answer, '']),
      ];
    }),
  ].join('\n');
}
