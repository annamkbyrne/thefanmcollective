// Shared helpers for the Deepgram voice functions.
// Needs the Netlify environment variable DEEPGRAM_API_KEY (never commit it).
export const DEEPGRAM = process.env.DEEPGRAM_BASE_URL || "https://api.deepgram.com/v1"; // override only for local testing

export const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export function deepgramKey() {
  return process.env.DEEPGRAM_API_KEY || null;
}

// Browsers send Sec-Fetch-Site. Refuse calls made from other websites so they
// can't spend this site's Deepgram credit. (Scripts can still call it; the
// size limits below keep each call cheap.)
export function fromOtherSite(req) {
  const site = req.headers.get("sec-fetch-site");
  return site && site !== "same-origin" && site !== "none";
}
