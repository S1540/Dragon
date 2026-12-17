import { serviceMenuGroups, serviceGuides } from "../service-navigation";
import { services } from "@/components/services/data";
import { developmentProfiles } from "./development";
import { commerceProfiles } from "./commerce";
import { marketingProfiles } from "./marketing";
import { creativeProfiles } from "./creative";
import { mobileSeoProfiles } from "./mobile-seo";

const profiles = {
  ...developmentProfiles,
  ...commerceProfiles,
  ...marketingProfiles,
  ...creativeProfiles,
  ...mobileSeoProfiles,
};
const entries = [
  ...new Map(
    serviceMenuGroups
      .flatMap((group) => group.items)
      .filter((item) => profiles[item.id])
      .map((item) => [item.id, item]),
  ).values(),
];
export const specialistServices = entries.map((item) => {
  const parent = services.find(
    (service) => `/services/${service.pageSlug}` === item.parent,
  );
  return {
    ...item,
    ...profiles[item.id],
    slug: item.href.split("/").pop(),
    parent,
    guide: serviceGuides[parent.slug],
  };
});
export const findSpecialist = (slug) =>
  specialistServices.find((service) => service.slug === slug);
export const findSpecialistById = (id) =>
  specialistServices.find((service) => service.id === id);
export const regions = [
  {
    name: "Delhi",
    audience: "Service businesses & local brands",
    focus:
      "Clear service information, local enquiry journeys and mobile-first experiences.",
  },
  {
    name: "Noida",
    audience: "Startups & product teams",
    focus:
      "Focused releases, connected tools and room to expand as your product develops.",
  },
  {
    name: "Gurugram",
    audience: "B2B teams & growing companies",
    focus:
      "Professional customer journeys, useful measurement and clear operational handover.",
  },
  {
    name: "Greater Noida",
    audience: "Retailers & education businesses",
    focus:
      "Accessible information, organised catalogues and simple next steps for customers.",
  },
  {
    name: "Ghaziabad",
    audience: "Local services & independent businesses",
    focus:
      "Practical scope, clear messaging and enquiries that reach the right person.",
  },
  {
    name: "Faridabad",
    audience: "Manufacturers & business suppliers",
    focus:
      "Structured product information, business enquiries and connected internal workflows.",
  },
];
