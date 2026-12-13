import { NextResponse } from "next/server";
import { validateEnquiry } from "@/lib/enquiry";
import { enquiryConnector, enquiryConfigured } from "@/lib/enquiry-config";

const reply = (body, status = 200) =>
  NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
export async function GET() {
  return reply({ available: enquiryConfigured(enquiryConnector()) });
}
export async function POST(request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return reply(
      { ok: false, message: "Please submit the form from this website." },
      403,
    );
  if (!request.headers.get("content-type")?.includes("application/json"))
    return reply(
      { ok: false, message: "Please submit the enquiry form." },
      415,
    );
  let input;
  try {
    const reader = request.body?.getReader();
    if (!reader)
      return reply({ ok: false, message: "Please complete the form." }, 400);
    let size = 0;
    const chunks = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16000) {
        await reader.cancel();
        return reply({ ok: false, message: "Your message is too long." }, 413);
      }
      chunks.push(value);
    }
    input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return reply(
      { ok: false, message: "Please check your form and try again." },
      400,
    );
  }
  if (input?.website)
    return reply({ ok: false, message: "Unable to submit this enquiry." }, 400);
  const { errors, value } = validateEnquiry(input);
  if (Object.keys(errors).length)
    return reply(
      { ok: false, errors, message: "Please check the highlighted fields." },
      400,
    );
  const connector = enquiryConnector(),
    { url: endpoint, secret } = connector;
  if (!enquiryConfigured(connector))
    return reply(
      {
        ok: false,
        message:
          "Enquiries are temporarily unavailable. Your details have not been sent. Please try again later.",
      },
      503,
    );
  try {
    const url = new URL(endpoint);
    if (
      url.protocol !== "https:" ||
      url.hostname !== "script.google.com" ||
      !/^\/macros\/s\/[^/]+\/exec$/.test(url.pathname)
    )
      throw new Error("Invalid connector");
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...value,
        token: secret,
        source: new URL(request.url).origin,
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });
    const result = await response.json();
    if (
      !response.ok ||
      result.ok !== true ||
      result.submissionId !== value.submissionId
    )
      throw new Error("Unconfirmed submission");
    const output = reply({ ok: true, submissionId: value.submissionId });
    output.cookies.set("dm-enquiry-received", value.submissionId, {
      httpOnly: true,
      sameSite: "lax",
      secure: request.url.startsWith("https:"),
      path: "/",
      maxAge: 600,
    });
    return output;
  } catch {
    return reply(
      {
        ok: false,
        message:
          "We could not confirm delivery. Your details are still here. Please retry; the same enquiry reference will prevent duplicate entries.",
      },
      502,
    );
  }
}
