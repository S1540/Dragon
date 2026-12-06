"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrowserPreview from "./BrowserPreview";
import { services, pricingHeading, pricingNote } from "./data";
import Link from "next/link";
import s from "./styles";

gsap.registerPlugin(ScrollTrigger);
export default function Services({ onExplore }) {
  const root = useRef(null);
  const chapters = useRef(null);
  const previousHeight = useRef(0);
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    const sync = (event) => setPlaying(!event.detail?.paused);
    window.addEventListener("dragon:preview-toggle", sync);
    return () => window.removeEventListener("dragon:preview-toggle", sync);
  }, []);
  useLayoutEffect(() => {
    if (!expanded) return;
    const element = chapters.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ScrollTrigger.refresh();
      return;
    }
    const animation = gsap.fromTo(
      element,
      { height: previousHeight.current, overflow: "hidden" },
      {
        height: element.scrollHeight,
        duration: 0.85,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.set(element, { clearProps: "height,overflow" });
          ScrollTrigger.refresh();
        },
      },
    );
    return () => {
      animation.kill();
      gsap.set(element, { clearProps: "height,overflow" });
    };
  }, [expanded]);
  function loadMore() {
    previousHeight.current = chapters.current.getBoundingClientRect().height;
    setExpanded(true);
  }

  return (
    <section
      ref={root}
      id="services"
      className={s.services}
      aria-labelledby="services-title"
    >
      <div className={s.intro}>
        <div className={s.introGrid}>
          <h2 id="services-title">
            Digital services.
            <br />
            <em>Built around your business.</em>
          </h2>
          <p>Affordable digital services for small businesses and startups.
            Explore website development, online stores, mobile apps, SEO and
            marketing with transparent starting prices and a scope that fits your budget.</p>
        </div>
      </div>
      <div className={s.showcase}>
        <div className={s.chapterBar} aria-hidden="true" />
        <div ref={chapters} id="service-chapters" className={s.chapters}>
          {services
            .map((service, index) => (
              <article
                key={service.slug}
                id={`service-${service.slug}`}
                className={s.chapter}
                hidden={!expanded && index >= 2}
              >
                <div className={s.copy}>
                  <div className={s.number}>
                    <strong>{String(index + 1).padStart(2, "0")}</strong>
                    <span>/ 06</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p className={s.description}>{service.description}</p>
                  <ul>
                    {service.capabilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="dm-service-contactRow">
                    <div className="dm-service-price" aria-describedby={`pricing-note-${service.slug}`}>
                      <span>
                        {service.price
                          ? "Starting at"
                          : "Built to your requirements"}
                      </span>
                      <strong>
                        {service.price || "Custom quote"}
                      </strong>
                    </div>
                    <button
                      className={s.explore}
                      onClick={() => onExplore(service)}
                    >
                      Connect Team <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                  <p className="dm-service-priceNote" id={`pricing-note-${service.slug}`}>
                    <strong>{pricingHeading}</strong> {pricingNote}
                  </p>
                  <Link className="dm-service-detailLink" href={`/services/${service.pageSlug}`}>
                    Explore {service.label} services <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <div className={s.visual}>
                  {(index < 2 || expanded) && <BrowserPreview service={service} enabled={playing} />}
                </div>
              </article>
            ))}
        </div>
        <div className="dm-service-loadMoreWrap">
          <button
            type="button"
            className="dm-service-loadMore"
            aria-expanded={expanded}
            aria-controls="service-chapters"
            disabled={expanded}
            onClick={loadMore}
          >
            {expanded ? "All services loaded" : "Load more"}
            {!expanded && <span aria-hidden="true">&darr;</span>}
          </button>
        </div>
      </div>
    </section>
  );
}
