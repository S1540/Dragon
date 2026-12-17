const profile = (audience, tools, scope, faq, related) => ({
  audience,
  tools,
  scope,
  faq,
  related,
});
export const creativeProfiles = {
  "brand-design": profile(
    "New brands and growing businesses seeking a consistent visual identity.",
    ["Logo systems", "Typography", "Colour direction", "Brand guidelines"],
    [
      [
        "Brand direction",
        "Align the visual approach with your audience, positioning and practical uses.",
      ],
      [
        "Identity system",
        "Create agreed logo variants, colours and type guidance across required formats.",
      ],
      [
        "Asset handover",
        "Organise source files, exports and usage notes for your team.",
      ],
    ],
    [
      "Does this include a complete website?",
      "Brand identity and website development are separate deliverables. We can plan them together, with clear asset ownership and implementation scope.",
    ],
    ["ui-ux", "frontend", "ad-creatives", "motion-design"],
  ),
  "ad-creatives": profile(
    "Campaign teams needing clear visuals for offers, product launches and social content.",
    ["Static ads", "Carousels", "Format variants", "Creative direction"],
    [
      [
        "Concept & message",
        "Build creative around the offer, audience and intended action.",
      ],
      [
        "Design variants",
        "Produce agreed layouts, sizes and copy variants for the selected channels.",
      ],
      [
        "Review & delivery",
        "Collect feedback and deliver approved exports with a clear asset list.",
      ],
    ],
    [
      "Are unlimited revisions included?",
      "Review rounds and the number of concepts and variants are agreed in the proposal. Additional directions or formats are scoped before production.",
    ],
    ["meta-ads", "google-ads", "video-generation", "brand-design"],
  ),
  "video-editing": profile(
    "Brands with existing footage that needs a clear story and platform-ready edit.",
    ["Reels", "Captions", "Sound editing", "Platform exports"],
    [
      [
        "Footage review",
        "Check supplied material, story direction, duration and usage permissions.",
      ],
      [
        "Editorial work",
        "Assemble cuts, captions, pacing and agreed sound or graphics.",
      ],
      [
        "Delivery formats",
        "Prepare approved aspect ratios, exports and review versions.",
      ],
    ],
    [
      "Does editing include filming?",
      "Filming, stock purchases, voiceover and original music are not automatically included. We scope those needs separately from editing supplied footage.",
    ],
    ["video-generation", "motion-design", "social-publishing", "ad-creatives"],
  ),
  "video-generation": profile(
    "Brands exploring concept-led promotional videos and short visual stories.",
    ["Storyboards", "Generated scenes", "Brand assets", "Video finishing"],
    [
      [
        "Concept development",
        "Agree message, script, scene references and the role of brand assets.",
      ],
      [
        "Scene generation",
        "Produce and review visual options against the agreed direction and platform constraints.",
      ],
      [
        "Finishing & exports",
        "Edit chosen scenes, add agreed captions or audio and prepare delivery formats.",
      ],
    ],
    [
      "Will generated footage perfectly reproduce every detail?",
      "Generated scenes can require iteration and manual finishing. Product accuracy, brand consistency, usage rights and acceptance criteria are reviewed before agreeing the deliverables.",
    ],
    ["video-editing", "motion-design", "meta-ads", "ad-creatives"],
  ),
  "motion-design": profile(
    "Teams explaining a product, process or service through animated visual storytelling.",
    [
      "Storyboards",
      "Animated graphics",
      "Explainer sequences",
      "Sound direction",
    ],
    [
      [
        "Story & structure",
        "Define the explanation, audience and sequence before animation begins.",
      ],
      [
        "Visual motion",
        "Animate approved typography, illustrations and transitions with consistent pacing.",
      ],
      [
        "Review & handover",
        "Agree duration, revision points, voiceover requirements and final formats.",
      ],
    ],
    [
      "Can you animate a website as well?",
      "Website interaction is a separate implementation service. We can coordinate motion direction with the frontend team so the final website remains responsive and accessible.",
    ],
    ["motion-websites", "video-editing", "brand-design", "ui-ux"],
  ),
  "ui-ux": profile(
    "Product teams improving navigation, onboarding and everyday digital tasks.",
    ["User journeys", "Wireframes", "Interface systems", "Prototypes"],
    [
      [
        "Journey mapping",
        "Identify user roles, goals, friction and essential paths through the product.",
      ],
      [
        "Interface design",
        "Develop responsive screens and reusable components with clear interaction states.",
      ],
      [
        "Developer handover",
        "Document behaviour, assets and edge cases for implementation.",
      ],
    ],
    [
      "Does a prototype include working backend features?",
      "A prototype demonstrates an experience. Production frontend, backend, authentication and data integrations are implemented as separately agreed development work.",
    ],
    ["frontend", "web-apps", "app-planning", "brand-design"],
  ),
  automation: profile(
    "Businesses reducing repetitive handoffs between forms, teams and software tools.",
    ["Workflow mapping", "API connections", "Approvals", "Error recovery"],
    [
      [
        "Workflow discovery",
        "Map triggers, information ownership, approvals and manual exceptions.",
      ],
      [
        "Connected actions",
        "Build supported integrations with appropriate access and validation.",
      ],
      [
        "Operational resilience",
        "Plan retries, logs, notifications and manual recovery for failures.",
      ],
    ],
    [
      "Can an automation make business decisions without review?",
      "Approval rules depend on the workflow. We identify actions that need human confirmation and document the permissions and recovery process before enabling them.",
    ],
    ["apis", "backend", "database", "measurement"],
  ),
};
