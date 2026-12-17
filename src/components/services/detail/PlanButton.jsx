"use client";

import { openEnquiry } from "@/lib/enquiry";

export default function PlanButton({ name, children }) {
  return (
    <button type="button" className="dm-plan-action" onClick={() => openEnquiry("", name)}>
      {children} <span aria-hidden="true">↗</span>
    </button>
  );
}
