// Each profile supplies genuinely service-specific scope, tools and FAQs.
export const developmentProfiles = {
  frontend: {
    audience:
      "Teams with a design, an existing backend or a product idea that needs a polished customer-facing interface.",
    tools: ["React", "Next.js", "Responsive CSS", "Accessible UI"],
    scope: [
      [
        "Interface architecture",
        "Reusable layouts, navigation, forms and a component system that stays consistent as pages grow.",
      ],
      [
        "Responsive experiences",
        "Mobile-first layouts, touch targets, keyboard access and useful loading, empty and error states.",
      ],
      [
        "Motion & interaction",
        "Scroll reveals, hover feedback and page transitions with reduced-motion support.",
      ],
      [
        "Backend connection",
        "Integrate agreed APIs and session states; backend implementation is a separately scoped service.",
      ],
    ],
    faq: [
      "Does frontend development include the backend?",
      "Frontend covers what users see and interact with. We can connect existing APIs; a new backend, database or authentication system is planned and quoted separately.",
    ],
    related: ["backend", "apis", "authentication", "app-development"],
  },
  backend: {
    audience:
      "Businesses building account-based products, internal tools or connected services behind an existing interface.",
    tools: [
      "Node.js",
      "Server functions",
      "Background jobs",
      "Access controls",
    ],
    scope: [
      [
        "Business logic",
        "Translate order rules, approvals and user workflows into maintainable server-side modules.",
      ],
      [
        "Reliable processing",
        "Validate input, handle retries and background tasks, and return useful errors to the interface.",
      ],
      [
        "Data access",
        "Connect databases with explicit permissions, transactions and agreed retention rules.",
      ],
      [
        "Operational visibility",
        "Plan logs, configuration, monitoring and deployment handover before launch.",
      ],
    ],
    faq: [
      "Can you build a backend for my existing website?",
      "Yes. We first review the interface contracts, data model, hosting and current integrations, then plan a migration or new backend without assuming the frontend must be rebuilt.",
    ],
    related: ["frontend", "database", "apis", "authentication"],
  },
  apis: {
    audience:
      "Teams connecting websites, mobile apps, payments, CRMs or other business systems.",
    tools: ["REST APIs", "Webhooks", "API documentation", "Integration tests"],
    scope: [
      [
        "API contracts",
        "Define endpoints, request schemas, responses, pagination and error formats around real client needs.",
      ],
      [
        "Third-party integration",
        "Connect supported provider APIs with appropriate credentials and clearly scoped permissions.",
      ],
      [
        "Webhooks & retries",
        "Verify incoming events, prevent duplicate processing and define recovery for failed deliveries.",
      ],
      [
        "Documentation & testing",
        "Provide example requests and test critical paths, authentication failures and provider outages.",
      ],
    ],
    faq: [
      "Can every business tool be connected?",
      "Integration depends on the provider offering suitable APIs, account access and permissions. We review those constraints and any usage costs before promising a connection.",
    ],
    related: ["backend", "authentication", "database", "automation"],
  },
  database: {
    audience:
      "Products that need dependable storage for customers, orders, content or operational records.",
    tools: [
      "PostgreSQL",
      "Managed databases",
      "Data migrations",
      "Backup planning",
    ],
    scope: [
      [
        "Data modelling",
        "Design entities, relationships, indexes and validation around how your team reads and changes information.",
      ],
      [
        "Permissions & privacy",
        "Separate access by role and agree which sensitive records should be stored and for how long.",
      ],
      [
        "Migration & recovery",
        "Plan imports, backup procedures, restore checks and a rollback path for structural changes.",
      ],
      [
        "Query performance",
        "Review common queries, pagination and indexing using representative data volumes.",
      ],
    ],
    faq: [
      "Which database will you use?",
      "The choice depends on your data relationships, query patterns, hosting, team skills and expected scale. We agree the database after reviewing those needs rather than using one product for every project.",
    ],
    related: ["backend", "apis", "authentication", "web-apps"],
  },
  authentication: {
    audience:
      "Membership sites, customer portals, apps and internal tools with distinct user permissions.",
    tools: ["Managed auth", "OAuth", "Session management", "Role-based access"],
    scope: [
      [
        "Sign-in journeys",
        "Email sign-in, supported social providers, onboarding and account verification as agreed.",
      ],
      [
        "Account recovery",
        "Password reset, expired links, session expiry and sign-out states with understandable feedback.",
      ],
      [
        "Authorisation",
        "Enforce permissions on the server for customers, staff and administrators.",
      ],
      [
        "Account lifecycle",
        "Plan profile changes, account deletion, audit events and additional verification where required.",
      ],
    ],
    faq: [
      "Is hiding an admin button enough to protect an action?",
      "No. Sensitive actions need server-side permission checks. The interface can hide unavailable actions, but the backend must independently authorise each protected request.",
    ],
    related: ["frontend", "backend", "database", "app-integrations"],
  },
  "business-websites": {
    audience:
      "Service businesses and campaign teams that need clear messaging and a focused enquiry journey.",
    tools: ["Service pages", "Landing pages", "Forms", "Analytics events"],
    scope: [
      [
        "Page strategy",
        "Organise services, audience questions, proof and contact information into a useful page map.",
      ],
      [
        "Conversion journeys",
        "Build relevant landing pages with clear offers, accessible forms and meaningful next steps.",
      ],
      [
        "Search foundations",
        "Plan semantic headings, internal links, metadata and indexable service content.",
      ],
      [
        "Launch readiness",
        "Check devices, form delivery, redirects and event tracking before sharing the site.",
      ],
    ],
    faq: [
      "Can a landing page be separate from my main website?",
      "Yes. It can use a dedicated route or a separate site depending on your campaign, domain setup and tracking needs. We keep the message and enquiry journey consistent with your brand.",
    ],
    related: ["frontend", "google-ads", "meta-ads", "content-seo"],
  },
  "web-apps": {
    audience:
      "Teams building dashboards, SaaS products, booking tools or customer and staff portals.",
    tools: ["Dashboards", "User roles", "Data workflows", "Integrations"],
    scope: [
      [
        "Product planning",
        "Define core tasks, user roles and a first release before expanding the feature set.",
      ],
      [
        "Connected workflows",
        "Build interfaces, backend rules and data models together so user actions remain consistent.",
      ],
      [
        "Useful states",
        "Design search, filters, loading, validation, permissions and recovery paths.",
      ],
      [
        "Release & iteration",
        "Test representative workflows and hand over a prioritised backlog for future improvements.",
      ],
    ],
    faq: [
      "Can we launch an MVP first?",
      "Yes. We identify the smallest useful end-to-end workflow, agree the data and access model, and separate later features into a subsequent phase.",
    ],
    related: ["frontend", "backend", "database", "authentication"],
  },
  redesign: {
    audience:
      "Businesses whose existing website no longer fits their content, brand, mobile users or operations.",
    tools: [
      "Content audit",
      "URL mapping",
      "Responsive redesign",
      "Migration checks",
    ],
    scope: [
      [
        "Review the existing site",
        "Identify useful content, broken journeys, accessibility issues and performance bottlenecks.",
      ],
      [
        "Redesign with continuity",
        "Refresh layouts and navigation while preserving the information your audience still needs.",
      ],
      [
        "Migration planning",
        "Map URLs, redirects, media and forms before changing the live site.",
      ],
      [
        "Post-launch checks",
        "Verify critical pages, analytics, search access and enquiry delivery after the switch.",
      ],
    ],
    faq: [
      "Will redesigning change all my URLs?",
      "Not necessarily. We preserve useful URLs where possible and plan redirects for agreed changes. Migration checks reduce avoidable disruption but do not guarantee unchanged rankings.",
    ],
    related: ["frontend", "technical-seo", "wordpress", "hosting"],
  },
  wordpress: {
    audience:
      "Businesses and editorial teams that want to update their own pages and publishing content.",
    tools: ["WordPress", "Custom themes", "Content types", "Editor workflows"],
    scope: [
      [
        "Editable page systems",
        "Create reusable templates and content fields your team can understand.",
      ],
      [
        "Theme & plugin scope",
        "Choose or customise a theme and assess plugins against the required features and recurring costs.",
      ],
      [
        "Content migration",
        "Organise existing pages, media, categories and redirects during a rebuild.",
      ],
      [
        "Maintenance handover",
        "Explain editor access, backups, updates and the support responsibilities after launch.",
      ],
    ],
    faq: [
      "Will I be able to update content myself?",
      "We can provide editable templates and an agreed handover. Complex layout changes, new integrations and plugin maintenance may require separate development support.",
    ],
    related: ["woocommerce", "content-seo", "redesign", "hosting"],
  },
  "motion-websites": {
    audience:
      "Brands that want immersive product stories, memorable portfolios or interactive launch experiences.",
    tools: [
      "GSAP",
      "WebGL / Three.js",
      "Scroll storytelling",
      "Reduced motion",
    ],
    scope: [
      [
        "Motion direction",
        "Define what animation explains and how it supports the story before choosing effects.",
      ],
      [
        "Interactive scenes",
        "Use layered depth, product interactions or selected 3D scenes where they add useful context.",
      ],
      [
        "Mobile fallbacks",
        "Reduce scene complexity and provide readable static alternatives for low-power devices.",
      ],
      [
        "Performance & access",
        "Pause offscreen effects, honour motion preferences and test keyboard and touch journeys.",
      ],
    ],
    faq: [
      "Will every page need a heavy 3D scene?",
      "No. We combine lightweight CSS depth and purposeful animation with selected 3D scenes. Device testing and static fallbacks are part of the agreed experience.",
    ],
    related: ["frontend", "ui-ux", "motion-design", "hosting"],
  },
  hosting: {
    audience:
      "Teams preparing a launch or taking ownership of an existing website after delivery.",
    tools: ["Hosting setup", "Release pipelines", "Monitoring", "Backups"],
    scope: [
      [
        "Environment setup",
        "Configure agreed hosting, domains, certificates and separate preview and production settings.",
      ],
      [
        "Repeatable releases",
        "Set up deployment steps, configuration ownership and a rollback procedure.",
      ],
      [
        "Operational checks",
        "Plan uptime checks, log access, backup responsibilities and restore guidance.",
      ],
      [
        "Ongoing care",
        "Agree update frequency, support hours and which changes are included in maintenance.",
      ],
    ],
    faq: [
      "Are hosting bills included in development?",
      "Hosting, domains and third-party usage are itemised separately unless the proposal explicitly includes them. Accounts should stay under your business ownership.",
    ],
    related: ["backend", "database", "technical-seo", "redesign"],
  },
};
