const profile = (audience, tools, scope, faq, related) => ({
  audience,
  tools,
  scope,
  faq,
  related,
});
export const mobileSeoProfiles = {
  "app-planning": profile(
    "Founders and teams defining a practical first mobile release.",
    ["MVP scope", "Screen flows", "Prioritisation", "Release planning"],
    [
      [
        "Core journey",
        "Identify the one useful task the first release must complete.",
      ],
      [
        "Feature boundaries",
        "Separate essential screens, integrations and user roles from later ideas.",
      ],
      [
        "Implementation plan",
        "Document dependencies, review milestones and device requirements.",
      ],
    ],
    [
      "Can planning happen before development?",
      "Yes. A focused planning phase can establish scope and feasibility before committing to a full build.",
    ],
    ["ui-ux", "app-development", "backend", "authentication"],
  ),
  "app-development": profile(
    "Businesses launching Android and iOS experiences for customers or staff.",
    [
      "React Native & Expo",
      "Responsive screens",
      "Render backends",
      "Platform testing",
    ],
    [
      [
        "Shared application",
        "Build agreed screens and navigation with React Native and reusable components. Expo-based tooling can support development and builds where it fits the device features and release plan.",
      ],
      [
        "Platform behaviour",
        "Address permissions, device features and platform-specific interaction needs.",
      ],
      [
        "Connected release",
        "Connect the app to its APIs and test important journeys on selected devices. A Render-hosted backend, environment setup and release responsibilities can be included in the agreed architecture.",
      ],
    ],
    [
      "Does a shared codebase remove all platform-specific work?",
      "No. Permissions, payments, notifications and store requirements can differ between platforms. We include platform checks in the agreed scope.",
    ],
    ["app-integrations", "backend", "authentication", "app-release"],
  ),
  "app-integrations": profile(
    "Apps that need accounts, backend data, notifications or payment workflows.",
    ["API clients", "Expo notifications", "Render hosting", "Payment flows"],
    [
      [
        "Data & sessions",
        "Connect APIs, manage session expiry and handle loading and connectivity errors.",
      ],
      [
        "Device services",
        "Integrate agreed notification and platform capabilities with clear permissions.",
      ],
      [
        "Workflow testing",
        "Check interrupted requests, duplicate actions and failed payment or sign-in paths.",
      ],
    ],
    [
      "Can you connect an existing backend?",
      "Yes, after reviewing API documentation, authentication, environments and supported workflows. Missing server capabilities are scoped separately.",
    ],
    ["apis", "authentication", "backend", "checkout"],
  ),
  "app-release": profile(
    "Teams preparing app builds for testing and store submission.",
    ["Device testing", "Release builds", "Store assets", "Handover"],
    [
      [
        "Test coverage",
        "Agree devices and critical user journeys, then record and prioritise issues.",
      ],
      [
        "Submission preparation",
        "Prepare build settings and the agreed store screenshots, descriptions and account access.",
      ],
      [
        "Release support",
        "Support submission steps and explain monitoring and future update responsibilities.",
      ],
    ],
    [
      "Can you guarantee app store approval?",
      "No. Apple and Google control review decisions. We prepare the agreed submission materials and address in-scope issues identified during review.",
    ],
    ["app-development", "app-integrations", "ui-ux", "hosting"],
  ),
  "technical-seo": profile(
    "Website teams resolving discovery, indexing and technical quality issues.",
    ["Crawl review", "Indexability", "Structured data", "Performance checks"],
    [
      [
        "Technical discovery",
        "Review status codes, internal links, canonical URLs and crawler access.",
      ],
      [
        "Prioritised fixes",
        "Address agreed template, sitemap, rendering and performance issues.",
      ],
      [
        "Verification",
        "Check implemented changes and document what still requires content or platform work.",
      ],
    ],
    [
      "Will fixing technical issues guarantee rankings?",
      "No. Technical work helps search systems access and understand pages. Rankings also depend on content, relevance, competition and platform decisions.",
    ],
    ["frontend", "hosting", "content-seo", "redesign"],
  ),
  "content-seo": profile(
    "Businesses making service and product pages more useful for relevant searches.",
    ["Search intent", "Page structure", "Internal links", "Content briefs"],
    [
      [
        "Intent & scope",
        "Map customer questions to the right pages rather than repeating the same keywords everywhere.",
      ],
      [
        "Page improvements",
        "Refine titles, headings, explanations and useful internal links.",
      ],
      [
        "Content planning",
        "Identify gaps and prepare briefs based on actual services and available evidence.",
      ],
    ],
    [
      "Should every city get an identical page?",
      "No. Location content should provide useful, accurate information for that audience. We avoid creating repetitive pages that only swap a city name.",
    ],
    ["local-seo", "technical-seo", "geo", "business-websites"],
  ),
  "local-seo": profile(
    "Businesses targeting enquiries from locations they actually serve.",
    [
      "Service-area content",
      "Business information",
      "Local intent",
      "Profile consistency",
    ],
    [
      [
        "Location strategy",
        "Define genuine service areas and the questions local customers need answered.",
      ],
      [
        "Information consistency",
        "Review contact details, business information and relevant profile access.",
      ],
      [
        "Useful local pages",
        "Build accurate service-area content and connect it to enquiry journeys.",
      ],
    ],
    [
      "Do you need an office in every target city?",
      "Service-area targeting does not mean claiming a physical office. We use accurate coverage information and avoid inventing locations, addresses or customer proof.",
    ],
    ["content-seo", "google-ads", "technical-seo", "business-websites"],
  ),
  geo: profile(
    "Businesses making their expertise and service information easier to interpret in AI-assisted search.",
    [
      "Clear answers",
      "Entity consistency",
      "Source structure",
      "Accessible content",
    ],
    [
      [
        "Content clarity",
        "Explain services, limits, process and frequently asked questions in useful language.",
      ],
      [
        "Technical accessibility",
        "Review crawlable pages, structured data and connections between related topics.",
      ],
      [
        "Evidence & review",
        "Keep claims accurate and update reference material as the business changes.",
      ],
    ],
    [
      "Can GEO guarantee citations in ChatGPT?",
      "No. AI systems choose their own sources and answers. The work improves clarity and accessibility; it does not buy or guarantee organic citations.",
    ],
    ["content-seo", "technical-seo", "local-seo", "brand-design"],
  ),
};
