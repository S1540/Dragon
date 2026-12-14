import { notFound } from "next/navigation";
import { findSpecialist } from "./catalog";
import { specialistDescription } from "./content";
import { pageMetadata } from "../site";

export function specialistMetadata(slug) {
  const service = findSpecialist(slug);
  if (!service) notFound();
  return pageMetadata(
    `${service.title} in Delhi NCR | Dragon Media`,
    specialistDescription(service),
    service.href,
  );
}
