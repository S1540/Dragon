// Search intent answers share the same source across visible FAQs and AI-readable text.
export function serviceSearchFAQs(service) {
 const name=service.title || service.label;
 const family=service.parent?.slug || service.slug;
 const scope=service.scope?.map(([title])=>title) || service.capabilities || [];
 const focus=scope.slice(0,3).join(", ");
 const costs={
 web:"Page count, custom interactions, CMS editing, integrations and content readiness affect the development scope. Hosting, domains and paid tools are agreed separately.",
 commerce:"Catalogue size, product variants, store platform, checkout and inventory integrations affect the quote. Payment processing, platform subscriptions and shipping charges are separate.",
 marketing:"The number of channels, campaign setup, creative production and reporting determine the management scope. Advertising spend is separate and platform eligibility is checked before launch.",
 creative:"The asset count, formats, production complexity, source files and review rounds determine the scope. Stock licences and third-party subscriptions are agreed separately.",
 mobile:"Platforms, screens, user roles, backend integrations and release requirements affect the quote. Store accounts, infrastructure and ongoing maintenance are agreed separately.",
 seo:"Site size, technical issues, content work, target locations and reporting needs determine the scope. Indexing, rankings and AI citations cannot be guaranteed."
 };
 const answers=[
 [`Can you plan affordable ${name.toLowerCase()} for a Delhi business?`,`Yes. Share your budget, audience and essential outcome so we can define a focused first phase. For ${name.toLowerCase()}, discuss ${focus} before adding optional work. ${service.price ? `The published ${service.price} is an indicative starting estimate, not a fixed quote. ` : ""}${costs[family] || costs.web}`],
 [`How do I choose the best agency for ${name.toLowerCase()} in Delhi NCR?`,`Compare relevant work, the proposed approach to ${focus}, who owns the accounts and files, what is excluded, and how progress will be reviewed. Ask for a written scope, delivery milestones and support terms. Dragon Media scopes the work around your business requirements; an agency's suitability depends on the project, not a universal best-agency claim.`],
 ];
 if(service.id==="chatgpt-ads") answers.push(
 ["Are ChatGPT ads and getting recommended in ChatGPT the same service?","No. ChatGPT Ads concerns eligible paid placements and campaign management. Organic AI visibility concerns accessible, useful website content and clear business information. Ad spend does not purchase recommendations in ChatGPT answers. We assess account, geography and category eligibility before scoping advertising; AI citations cannot be promised."],
 ["What should an affordable ChatGPT Ads brief include?","Share your offer, target audience and locations, landing page, desired enquiry or sale, available advertiser account access and test budget. The proposal separates campaign management, creative and tracking work from media spend. Start with measurable requirements rather than a guaranteed lead or sales target."]
 );
 return answers;
}
