// Netlify Function: POST /api/chat
// The Fanm Collective funding assistant, powered by Claude.
//
// Needs one environment variable in Netlify (Site configuration → Environment variables):
//   ANTHROPIC_API_KEY   your Claude API key (never put it in the site files)
// Optional:
//   CLAUDE_MODEL        defaults to claude-opus-5-5
//
// The browser sends { messages: [{ role: "user" | "assistant", content: string }, ...] }
// and receives the answer as a stream of plain text.
import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT } from "../lib/fanm-prompt.mjs";

const MODEL = process.env.CLAUDE_MODEL || "claude-opus-5-5";
// Models that accept server-side refusal fallbacks ("default" routing).
const FALLBACK_MODELS = new Set(["claude-opus-5-5", "claude-opus-5", "claude-fable-5-2", "claude-fable-5-1", "claude-sonnet-5-5"]);

// Limits that keep a public chatbot's cost bounded.
const MAX_MESSAGES = 40; // 20 back-and-forth turns
const MAX_CHARS_PER_MESSAGE = 2000;
const MAX_BODY_BYTES = 100_000;
const MAX_OUTPUT_TOKENS = 600; // answers are meant to be 1–3 sentences; this is a hard cost ceiling

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

function validate(body) {
  const msgs = body && body.messages;
  if (!Array.isArray(msgs) || msgs.length === 0) return "Send at least one message.";
  if (msgs.length > MAX_MESSAGES) return "This chat is too long. Refresh the page to start a new one.";
  for (let i = 0; i < msgs.length; i++) {
    const m = msgs[i];
    const expected = i % 2 === 0 ? "user" : "assistant";
    if (!m || m.role !== expected || typeof m.content !== "string") return "The conversation is malformed.";
    if (!m.content.trim()) return "Messages can't be empty.";
    if (m.content.length > MAX_CHARS_PER_MESSAGE) return `Please keep messages under ${MAX_CHARS_PER_MESSAGE} characters.`;
  }
  if (msgs[msgs.length - 1].role !== "user") return "The last message must come from you.";
  return null;
}

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Use POST." });

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("ANTHROPIC_API_KEY is not set in Netlify environment variables.");
    return json(500, { error: "The assistant isn't set up yet. Please check back soon." });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, { error: "That message is too long." });
  let body;
  try { body = JSON.parse(raw); } catch { return json(400, { error: "Invalid request." }); }
  const problem = validate(body);
  if (problem) return json(400, { error: problem });

  const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment

  const params = {
    model: MODEL,
    max_tokens: MAX_OUTPUT_TOKENS,
    system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
    output_config: { effort: "low" }, // quick, conversational answers
    messages: body.messages.map((m) => ({ role: m.role, content: m.content })),
  };
  if (FALLBACK_MODELS.has(MODEL)) {
    params.betas = ["server-side-fallback-2026-07-01"];
    params.fallbacks = "default";
  }

  const stream = client.beta.messages.stream(params);
  const encoder = new TextEncoder();

  // Wait for the first event so connection/auth errors become a clean JSON error
  // instead of a broken stream.
  const iterator = stream[Symbol.asyncIterator]();
  let first;
  try {
    first = await iterator.next();
  } catch (err) {
    return json(...describeError(err));
  }

  const body$ = new ReadableStream({
    async start(controller) {
      const emit = (event) => {
        if (event && event.type === "content_block_delta" && event.delta.type === "text_delta") {
          controller.enqueue(encoder.encode(event.delta.text));
        }
      };
      try {
        if (!first.done) emit(first.value);
        for (let r = await iterator.next(); !r.done; r = await iterator.next()) emit(r.value);
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode("\n\nI can't help with that one. Try asking about grants, loans, getting loan-ready or how Fanm works."));
        } else if (final.stop_reason === "max_tokens") {
          controller.enqueue(encoder.encode("…\n\n(Answer cut short. Ask me to continue.)"));
        }
      } catch (err) {
        console.error("Stream error:", err);
        controller.enqueue(encoder.encode("\n\n(Connection lost. Please ask again.)"));
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body$, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
};

function describeError(err) {
  console.error("Claude API error:", err);
  if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError) {
    return [500, { error: "The assistant isn't set up correctly. Please check back soon." }];
  }
  if (err instanceof Anthropic.RateLimitError) {
    return [429, { error: "Lots of questions right now. Please try again in a minute." }];
  }
  if (err instanceof Anthropic.BadRequestError) {
    return [400, { error: "The assistant couldn't read that request. Refresh the page and try again." }];
  }
  if (err instanceof Anthropic.APIError) {
    return [502, { error: "The assistant is unavailable right now. Please try again in a moment." }];
  }
  return [500, { error: "Something went wrong. Please try again." }];
}

export const config = { path: "/api/chat" };
