"use client";

export default function PlanRow({ initial, children }) {
  function keepHeadingVisible(event) {
    const row = event.currentTarget;
    if (row.open || !event.target.closest("summary")) return;
    // Scroll alongside the collapse using the final height of preceding summaries.
    requestAnimationFrame(() => {
      if (!row.isConnected || !row.open) return;
      const list = row.parentElement;
      const gap = parseFloat(getComputedStyle(list).rowGap);
      let top = list.getBoundingClientRect().top;
      for (const sibling of list.children) {
        if (sibling === row) break;
        const borders = sibling.offsetHeight - sibling.clientHeight;
        top += sibling.querySelector("summary").offsetHeight + borders + gap;
      }
      if (top < 105 || top > window.innerHeight * 0.4) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollBy({ top: top - 105, behavior: reduced ? "instant" : "smooth" });
      }
    });
  }

  return (
    <details className="dm-plan" data-reveal="up" name="service-package" open={initial} onClick={keepHeadingVisible}>
      {children}
    </details>
  );
}
