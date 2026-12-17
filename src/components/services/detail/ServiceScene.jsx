"use client";

import { useEffect, useRef } from "react";
import { serviceVisuals } from "@/lib/services/visuals";
import "./ServiceStage.css";

const clamp = value => Math.max(0, Math.min(1, value));
const ease = value => value * value * (3 - 2 * value);

// Alternate left and right, then fill each side from the centre outwards.
function destination(index, count, width, height) {
  const side = index % 2 ? 1 : -1;
  const slots = Math.floor((count + (side < 0 ? 1 : 0)) / 2);
  const slot = Math.floor(index / 2);
  const t = slots === 1 ? 0.5 : slot / (slots - 1);
  if (width < 560 && height > 175) {
    const spread = Math.min(height - 86, width * 1.04);
    return [side * (width / 2 - 46), (t - 0.5) * spread];
  }
  const span = Math.min(width / 2 - 48, Math.max(480, width * .41));
  const radius = Math.min(span * 0.46, Math.max(164, width * .13));
  return [side * (radius + (span - radius) * t), Math.cos(t * Math.PI * 2) * height * 0.14];
}

export default function ServiceScene({ title, serviceKey, children }) {
  const root = useRef(null);
  const [primary, ...tools] = serviceVisuals(serviceKey);
  useEffect(() => {
    const track = root.current;
    const stage = track.firstElementChild;
    const field = stage.querySelector(".dm-orbit");
    const mark = field.querySelector(".dm-origin");
    if (!mark) return;
    const nodes = [...field.querySelectorAll(".dm-satellite")];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const ids = serviceVisuals(serviceKey).map(logo => logo.id);
    const bag = ids[0] === "shopify";
    const webIntro = serviceKey === "web";
    const intro = stage.querySelector(".dm-web-intro");
    let frame, distance, targets, last, mainSize, iconSize, lift, engine;
    let disposed = false, visible = false, previousTime = 0, elapsed = 0;
    let position, lastFrame;
    const caption = (node, x, y, size, opacity) => {
      node.style.opacity = opacity;
      node.style.transform = `translate(${x}px,${y + size / 2 + 15}px)`;
    };
    function draw(now = performance.now()) {
      frame = 0;
      if (visible && engine && !reduce.matches && !document.hidden) schedule();
      const top = track.getBoundingClientRect().top;
      const target = reduce.matches || distance <= 0 ? 1 : clamp(-top / distance);
      // Interpolate wheel steps without intercepting native scrolling or anchor jumps.
      const dt = Math.min(80, now - (lastFrame ?? now));
      lastFrame = now;
      if (position === undefined || reduce.matches || !visible || -top > distance) {
        position = target;
      } else {
        position += (target - position) * (1 - Math.exp(-dt / 65));
        if (Math.abs(position - target) < .0005) position = target;
      }
      const p = position;
      const active = top > -distance - stage.offsetHeight * 0.75;
      if (track.dataset.active !== String(active)) track.dataset.active = String(active);
      if (!targets) return;
      if (last === p) {
        if (!reduce.matches && visible && now - previousTime >= 32) {
          elapsed += Math.min(0.08, (now - previousTime) / 1000);
          previousTime = now;
          engine?.render(p, elapsed);
        }
        return;
      }
      last = p;
      if (intro) {
        const pricing = p >= .59;
        if (intro.dataset.pricing !== String(pricing)) {
          intro.dataset.pricing = String(pricing);
          intro.firstElementChild.setAttribute("aria-hidden", String(pricing));
          intro.lastElementChild.setAttribute("aria-hidden", String(!pricing));
        }
      }
      const reveal = webIntro ? clamp((p - .33) / .65) : p;
      const spin = ease(clamp(reveal / 0.9));
      const turn = Math.sin(spin * Math.PI);
      const materialize = webIntro ? ease(clamp(reveal * 3.6)) : 1;
      const size = mainSize * (1 - spin * 0.35) * materialize;
      const angle = (bag ? -0.42 : -0.31) + spin * Math.PI * 2;
      const center = webIntro ? -10 : -10 - mainSize * .23 * (1-spin);
      engine?.place(0, 0, center, 0, size, 0.13 + 0.18 * turn, angle, -0.04 * turn);
      caption(mark, 0, center, size, materialize);
      nodes.forEach((node, i) => {
        const delay = 0.36 * i / Math.max(1, nodes.length - 1);
        const t = ease(clamp((reveal - 0.04 - delay) / 0.48));
        const [x, y] = targets[i];
        const arc = Math.sin(t * Math.PI);
        const direction = Math.sign(x);
        const rise = bag ? -lift * (1 - t) : 0;
        const px = x * t;
        const py = rise + y * t - arc * lift + center * (1-t) - 9*t;
        const scale = iconSize * Math.min(1, t * 2);
        engine?.place(i + 1, px, py, 72 * arc, scale * (1 + arc * 0.18),
          arc * 0.4, direction * (Math.PI * 1.45 * (1 - t) + 0.12), direction * arc * 0.26);
        caption(node, px, py, scale, clamp((t - 0.68) / 0.32));
      });
      engine?.render(p, reduce.matches ? 0 : elapsed);
    }
    function measure() {
      const { clientWidth: w, clientHeight: h } = field;
      if (!w || !h) return;
      distance = track.offsetHeight - stage.offsetHeight;
      mainSize = Math.min(h * 0.54, w * 0.35, Math.max(208, w * .165));
      iconSize = Math.min(h * 0.17, w * 0.11, Math.max(56, w * .046));
      if (webIntro && w < 560 && h > 175) {
        const rowSpacing = Math.min(h - 86, w * 1.04) / (Math.ceil(nodes.length / 2) - 1);
        iconSize = Math.min(iconSize, Math.max(16, rowSpacing - 19));
      }
      lift = Math.min(mainSize * 0.45, h * 0.2);
      targets = nodes.map((_, i) => destination(i, nodes.length, w, h));
      const fieldCenter = field.offsetTop + h / 2;
      engine?.resize(stage.clientWidth, webIntro ? stage.clientHeight : h + 160,
        webIntro ? fieldCenter - stage.clientHeight / 2 : 0, h);
      last = null;
      schedule();
    }
    function schedule() {
      if (!disposed && !frame) frame = requestAnimationFrame(draw);
    }
    import("./brandModels").then(({ mountModels }) => {
      if (disposed) return;
      engine = mountModels(stage.querySelector("canvas"), ids, () => {
        last = null;
        schedule();
      }, webIntro);
      measure();
    }).catch(() => {
      if (!disposed) field.dataset.fallback = "true";
    });
    const resize = new ResizeObserver(measure);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(stage);
    document.addEventListener("visibilitychange", schedule);
    resize.observe(field);
    resize.observe(track);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    reduce.addEventListener("change", measure);
    return () => {
      disposed = true;
      engine?.dispose();
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      reduce.removeEventListener("change", measure);
    };
  }, [serviceKey]);

  return (
    <div ref={root} className="service-experience-hero dm-track" data-active="true" data-service={serviceKey}>
      <div className="dm-stage">
        {children}
        {serviceKey === "web" && <canvas className="dm-full-sky" aria-hidden="true" />}
        <div className="dm-orbit" role="group" aria-label={`Tools for ${title}`}>
          {serviceKey !== "web" && <canvas aria-hidden="true" />}
          {primary && <figure className="dm-origin" data-brand={primary.id}>
            <figcaption>{primary.label}</figcaption>
          </figure>}
          {tools.map(tool => (
            <figure key={tool.id} className="dm-satellite">
              <figcaption>{tool.label}</figcaption>
            </figure>
          ))}
        </div>
        <a className="dm-scroll-cue" href="#specialisms">Explore services <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  );
}
