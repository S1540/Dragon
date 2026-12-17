export const commerceProfiles = {
  storefronts: {
    audience:
      "Retail brands planning product discovery and an online buying journey.",
    tools: [
      "Product catalogue",
      "Collections",
      "Search & filters",
      "Mobile shopping",
    ],
    scope: [
      [
        "Catalogue structure",
        "Organise categories, variants, images and product information so customers can compare confidently.",
      ],
      [
        "Product discovery",
        "Scope navigation, search, filters and collection pages around your actual catalogue.",
      ],
      [
        "Buying journey",
        "Connect product selection, cart and checkout with clear stock and delivery states.",
      ],
    ],
    faq: [
      "Is storefront development the same as a complete store?",
      "The storefront is the customer-facing shopping experience. Payment setup, inventory connections, migration and operational workflows are agreed alongside it or scoped separately.",
    ],
    related: ["shopify", "woocommerce", "checkout", "store-operations"],
  },
  shopify: {
    audience:
      "Retailers who want a hosted commerce platform with manageable day-to-day operations.",
    tools: [
      "Shopify",
      "Liquid templates",
      "JavaScript",
      "Headless storefronts",
    ],
    scope: [
      [
        "Theme development",
        "Configure or customise responsive templates and reusable sections to match your brand.",
      ],
      [
        "Custom code & headless storefronts",
        "Build Liquid sections and JavaScript interactions, or scope a React / Next.js storefront connected through Shopify APIs when a headless setup fits your content, team and budget.",
      ],
      [
        "Catalogue & collections",
        "Set up products, variants, collections and the agreed migration from an existing catalogue.",
      ],
      [
        "Apps & operations",
        "Evaluate apps for shipping, reviews, subscriptions or inventory against recurring costs.",
      ],
      [
        "Launch handover",
        "Test shopping flows and explain product editing, order management and account ownership.",
      ],
    ],
    faq: [
      "Are Shopify fees included?",
      "Platform subscriptions, paid themes, apps and transaction fees are separate from development unless explicitly itemised in your proposal. Checkout customisation depends on your plan and platform capabilities.",
    ],
    related: ["storefronts", "checkout", "store-operations", "meta-ads"],
  },
  woocommerce: {
    audience:
      "WordPress businesses that need an editable online store and control over their hosting.",
    tools: [
      "WordPress",
      "WooCommerce",
      "Product variations",
      "Payment plugins",
    ],
    scope: [
      [
        "Store foundation",
        "Configure WooCommerce, catalogue templates and a theme that fits the shopping journey.",
      ],
      [
        "Products & checkout",
        "Build product variations, cart states, checkout fields and suitable payment integrations.",
      ],
      [
        "Operational setup",
        "Agree shipping zones, stock handling and business-approved tax and returns information.",
      ],
      [
        "Updates & reliability",
        "Review plugin compatibility, staging, backups and the ongoing maintenance plan.",
      ],
    ],
    faq: [
      "How is WooCommerce different from Shopify?",
      "WooCommerce runs on WordPress with hosting and plugin maintenance under your control. Shopify is hosted with platform subscriptions. The decision depends on your editorial needs, integrations and operational preferences.",
    ],
    related: ["wordpress", "checkout", "store-operations", "hosting"],
  },
  checkout: {
    audience:
      "Stores and paid products that need a clear, testable payment journey.",
    tools: ["Payment providers", "Webhooks", "Order states", "Sandbox testing"],
    scope: [
      [
        "Provider setup",
        "Review supported currencies, business eligibility and account requirements before integration.",
      ],
      [
        "Payment lifecycle",
        "Handle initiation, verified confirmation, failure, cancellation and duplicate events.",
      ],
      [
        "Order reconciliation",
        "Keep payment and order records consistent through webhook processing and support tooling.",
      ],
      [
        "Test transactions",
        "Exercise successful and failed payments in a sandbox before the agreed live checks.",
      ],
    ],
    faq: [
      "Do you store customer card numbers?",
      "We favour supported provider-hosted or tokenised payment flows. Handling raw card data is not assumed and would require a separately assessed security and compliance scope.",
    ],
    related: ["apis", "backend", "shopify", "woocommerce"],
  },
  "store-operations": {
    audience:
      "Growing retailers connecting inventory, fulfilment and product information across tools.",
    tools: [
      "Inventory sync",
      "Order workflows",
      "Catalogue migration",
      "Operational APIs",
    ],
    scope: [
      [
        "Data mapping",
        "Match SKUs, variants, stock locations and product identifiers between systems.",
      ],
      [
        "Order workflows",
        "Plan fulfilment statuses, notification triggers and manual exception handling.",
      ],
      [
        "Sync reliability",
        "Define update timing, conflict rules, retry handling and a way to inspect failed syncs.",
      ],
    ],
    faq: [
      "Can inventory sync be real time?",
      "The achievable timing depends on provider APIs, webhooks and usage limits. We agree update frequency and conflict behaviour before implementation.",
    ],
    related: ["apis", "database", "automation", "checkout"],
  },
};
