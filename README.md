# Dragon Media

Next.js App Router website with a cinematic homepage, service catalog, dedicated specialist pages and a shared responsive footer.

## Run

- `npm install`
- `npm run dev`
- `npm run build`
- `npm start`

## Service pages

Six complete service overviews and 40 specialist pages use a shared design with scoped content, service-specific floating technology logos, six service-area cards, FAQs and related service suggestions. Menus and cards open direct routes.

See [the service editing guide](src/lib/services/README.md) for content files, ordering and adding a service. Metadata, sitemap, structured data, `llms.txt` and `llms-full.txt` share the service catalog. Run `node scripts/sync-service-routes.mjs` after adding a public route.

The homepage and service routes share `src/components/SiteFooter.jsx`. The project CTA opens the shared enquiry form. Server-side validation and the Apps Script connector live at `/api/enquiry`; setup is documented in [the integration guide](integrations/google-sheets/README.md). Without a connector, the form clearly reports that delivery is unavailable; it does not download or claim success. Confirmed submissions open the noindex `/thank-you` page with a Three.js confirmation scene.

## Validation

- `npm run lint`
- `npm run build`
- `node scripts/check-service-routes.cjs`: all service routes, metadata, schemas, sitemap and LLM coverage; representative responsive layouts, menu order, sliders, FAQs and motion. Set `CHECK_URL` to a running site; default is `http://localhost:3100`.
- `node scripts/check-seo-geo.cjs http://localhost:3100`: overview pricing, search crawler rules and social image.
- `node scripts/check-footer-motion.cjs`: homepage footer and reveal checks; reads `CHECK_URL` with default `http://localhost:3000`.

Browser checks use installed Chrome and write screenshots to `artifacts/`.

## Rendering

The homepage uses Three.js for the Earth and water effects. Service illustrations use local brand SVGs with lightweight floating motion. Delivery stages use a scroll-driven progress journey; service scope uses open rows. A draggable, keyboard-movable quick-actions control links to page sections. Animations respect reduced motion, and service scenes pause offscreen or in hidden tabs. Related suggestions use manual, keyboard-accessible horizontal scrolling.

## Earth assets

Optimised local derivatives originate from the Three.js planet textures:
- https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg
- https://threejs.org/examples/textures/planets/earth_specular_2048.jpg
