// Netlify Function: POST /api/tts
// Text to speech with Deepgram Aura. The browser sends { text } and gets back MP3 audio.
// Optional env var DEEPGRAM_VOICE picks the voice (default aura-2-thalia-en).
import { DEEPGRAM, json, deepgramKey, fromOtherSite } from "../lib/deepgram.mjs";

const VOICE = process.env.DEEPGRAM_VOICE || "aura-2-thalia-en";
const MAX_CHARS = 1000; // answers are short; this caps cost per reply

// Make chat text sound natural when read aloud.
function speakable(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/^\s*[-*•]\s+/gm, "")
    .replace(/\(Answer cut short\. Ask me to continue\.\)/g, "")
    .replace(/[#_`>]/g, "")
    .replace(/\s*\n+\s*/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Use POST." });
  if (fromOtherSite(req)) return json(403, { error: "Not allowed." });
  const key = deepgramKey();
  if (!key) {
    console.error("DEEPGRAM_API_KEY is not set in Netlify environment variables.");
    return json(500, { error: "Voice isn't set up yet." });
  }

  let body;
  try { body = JSON.parse(await req.text()); } catch { return json(400, { error: "Invalid request." }); }
  let text = typeof body?.text === "string" ? speakable(body.text) : "";
  if (!text) return json(400, { error: "Nothing to say." });
  if (text.length > MAX_CHARS) {
    const cut = text.slice(0, MAX_CHARS);
    text = cut.slice(0, Math.max(cut.lastIndexOf(". ") + 1, cut.lastIndexOf(" "))) || cut;
  }

  let res;
  try {
    res = await fetch(`${DEEPGRAM}/speak?model=${encodeURIComponent(VOICE)}`, {
      method: "POST",
      headers: { Authorization: `Token ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
  } catch (err) {
    console.error("Deepgram TTS network error:", err);
    return json(502, { error: "Couldn't reach the voice service." });
  }
  if (!res.ok || !res.body) {
    console.error("Deepgram TTS error:", res.status, await res.text().catch(() => ""));
    return json(502, { error: "Couldn't play that answer out loud." });
  }
  return new Response(res.body, {
    headers: { "Content-Type": res.headers.get("content-type") || "audio/mpeg", "Cache-Control": "no-store" },
  });
};

export const config = { path: "/api/tts" };
