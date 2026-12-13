# Connect the enquiry form

No Google Sheet has been created or changed by this implementation. The form is ready for your Apps Script deployment.

1. Create your Google Sheet and an Apps Script project. Paste `Code.gs` into the script.
2. In Script Properties set `SPREADSHEET_ID` to your sheet ID and `ENQUIRY_SECRET` to a long random secret.
3. Deploy as a web app, executing as your account, with access for requests from the website server. Copy the `/exec` deployment URL.
4. In `.env.local` (and your hosting environment) set:

```dotenv
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
GOOGLE_APPS_SCRIPT_SECRET=THE_SAME_SECRET_AS_ENQUIRY_SECRET
```

5. Restart/redeploy the website. Submit one test enquiry and verify the row in the `Enquiries` sheet. The server expects `{ "ok": true, "submissionId": "the-request-id" }` before it shows success.

The secret and deployment URL stay on the server. The browser only calls `/api/enquiry`. Columns include name, email, mobile, free-text budget, city, service/custom topic, message, consent, source and a deduplication ID. Formula-like cell values are escaped. A script lock and enquiry ID prevent retry duplicates.

Without a configured connector, submitting shows a clear unavailable message. Nothing is sent or downloaded. The URL placeholder is in `src/lib/enquiry-config.js`: `Put app script here`. A corresponding secret placeholder is beside it; environment variables are preferred. Timeouts and invalid upstream responses retain the user's form data; the thank-you page is not shown as a successful submission.

The thank-you page uses a short-lived HTTP-only receipt cookie. It contains no personal information and is excluded from the sitemap with `noindex`. Direct visits without a receipt show an invitation to make an enquiry rather than a false success message.

Do not commit `.env.local` or secrets. Apps Script quotas and hosting request limits still apply. After changing the script, publish an updated deployment version.
