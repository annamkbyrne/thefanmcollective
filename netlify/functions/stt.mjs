// Netlify Function: POST /api/stt
// Speech to text with Deepgram. The browser sends the recorded audio as the raw
// request body (Content-Type: audio/webm, audio/mp4, ...) and gets back { transcript }.
import { DEEPGRAM, json, deepgramKey, fromOtherSite } from "../lib/deepgram.mjs";

const MAX_AUDIO_BYTES = 3_000_000; // ~3 MB, far more than a 30-second question

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Use POST." });
  if (fromOtherSite(req)) return json(403, { error: "Not allowed." });
  const key = deepgramKey();
  if (!key) {
    console.error("DEEPGRAM_API_KEY is not set in Netlify environment variables.");
    return json(500, { error: "Voice isn't set up yet. Please type your question." });
  }

  const audio = await req.arrayBuffer();
  if (audio.byteLength === 0) return json(400, { error: "No audio received." });
  if (audio.byteLength > MAX_AUDIO_BYTES) return json(413, { error: "That recording is too long. Keep it under 30 seconds." });

  const url = `${DEEPGRAM}/listen?model=nova-3&smart_format=true&language=en`;
  let res;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Token ${key}`, "Content-Type": req.headers.get("content-type") || "audio/webm" },
      body: audio,
    });
  } catch (err) {
    console.error("Deepgram STT network error:", err);
    return json(502, { error: "Couldn't reach the voice service. Please try again." });
  }
  if (!res.ok) {
    console.error("Deepgram STT error:", res.status, await res.text().catch(() => ""));
    return json(502, { error: "Couldn't understand that recording. Please try again or type it." });
  }
  const data = await res.json();
  const transcript = data?.results?.channels?.[0]?.alternatives?.[0]?.transcript?.trim() || "";
  return json(200, { transcript });
};

export const config = { path: "/api/stt" };
