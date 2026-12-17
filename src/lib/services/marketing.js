const profile = (audience, tools, scope, faq, related) => ({
  audience,
  tools,
  scope,
  faq,
  related,
});
export const marketingProfiles = {
 "amazon-ads": profile(
 "Amazon sellers planning advertising for eligible products.",
 ["Sponsored Products","Keyword targeting","Product targeting","Campaign reporting"],
 [["Product readiness","Review eligible listings, stock, imagery and product margins before allocating spend."],["Campaign setup","Agree product selection, keyword and product targeting, bids and daily budgets."],["Performance review","Review attributed sales, advertising cost and inventory before refining the campaign."]],
 ["Does the fee include Amazon advertising spend?","No. Media spend, seller fees and management are scoped separately. Available ad formats depend on marketplace and account eligibility."],
 ["marketplace-ads","meesho-ads","store-operations","measurement"]),
 "meesho-ads": profile(
 "Meesho suppliers reviewing catalogue promotion and account advertising access.",
 ["Supplier panel","Catalogue review","Budget planning","Performance review"],
 [["Account readiness","Check which advertising features are available in your supplier account."],["Catalogue selection","Prioritise eligible products with usable images, reliable stock and sustainable margins."],["Campaign review","Agree budgets and review available campaign reports with returns and product profitability."]],
 ["Can every Meesho catalogue be advertised?","Advertising depends on the features and eligibility available in the supplier panel. We check account access and catalogue readiness before committing to execution."],
 ["marketplace-ads","amazon-ads","store-operations","ad-creatives"]),
  "google-ads": profile(
    "Businesses reaching people actively searching for an offer, and brands planning video campaigns.",
    [
      "Search campaigns",
      "YouTube creative",
      "Landing pages",
      "Conversion measurement",
    ],
    [
      [
        "Campaign structure",
        "Group offers, keywords and locations into a focused plan with an agreed media budget.",
      ],
      [
        "Relevant destinations",
        "Match ads to useful landing pages, clear enquiries and suitable conversion events.",
      ],
      [
        "Review & improvement",
        "Review search terms, lead quality and spend before proposing the next changes.",
      ],
    ],
    [
      "Is the advertising budget included?",
      "Media spend is separate from management and creative fees unless the proposal explicitly says otherwise. We agree conversion goals and tracking before measuring campaign performance.",
    ],
    ["business-websites", "measurement", "ad-creatives", "content-seo"],
  ),
  "meta-ads": profile(
    "Brands introducing products and services through Facebook and Instagram.",
    [
      "Audience planning",
      "Creative variants",
      "Campaign testing",
      "Lead journeys",
    ],
    [
      [
        "Audience & offer",
        "Define the offer, target regions and audience hypotheses before building campaigns.",
      ],
      [
        "Creative testing",
        "Plan distinct visuals and copy variants with a realistic production and approval process.",
      ],
      [
        "Conversion review",
        "Connect landing pages or supported lead flows and review qualified outcomes alongside spend.",
      ],
    ],
    [
      "Can you guarantee a fixed number of leads?",
      "No. Results depend on the offer, audience, budget, competition and follow-up. We agree what a qualified lead means and use campaign evidence to guide changes.",
    ],
    ["ad-creatives", "video-generation", "measurement", "storefronts"],
  ),
  "chatgpt-ads": profile(
    "Businesses assessing whether an emerging ad channel fits their offer and eligible market.",
    [
      "Eligibility review",
      "Offer planning",
      "Landing pages",
      "Measurement scope",
    ],
    [
      [
        "Availability review",
        "Check current advertiser, location and category eligibility before planning placements.",
      ],
      [
        "Campaign readiness",
        "Prepare approved brand information, a clear offer and a useful destination page.",
      ],
      [
        "Measurement planning",
        "Agree supported reporting and budget limits before any campaign launch.",
      ],
    ],
    [
      "Do ads buy recommendations in AI answers?",
      "No. Paid advertising and organic AI answers are different. We do not promise answer placement or recommendations; platform availability and approvals are checked before scoping a campaign.",
    ],
    ["business-websites", "measurement", "geo", "ad-creatives"],
  ),
  "marketplace-ads": profile(
    "Eligible Flipkart sellers and marketplace brands with ready listings and stock.",
    [
      "Listing review",
      "Product advertising",
      "Catalogue planning",
      "Margin review",
    ],
    [
      [
        "Retail readiness",
        "Review product listings, imagery, stock and seller account advertising access.",
      ],
      [
        "Campaign selection",
        "Choose products around margins, available inventory and the agreed objective.",
      ],
      [
        "Sales review",
        "Review spend and attributed outcomes alongside returns and product profitability.",
      ],
    ],
    [
      "Can you advertise products before they are listed?",
      "Marketplace campaigns depend on eligible listings and seller account access. Listing readiness and platform approval are checked first; seller fees and ad spend are separate.",
    ],
    ["store-operations", "ad-creatives", "measurement", "storefronts"],
  ),
  "blinkit-ads": profile(
    "Eligible brands assessing advertising around their quick-commerce catalogue.",
    [
      "Catalogue readiness",
      "Location coverage",
      "Stock review",
      "Campaign scope",
    ],
    [
      [
        "Access & eligibility",
        "Review brand account access and available advertising options before committing to a plan.",
      ],
      [
        "Serviceable coverage",
        "Align product promotion with supported locations and available stock.",
      ],
      [
        "Commercial review",
        "Assess campaign outcomes with catalogue availability, pricing and business margins.",
      ],
    ],
    [
      "Can any business advertise on Blinkit?",
      "Availability depends on platform eligibility, listing status, account access and serviceable locations. We assess those conditions before proposing campaign execution.",
    ],
    ["marketplace-ads", "ad-creatives", "store-operations", "measurement"],
  ),
  measurement: profile(
    "Teams that need to understand which website and campaign actions are being recorded.",
    ["Analytics events", "Conversion tracking", "UTM conventions", "Reporting"],
    [
      [
        "Measurement plan",
        "Define enquiries, purchases and other meaningful events with clear naming and ownership.",
      ],
      [
        "Implementation checks",
        "Connect supported tools and verify events, consent behaviour and duplicate handling.",
      ],
      [
        "Useful reporting",
        "Explain source differences and build reporting around decisions your team can take.",
      ],
    ],
    [
      "Will every sale be attributable to one ad?",
      "Not always. Consent settings, cross-device journeys, platform models and missing data affect attribution. Reports should explain those limits rather than treat every number as exact.",
    ],
    ["apis", "google-ads", "meta-ads", "technical-seo"],
  ),
  "social-media": profile(
    "Businesses choosing what to publish, for whom and on which channels.",
    [
      "Content themes",
      "Editorial calendars",
      "Channel planning",
      "Approval workflows",
    ],
    [
      [
        "Audience direction",
        "Define customer questions, brand tone and useful reasons to follow the account.",
      ],
      [
        "Calendar planning",
        "Organise themes, formats and publishing frequency around available production resources.",
      ],
      [
        "Review rhythm",
        "Agree approvals, performance reviews and how the next content cycle is selected.",
      ],
    ],
    [
      "Does strategy include creating every post?",
      "Production volume, formats, filming, design and publishing are itemised separately so the calendar matches your actual resources.",
    ],
    ["social-publishing", "ad-creatives", "video-editing", "community"],
  ),
  "social-publishing": profile(
    "Teams maintaining an organised presence on Instagram, Facebook or LinkedIn.",
    ["Platform formats", "Captions", "Scheduling", "Account workflows"],
    [
      [
        "Platform adaptation",
        "Prepare captions and asset variants suited to the agreed channels.",
      ],
      [
        "Approval & scheduling",
        "Set a publishing calendar, review process and account permissions.",
      ],
      [
        "Reporting",
        "Review engagement and useful actions alongside the published content.",
      ],
    ],
    [
      "Is replying to messages included?",
      "Community responses, operating hours and escalation rules are separate scope items. Publishing does not automatically include round-the-clock inbox support.",
    ],
    ["social-media", "community", "ad-creatives", "video-editing"],
  ),
  community: profile(
    "Brands that need a consistent process for comments, customer enquiries and escalations.",
    [
      "Response guidance",
      "Inbox workflows",
      "Escalation rules",
      "Community reporting",
    ],
    [
      [
        "Response framework",
        "Agree tone, common answers and the information that requires a business decision.",
      ],
      [
        "Operational boundaries",
        "Define supported channels, response hours and who handles sensitive or complex cases.",
      ],
      [
        "Feedback loop",
        "Summarise recurring questions and route product or service issues to the right team.",
      ],
    ],
    [
      "Will you handle every customer issue directly?",
      "We agree response authority and escalation boundaries. Refunds, account changes and other business decisions remain with authorised people unless explicitly delegated.",
    ],
    ["social-publishing", "social-media", "automation", "measurement"],
  ),
};
