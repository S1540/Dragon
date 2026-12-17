"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const webStages = [
  ["Present your business", "A portfolio or company website introduces your work, services and team. For a Delhi NCR business, include the areas you actually serve and a clear route to enquiry.", "Business websites", "business-website-development"],
  ["Turn visits into enquiries", "Give each service or campaign a focused landing page. Pair the offer with relevant proof, a short enquiry form and a measurable conversion goal.", "Landing pages", "frontend-development"],
  ["Publish content people can find", "Organise guides and case studies around customer questions. Descriptive titles, clear authorship and links between related pages help readers and search systems understand your expertise.", "Content-managed websites", "wordpress-development"],
  ["Sell products online", "Connect your catalogue to stock, shipping and checkout. Product pages should answer practical questions about variants, availability, delivery and returns.", "E-commerce development", "ecommerce-development"],
  ["Give customers an account", "Bookings, memberships and learning platforms need sign-in, role-based access and a private view of each customer’s activity.", "Authentication development", "authentication-development"],
  ["Connect your operations", "For a marketplace, SaaS product or internal dashboard, map who can do what. Connect records, approvals and notifications through documented APIs.", "Custom web applications", "custom-web-app-development"],
];

export default function WebsiteTypes({ service, items = [] }) {
 const stages = !service || service.slug === 'web' ? webStages : items.map(item => [item.title,item.description,item.title,item.href.split('/').pop()]);

  const list = useRef(null);
  useEffect(() => {
    const root = list.current;
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.dataset.visible = "true";
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    root.dataset.enhanced = "true";
    for (const item of root.children) observer.observe(item);
    return () => { observer.disconnect(); delete root.dataset.enhanced; };
  }, []);
  return (
    <section className="service-guide-section dm-website-path" aria-labelledby="website-types-title">
      <div className="service-section-heading">
        <h2 id="website-types-title">{!service || service.slug === 'web' ? 'Which website fits your business?' : `Which ${service.label.toLowerCase()} approach fits your business?`}</h2>
        <p>Choose the approach that matches your audience, business goals and existing setup. Explore the relevant services below to understand their scope.</p>
      </div>
      <ol ref={list}>
        {stages.map(([heading, copy, label, slug], index) => (
          <li key={slug} style={{ "--step": index }}>
            <span className="dm-path-number">{String(index + 1).padStart(2, "0")}</span>
            <div><h3>{heading}</h3><p>{copy}</p><Link href={`/services/${slug}`}>{label} ↗</Link></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
