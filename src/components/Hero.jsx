"use client";
import dynamic from "next/dynamic";
import ServiceHeader from "./services/ServiceHeader";
import { useEffect, useRef, useState } from "react";
import Services from "./services/Services";
import Strengths from "./strengths/Strengths";
import OurWork from "./work/OurWork";
import HomeClosing from "./HomeClosing";
const Earth = dynamic(() => import("./Earth"), { ssr: false });
const services = [
  [
    "01",
    "Web experiences",
    "Distinctive, fast websites built around your brand and your audience.",
  ],
  [
    "02",
    "E-commerce",
    "Intuitive shopping experiences, from product discovery to checkout.",
  ],
  [
    "03",
    "Mobile applications",
    "Purposeful mobile products for iOS and Android.",
  ],
  [
    "04",
    "Intelligent solutions",
    "Connected systems and automation that move your business forward.",
  ],
];
export default function Hero() {
  const [paused, setPaused] = useState(false);
  const [dialogType, setDialogType] = useState("services");
  const [brief, setBrief] = useState("");
  const [saved, setSaved] = useState(false);
  const dialog = useRef(null);
  useEffect(() => {
    const openProject = () => {
      if (window.location.hash !== "#project") return;
      setDialogType("project");
      if (!dialog.current.open) dialog.current.showModal();
    };
    openProject();
    window.addEventListener("hashchange", openProject);
    return () => window.removeEventListener("hashchange", openProject);
  }, []);
  const cursor = useRef(null);
  const ripple = useRef(null);
  const interaction = useRef({ pulse: 0 });
  function moveCursor(event) {
    if (event.pointerType !== "mouse" || !cursor.current) return;
    cursor.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    cursor.current.dataset.visible = "true";
    cursor.current.dataset.interactive = String(
      Boolean(event.target.closest("button, a, textarea")),
    );
  }
  function energize(event) {
    if (
      event.target.closest("button, a, dialog, textarea") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    interaction.current.pulse = performance.now();
    const circle = ripple.current;
    circle.style.left = `${event.clientX}px`;
    circle.style.top = `${event.clientY}px`;
    circle.getAnimations().forEach((animation) => animation.cancel());
    circle.animate(
      [
        { transform: "translate(-50%, -50%) scale(.1)", opacity: 0.7 },
        { transform: "translate(-50%, -50%) scale(1)", opacity: 0 },
      ],
      { duration: 1100, easing: "cubic-bezier(.16,1,.3,1)" },
    );
  }
  function openDialog(type) {
    setDialogType(type);
    dialog.current.showModal();
  }
  function saveBrief(event) {
    event.preventDefault();
    const url = URL.createObjectURL(
      new Blob(["DRAGON MEDIA — PROJECT BRIEF\n\n" + brief], {
        type: "text/plain;charset=utf-8",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "dragon-media-project-brief.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSaved(true);
  }
  return (
    <main
      id="top"
      onPointerMove={moveCursor}
      onPointerLeave={() => {
        if (cursor.current) cursor.current.dataset.visible = "false";
      }}
    >
      <div ref={cursor} className="cursor-follower" aria-hidden="true">
        <span />
      </div>
      <div ref={ripple} className="click-ripple" aria-hidden="true" />
      <a className="skip-link" href="#hero-content">
        Skip to content
      </a>
      <ServiceHeader onProject={() => openDialog("project")} />
      <section
        className="hero"
        onClick={energize}
        aria-label="Dragon Media digital technology studio"
      >
        <div className="hero-topline">
          <span>
            <i className="status-dot" /> INDEPENDENT MINDS. LIMITLESS
            POSSIBILITIES.
          </span>
          <span className="edition">DIGITAL BY DESIGN — HUMAN AT HEART</span>
        </div>
        <div className="stage">
          <div className="stage-halo" />
          <div
            className="screen-stars"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          />
          <div className="earth-scene">
            <Earth paused={paused} interaction={interaction} />
          </div>
          <div id="hero-content" className="hero-copy">
            <p className="eyebrow">DRAGON MEDIA · DIGITAL TECHNOLOGY STUDIO</p>
            <h1>
              <span>We Build, Grow & Scale Your Business in</span>
              <span>
                the Digital <em>World.</em>
              </span>
            </h1>
            <p className="hero-description">
              From website and mobile app development to branding, SEO and
              performance marketing, Dragon Media brings everything your
              business needs to build a powerful digital presence and generate
              growth.
            </p>
            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() => openDialog("services")}
              >
                Explore Our Services
              </button>
              <button
                className="secondary-button"
                onClick={() => openDialog("project")}
              >
                Start a Project
              </button>
            </div>
          </div>
          <div className="globe-label">
            <span className="crosshair">+</span>
            <span>
              BUILT FOR A<br />
              <strong>CONNECTED WORLD.</strong>
            </span>
          </div>
          <div className="screen-bottom">
            <span>
              <i className="status-dot" /> CREATIVITY MEETS TECHNOLOGY
            </span>
            <button
              onClick={() => setPaused(!paused)}
              aria-label={
                paused ? "Resume globe animation" : "Pause globe animation"
              }
            >
              {paused ? "\u25B6" : "\u2161"}{" "}
              <span>{paused ? "RESUME" : "LIVE EXPERIENCE"}</span>
            </button>
          </div>
        </div>
        <div className="hero-footer">
          <p>
            Ambitious ideas.
            <br />
            <span>Extraordinary digital outcomes.</span>
          </p>
          <div className="capability-list">
            <span>STRATEGY</span>
            <i />
            <span>DESIGN</span>
            <i />
            <span>DEVELOPMENT</span>
          </div>
          <span className="footer-note">
            Everything Your Business Needs to Grow Digitally.{" "}
            <span>&#8599;</span>
          </span>
        </div>
      </section>
      <Services
        onExplore={(service) => {
          if (service) {
            setBrief(
              `I'm interested in ${service.title}.\n\nMy project idea: `,
            );
            setSaved(false);
          }
          openDialog("project");
        }}
      />
      <Strengths />
      <OurWork />
      <HomeClosing onProject={() => openDialog("project")} />
      <dialog
        ref={dialog}
        className="hero-dialog"
        aria-labelledby="dialog-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="dialog-inner">
          <button
            className="dialog-close"
            onClick={() => dialog.current.close()}
            aria-label="Close dialog"
          >
            &#10005;
          </button>
          <p className="eyebrow">
            DRAGON MEDIA ·{" "}
            {dialogType === "services" ? "OUR EXPERTISE" : "YOUR NEXT CHAPTER"}
          </p>
          <h2 id="dialog-title">
            {dialogType === "services"
              ? "Your ambition. Our expertise."
              : "Let’s give your idea wings."}
          </h2>
          {dialogType === "services" ? (
            <>
              <div className="dialog-services">
                {services.map(([number, title, description]) => (
                  <div key={number}>
                    <span>{number}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                ))}
              </div>
              <button
                className="primary-button"
                onClick={() => setDialogType("project")}
              >
                Start a Project
              </button>
            </>
          ) : (
            <form onSubmit={saveBrief}>
              <p className="dialog-description">
                Outline your idea, your audience and what success looks like.
                Download your brief, ready to share with your Dragon Media
                contact.
              </p>
              <label htmlFor="project-brief">Your project brief</label>
              <textarea
                id="project-brief"
                required
                minLength={10}
                rows={5}
                value={brief}
                onChange={(event) => {
                  setBrief(event.target.value);
                  setSaved(false);
                }}
                placeholder="We’re looking to build…"
              />
              <button className="primary-button" type="submit">
                Download project brief
              </button>
              <p role="status" className="form-status">
                {saved
                  ? "Your brief is downloaded and ready to share."
                  : "Your brief stays on your device. Nothing is submitted."}
              </p>
            </form>
          )}
        </div>
      </dialog>
    </main>
  );
}
