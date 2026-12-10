# The Fanm Collective

South Florida funding and growth hub for Black women founders. Class demo Dec 14, 2026.

## Read first
- `docs/PRD.md`: Master PRD v3. **Part VII is the source of truth**; where parts disagree, Part VII wins.
- `docs/design/landing-page-v3.html`: the original V3 landing page design export (a self-unpacking bundle; open it in a browser to view). `site/index.html` is the built version of it.
- `docs/DEPLOY.md`: how this deploys to Netlify.

## Git
- **Always push every change to `main`** (owner's standing instruction). Working branches are fine, but finish by merging to `main` and pushing.

## Hosting and deploys
- Hosted on **Netlify**. The owner deploys **manually** (Netlify CLI `netlify deploy --prod`, or a manually triggered deploy). Don't add CI auto-deploys.
- Netlify Drop (drag and drop) can't deploy functions, so it breaks the chatbot.
- `netlify.toml`: publish `site/`, functions `netlify/functions/`. No build step.
- Sign-ups use Netlify Forms (`waitlist`, `reserve`, `scorecard`). Forms must exist in the static HTML for Netlify to detect them.
- Supabase is planned (PRD: `scorecards` table, auth, matches) but not wired up yet.

## Claude chatbot ("funding assistant")
- Browser widget `site/assets/js/chat.js` → `POST /api/chat` → `netlify/functions/chat.mjs` (Anthropic TypeScript/JS SDK, streaming).
- The API key is the Netlify environment variable `ANTHROPIC_API_KEY`. Never commit a key or put it in front-end code.
- Model: `claude-opus-5-5` by default (override with `CLAUDE_MODEL`), effort `low`, server-side refusal fallbacks on.
- **Answers must stay short** (owner pays for tokens): 1 to 3 sentences, under ~50 words; `max_tokens` 600. Don't loosen this without asking.
- Voice: mic → `POST /api/stt` (Deepgram nova-3); read-aloud → `POST /api/tts` (Deepgram Aura, default voice `aura-2-thalia-en`, override `DEEPGRAM_VOICE`). Key is the Netlify env var `DEEPGRAM_API_KEY`. Never commit it.
- What the assistant knows lives in `netlify/lib/fanm-prompt.mjs`. Keep it in sync with the PRD (pricing, FAQ, Path stages).

## Design rules (PRD Part VII §1)
- Fonts: Bodoni Moda (logo/numerals only), Jost (headings + body), Playfair Display italic (accent words, quotes), DM Mono (labels).
- Colors: Paper #F4EEE4, Ink #161412, Terracotta #B5552F (white text), Forest #1E3A2B, Bone #E8DFD0, Blush #E9C6B1, Oxblood #7A2E2A, Cocoa #4A2C22, Taupe #5E574F, Ochre #C8913A (accents only).
- Square corners, 1px rules, no shadows. Respect reduced motion.
- Keep every SAMPLE / illustrative / fictional label. No "first" or "only" claims. No payments: paid buttons open the Reserve form.
