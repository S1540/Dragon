export const enquiryLimits = {
  name: 100,
  email: 254,
  phone: 24,
  budget: 100,
  city: 100,
  service: 160,
  message: 2500,
};

export function validateEnquiry(input) {
  const errors = {},
    value = {};
  if (!input || typeof input !== "object" || Array.isArray(input))
    return { errors: { form: "Please check your enquiry details." } };
  for (const [key, max] of Object.entries(enquiryLimits)) {
    value[key] = typeof input[key] === "string" ? input[key].trim() : "";
    if (value[key].length > max)
      errors[key] = `Please use no more than ${max} characters.`;
  }
  if (value.name.length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email))
    errors.email = "Please enter a valid email address.";
  if (
    !/^[+\d\s().-]+$/.test(value.phone) ||
    value.phone.replace(/\D/g, "").length < 7 ||
    value.phone.replace(/\D/g, "").length > 15
  )
    errors.phone =
      "Please enter a valid mobile number, including country code if needed.";
  for (const key of ["budget", "city", "service"])
    if (!value[key])
      errors[key] =
        `Please enter your ${key === "service" ? "enquiry topic" : key}.`;
  if (input.consent !== true)
    errors.consent = "Please allow us to contact you about this enquiry.";
  if (
    typeof input.submissionId !== "string" ||
    !/^[a-f0-9-]{36}$/i.test(input.submissionId)
  )
    errors.form = "Please refresh the form and try again.";
  return {
    errors,
    value: { ...value, consent: true, submissionId: input.submissionId },
  };
}

export function openEnquiry(service = "", plan = "") {
  if (typeof window !== "undefined")
    window.dispatchEvent(
      new CustomEvent("dragon:enquiry", { detail: { service, plan } }),
    );
}
