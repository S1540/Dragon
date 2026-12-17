import { serviceSearchFAQs } from "./search-intent";
export function specialistFAQs(service) {
  return [
    service.faq,
    ...serviceSearchFAQs(service),
    [
      `What is included in ${service.title.toLowerCase()}?`,
      `${service.scope.map(([title]) => title).join(", ")} are available scope areas. The proposal confirms the selected deliverables, integrations, review rounds and handover.`,
    ],
    [
      "How is the project priced?",
      "We quote after reviewing your current setup, required deliverables, integrations and timeline. Development or production fees, third-party subscriptions and ongoing support are itemised separately.",
    ],
    [
      "Can you work with my existing team?",
      "Yes. Share your current files, systems, access responsibilities and preferred review process. We agree which work belongs to your team and which deliverables we own before starting.",
    ],
    [
      "Can you support a business in Delhi NCR?",
      "We discuss projects for businesses in Delhi, Noida, Gurugram, Greater Noida, Ghaziabad and Faridabad. Share the audience and locations you serve so the scope and content remain accurate.",
    ],
    [
      "What will I receive at handover?",
      `The handover covers the agreed ${service.title.toLowerCase()} deliverables, relevant files or access, and guidance for your team. Ongoing management, updates and additional features are separately scoped unless included in the proposal.`,
    ],
  ];
}
export function specialistDescription(service) {
  return `${service.title} for businesses in Delhi, Noida & Gurugram. ${service.tools.join(", ")}. Explore scope, delivery, FAQs and a tailored project plan with Dragon Media.`;
}
