# Service pages

Every service uses a real `/services/...` URL. Menu links do not jump to a card on another page.

## Where to edit

- `routes.js`: public URL slugs for every specialist service.
- `development.js`: frontend, backend, APIs, databases, auth, WordPress, motion and deployment content.
- `commerce.js`: storefronts, Shopify, WooCommerce, checkout and store operations.
- `marketing.js`: paid ads, measurement and social media.
- `creative.js`: branding, design, video and automation.
- `mobile-seo.js`: app services, SEO, local search and GEO.
- `catalog.js`: assembles profiles with menu entries and contains the six target service areas.
- `content.js`: shared FAQ generation and unique service metadata descriptions.
- `../service-navigation.js`: category membership, menu order and parent-service delivery guidance.
- `../service-details.js`: the six complete service overview pages.

## Page structure

Every service has an explicit `src/app/services/<slug>/page.js` folder. These small generated pages select content from the shared catalog. This keeps unknown routes as real HTTP 404s with Next.js Cache Components enabled. The six existing overview routes stay at their established URLs.

`src/components/services/detail/SpecialistPage.jsx` renders the shared page structure. `ServiceScene` (curated local logos from `visuals.js`), `ServiceRegions`, and `ServiceRecommendations` are also used by the complete overview pages. `RelatedCarousel` supplies manual, accessible sliding suggestions. `ServiceExperience.css` styles these components.

`src/components/SiteFooter.jsx` is shared by the homepage and the services layout. Home navigation links use `/#...` so they work from every route.

## Adding a service

1. Add its ID and public slug to `routes.js`.
2. Add a menu item with the right parent category in `../service-navigation.js`, and place the ID in `serviceOrder` logically.
3. Add a profile in the appropriate content file: audience, tools, scope, a specific FAQ, and related service IDs.
4. `catalog.js` collects it automatically. The sitemap, service directory, structured catalog, `llms.txt` and `llms-full.txt` consume this same catalog. Run `node scripts/sync-service-routes.mjs` to create the explicit route folder.
5. Run `npm run build`, `npm run lint`, and `scripts/check-service-routes.cjs` against the running site using `CHECK_URL`.

City references describe service audiences, not physical offices. Do not add addresses, reviews or outcome guarantees without confirmed business information. Specialist prices are quoted by scope; they do not inherit an overview's starting estimate.


ServiceScopeList renders the open scope rows. ServiceJourney is reserved for delivery stages. ServiceQuickActions provides a movable section-navigation control. The enquiry form and confirmation live in src/components/enquiry; see integrations/google-sheets/README.md for the future Sheets connection.
