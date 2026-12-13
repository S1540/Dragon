// SERVER ONLY: this module is imported by /api/enquiry, never by client UI.
// Prefer hosting environment variables so deployment details stay out of Git.
export function enquiryConnector() {
  return {
    url: process.env.GOOGLE_APPS_SCRIPT_URL || "Put app script here",
    secret:
      process.env.GOOGLE_APPS_SCRIPT_SECRET || "Put app script secret here",
  };
}
export function enquiryConfigured(connector) {
  return (
    connector.url !== "Put app script here" &&
    connector.secret !== "Put app script secret here" &&
    Boolean(connector.url && connector.secret)
  );
}
