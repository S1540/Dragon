import { serviceHref } from "./services/routes";
const web = "/services/website-development";
const marketing = "/services/digital-marketing";
const creative = "/services/creative-business-automation";
const commerce = "/services/ecommerce-development";
const mobile = "/services/mobile-app-development";
const seo = "/services/seo-geo-services";
const item = (id, title, description, path) => ({
  id,
  title,
  description,
  parent: path,
  href: serviceHref(id),
});
export const serviceGroups = [
  {
    title: "Website development",
    href: web,
    description: "From your first website to a connected product.",
    items: [
      {
        id: "website-overview",
        title: "Website Development · Complete service",
        description:
          "The full journey: frontend, backend, databases, accounts, integrations and launch.",
        href: web,
        parent: web,
      },
      item(
        "apis",
        "API development & integrations",
        "Connect websites, apps and business tools with documented APIs, validation, webhooks and clear failure handling.",
        web,
      ),
      item(
        "database",
        "Database design & development",
        "Model your data, permissions, migrations, search and backups around the information your product needs.",
        web,
      ),
      item(
        "authentication",
        "Authentication & user accounts",
        "Sign-in, account recovery, roles and permissions designed around your users and business.",
        web,
      ),
      item(
        "wordpress",
        "WordPress development",
        "Editable business websites, content models, themes and scoped plugin integrations.",
        web,
      ),
      item(
        "motion-websites",
        "Animated & 3D websites",
        "Purposeful scroll animation, interactive product storytelling and lightweight 3D with accessible fallbacks.",
        web,
      ),
      item(
        "hosting",
        "Deployment & maintenance",
        "Hosting, domains, release pipelines, monitoring and ongoing updates with clear ownership.",
        web,
      ),
      item(
        "frontend",
        "Frontend development",
        "Responsive interfaces, accessible navigation and clear journeys built around the actions your visitors need to take.",
        web,
      ),
      item(
        "backend",
        "Backend development",
        "Accounts, permissions, databases and integrations that connect your interface to the business behind it.",
        web,
      ),
      item(
        "business-websites",
        "Business websites & landing pages",
        "Service pages, campaign landing pages and enquiry forms with a clear message and measurable next step.",
        web,
      ),
      item(
        "web-apps",
        "Custom web apps",
        "Dashboards, portals and internal tools. Define roles and workflows before committing to a full feature list.",
        web,
      ),
      item(
        "redesign",
        "Website redesign & maintenance",
        "Review existing content, speed and usability; agree the migration and ongoing support scope before replacing the site.",
        web,
      ),
      item(
        "storefronts",
        "E-commerce & Shopify",
        "Product discovery, catalogues and checkout connected to your store operations.",
        commerce,
      ),
    ],
  },
  {
    title: "Performance marketing",
    href: marketing,
    description: "Choose channels around your goal, not a long platform list.",
    items: [
      item(
        "meta-ads",
        "Meta Ads · Instagram & Facebook",
        "Campaign planning across Instagram and Facebook, with audience, placement and creative tests matched to your goal.",
        marketing,
      ),
      item(
        "google-ads",
        "Google & YouTube Ads",
        "Search and video campaign planning with a relevant landing page, conversion tracking and an agreed media budget.",
        marketing,
      ),
      item(
        "chatgpt-ads",
        "ChatGPT Ads",
        "Assess advertiser, country and category eligibility before planning a campaign. Paid placements do not buy recommendations in ChatGPT answers.",
        marketing,
      ),
      item(
        "marketplace-ads",
        "Flipkart & marketplace ads",
        "Plan product advertising around eligible listings, stock, margins and seller account access. Platform approval and fees are separate.",
        marketing,
      ),
      item("amazon-ads", "Amazon Ads", "Plan Sponsored Products around eligible listings, keyword and product targeting, inventory and campaign budgets. Review advertising spend alongside product margins.", marketing),
      item("meesho-ads", "Meesho Ads", "Review supplier-panel advertising access, catalogue quality, stock and product margins before planning eligible promotions. Media spend and platform charges are separate.", marketing),
      item(
        "blinkit-ads",
        "Blinkit & quick-commerce ads",
        "For eligible listed brands: review catalogue readiness, serviceable locations, stock and advertising access before planning placements.",
        marketing,
      ),
      item(
        "measurement",
        "Tracking & campaign optimisation",
        "Agree what counts as a lead or sale, check tracking, and review spend, conversion quality and next tests together.",
        marketing,
      ),
    ],
  },
  {
    title: "Social media",
    href: serviceHref("social-media"),
    description: "A consistent presence with a clear reason to follow.",
    items: [
      item(
        "social-media",
        "Social strategy & content calendars",
        "Choose content themes, channels and a realistic publishing rhythm that supports your audience and business goals.",
        marketing,
      ),
      item(
        "social-publishing",
        "Instagram, Facebook & LinkedIn",
        "Plan platform-specific captions, publishing and approval workflows. Agree channels, post volume and community response hours in advance.",
        marketing,
      ),
      item(
        "community",
        "Community & reporting",
        "Define how comments, enquiries and escalations are handled, then review engagement and useful business actions rather than follower count alone.",
        marketing,
      ),
    ],
  },
  {
    title: "Creatives & videos",
    href: creative,
    description: "Make your message clear, recognisable and ready to publish.",
    items: [
      item(
        "brand-design",
        "Brand identity & graphic design",
        "Logo systems, visual direction and campaign graphics with an agreed asset list and revision process.",
        creative,
      ),
      item(
        "ad-creatives",
        "Ad creatives & social posts",
        "Static ads, carousels and platform variants built around the offer, audience and intended action.",
        creative,
      ),
      item(
        "video-editing",
        "Reels & video editing",
        "Edit supplied footage into short-form stories with captions and platform-ready exports. Confirm footage, music rights and whether filming is required.",
        creative,
      ),
      item(
        "video-generation",
        "Video generation",
        "Create short promotional videos from an agreed concept, script and brand assets. Plan scenes, review generated footage and prepare edits for your website or ad campaign, with duration, usage rights and deliverables agreed upfront.",
        creative,
      ),
      item(
        "motion-design",
        "Motion graphics & explainers",
        "Turn a product or idea into a storyboard and animated sequence; agree duration, voiceover and production scope first.",
        creative,
      ),
      item(
        "ui-ux",
        "UI/UX & product design",
        "User journeys, wireframes and interface designs that make essential tasks easier to understand and complete.",
        creative,
      ),
    ],
  },
];
export const extraServices = [
  { title: "E-commerce", href: commerce },
  { title: "Mobile apps", href: mobile },
  { title: "SEO & GEO", href: seo },
  { title: "Business automation", href: serviceHref("automation") },
];
const extra = {
  commerce: [
    item(
      "shopify",
      "Shopify development",
      "Hosted stores, custom themes, catalogue setup and app integrations built around your retail workflow.",
      commerce,
    ),
    item(
      "woocommerce",
      "WooCommerce development",
      "WordPress commerce with product variations, checkout, payment providers and manageable store operations.",
      commerce,
    ),
    item(
      "storefronts",
      "Storefront & catalogue",
      "Choose Shopify, WooCommerce or a custom store around your catalogue, team and recurring platform costs.",
      commerce,
    ),
    item(
      "checkout",
      "Payments & checkout",
      "Connect suitable payment and delivery providers, then test checkout, failed payments and order confirmation flows.",
      commerce,
    ),
    item(
      "store-operations",
      "Inventory & store operations",
      "Scope product migration, variants, inventory connections and the day-to-day order workflow.",
      commerce,
    ),
  ],
  mobile: [
    item(
      "app-planning",
      "MVP & app experience",
      "Map the core task, user roles and essential screens before expanding the first release.",
      mobile,
    ),
    item(
      "app-development",
      "Android & iOS development",
      "Shared React Native development with platform-specific testing for the devices and features in your agreed scope.",
      mobile,
    ),
    item(
      "app-integrations",
      "Backend, notifications & payments",
      "Plan authentication, API connections, notifications and payment flows together with the app.",
      mobile,
    ),
    item(
      "app-release",
      "Testing & release support",
      "Agree test devices, store assets, developer account responsibilities and the submission scope. Store approval remains with Apple and Google.",
      mobile,
    ),
  ],
  seo: [
    item(
      "technical-seo",
      "Technical SEO",
      "Audit crawling, indexing, page structure and performance; prioritise issues that stop useful pages being discovered.",
      seo,
    ),
    item(
      "content-seo",
      "On-page & content SEO",
      "Match pages to real questions, improve headings and internal links, and make service information specific and useful.",
      seo,
    ),
    item(
      "local-seo",
      "Local search",
      "Review business information, relevant location pages and profile consistency for the areas you actually serve.",
      seo,
    ),
    item(
      "geo",
      "GEO & AI search readiness",
      "Improve accessible, accurate and well-supported content. Search rankings and AI citations cannot be guaranteed.",
      seo,
    ),
  ],
  creative: [
    item(
      "automation",
      "Business automation & integrations",
      "Map repetitive tasks, approvals and failure cases before connecting tools. Include testing, access ownership and a recovery plan.",
      creative,
    ),
  ],
};
export function serviceBreakdown(slug, pageSlug) {
  const path = `/services/${pageSlug}`;
  const items = [
    ...serviceGroups
      .flatMap((group) => group.items)
      .filter((entry) => entry.parent === path && entry.href !== path),
    ...(extra[slug] || []),
  ];
  return [...new Map(items.map((entry) => [entry.id, entry])).values()].sort(
    byServiceOrder,
  );
}
export const serviceGuides = {
  web: {
    outcome: "A website that makes your next customer action obvious.",
    deliverables: [
      "Approved page map and key user journeys",
      "Responsive page designs and agreed functionality",
      "Launch checks, access handover and editing guidance",
    ],
    prepare: [
      "Your services, audience and main enquiry goal",
      "Logo, content, reference sites and existing domain access",
      "Must-have features, launch priorities and budget",
    ],
    measure:
      "Review enquiry quality, form completion, mobile usability and key page performance after launch.",
    related: ["commerce", "seo", "marketing"],
  },
  commerce: {
    outcome: "A store your customers can shop and your team can run.",
    deliverables: [
      "Agreed store structure, catalogue and product templates",
      "Configured checkout and scoped operational integrations",
      "Test orders and store management handover",
    ],
    prepare: [
      "Product data, photos, variants and delivery regions",
      "Platform access and payment-provider requirements",
      "Shipping, returns and tax information approved by your business",
    ],
    measure:
      "Review checkout completion, abandoned journeys and order-processing issues alongside your product margins.",
    related: ["web", "marketing", "creative"],
  },
  mobile: {
    outcome: "A focused first release built around one useful user journey.",
    deliverables: [
      "Prioritised release plan and approved screen flows",
      "App builds with the agreed backend connections",
      "Testing notes, release checklist and handover",
    ],
    prepare: [
      "The main problem, user roles and essential features",
      "Existing APIs, brand assets and sample content",
      "Target devices and developer account ownership",
    ],
    measure:
      "Review activation, completion of the core task, crash reports and user feedback before adding more features.",
    related: ["web", "creative", "seo"],
  },
  marketing: {
    outcome: "A clear plan for your budget, your message and your next test.",
    deliverables: [
      "Channel plan and agreed campaign structure",
      "Scoped creative, landing-page and tracking requirements",
      "Reporting with spend, outcomes, observations and next actions",
    ],
    prepare: [
      "Your offer, target locations, margins and lead-handling process",
      "Ad account access, existing data and landing pages",
      "Separate media budget and a definition of a qualified conversion",
    ],
    measure:
      "Review qualified leads or sales, cost per result and revenue where tracking supports it. No fixed ROAS or lead volume is promised.",
    related: ["web", "commerce", "creative"],
  },
  seo: {
    outcome: "Make the right pages easier to find and easier to understand.",
    deliverables: [
      "Prioritised technical and content findings",
      "Agreed on-page improvements and implementation scope",
      "Baseline reporting and a plan for subsequent review",
    ],
    prepare: [
      "Website access and Search Console or analytics access if available",
      "Priority services, locations and customer questions",
      "Existing content and any recent site migration history",
    ],
    measure:
      "Compare index coverage, relevant search impressions, organic visits and enquiries over time. Rankings fluctuate and results are not instant.",
    related: ["web", "marketing", "creative"],
  },
  creative: {
    outcome: "Useful assets with a clear brief and a practical handover.",
    deliverables: [
      "Approved creative direction or workflow map",
      "Agreed designs, video exports or tested automations",
      "Final asset list, usage notes and handover documentation",
    ],
    prepare: [
      "Audience, message, channels and reference examples",
      "Brand files, source footage and usage permissions",
      "Required formats, approvers and connected tools where relevant",
    ],
    measure:
      "Review clarity, consistency and whether assets support the intended action; for automation, track errors and time saved.",
    related: ["marketing", "web", "commerce"],
  },
};

// Every specialism opens its own page; parent services remain complete overviews.
const serviceOrder = [
  "website-overview",
  "frontend",
  "backend",
  "apis",
  "database",
  "authentication",
  "business-websites",
  "web-apps",
  "wordpress",
  "motion-websites",
  "redesign",
  "hosting",
  "shopify",
  "woocommerce",
  "storefronts",
  "checkout",
  "store-operations",
  "app-planning",
  "app-development",
  "app-integrations",
  "app-release",
  "google-ads",
  "meta-ads",
  "marketplace-ads",
  "amazon-ads",
  "meesho-ads",
  "blinkit-ads",
  "chatgpt-ads",
  "measurement",
  "social-media",
  "social-publishing",
  "community",
  "brand-design",
  "ui-ux",
  "ad-creatives",
  "video-generation",
  "video-editing",
  "motion-design",
  "automation",
  "technical-seo",
  "content-seo",
  "local-seo",
  "geo",
];
function byServiceOrder(a, b) {
  return serviceOrder.indexOf(a.id) - serviceOrder.indexOf(b.id);
}
serviceGroups.forEach((group) => group.items.sort(byServiceOrder));
export const serviceMenuGroups = [
  ...serviceGroups.map((group) =>
    group.title === "Creatives & videos"
      ? { ...group, items: [...group.items, ...extra.creative] }
      : group,
  ),
  { title: "E-commerce", href: commerce, items: extra.commerce },
  { title: "Mobile apps", href: mobile, items: extra.mobile },
  { title: "SEO & GEO", href: seo, items: extra.seo },
]
  .map((group) => ({ ...group, items: [...group.items].sort(byServiceOrder) }))
  .sort(
    (a, b) =>
      [
        "Website development",
        "E-commerce",
        "Mobile apps",
        "Performance marketing",
        "Social media",
        "SEO & GEO",
        "Creatives & videos",
      ].indexOf(a.title) -
      [
        "Website development",
        "E-commerce",
        "Mobile apps",
        "Performance marketing",
        "Social media",
        "SEO & GEO",
        "Creatives & videos",
      ].indexOf(b.title),
  );
