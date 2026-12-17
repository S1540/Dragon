"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { serviceMenuGroups } from "@/lib/service-navigation";
import { validateEnquiry } from "@/lib/enquiry";
import "./Enquiry.css";

const choices = [
  ...new Map(
    serviceMenuGroups
      .flatMap((group) => [
        { title: group.title, href: group.href },
        ...group.items,
      ])
      .map((item) => [item.href, { title: item.title, href: item.href }]),
  ).values(),
];
const empty = {
  name: "",
  email: "",
  phone: "",
  budget: "",
  city: "",
  service: "",
  customService: "",
  message: "",
  consent: false,
  website: "",
};
export default function EnquiryDialog() {
  const dialog = useRef(null),
    packagePrefix = useRef(""),
    form = useRef(null),
    reference = useRef(null),
    previousOverflow = useRef("");
  const router = useRouter(),
    pathname = usePathname();
  const [values, setValues] = useState(empty),
    [errors, setErrors] = useState({}),
    [state, setState] = useState("idle"),
    [notice, setNotice] = useState(""),
    [available, setAvailable] = useState(null),
    [bubble, setBubble] = useState(true);
  const change = (event) => {
    const { name, type, checked, value } = event.target;
    setValues((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setNotice("");
  };
  useEffect(() => {
    const show = (event) => {
      if (dialog.current.open) return;
      const plan = event?.detail?.plan;
      const previousPrefix = packagePrefix.current;
      const prefix = plan ? `Package: ${plan}\n` : "";
      packagePrefix.current = prefix;
      const chosen =
        event?.detail?.service ||
        choices.find((item) => item.href === window.location.pathname)?.title ||
        "";
      if (chosen)
        setValues((current) => ({
          ...current,
          message: prefix + (current.message.startsWith(previousPrefix)
            ? current.message.slice(previousPrefix.length)
            : current.message),
          service: choices.some((item) => item.title === chosen)
            ? chosen
            : "custom",
          customService: choices.some((item) => item.title === chosen)
            ? ""
            : chosen,
        }));
      setNotice("");
      setErrors({});
      setBubble(false);
      if (!reference.current) reference.current = crypto.randomUUID();
      previousOverflow.current = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      dialog.current.showModal();
      fetch("/api/enquiry", { cache: "no-store" })
        .then((res) => res.json())
        .then((result) => setAvailable(result.available === true))
        .catch(() => setAvailable(null));
    };
    const hash = () => {
      if (window.location.hash === "#project") show();
    };
    const links = (event) => {
      const link = event.target.closest("a[href]");
      if (
        link &&
        ["/#project", "#project"].includes(link.getAttribute("href"))
      ) {
        event.preventDefault();
        show();
      }
    };
    window.addEventListener("dragon:enquiry", show);
    window.addEventListener("hashchange", hash);
    document.addEventListener("click", links, true);
    hash();
    return () => {
      window.removeEventListener("dragon:enquiry", show);
      window.removeEventListener("hashchange", hash);
      document.removeEventListener("click", links, true);
      document.body.style.overflow = previousOverflow.current;
    };
  }, []);
  const close = () => {
    if (state !== "sending") dialog.current.close();
  };
  const submit = async (event) => {
    event.preventDefault();
    if (state === "sending") return;
    const input = {
      ...values,
      service:
        values.service === "custom" ? values.customService : values.service,
      submissionId: reference.current,
    };
    const checked = validateEnquiry(input);
    if (Object.keys(checked.errors).length) {
      setErrors(checked.errors);
      const key = Object.keys(checked.errors)[0];
      form.current.elements.namedItem(key)?.focus();
      return;
    }

    setState("sending");
    setNotice("Sending your enquiry securely…");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...checked.value, website: values.website }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        setErrors(result.errors || {});
        setNotice(
          result.message || "We could not send your enquiry. Please try again.",
        );
        setState("error");
        if (response.status === 503) setAvailable(false);
        return;
      }
      dialog.current.close();
      setValues(empty);
      reference.current = null;
      setState("idle");
      setNotice("");
      router.push("/thank-you");
    } catch {
      setState("error");
      setNotice(
        "We could not confirm delivery. Your details are still here. Please try again.",
      );
    }
  };
  const field = (name, label, props = {}) => (
    <label className="enquiry-field" key={name}>
      <span>{label}</span>
      <input
        name={name}
        value={values[name]}
        onChange={change}
        required
        maxLength={name === "email" ? 254 : 100}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `enquiry-${name}-error` : undefined}
        {...props}
      />
      {errors[name] && (
        <small id={`enquiry-${name}-error`}>{errors[name]}</small>
      )}
    </label>
  );
  return (
    <>
      {pathname !== "/thank-you" && (
        <div className="enquiry-launcher">
          {bubble && (
            <div className="enquiry-nudge">
              <span>
                Have something in mind?
                <br />
                <strong>Let’s talk about your project.</strong>
              </span>
              <button
                aria-label="Dismiss enquiry hint"
                onClick={() => setBubble(false)}
              >
                ×
              </button>
            </div>
          )}
          <button
            className="enquiry-launch-button"
            aria-label="Open project enquiry form"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("dragon:enquiry"))
            }
          >
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M20 11.5a8.5 8.5 0 0 1-8.5 8.5H4l-1 1v-9.5a8.5 8.5 0 1 1 17 0Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path d="M7 9h9M7 13h6" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span>Let’s talk</span>
            <i aria-hidden="true" />
          </button>
        </div>
      )}
      <dialog
        ref={dialog}
        className="enquiry-dialog"
        aria-labelledby="enquiry-title"
        onCancel={(event) => {
          if (state === "sending") event.preventDefault();
        }}
        onClose={() => {
          document.body.style.overflow = previousOverflow.current;
        }}
        onClick={(event) => {
          if (event.target === dialog.current) close();
        }}
      >
        <button
          className="enquiry-close"
          aria-label="Close enquiry form"
          onClick={close}
          disabled={state === "sending"}
        >
          ×
        </button>
        <div className="enquiry-layout">
          <aside className="enquiry-intro">
            <span className="enquiry-kicker">DRAGON MEDIA / LET’S BEGIN</span>
            <h2 id="enquiry-title">
              Good work starts
              <br />
              with a conversation.
            </h2>
            <p>
              Tell us what you’re planning. Share your priorities, budget and
              the people you want to reach. We’ll use your details to discuss a
              suitable scope and next steps.
            </p>
            <div className="enquiry-intro-line" />
            <span className="enquiry-small">
              Your idea. Your pace.
              <br />A clear place to start.
            </span>
          </aside>
          <form ref={form} onSubmit={submit} className="enquiry-form">
            <fieldset disabled={state === "sending"}>
              <legend className="sr-only">Project enquiry details</legend>
              <div className="enquiry-fields">
                {field("name", "Your name", {
                  autoComplete: "name",
                  placeholder: "Full name",
                  minLength: 2,
                })}
                {field("email", "Email address", {
                  type: "email",
                  autoComplete: "email",
                  placeholder: "public.dragonmedia@gmail.com",
                })}
                {field("phone", "Mobile number", {
                  type: "tel",
                  autoComplete: "tel",
                  placeholder: "+91 XXXXXXXXXX",
                  maxLength: 24,
                })}
                {field("city", "City", {
                  autoComplete: "address-level2",
                  placeholder: "Where is your business based?",
                })}
                {field("budget", "Your budget", {
                  placeholder: "e.g. ₹50,000, or a range you have in mind",
                })}
                <label className="enquiry-field">
                  <span>What can we help with?</span>
                  <select
                    name="service"
                    value={values.service}
                    required
                    onChange={change}
                    aria-invalid={Boolean(errors.service)}
                  >
                    <option value="">Choose a service</option>
                    {choices.map((item) => (
                      <option value={item.title} key={item.href}>
                        {item.title}
                      </option>
                    ))}
                    <option value="custom">Something else — describe it</option>
                  </select>
                  {errors.service && <small>{errors.service}</small>}
                </label>
                {values.service === "custom" && (
                  <label className="enquiry-field enquiry-wide">
                    <span>Your enquiry topic</span>
                    <input
                      name="customService"
                      value={values.customService}
                      onChange={change}
                      required
                      maxLength={160}
                      placeholder="Tell us what you need"
                    />
                  </label>
                )}
                <label className="enquiry-field enquiry-wide">
                  <span>
                    A little about your project <em>Optional</em>
                  </span>
                  <textarea
                    name="message"
                    value={values.message}
                    onChange={change}
                    rows={3}
                    maxLength={2500}
                    placeholder="Your goals, current website, must-have features or a launch date…"
                  />
                </label>
                <label className="enquiry-honeypot" aria-hidden="true">
                  Website
                  <input
                    name="website"
                    value={values.website}
                    onChange={change}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </div>
              <label className="enquiry-consent">
                <input
                  type="checkbox"
                  name="consent"
                  checked={values.consent}
                  onChange={change}
                  required
                />
                <span>
                  You may contact me about this enquiry using the details above.
                </span>
              </label>
              {errors.consent && (
                <p className="enquiry-error">{errors.consent}</p>
              )}
              {available === false && (
                <p className="enquiry-availability">
                  Enquiries are temporarily unavailable. Your details will stay
                  in this form while you try again.
                </p>
              )}
              <button className="enquiry-submit" type="submit">
                {state === "sending" ? (
                  <>
                    <span className="enquiry-spinner" />
                    Sending your enquiry…
                  </>
                ) : (
                  "Send your enquiry ↗"
                )}
              </button>
              <p className="enquiry-status" role="status" aria-live="polite">
                {notice ||
                  errors.form ||
                  "Your details are used to respond to this enquiry."}
              </p>
            </fieldset>
          </form>
        </div>
      </dialog>
    </>
  );
}
