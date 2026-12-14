# Deploying The Fanm Collective to Netlify

The site is plain HTML, CSS and JavaScript (no build step) plus one **Netlify Function** that runs the Claude funding assistant. Netlify Forms collects sign-ups.

```
site/                      ← what visitors see (Netlify "publish directory")
  index.html               ← landing page (V3 design)
  scorecard/index.html     ← Funding-Ready Scorecard at /scorecard
  assets/css, js, img
netlify/functions/chat.mjs ← POST /api/chat, calls Claude with your API key
netlify/functions/stt.mjs  ← POST /api/stt, voice to text (Deepgram)
netlify/functions/tts.mjs  ← POST /api/tts, answers read aloud (Deepgram)
netlify/lib/fanm-prompt.mjs← what the assistant knows and how it talks
netlify.toml               ← tells Netlify all of the above
package.json               ← the Anthropic SDK the function uses
```

## Important: don't drag and drop

Netlify's drag-and-drop deploy (Netlify Drop) only uploads static files. **It won't deploy the chatbot function**, so the chat would fail. Use one of these instead; both are still a manual deploy that you control.

### Option A: Netlify CLI from your computer (fully manual)

1. Install Node.js 20 or newer.
2. In this repository folder, install dependencies and the CLI:

```bash
npm install
```

```bash
npm install -g netlify-cli
```

3. Log in and link (first time only). Choose "Create & configure a new project", or pick the existing one:

```bash
netlify login
```

```bash
netlify link
```

4. Add your Claude API key (see "The API key" below), then deploy a preview to check it:

```bash
netlify deploy
```

5. When the preview looks right, publish it:

```bash
netlify deploy --prod
```

### Option B: Import from GitHub (deploys when you click)

In Netlify: **Add new project → Import an existing project → GitHub → `annamkbyrne/thefanmcollective`**, branch `main`. Netlify reads `netlify.toml`, so leave the build settings as they are. If you want to deploy only when you choose, turn on **Project configuration → Build & deploy → Stop builds** and use **Deploys → Trigger deploy** each time.

## The API key

The chatbot needs a Claude API key. It lives **only** in Netlify, never in the code.

1. Get a key at console.anthropic.com → API keys. Set a monthly **spend limit** there too (Settings → Limits). The chatbot is public, so this caps the cost.
2. In Netlify: **Project configuration → Environment variables → Add a variable**
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key
   - Scope: Functions (or all)
3. Redeploy. Environment variables only take effect on the next deploy.

With the CLI you can do step 2 as:

```bash
netlify env:set ANTHROPIC_API_KEY "paste-your-key-here"
```

Optional: set `CLAUDE_MODEL` to use a different model. The default is `claude-opus-5-5`.

## Voice (Deepgram)

The chat has a mic button (talk instead of typing) and a speaker button (hear answers out loud). Tapping the mic turns read-aloud on automatically. Both use Deepgram, through two more Netlify Functions:

- `POST /api/stt` (`netlify/functions/stt.mjs`): speech to text with Deepgram `nova-3`.
- `POST /api/tts` (`netlify/functions/tts.mjs`): text to speech with Deepgram Aura.

Add the key the same way as the Claude key:

- Key: `DEEPGRAM_API_KEY`
- Value: your Deepgram API key
- Scope: Functions (or all)

```bash
netlify env:set DEEPGRAM_API_KEY "paste-your-deepgram-key-here"
```

Optional: set `DEEPGRAM_VOICE` to change the voice. The default is `aura-2-thalia-en`.

Cost limits: recordings stop after a 1.5-second pause or 30 seconds, uploads are capped at 3 MB, and each spoken answer is capped at 1,000 characters. Answers are kept to 1 to 3 sentences (under about 50 words) by the assistant's instructions, with a hard limit of 600 output tokens. If `DEEPGRAM_API_KEY` is missing, typing still works and the mic shows "Voice isn't set up yet."

### How the chatbot stays safe and affordable

- The browser never sees the key; it talks to `/api/chat`, which runs on Netlify.
- Each message is capped at 2,000 characters, each chat at 20 turns, and each answer at 600 tokens. The assistant is told to answer in 1 to 3 sentences, and uses low effort for fast replies.
- The system prompt (`netlify/lib/fanm-prompt.mjs`) keeps it on topic, makes it say it's not legal or financial advice, repeats "never pay to apply for a grant," and stops it from inventing grants or deadlines.
- If the key is missing or wrong, the chat shows a friendly "not set up yet" message instead of breaking.

## Sign-ups (Netlify Forms)

Three forms are detected automatically on deploy. Turn on form detection once: **Project configuration → Forms → Enable form detection**, then redeploy.

| Form | Where | Collects |
|---|---|---|
| `waitlist` | Hero and footer email fields | email, source |
| `reserve` | Pop-up from Join / Member / Level Up / Giver / Sponsor buttons (no payments yet) | name, email, interest, county, note |
| `scorecard` | Scorecard email step | name, email, county, score, stage, recommended plan, top fixes, answers |

See submissions under **Forms** in the Netlify dashboard. The free plan includes 100 submissions a month. Spam is filtered with a honeypot field.

## Test locally (optional)

```bash
npm install
```

```bash
netlify dev
```

Then open http://localhost:8888. `netlify dev` reads `ANTHROPIC_API_KEY` from your linked Netlify project, or from a local `.env` file (already git-ignored).

## Placeholders to confirm before the pitch

From PRD Part VII: the opportunity count (27, sample), the clinic date (Thu, Jan 8, 6 p.m.), the sponsor packages, and the partners email in the FAQ. The footer's Instagram, LinkedIn, TikTok, Privacy, Terms and Guidelines links are placeholders too.
