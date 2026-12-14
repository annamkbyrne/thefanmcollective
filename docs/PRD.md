# The Fanm Collective: Master PRD

*Research, avatar diary, brand identity & design system, and landing page requirements in one document.*
*Prepared Dec 9, 2026 for the Dec 14 class demo. Updated Dec 10, 2026 (v3). Built in Claude Code by the agent suite, on Supabase and Netlify.*

**Nobody handed you the map. We're handing it down.**

---

## Contents

- **Part I. Customer Research: The Problem Aware Avatar.** Who she is, what she fears, and what she wants, based on Schwartz's Stages of Awareness.
- **Part II. Avatar Diary.** Before, during and after The Fanm Collective, in her own voice.
- **Part III. Brand Identity & Design System.** Essence, muse, voice, narrative, color, typography, components and design tokens.
- **Part IV. Landing Page PRD.** Page architecture, sections, style guide, technical requirements, content, handoff and metrics.
- **Part V. Competitive Analysis, Product Additions & Offers.** What we learned from eight funding sites, new features for SPEC.md, website changes, the three offers for the pitch, and the decisions log.
- **Part VI. Illustrative Owner Actions (SAMPLE).** Hypothetical counsel review, Givers, grant writers and sponsor conversations for the class project.
- **Part VII. V3 Website, Scorecard Screen & Current Design (source of truth).** The final landing page, the working Scorecard, the current fonts and colors, copy decisions and the build prompt.

> **Where parts disagree, Part VII wins.** Parts III and IV record how the brand and page evolved; Part VII is what the canvas shows today and what Claude Code should build.

> **How to use this file:** Save it as `PRD.md` next to `SPEC.md` in the repo. Parts I and II give the **Writer** agent the voice and the pain points. Part III gives the **Designer** agent the brand foundations. **Part VII** gives the **Designer**, **Builder** and **QA** agents the current tokens, page and Scorecard to build and test; Part IV adds technical detail.


---

# Part I

## Customer Research: The Problem Aware Avatar

*Based on Eugene Schwartz's Stages of Market Awareness (Breakthrough Advertising): Unaware, Problem Aware, Solution Aware, Product Aware, Most Aware. This document develops the **Problem Aware** avatar only.*

**Stage of Awareness: Problem Aware**

She knows something is wrong. She can feel the funding gap, the information overload, and how alone she is. She has no name for a fix yet and doesn't know a hub like The Fanm Collective exists. She blames herself, her timing, or "the system." She is not comparing products.

### A → Who Are They

- **Name:** Nadège "Nadi" Pierre
- **Gender:** Female
- **Job:** Founder of a small-batch natural skincare and body-care brand (product-based, sold online and at pop-ups). She keeps a part-time contract job in medical billing to cover the gaps. She is in year three, at about $85K in annual revenue, and her growth has stalled.
- **Household Income:** About $72K to $80K, combining her business draw with the contract work. It is never predictable.
- **Marital Status:** Divorced, raising one 9-year-old daughter. Her mother in North Miami helps with childcare.
- **Education Level:** Bachelor's in Business Administration from FIU. She has started, and quit, two free online certificate programs.

### B → What They Do & Like

- **Top 3 Brands She Wears:** Fenty Beauty (for makeup), Zara (for her workwear and pop-up outfits), Nike (for weekend runs and errands)
- **1–2 Hobbies:** Sunday brunch with her two closest girlfriends in Little Haiti or Wynwood. Watching business-story YouTube late at night "for motivation."
- **Top 5 Favorite Movies:** *Hidden Figures*, *Joy*, *The Pursuit of Happyness*, *Waiting to Exhale*, *Coming to America*
- **Top 5 Favorite Books:** *We Should All Be Millionaires* (Rachel Rodgers), *Get Good with Money* (Tiffany Aliche), *Becoming* (Michelle Obama), *Profit First* (Mike Michalowicz), *Year of Yes* (Shonda Rhimes)
- **Top 5 Visited Websites:** Instagram, YouTube, Google, which she searches constantly for "grants for Black women business owners Florida," Eventbrite for local networking events and pitch nights, and Facebook (mostly small-business groups and Haitian community pages)
- **Top 5 Relevant Social Media Influencers:** Rachel Rodgers, Tiffany "The Budgetnista" Aliche, Arlan Hamilton, Melissa Butler (founder of The Lip Bar), and Felecia Hatcher, a Miami voice on Black entrepreneurship and tech

### C → Why Are They

- **Main Personality Traits:** Resourceful, proud, quietly competitive, deeply loyal to her people, and a perfectionist. She hates asking for help because asking feels like admitting she can't handle it. She is warm in person, but guarded about money and her numbers.
- **5 Major Values They Hold:** Family first. Independence and ownership. Faith. Community and representation ("if I make it, I'm bringing people with me"). Doing things the right way, with no shortcuts and nothing shady.
- **2 Major Life Victories:**
  1. She left a toxic marriage and rebuilt stable housing for herself and her daughter within 18 months.
  2. A Miami boutique picked up her body butter line, and one product went viral locally on Instagram, giving her a $14K month.
- **2 Major Life Failures:**
  1. She spent about $2,500 on a "grant-ready" online course that turned out to be a list of expired links and a Facebook group nobody moderated.
  2. She missed a local small-business grant deadline by two days because she found out about it from a friend's story after the window was nearly closed.

### D → Smart Market Questions

- **What keeps her awake at night, eyes open, staring at the ceiling:** "Is this ever going to get bigger than me?" She needs about $15K to $25K for a larger production run and proper packaging, and she doesn't know where that money comes from. She also wonders whether she missed funding that went to someone else simply because she didn't know about it.
- **What she's secretly afraid of in life:** That she'll have to close the business and go back to full-time work, and that her daughter will watch her "give up." Underneath that, she fears she isn't smart enough for the money side and that everyone else knows something she doesn't.
- **What she's angry about, and who she's angry at:**
  - Banks that asked for two years of tax returns and collateral and then declined her.
  - The "gurus" who sold her courses.
  - Programs and accelerators that photograph Black women founders for their marketing but don't fund them.
  - Funding lists that are outdated the day they're posted.
  - A little bit at other women in her space who "gatekeep" contacts and opportunities.
- **Top 3 frustrations she feels every day:**
  1. Information overload with no filter. She has 40 grant links bookmarked and doesn't know which are real, open, or a fit.
  2. Doing everything alone, with no one to check her pitch, her numbers, or her next step.
  3. Not knowing what to do *next*. She works hard every day but doesn't feel like she's moving forward.
- **Biggest secret desire in life:** To be the woman other women call for advice, with a brand on shelves in Target and Sephora, and a business that pays her a real salary so she never has to explain a gap in her bills again.
- **Built-in bias in how she makes decisions:**
  - She trusts people over ads. If a woman she respects vouches for it, she'll look.
  - She is skeptical of anything that sounds too easy or "guaranteed funding."
  - She avoids spending money she can't directly tie to revenue.
- **Common words or language unique to her:**
  - "Building with what I have"
  - "Funding-ready" (she's heard it, but isn't sure she is)
  - "Bootstrapping"
  - "I'm still figuring it out"
  - "Where do I even start?"
  - "Gatekeeping"
  - "Let me pray on it"
  - "My village"
  - "Sis, do you know anybody who…"
  - "Fanm vanyan" (strong woman), used with pride
- **Top 3 complaints about existing solutions:**
  1. Free resources are scattered, generic, national, and out of date. Nothing is South Florida-specific.
  2. Real expert help, such as grant writers, consultants, and masterminds, costs $1,500 to $10,000, which is money she doesn't have.
  3. Networking spaces feel performative and competitive. Everyone is pitching and no one is sharing.

### E → Going Deep

- **Top 3 Dominant Negative Emotions:** Overwhelm, isolation, and quiet shame about not being further along.
- **Top 3 Dominant Positive Emotions From Solving This Problem:** Relief that she finally knows what to do next, confidence walking into a funding conversation prepared, and belonging, a sense that "these are my people and they've got me."
- **Top 3 Beliefs She Holds About The World:**
  1. "Black women have to work twice as hard to get half as much. The money exists; it just doesn't flow to us."
  2. "Who you know matters more than what you know."
  3. "When one of us wins, we all win, but only if we actually share."
- **Biggest Lifestyle Desire:** Time and financial freedom. She wants to pick up her daughter from school without guilt, take one real vacation a year, and run a brand with a small team so it's no longer a one-woman show.

### F → Purchasing Habits

- **Top 3 Decision Triggers:**
  1. A trusted peer or a local woman she admires recommends it, or she sees someone like her getting results.
  2. It's local and specific: South Florida deadlines, local banks, local programs.
  3. She can start free or cheap and see value before she commits.
- **Prior Purchases For This Pain:**
  - The $2,500 grant course
  - A $497 "pitch-ready" template bundle
  - A paid grant-alert newsletter she canceled after two months
  - Tickets to three networking events at $35 to $75 each
  - A Canva Pro subscription
  - One session with a business coach she couldn't afford to continue
- **Price Tolerance For Offer:**
  - $0 to $29 a month feels comfortable as a test.
  - $149 a month for a mastermind is a stretch she'd only make after she trusts the community and sees proof, or if the Founding Member rate makes it feel exclusive and limited.
  - A flat-fee grant-writing add-on is attractive if it's tied to a specific, real opportunity.
- **Time Horizon Of Solution:** She wants a clear next step this week and a real funding application submitted within 60 to 90 days. She expects meaningful revenue growth over 6 to 12 months.

### G → Primary Wants

- **Wants to gain:** Capital, clarity on which opportunities fit her, introductions to bankers and buyers, and a group that holds her accountable.
- **Wants to be:** Funding-ready, respected, seen as a serious CEO rather than "a girl with a side hustle," and the kind of woman who lifts others.
- **Wants to do:** Land her first grant or loan, scale production, get into bigger retail, and eventually mentor newer founders herself.
- **Wants to save:** Time she currently spends hunting dead links, money she wastes on overpriced programs, and energy she loses to second-guessing.
- **Wants to avoid:** Scams, wasted applications, looking unprepared in front of a lender, competitive "mean girl" spaces, and having to close her business.

### H → Empathy Map

- **Seeing:** Instagram posts of founders announcing grants and retail deals. Endless "Top 50 grants for Black women" listicles. Pitch competitions she hears about after they close. Rising costs for her ingredients and packaging.
- **Thinking:** "How did she get that? Who told her? What am I missing? Am I doing this wrong? I can't afford another course that doesn't work. There has to be someone who's figured this out in Miami."
- **Hearing:**
  - Her mother asking when she'll get "a real job with benefits"
  - Friends saying "you should apply for a grant!" without knowing how
  - Podcast hosts saying funding is available "if you're ready"
  - Bank reps saying "come back when you have two years of financials"
- **Feeling:** Stretched thin, overlooked, determined but tired, hopeful in bursts, and lonely in the hardest moments.
- **Saying:** "I'm good, just busy." "I'm building with what I have." "I just need someone to tell me exactly what to apply for." "Why is everything so expensive?" "If you hear about anything, send it my way."
- **Doing:**
  - Googling grants at midnight
  - Saving posts she never revisits
  - Attending one networking event a month and leaving with business cards but no follow-up
  - Filling out applications halfway
  - Working her contract job to keep the lights on
  - Quietly asking two trusted friends for advice because she doesn't have a formal circle

### Messaging Note for This Stage

Lead with her pain in her own words, like "40 bookmarked grant links and still no idea what to apply for." Name the problem clearly. Then introduce the *idea* of a curated, local, share-first hub before you pitch features or pricing. She has to feel understood before she'll care about the Fanm Path or the mastermind tier.

---

# Part II

## Avatar Diary: Nadi's Journal

*Three diary entries written in the voice of the Problem Aware avatar. They focus on her dominant negative emotions (overwhelm, isolation and shame) and follow her before, during and after using The Fanm Collective.*

### Entry One: Before Using the Product

*Tuesday, 1:47 a.m.*

The house is so quiet I can hear the refrigerator thinking. Zara fell asleep with her math homework under her cheek, and I carried her to bed. She's heavier than she was last year. Everything is heavier than it was last year.

I'm at the kitchen table with my laptop. The screen's light is the only light, and it's that hospital blue that makes my hands look like they belong to somebody older. I have forty-one grant links bookmarked now. I counted. I opened eleven of them tonight. Six were dead pages. Three closed in August. One wanted a business plan, two years of tax returns, a pitch video, and three letters of recommendation by Friday. The last one was a scam. I know it was a scam because I paid for the last scam.

Twenty-five hundred dollars. I still feel it in my stomach when I think about it, like I swallowed a stone and it never passed. I told nobody, not Mommy, not Tasha, not anyone. I just smiled at brunch and said, "I'm good, just busy."

Tonight on Instagram, a girl I met at a pitch night eight months ago posted a big check. A *grant.* Fifteen thousand dollars. Her face was so happy, and I clicked "like" so fast so nobody would think I was jealous. Then I sat here and cried into a dish towel because I *am* jealous, and I hate that I'm jealous, and I hate that I didn't even know that grant existed. Who told her? What list is she on? What room was she in that I wasn't invited to?

The body butter jars are stacked by the door for Saturday's pop-up. Four hundred units. Labels peeling a little at the corners because I bought the cheap ones. I need the good packaging. I need a real production run. I need fifteen, maybe twenty thousand dollars. Saying the number in my head makes my chest go tight, like a fist closing around my ribs.

Mommy asked again on Sunday when I'll get a "real job with benefits." She didn't mean it mean. That's what makes it hurt.

Some nights it feels like I'm standing in the ocean at Haulover and the water keeps getting deeper. I'm not drowning yet, I'm still standing, but every wave pushes me back a step, and I'm so *tired* of being the only one out here.

There has to be somebody in Miami who's figured this out. There has to be a door. I just can't see it.

Bondye, show me the door. I'm tired of knocking on walls.

### Entry Two: During Their First Use of the Product

*Saturday, 11:20 p.m.*

Tasha sent me a link during the pop-up today. I almost ignored it because people send me links all the time. "Sis, look at this!" And it's always another list.

But she wrote underneath it: *"This one is different. It's local. I'm in it."*

So tonight, after Zara went down, I signed up for the free tier. I didn't put my card in. I'm not doing that again until I know.

I'll be honest with you, journal: my hands were cold the whole time. My shoulders were up by my ears like they're bracing for a hit. I kept waiting for the catch. The upsell, the countdown timer, the "only 3 spots left!" in red letters.

It asked me questions instead. My county. My revenue. What I sell. What I need the money *for.* Nobody ever asks me what I need it for. They just ask what I *have.*

Then the feed loaded, and it was short. That's what got me. Not forty links. *Seven.* Seven things, all South Florida, all open, each one with a little note about why it matched me. One closes in nineteen days. Nineteen days, not "last Tuesday." I actually said "oh" out loud in my empty kitchen.

Then there's this thing called the Fanm Path. It told me where I am, which is not where I wanted to be. It says I'm not funding-ready yet, mostly because my books are a mess and I've never separated my business account properly. Reading that was like somebody turning on the overhead light while I'm still in my bonnet. I felt *seen*, and not in the good way at first. My face got hot. That old shame crawled right up my neck.

But under it, it said: *Here's your next step.* One step. Not twelve.

Then I went to the Ask board and read for almost an hour. A woman in Lauderhill asked whether a certain bank's microloan was worth it, and three women answered her. Real answers, with numbers. Nobody was showing off. One of them said, "I got turned down twice before I got it, don't let the first no scare you." I read that line three times.

I didn't post anything. I'm not there yet. I'm still standing at the edge of the pool with my toes in.

But something unclenched in my chest tonight. Just a little. Like a knot somebody finally started to work loose with their fingernail.

I'm scared to hope. Hope has cost me money before.

The monthly funding clinic is next Thursday. I put it in my calendar. Then I took it out. Then I put it back.

### Entry Three: After Using the Product

*Sunday, 7:05 a.m.*

I'm on the balcony with my coffee, and the sky over North Miami is that soft peach color it only gets for about ten minutes. I almost never see it, because usually I'm asleep after being up all night drowning in tabs. I went to bed at 10:30 last night. I want to write that down: *I went to bed at 10:30.*

Four months now.

I submitted it. The application, the one from my feed, the county one. I submitted it *complete,* with my numbers clean, because the funding assistant walked me through what they actually wanted, and at the clinic the advisor looked at my cash flow and said, "This is a real business." I had to look down at the table so I wouldn't cry in front of fourteen women on a video call.

I don't know if I'll get it. But for the first time, the not-knowing doesn't feel like falling. It feels like waiting. Those are different. I didn't know they were different until now.

My accountability group meets on Wednesdays. There are five of us. Keisha does hair products, Marisol has a bakery in Hialeah, Dominique is a bookkeeper (God sent me Dominique), and Ayana is a doula building an agency. Last week I told them about the $2,500 course. Out loud. My voice shook. And Marisol laughed, not *at* me, and said, "Girl, mine was $3,000, and it came with a *workbook.*" We all screamed. I laughed so hard my stomach hurt. That stone I swallowed? I think it's finally gone.

Here's what I didn't expect: last month, a new woman posted on the Ask board, scared, asking about the same bank microloan I just went through. My fingers started typing before I could talk myself out of it. Real answers, my real numbers. She messaged me after: "Thank you, sis, I thought I was the only one."

*I thought I was the only one.* Lord. That used to be me every single night.

I joined a Circle, the mastermind. One hundred forty-nine dollars a month, and I didn't flinch. Well, I flinched a little. But it wasn't fear this time. It was the feeling of jumping off the dock at Haulover when you *know* how deep the water is.

Zara asked me yesterday what I do for work. I said, "I run a skincare company." Not "I'm trying to," not "I'm figuring it out."

I *run* it.

The sky's turning gold now. Fanm vanyan. I'm not standing alone in the water anymore.

---

# Part III

## The Fanm Collective Brand Identity & Design System

> **Updated in Part VII:** the typography (Jost headings, Playfair Display accents, Bodoni Moda for the logo only), the Forest color, plain-language copy instead of magazine terms ("Monday Matches," not "The Issue"), and the tagline. Use Part VII where they differ.

### Brand Identity

#### Brand Essence

- **Clarity:** She always knows what to apply for and what to do next. The product is the next step, not more information.
- **Sisterhood:** Each one teach one. Established founders (Givers) pass money, knowledge and introductions down to newer founders (Builders).
- **Trust:** Accuracy is the brand. Every resource is current and vetted, and shows a "last verified" date.
- **Local Depth:** Built for Miami-Dade, Broward and Palm Beach: local lenders, local deadlines, local women.
- **Safety:** A vetted, members-only circle with posted guidelines, named moderators and no pitching without permission.
- **Artistry:** The business of a Black woman deserves the visual dignity of a magazine cover. The design is editorial, considered and unhurried, never cluttered or "hustle."
- **Wholeness:** The whole woman, not only the business: money, wellness, and mind, body and soul.

#### Brand Muse

If The Fanm Collective were a person, she would be Solange Knowles: self-possessed, intentional, rooted in her Southern and Black cultural lineage, and an artist who builds rooms for other artists. She is quiet confidence, not loud selling. She is minimal but warm, with earth tones, sculptural shapes, and space to breathe. She is a curator before she is a performer. She values community over celebrity and makes the work feel like a ritual. Every design decision asks one question: *would she put her name on this?*

The visual reference point is a September issue: oversized cover lines, full-bleed portraits, generous white space, and the sense that this edition is the one to keep.

#### Brand Voice

- **Tone:** Warm, direct and composed. It sounds like the big sister who has already been through it and now edits the magazine. It is confident without hype, encouraging without empty inspiration, and never condescending about money or numbers.
- **Language:** Plain English with no jargon, written with an editor's restraint. When a funding term is necessary (CDFI, SBA 7(a), HUBZone), we explain it in one line. Headlines are short and declarative, like cover lines ("Funded, Together." "Your Next Move."). There are occasional nods to the culture and the community ("Fanm vanyan," "sis") where they feel natural, never as decoration.
- **Communication Style:** Solution-oriented and specific. Every piece ends in one clear action ("The move this week"). We name the pain honestly (scattered, shrinking, expensive, lonely), then give the next step. We celebrate giving, not ranking. We don't promise guaranteed funding, and we don't call ourselves "first" or "only." We say what we are built on. The weekly briefing is written and designed as an *issue*, not a notification.

#### Brand Narrative

She's building with less: less money, less help, and fewer programs every year. The help that's left is scattered across forty bookmarked links, half of them expired, and the expert help that works costs more than her monthly revenue. Too often, she's doing it alone in rooms where women compete instead of share. The Fanm Collective changes that. It is a curated South Florida funding and growth hub where Black women founders in Miami-Dade, Broward and Palm Beach open one weekly issue and see exactly which opportunities fit their business, what to do next, and who has walked the road before them. Through the Fanm Path, a funding assistant with a live monthly clinic, small accountability pods, the Ask board and Giver-led mastermind Circles, established founders pass resources down to newer ones, and newer founders grow into Givers themselves. From scattered to funded, together.

### Design System

#### Color Palette

##### Primary Colors

- **Gradient Base:** The Fanm dusk gradient is the brand's identity. It is a warm, tonal fade from cream paper through blush, ochre and terracotta into oxblood, cocoa and ink, like late light on a stucco wall in Little Haiti. It is used sparingly, as a mood rather than a decoration: on cover overlays, Fanm Path progress and section dividers. It is never used behind body text.

```css
background: linear-gradient(160deg, #F4EEE4 0%, #E9C6B1 18%, #C8913A 38%, #B5552F 56%, #7A2E2A 72%, #4A2C22 86%, #161412 100%);
```

- **Primary Colors (Extracted from gradient):**
  - **Paper** `#F4EEE4`: Openness
  - **Blush** `#E9C6B1`: Tenderness
  - **Ochre** `#C8913A`: Prosperity
  - **Terracotta** `#B5552F`: Rootedness
  - **Oxblood** `#7A2E2A`: Courage
  - **Cocoa** `#4A2C22`: Heritage
  - **Ink** `#161412`: Authority

> Usage note: Paper and Ink do most of the work, roughly 80% of every screen, the way a magazine page is mostly paper and type. Terracotta is the signature accent for primary buttons, links and the active state (white text passes AA). Oxblood and Cocoa are for full-bleed color-block sections with Paper text. Blush and Ochre are background washes and highlights only, with Ink text.

##### Secondary Colors

- **Ink (primary text, used in place of dark blue):** `#161412`. A warm near-black reads more editorial than blue-black.
- **Medium Gray (secondary text):** `#6B635A`, a warm taupe for bylines, metadata and captions
- **Light Gray (backgrounds):** `#E8DFD0`, called Bone, for cards, rules and alternate sections against Paper
- **White:** `#FFFFFF`, used sparingly for image mats and modal surfaces
- **Black:** `#0A0908`, for full-bleed photography frames and dark-mode depth

##### Functional Colors

The functional colors are muted to sit inside the earth palette, and each passes AA on Paper.

- **Success:** `#4F6B3A` (Palm: application submitted, step completed, ask answered)
- **Warning:** `#9A5B0F` (Amber: deadline within 7 days, eligibility not yet confirmed)
- **Error:** `#A3271F` (Rouge: form errors, expired or closed opportunity)
- **Info:** `#2F5E73` (Atlantic: tips, "last verified" notes, clinic reminders)

#### Typography

##### Font Family

- **Primary Font: Jost.** Jost is a free geometric sans inspired by Futura, the typeface of fashion editorials and runway invitations. In uppercase with wide tracking it gives navigation, kickers and labels a couture feel. In sentence case at 17px, it stays clean and readable for body copy and UI on a phone. It is variable, open-source and lightweight for a PWA.
- **Secondary Font: Bodoni Moda.** Bodoni Moda is a free, high-contrast Didone serif with optical sizes. It is the visual language of a September issue: dramatic thick-and-thin strokes, elegant italics and real presence at 100px and above. It is used for cover lines, H1–H3, Path chapter titles, pull quotes and Giver spotlights. Its italic is the brand's emotional voice. Because its hairlines are delicate, it is never used below 24px.
- **Accent Font: DM Mono.** DM Mono is a free monospace for the "masthead metadata" layer: issue numbers, dates, deadlines, dollar amounts, county tags and "last verified" stamps. Monospaced figures line up cleanly in resource listings and give the product the precision of a well-kept archive.

##### Font Sizes

| Style | Font | rem | px | Line Height |
|---|---|---|---|---|
| **Display (Cover Line)** | Bodoni Moda (Regular / Italic) | 8rem | 128px | 0.9 |
| **H1** | Bodoni Moda | 4.5rem | 72px | 1.0 |
| **H2** | Bodoni Moda | 3.25rem | 52px | 1.05 |
| **H3** | Bodoni Moda | 2.25rem | 36px | 1.15 |
| **H4** | Jost (Medium) | 1.5rem | 24px | 1.3 |
| **H5** | Jost (Medium, uppercase, 0.12em tracking) | 1rem | 16px | 1.4 |
| **H6 (Kicker)** | Jost (Medium, uppercase, 0.2em tracking) | 0.8125rem | 13px | 1.4 |
| **Body Regular** | Jost | 1.0625rem | 17px | 1.7 |
| **Body Small** | Jost | 0.875rem | 14px | 1.6 |
| **Body XSmall** | Jost | 0.75rem | 12px | 1.5 |
| **Pull Quote** | Bodoni Moda (Italic) | 2.5rem | 40px | 1.15 |
| **Caption / Metadata** | DM Mono (uppercase, 0.08em tracking) | 0.75rem | 12px | 1.4 |

> Responsive scaling: on mobile (below `md`), Display scales to 3.75rem (60px), H1 to 3rem (48px), H2 to 2.25rem (36px), H3 to 1.75rem (28px) and Pull Quote to 1.75rem (28px). Use `clamp()` so type grows fluidly between breakpoints. Body text never drops below 17px for long-form reading. Headlines use tight negative tracking (−0.02em) above 48px.

##### Font Weights

- **Light (300):** Jost for large intro decks and stand-firsts under headlines
- **Regular (400):** Body copy and Bodoni Moda headlines. Didone display type looks most elegant at regular weight.
- **Medium (500):** Jost for navigation, kickers, labels and buttons
- **Semibold (600):** Bodoni Moda for cover lines that need extra weight over photography
- **Bold (700):** Rare emphasis only. Key figures such as dollar amounts and deadlines are set in DM Mono Medium instead of bold.

#### Editorial Layout & Art Direction

- **Magazine Grid:** A 12-column grid on desktop with asymmetric spreads, such as a 7/5 image-and-text split, offset columns and a full-bleed portrait beside a narrow text column. It collapses to a 4-column grid on mobile. Margins are generous: white space is the luxury.
- **Cover Treatment:** The weekly briefing opens like a magazine cover, with a full-bleed member portrait or still life, an oversized Bodoni cover line, a DM Mono masthead strip ("ISSUE NO. 12 · WEEK OF DEC 14 · MIAMI-DADE"), and two or three cover lines that tease the week's top matches.
- **Departments:** Sections are named and treated like magazine departments: *The Issue* (weekly briefing), *The Edit* (matched resource feed), *The Path* (Fanm Path), *The Clinic* (funding assistant), *The Table* (Ask board and Give menu), *Circles* (masterminds) and *The Library* (Learn).
- **Editorial Devices:**
  - Kickers above headlines in tracked uppercase
  - Drop caps in Bodoni Moda on Learn guides
  - Pull quotes from Givers in large italics
  - Thin 1px Ink rules as dividers
  - Numbered lists styled as tables of contents
  - Bylines on every guide and spotlight ("Words by…," "Photographed by…")
- **Photography:** Editorial, never stock.
  - Real South Florida founders in their own spaces, such as a kitchen studio in North Miami, a salon in Lauderhill, or a pop-up table in Wynwood
  - Natural window light, warm film grain, and shadows from palms and jalousie windows
  - Tonal, color-blocked sets in terracotta, blush and ochre, with sculptural product still lifes
  - Composed, direct-to-camera portraits that read as dignified rather than "hustle"
  - No laptop-and-latte stock photos and no forced smiles
- **Image Ratios:** 4:5 portrait for covers and spotlights, 3:2 for features, 1:1 for directory avatars and 21:9 for cinematic section breaks
- **Restraint Rule:** Each screen gets one hero moment: one big headline or one big image, not both competing. Color appears as considered blocks, not scattered accents.

#### UI Components

##### 21st.dev Components

- **Navigation:** A minimal top masthead bar with the wordmark centered, a bottom tab bar on mobile (Issue, Edit, Path, Table, Profile), and a full-screen overlay menu on desktop styled like a table of contents
- **Layout:** Editorial hero sections, asymmetric split layouts, full-bleed image blocks, bento grids for the weekly issue, and sticky mastheads
- **Forms:** Multi-step onboarding presented as "Tell us your story" chapters (stage, industry, county, revenue band, goals), underline-only inputs with no boxes, segmented controls, file upload for loan packages, and search with filters
- **Feedback:** Toasts, inline alerts, editorial empty states (a short italic line and one action), skeleton loaders and confirmation dialogs
- **Data Display:** Resource listings, badges and chips (county, deadline, "last verified"), avatars, the directory index, progress bars and stat figures
- **Disclosure:** Accordions for eligibility details, tabs (Matched, Saved, Applied), tooltips for funding terms, and bottom sheets on mobile

##### MagicUI Components

Motion is used with restraint. It should feel like turning a page, not a light show.

- **Text Reveal / Blur Fade:** Cover lines and headlines reveal line by line on load and on scroll
- **Marquee:** A slow, tracked-uppercase ticker of member business names and Giver spotlights across the landing page, like a magazine credits strip
- **Number Ticker:** Counts up the week's matched opportunities and community figures, set in DM Mono
- **Animated List:** This week's matched opportunities settle into *The Issue* one at a time on Monday mornings
- **Border Beam:** A thin, slow Terracotta line traces the border of the "Top match" card and the Founding Member offer
- **Hero Video Dialog:** Opens event replays and founder story films from a full-bleed poster frame

##### reactbits.dev Components

- **Navigation:** Animated underline indicators and a staggered full-screen menu reveal
- **Layout:** Masonry and offset galleries for the member directory, events and the past-issues archive
- **Forms:** Animated underline inputs and focus states for onboarding and the Ask composer
- **Text Animations:** Split-text and scroll-reveal headline effects for cover lines and section openers, used once per screen
- **Data Display:** Hover-reveal portrait cards for Giver profiles and a rolling gallery for event replays
- **Disclosure:** Animated accordions and fade-content reveals for eligibility and FAQ sections
- **Backgrounds:** A subtle grain and noise texture over Paper for a printed, tactile feel

##### Custom Components

- **The Issue (Weekly Briefing Cover):** The Monday home screen, designed as a magazine cover. It includes a masthead strip with the issue number, date and county, a full-bleed image, a cover line, and the contents: top matched opportunities with deadline countdowns, her next Fanm Path step, replies to her asks, and asks she could help with.
- **Editorial Resource Listing:** The core unit of the product, styled like a magazine listing instead of a generic card. It has a kicker (category and county), a Bodoni title, the amount or benefit in DM Mono, who qualifies, the deadline (Amber within 7 days), a "Last verified" stamp, and a match-reason line in italics ("Matched because: Broward, product-based, under $100K"). It ends with one Terracotta "Next step" action plus Save and Ask about this.
- **The Path (Chapter Stepper):** The Fanm Path styled as a table of contents: *I. Idea → II. Launch → III. Loan-ready → IV. Funded → V. Scale.* Each chapter has a numbered checklist. The current chapter is set large in Bodoni italic, and a fine gradient rule fills as she progresses.
- **Funding Readiness Meter:** A funding assistant widget that scores readiness across documents, financials, credit, business plan and pitch. It shows what is missing in plain English and links to the next monthly live clinic and the grant-writing add-on.
- **The Table (Ask & Give Board):** Builder ask cards ("Need a review of my SBA loan package") with category chips, plus a Giver claim flow (office hours, mentor pairing, template, review, introduction, micro-grant). A private message opens only after a Giver accepts. Givers are featured in editorial "Giver Spotlight" portraits and badges, never leaderboards.

#### Micro-Interactions

- **Button Hover:** Primary buttons are square-cornered Terracotta with Paper text. On hover, the fill darkens to Oxblood over 250ms ease-out and a thin arrow slides 4px right. Text buttons draw a 1px Ink underline left to right.
- **Form Focus:** Underline-only inputs thicken from 1px to 2px and turn Terracotta over 200ms. The label lifts into a tracked-uppercase kicker above the field. Validation messages fade in, set in DM Mono.
- **Loading States:** Skeletons appear as Bone-colored blocks in the exact shape of the editorial layout (a cover block, headline lines and a listing grid), with a slow, warm shimmer. The issue loads in sections so the cover appears first.
- **Success Actions:** Saving a resource fills the bookmark icon with a quick spring. Completing a checklist step draws an ink line through the item, like an editor's mark. Finishing a Path chapter shows a full-screen "Chapter complete" moment with an italic Bodoni headline that fades in, quiet and ceremonial instead of confetti.
- **Navigation:** Page transitions crossfade with a 16px vertical rise, like a page turning. Tab icons switch from outline to filled with a 200ms crossfade, and an underline indicator glides between tabs.
- **Scrolling:** Headlines reveal line by line as they enter the viewport. Full-bleed images have a gentle 5% parallax on desktop only. The masthead condenses into a slim bar after 24px of scroll. Deadline chips within 7 days pulse once on first view.

#### Responsive Design

- **Mobile-First Approach:** Our core user is time-poor and mobile-first, often reading on her phone between jobs, pop-ups and school pickup. Every screen is designed for a 375px viewport first, like a magazine's digital edition, then enhanced into full spreads on larger screens. One PWA build serves the app and the website with full parity.
- **Breakpoints:**
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px
  - `2xl`: 1536px
- **Mobile Adaptations:**
  - A bottom tab bar for primary navigation, with a full-screen table-of-contents menu (hamburger) for secondary pages
  - Asymmetric spreads collapse to a single column, with the image first, then the kicker, headline and text
  - Cover lines scale down with `clamp()` but stay oversized relative to body text, keeping the editorial drama
  - Touch targets of at least 44×44px, with primary actions placed within thumb reach at the bottom of the screen
  - Bottom sheets instead of modals for filters, eligibility details and the Ask composer
  - Condensed listings that show the deadline, amount and next step first, with eligibility details behind an accordion
  - Art-directed images with a separate 4:5 mobile crop through `<picture>`, so faces are never cut off
  - Installable PWA with offline caching of saved resources, the current issue and the Fanm Path checklist

#### Accessibility

- **Color Contrast (WCAG AA):** All body text meets 4.5:1 and large text meets 3:1. Ink on Paper is about 16:1. Terracotta is used for buttons with Paper or white text, and for large type only. It is never used for body text on Paper. Blush and Ochre never carry light text. Text over photography always sits on a scrim or a solid color block.
- **Keyboard Navigation:** Every interactive element is reachable and operable by keyboard in a logical tab order. The app includes skip-to-content links, and focus is trapped and restored in dialogs, overlays and bottom sheets.
- **Screen Reader Support (ARIA):** We use semantic HTML first (`article`, `header`, `nav`, `figure` and `figcaption`) and ARIA where needed. Examples include `aria-live` for toasts and feed updates, labeled icon buttons, `aria-current` for the active Path chapter, and descriptive alt text for every editorial image, written like a photo caption.
- **Visible Focus Indicators:** A 2px Terracotta focus ring with a 3px offset appears on all focusable elements (an Ochre ring in dark mode) and is never removed.
- **Respect for Reduced Motion:** When `prefers-reduced-motion` is set, text reveals, the marquee, parallax, tickers and page transitions are disabled or replaced with simple fades. No content depends on animation to be understood.
- **Typography Safeguards:** Bodoni Moda is never used below 24px. Body text is at least 17px with a 1.7 line height. Line length is capped at about 68 characters.
- **Additional Commitments:** Status is never conveyed by color alone (deadline chips include text and icons), text can be resized to 200% without loss, and copy uses plain language at roughly an 8th-grade reading level.

#### Dark/Light Mode

Both modes are supported and implemented with DaisyUI themes.

- **`fanm-light`, "Day Edition":** Paper backgrounds, Ink text, Bone cards and Terracotta accents. It feels like a printed issue in afternoon light.
- **`fanm-dark`, "Night Edition":** Ink `#161412` backgrounds, Paper text, Cocoa cards and Ochre and Blush accents. It feels like the same magazine read by lamplight. This matters because many members do their business planning late at night.

The app detects the system preference automatically through `prefers-color-scheme` on first load. A user-selectable toggle in the profile menu (Day and Night) overrides it, and the choice is saved per user.

### Implementation Guidelines

#### CSS Framework

- **Tailwind CSS:** Utility-first styling, with design tokens mapped into `tailwind.config` (colors, fonts including the `mono` family, spacing, radius and a 12-column editorial grid)
- **DaisyUI:** Component classes and the `fanm-light` (Day Edition) and `fanm-dark` (Night Edition) theme definitions. Default component radii are overridden to square corners.
- **Custom Utilities:**
  - `bg-fanm-dusk` (the brand gradient)
  - `.kicker` (tracked-uppercase label)
  - `.cover-line` (fluid `clamp()` Display type)
  - `.drop-cap`
  - `.rule` (1px Ink divider)
  - `.grain` (paper texture overlay)
  - `.stamp-verified` (DM Mono "last verified" badge)
  - `.deadline-urgent`
  - Safe-area padding utilities for installed PWA mode

#### Animation Library

- **Framer Motion:** Used for complex animations such as page-turn transitions, line-by-line headline reveals, the Path chapter stepper, the animated list in *The Issue*, bottom sheet gestures, and layout animations when listings are saved or filtered
- **Tailwind Animations:** Used for simple effects such as hover states, fades, the single pulse on urgent deadlines and the skeleton shimmer
- **Motion Principles:** Use slow, confident easing (`cubic-bezier(0.22, 1, 0.36, 1)`), durations of 250–600ms and one animated moment per screen. All animations respect `prefers-reduced-motion` through Framer Motion's `useReducedMotion` and Tailwind's `motion-safe:` and `motion-reduce:` variants.

#### Icon System

- **Heroicons:** The primary icon set, outline only at a thin 1.5px stroke to match the editorial line weight, at 24px standard and 20px in dense UI. Solid variants are used only for active tab states.
- **Custom SVGs:** The Fanm Collective wordmark and monogram, Roman-numeral Path chapter marks (I–V), Giver and Builder role marks, the "Last verified" stamp, and county markers for Miami-Dade, Broward and Palm Beach. They are drawn on the same 24px grid and stroke weight as Heroicons. Icons are used sparingly, because type does the talking.

#### Asset Management

- **SVG:** Icons, the wordmark, chapter marks, badges and the grain texture tile
- **WebP:** Editorial photography of members, events, Giver spotlights and still lifes, with AVIF where supported and a JPG fallback. Images use art-directed crops through `<picture>` (4:5 mobile, 3:2 and 21:9 desktop), are lazy-loaded with responsive `srcset`, and use a blurred Paper-toned placeholder.
- **MP4/WebM:** Event replays, founder story films and slow ambient cover loops. Clips are muted by default, include captions, and offer a static poster frame fallback.
- **WOFF2:** Self-hosted, subset Jost, Bodoni Moda and DM Mono files with `font-display: swap`. Only the weights and italics in use are loaded.

#### Code Structure

- **Component-Based Architecture:** Small, reusable components (IssueCover, ResourceListing, PathChapter, ReadinessMeter, AskCard, GiverSpotlight, PullQuote, Kicker) composed into department screens. Code is organized by department (`/issue`, `/edit`, `/path`, `/clinic`, `/table`, `/circles`, `/library`), with shared UI in `/components/ui` and editorial primitives in `/components/editorial`.
- **Utility-First CSS:** Tailwind utilities in markup, with design tokens as the single source of truth. No hard-coded hex values or font sizes in components.
- **Responsive Variants:** Mobile styles are the default, with `sm:` through `2xl:` variants layered on top. Component props handle layout (`cover`, `spread`, `column`) and density (`compact` and `comfortable`) instead of separate mobile and desktop components.
- **Data-Driven Content:** Resource listings carry `lastVerified`, `county`, `eligibility` and `deadline` fields, and editorial pieces carry `kicker`, `byline` and `imageCredit`. That lets the Curator, Matcher and Writer AI agents publish each week's issue without UI changes.

### Design Tokens

```json
{
  "colors": {
    "primary": {
      "paper": "#F4EEE4",
      "blush": "#E9C6B1",
      "ochre": "#C8913A",
      "terracotta": "#B5552F",
      "oxblood": "#7A2E2A",
      "cocoa": "#4A2C22",
      "ink": "#161412"
    },
    "neutral": {
      "ink": "#161412",
      "mediumGray": "#6B635A",
      "lightGray": "#E8DFD0",
      "white": "#FFFFFF",
      "black": "#0A0908"
    },
    "functional": {
      "success": "#4F6B3A",
      "warning": "#9A5B0F",
      "error": "#A3271F",
      "info": "#2F5E73"
    }
  },
  "typography": {
    "fontFamily": {
      "primary": "Jost, sans-serif",
      "secondary": "Bodoni Moda, serif",
      "mono": "DM Mono, monospace"
    }
  },
  "spacing": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    "md": "1rem",
    "lg": "1.5rem",
    "xl": "2.5rem",
    "2xl": "4rem",
    "3xl": "6rem"
  },
  "borderRadius": {
    "sm": "0",
    "md": "0",
    "lg": "0.125rem",
    "xl": "0.25rem",
    "full": "9999px"
  }
}
```

---

# Part IV

## The Fanm Collective — Landing Page PRD

*Page architecture, UI components and build requirements for the public front door of The Fanm Collective PWA.*
*Companion to SPEC.md (build spec) and the Brand Identity & Design System. Built in Claude Code by the agent suite, on Supabase and Netlify.*

---

> **Updated in Part VII:** the final section order, hero, copy and new sections (at-a-glance band, Scorecard band, "Which one are you?", results slider, partner logos, Partners & investors). The technical requirements below still apply.

### 0. Context & Ground Rules

**What this page is:** The logged-out home route (`/`) of the PWA. It turns a Problem Aware visitor into a free member, a Founding Member, a Giver, or a sponsor lead. The "Join free" button hands off to **Screen 1: Welcome and onboarding** in SPEC.md. It is one codebase and one deploy, and it works the same on a phone and in a browser.

**Who it's for:**
1. **Builders (primary):** Black women founders in Miami-Dade, Broward and Palm Beach, from idea stage to about $250K a year in revenue. The page is written for the *Problem Aware* Builder: she feels the pain but doesn't know a fix like this exists.
2. **Givers (secondary):** Established founders, 3+ years or $250K+, who want to give back and be seen.
3. **Sponsors (buyers of reach):** Banks, corporations and economic development groups.

**The reader we're writing to:** Nadège "Nadi" Pierre, 3 years in, about $85K a year, a skincare brand, 41 bookmarked grant links, one $2,500 course that went nowhere, and alone at 1 a.m. Every section should answer something she wrote in her journal.

**What this page adapts from the generic B2B template:** It keeps the structure but changes the substance.

| B2B template element | Fanm adaptation | Why |
|---|---|---|
| "Trusted by 500+" badge, client logo bar | A place-based badge and a "resources we curate" list (names, not logos) | Pre-launch. We never fake proof or imply partnerships. |
| ROI calculator | "The Real Cost of Going It Alone" calculator | Uses real market prices from the brief, not invented ROI |
| Customer case study and testimonials | "Founding Voices," with real quotes only and sample content clearly labeled for the demo | We don't fabricate testimonials |
| Enterprise tier | "For Sponsors" section | Sponsors are the third buyer |
| Integrations & Security | "Safe by Design" and "Where the Money Is" | Her objections are safety and trust, not SOC 2 |
| Power words ("Transform," "Accelerate") | Editorial cover lines in the Fanm voice | Brand voice: composed, never hype |
| 8px radius, drop shadows, bounce easing | Square corners, 1px rules, slow editorial easing | Design system: magazine, not SaaS |

**Hard rules (from the brief, the spec and the brand):**
- **No fake proof:** No invented member counts, testimonials, logos or results. Any sample content shows a visible `SAMPLE` label.
- **No guaranteed funding:** Never write "get funded" as a promise. Write "get funding-ready," "know what to apply for," and so on.
- **No "first" or "only":** Use "built on each one teach one" instead.
- **Audience, not eligibility:** The page speaks *to* Black women founders. No money on this page is awarded by race. Counsel must review the public positioning before launch (see the brief's Guardrails).
- **Partners:** Don't use any third-party logo without written permission. Curated resources appear as text names with a "Fanm curates public resources and is not affiliated with these organizations" note.
- **Keep private things private:** Nothing from Solopreneur Studio or SMAKK appears in copy, assets or the repo.
- **Demo scope:** No payments in the demo. Paid CTAs open a "Reserve your spot" form, not a checkout.

---

### Page Architecture & UI Components

#### 1. Navigation Bar (Masthead)

**Requirements:**
- **Position:** A sticky header that stays visible on scroll
- **Components:**
  - **Wordmark** (centered on desktop, left on mobile), set in Bodoni Moda and linked to `/`
  - **Primary links** (Jost, uppercase, 0.2em tracking): *The Issue* (how it works), *The Path*, *Community*, *Pricing*, *For Sponsors*
  - **Secondary actions:** "Join Free" (primary CTA, Terracotta, square corners) and "Sign In" (text link that opens the magic-link modal)
- **Masthead strip (desktop only):** A 28px DM Mono line above the nav that reads `ISSUE NO. 01 · WEEK OF DEC 14 · MIAMI-DADE · BROWARD · PALM BEACH`. The week updates automatically.

**Behavior:**
- **Desktop:** Horizontal links split around the centered wordmark
- **Mobile:** The hamburger opens a full-screen "Contents" overlay: Paper background, links set in Bodoni Moda at 36px with Roman numerals (I–V), and staggered fade-in
- **Hero to scroll:** The header is transparent over the hero image with Paper text. After 24px of scroll it becomes a solid Paper background with Ink text and a 1px Ink bottom rule, and condenses to the slim height.

**Specifications:**
- **Height:** 72px on desktop (56px condensed), 60px on mobile
- **Max-width:** 1440px, centered
- **Z-index:** 1000
- **Accessibility:** `<nav aria-label="Primary">`, skip-to-content link as the first focusable element, and focus trapped inside the mobile overlay

---

#### 2. Hero Section (The Cover)

**Requirements:**
- **Layout:** A 60/40 split: the cover copy on the left (7 columns) and a full-bleed editorial portrait on the right (5 columns) that bleeds to the viewport edge. It's an asymmetric, magazine-cover feel.

**Copy Structure:**
- **Pre-headline (kicker badge):** A place-based credibility marker, not a fake number
  - Copy: `MADE IN SOUTH FLORIDA · FOR BLACK WOMEN FOUNDERS`
  - Style: DM Mono, uppercase, 12px, a 1px Ink border, square corners and a small palm or pin icon. This replaces the template's pill badge.
- **Cover line (H1):** Bodoni Moda Display, set in 2–3 lines
  - **Primary:** "From Scattered to Funded, *Together.*" (the italic on *Together* is the brand's emotional voice)
  - **A/B alternatives (60–80 characters):**
    - "Know Exactly What to Apply For, and What to Do Next. Every Week."
    - "Stop Saving Grant Links. Start Getting Funding-Ready, Together."
- **Deck (subheadline):** Jost Light, 20px, 150–200 characters
  - "One weekly issue with the South Florida grants, loans and mentors that fit your business, your next step, and a circle of founders who share what they know."
- **Trust row (replaces the client logo bar):** One DM Mono line listing the kinds of local resources curated: `SBDC · CDFI LOAN FUNDS · MICROLOANS · SCORE MENTORS · COUNTY PROGRAMS`. There are no logos (see the hard rules). A small link reads "See what we curate ↓."

**Dual CTA Strategy:**
- **Primary:** "Join Free" (a large Terracotta button that routes to onboarding)
- **Secondary:** "Take the 2-Minute Tour" (an outline button that opens the tour video in a dialog; see Section 10)
- **Micro-copy under the CTAs** (DM Mono, 12px): `FREE TO START · NO CREDIT CARD · FOUNDING RATE FOR THE FIRST 100`

**Visual Component:**
- **Type:** An editorial portrait plus a floating product "proof card," replacing the SaaS dashboard screenshot
  - **Portrait:** A Black woman founder in her own workspace, such as a kitchen studio with warm window light and palm shadows, color-blocked in terracotta and blush, at a 4:5 ratio. For the demo, use a licensed or commissioned image or a clearly credited placeholder. Do not use a photo of any public figure.
  - **Floating card overlay:** A real UI fragment of *The Issue*, the weekly briefing, overlapping the portrait's lower-left edge. It shows one matched resource listing with a kicker (`LOAN · BROWARD`), a title, a DM Mono deadline countdown ("Closes in 19 days"), a "Last verified Dec 8" stamp, and a "Next step →" button. Label it `SAMPLE` in the demo.
- **Motion:** The cover line reveals line by line (Text Reveal, 600ms stagger). The proof card rises 16px and fades in 400ms later. There is no looping video in the hero, which keeps it calm and fast.
- **Image:** At least 1200×1500px source, AVIF/WebP with art-directed crops (`<picture>`: 4:5 mobile, 3:4 desktop), preloaded as the LCP image

**Technical Specifications:**
- **Height:** 90vh minimum on desktop, auto on mobile
- **Background:** Paper with the `.grain` texture overlay. The Fanm dusk gradient appears only as a thin 4px rule under the masthead or a soft wash behind the portrait.
- **Breakpoint:** Stacks at 1024px. On mobile, the order is image (cropped 4:5) → kicker → cover line → deck → CTAs.
- **CTA buttons:** 52px tall on desktop, 48px minimum touch target on mobile
- **Analytics:** `hero_cta_click {cta: join_free | tour}`

---

#### 3. Problem / Pain Point Section

**Purpose:** Problem awareness. This is the "she feels seen" moment. The copy uses her own language from the avatar and the journal.

**Section headline (H2, question format):**
- **Primary:** "Forty Grant Links Saved. *Still No Idea What to Apply For?*"
- **Alternative:** "Building With Less, and Doing It Alone?"

**Problem statements:** A 3-column grid set like a magazine department, with a Roman numeral, kicker and short paragraph

| | Kicker | Title (H3) | Body |
|---|---|---|---|
| I | THE NOISE | Scattered & Out of Date | Half the links are dead, the rest closed last month, and nobody tells you who actually qualifies. |
| II | THE PRICE | Help You Can't Afford | The expert help that works, like grant writers and masterminds, costs more than a good month of revenue. |
| III | THE SILENCE | Building Alone | Too many rooms reward competing over sharing. You end up figuring it out at 1 a.m. by yourself. |

**Supporting statistics:** Each statement has one large figure in Bodoni Moda at 56px, with a DM Mono source line under it.
- I: **"Shrinking"**, with the line "Federal programs for small and disadvantaged businesses were sharply cut back in 2026," source OpenGrants. *Verify the exact wording before publishing.*
- II: **"$1,500–$5,000"**, with the line "Typical cost of one grant proposal from a professional writer," source the Fanm competitive brief and market rates
- III: **"1/6"**, with the line "Average revenue of Black women-owned businesses compared with all women-owned businesses," source Brookings
- Every stat links to its source. The **Content Curator** agent verifies each figure and date before deploy, and nothing ships uncited.

**Visual treatment:** No icons. Roman numerals and thin 1px Ink rules between columns do the work, and an optional small Ink line illustration (a scattered stack of paper) sits above column I only.

**Closing line (centered, Bodoni italic Pull Quote, 40px):** "You don't need more information. You need to know your next move."

**Technical Specifications:**
- **Background:** Bone `#E8DFD0`, contrasting with the Paper hero
- **Padding:** 120px top/bottom on desktop, 80px on mobile
- **Grid:** CSS Grid with 3 columns on desktop, 1 on mobile, and a 1px vertical Ink rule between columns (horizontal when stacked)
- **Typography:** H2 52px (Bodoni Moda), body 17px (Jost), stats 56px (Bodoni Moda), sources 12px (DM Mono)
- **Animation:** Blur Fade in on scroll, with a 100ms stagger between columns

---

#### 4. Solution Positioning Section

**Purpose:** Position Fanm as the answer, with the philosophy before the features.

**Headline (H2):** "One Weekly Issue. One Next Step. *One Circle That Shares.*"

**Solution narrative (3 short paragraphs, with a Bodoni drop cap on paragraph 1):**
1. **Bridge:** The money hasn't disappeared, but it has moved. As national, demographic-only programs shrink, the paths that remain are local: CDFI loan funds, county programs, SBDC advisors, microloans and corporate partners. They're real, but they're scattered and change often.
2. **Approach:** The Fanm Collective curates South Florida's funding and growth resources, checks them, and matches them to your stage, county and goals. Every Monday you get *The Issue*: the few things that fit you this week, with deadlines and one clear next step, plus a staged path from idea to funded.
3. **Outcome:** You stop searching and start moving. You get funding-ready faster and for less, inside a vetted circle where established founders pass down money, knowledge and introductions.

**Visual proof:** A "Before / After" spread in two columns
- **Before:** A grayscale, slightly chaotic collage of a browser with 41 tabs, sticky notes, a "Page not found" error and a closed-deadline notice. Label it `BEFORE · 1:47 A.M.`
- **After:** A clean Paper card of *The Issue* showing 3 matched listings, a "Your next step" line and "2 replies to your ask." Label it `AFTER · MONDAY, 7:05 A.M.`
- This visual nods to the diary entries ("Before" and "After") without quoting them.

**Unique value callout:** A full-width Ink block with Paper text and a Terracotta left rule
> "Other platforms give you more resources. Fanm gives you *your* next step, and a sister who's already taken it."

**Technical Specifications:**
- **Layout:** Centered narrative column with a max-width of 680px (about 68 characters per line). The visual takes 60% of the width on desktop and full width on mobile.
- **Animation:** Paragraphs fade in on scroll, and the Before card subtly desaturates as the After card slides up 16px
- **Background:** Paper, minimal

---

#### 5. Features & Benefits Section ("Inside the Collective")

**Purpose:** Each capability tied to an outcome she cares about. Each feature is named like a magazine department.

**Structure:** 6 alternating feature spreads. Each one has a kicker, Roman numeral, H3, benefit copy (3–4 sentences), an outcome line in DM Mono, and a real UI screenshot from the app (or `SAMPLE`-labeled).

| # | Department | Feature (H3) | Benefit copy (draft) | Outcome line | Visual |
|---|---|---|---|---|---|
| I | THE ISSUE | Your Week, Edited | Every Monday, one issue: your top matched opportunities with deadlines, your next step, replies to your asks, and asks you could help with. Open it once and know what this week is for. | `3 MATCHES · 1 NEXT STEP · EVERY MONDAY` | Weekly briefing screen (Screen 2) |
| II | THE EDIT | Matched, Not Listed | Grants, loans, mentors and trainings filtered to your county, stage and revenue. Each listing shows who qualifies, the deadline and a "last verified" date, so you never chase a dead link again. | `EVERY LISTING VERIFIED · DATE SHOWN` | For You feed (Screen 3) |
| III | THE PATH | Idea to Funded, in Chapters | A five-chapter roadmap: Idea, Launch, Loan-ready, Funded and Scale, with a checklist for each. Every step links to the resource or guide that gets it done. | `5 CHAPTERS · ONE CHECKLIST AT A TIME` | Fanm Path (Screen 4) |
| IV | THE CLINIC | Funding-Ready, With Help | A funding assistant shows what's missing from your package in plain English. A live clinic each month puts your questions in front of an advisor. Expert grant writing is available as a flat-fee add-on at member rates. | `MONTHLY LIVE CLINIC · FLAT-FEE GRANT WRITING` | Readiness meter |
| V | THE TABLE | Ask. Give. Repeat. | Post a specific need, like a loan package review or a Miami packaging supplier, and established founders claim it. As you grow, you become a Giver too. | `BUILDERS ASK · GIVERS ANSWER` | Give & Ask (Screen 6) |
| VI | CIRCLES | Small Rooms, Real Accountability | Accountability pods of 4 to 6 members, plus 6-month mastermind Circles led by established founders. It's the room you couldn't afford, at a fraction of the usual price. | `PODS OF 4–6 · 6-MONTH CIRCLES` | Pod and Circle card |

**Layout pattern:** I: text left, image right · II: image left, text right · and alternating from there. Each image sits in a white mat with a 1px Ink frame and a DM Mono figure caption (`FIG. I — THE ISSUE, WEEK OF DEC 14`).

**Technical Specifications:**
- **Block container:** Full-width with a 1200px max content width and 120px between spreads
- **Images:** A 4:3 phone-in-frame or cropped UI, 600×450 minimum display, @2x sources, WebP
- **Responsive:** Stacks at 768px with the image first
- **Animation:** Fade plus a 16px rise on scroll, with the numeral, then the headline, then the copy (100ms stagger)

---

#### 6. "The Real Cost of Going It Alone" Calculator (replaces the ROI Calculator)

**Purpose:** A personal, honest value demonstration that compares what the help costs on the open market with what it costs inside Fanm, using the brief's market prices. It makes no invented "results."

**Input fields:**
- **Grant or loan applications you plan this year** (slider, 0–10, default 2)
- **Would you hire a grant writer for them?** (toggle, default on)
- **Months you'd want mastermind or coaching support** (slider, 0–12, default 6)
- **Hours a week you spend hunting for funding and resources** (slider, 0–15, default 4)
- **What an hour of your time is worth** (currency input, default $25, minimum $0)

**Calculation logic (all assumptions shown on screen):**

```js
// Market rates from the Fanm competitive brief (Dec 2026). Show as ranges; use midpoints.
const GRANT_WRITER_PER_PROPOSAL = 3000;   // brief: $1,500–$5,000 per proposal
const MASTERMIND_PER_MONTH = 275;         // brief: $250–$300 per month

// Fanm pricing (from the brief; confirm before launch)
const MEMBER_ANNUAL = 249;                // Member: $29/mo or $249/yr
const CIRCLE_MONTHLY = 149;               // Circle: $149/mo, 6-month cohort
const GRANT_ADDON_FEE = 750;              // Member rate, standard application (decided Dec 10; see Part V Decisions). Complex projects are $1,500.

export function costOfGoingAlone({ applications, hireWriter, mastermindMonths, searchHoursPerWeek, hourlyValue }) {
  const writerCost = hireWriter ? applications * GRANT_WRITER_PER_PROPOSAL : 0;
  const mastermindCost = mastermindMonths * MASTERMIND_PER_MONTH;
  const searchTimeValue = searchHoursPerWeek * 52 * hourlyValue;
  return { writerCost, mastermindCost, searchTimeValue, total: writerCost + mastermindCost };
}

export function costInsideFanm({ applications, hireWriter, mastermindMonths }) {
  const circleMonths = mastermindMonths > 0 ? Math.max(6, mastermindMonths) : 0; // Circle runs in 6-month cohorts
  const membership = circleMonths > 0 ? circleMonths * CIRCLE_MONTHLY : MEMBER_ANNUAL;
  const grantWriting = hireWriter && GRANT_ADDON_FEE != null ? applications * GRANT_ADDON_FEE : null;
  return { membership, grantWriting, total: grantWriting == null ? membership : membership + grantWriting };
}
```

- **Search time is shown separately** as "What your search hours are worth this year." The calculator makes **no claim** about how much time Fanm saves. The copy says what *The Issue* is designed to do ("one issue instead of forty tabs"), not a percentage.
- If `GRANT_ADDON_FEE` isn't set, the Fanm grant-writing line reads "Flat fee, quoted per project at member rates" and is left out of the total, with a note saying so.

**Output display:**
- **Two-column ledger:** "On Your Own" vs. "Inside Fanm," line items in DM Mono, with totals in Bodoni Moda at 56px (Terracotta for the Fanm column)
- **Difference line:** "The difference: $X this year," shown only when both totals are calculable
- **Comparison visualization:** Two horizontal bars on a 1px rule axis, Ink for "On Your Own" and Terracotta for "Inside Fanm." Square ends and no gradients.
- **Assumptions drawer:** "How we calculated this," with the market ranges, sources and date
- **CTA:** "Save My Numbers & Join Free." It captures name and email into the waitlist table and passes calculator values to onboarding as query params.

**Visual Design:**
- **Layout:** Centered, max-width 900px, on a Paper panel with a 1px Ink border. No shadow and square corners.
- **Accent:** Terracotta for the Fanm results only
- **Typography:** The main figures in Bodoni Moda at 56px desktop and 40px mobile

**Technical Specifications:**
- A React functional component with `useReducer` for inputs
- Real-time recalculation and input validation (no negatives, clamped ranges) with sensible defaults
- Number Ticker animation on results (respects `prefers-reduced-motion`)
- **Mobile:** Inputs stack vertically and sliders have 44px thumbs
- **Analytics:** `calculator_interact`, `calculator_cta_click`
- **Phase:** Cut-able for the Dec 14 demo (see Handoff Priority)

---

#### 7. Social Proof Section ("Founding Voices")

**Purpose:** Credibility without fabrication. Before launch, the proof is the market, the method and the Givers who have signed on.

**Primary feature: Giver Spotlight** (a full-width editorial spread)
- A 4:5 portrait of an established South Florida founder who has agreed to be a founding Giver, with a kicker (`FOUNDING GIVER · BROWARD · 9 YEARS IN BUSINESS`), name, business, and a 2–3 sentence quote in Bodoni italic Pull Quote style about why she gives back
- **Required:** The person's written consent for her name, photo and quote
- **Demo fallback:** A clearly labeled `SAMPLE SPOTLIGHT` with an invented name and placeholder image. It is never presented as real.
- **CTA:** "Become a Founding Giver →" (Givers form)

**Supporting voices:** A 3-column grid
- Short quotes from early waitlist members or class pilot testers (real, with consent), each with a first name, business type and county. There are no star ratings, which keeps the tone editorial.
- Until real quotes exist, this grid is hidden in production and shows `SAMPLE` cards in the demo only.

**Stats bar (market stats, replacing fake usage stats):** 4 figures in Bodoni Moda with DM Mono labels and sources
- `51,285`: Black-owned firms in Miami-Dade County (source: Miami-Dade County)
- `25,000+`: Estimated Black women-owned businesses in Miami-Dade alone (Fanm estimate; label it as an estimate)
- `~4,700`: Black-owned employer businesses Miami gained, 2017–2023 (source: Brookings)
- `3 counties`: Miami-Dade · Broward · Palm Beach
- Replace these with real community metrics after launch (asks answered, Givers active, applications submitted).

**Technical Specifications:**
- **Background:** Oxblood `#7A2E2A` with Paper text for the spotlight (a color-block spread), and Paper for the grid
- **Max content width:** 1200px
- **Cards:** Equal height with CSS Grid, 1px Ink rules, no shadow
- **Responsive:** 2 columns on tablet, 1 on mobile, and a reactbits rolling carousel if there are more than 6 voices

---

#### 8. Pricing Section

**Purpose:** Transparent pricing in three tiers plus a Founding Member offer. In the demo, every paid CTA opens "Reserve Your Spot" (waitlist), with no checkout.

**Founding Member banner (above the tiers):** A full-width Ink strip with Paper text and a Border Beam in Terracotta
- "**Founding Member, $149 a year.** For the first 100 members only. Your rate, locked."
- A live counter in DM Mono: `37 OF 100 SPOTS CLAIMED`. It is driven by the waitlist table and labeled `SAMPLE` in the demo. **Never fake the number in production.**
- CTA: "Claim a Founding Spot"

**Pricing tiers** (three square-cornered panels)

**Tier 1: Free, for "just looking"**
- **Price:** $0
- **Features:**
  - South Florida resource directory
  - Basic matched feed
  - Selected Learn guides
  - Member directory (view)
  - Events listings
- **CTA:** "Join Free" (outline button)

**Tier 2: Member** (highlighted with a `MOST CHOSEN` kicker and a 2px Terracotta top rule, set 8px higher)
- **Price:** $29 a month, or $249 a year (save $99) through a monthly/annual toggle
- **Everything in Free, plus:**
  - *The Issue*, your weekly briefing
  - The full matched feed with deadline alerts
  - The Fanm Path with checklists
  - The funding assistant
  - The monthly live funding clinic
  - An accountability pod (4–6 members)
  - The Ask board: post and receive help
  - The full Learn library
  - Event replays
  - Grant writing as a flat-fee add-on at member rates
- **CTA:** "Become a Member" (primary Terracotta)

**Tier 3: Circle, for "ready for the room"**
- **Price:** $149 a month in a 6-month cohort
- **Everything in Member, plus:**
  - A mastermind Circle led by an established founder
  - Small-group strategy sessions
  - Priority review of loan and grant packages
  - Warm introductions through the Giver network
  - A Circle-only replay vault
- **CTA:** "Apply for a Circle" (outline button, short application)

**Feature comparison table:** An expandable table with features as rows and Free, Member and Circle as columns. Availability is shown with text marks (`✓` / `—`) plus `aria-label`s. The categories are *The Issue & Feed*, *The Path & Learning*, *Funding Help*, *Community*, and *Circles*. All categories are collapsed by default except the first.

**Additional elements:**
- **FAQ micro-section** (accordion):
  - "Can I change plans?"
  - "What does the Founding Member rate include?" Draft answer: "Full Member access for $149 a year, locked for as long as you stay a member, plus the Funding-Ready in 90 Days extras: a 90-day plan, three live clinics and one Giver review of your package. Circles are separate, and Founding Members get the first invitation."
  - "How does grant writing pricing work?"
  - "Is Fanm only for Black women?" (Counsel must approve the wording. The draft says: "Fanm is built for Black women founders and welcomes every founder who shares our values. No program here is restricted by race.")
- **Trust line** (DM Mono): `FREE TO START · CANCEL ANYTIME · NO PITCHING IN OUR SPACES`
- **Sponsor note:** "Partnering as a bank, corporation or economic development group? See For Sponsors →"

**Technical Specifications:**
- **Layout:** Max-width 1200px, 3 columns
- **Cards:** Equal height, minimum 520px
- **Toggle:** A switch component, with prices that crossfade and tick on change in 300ms
- **Responsive:** 3 columns on desktop, horizontal scroll-snap cards on tablet, and stacked on mobile with Member first
- **Hover:** A 1px to 2px Ink border on hover, with no lift shadow
- **Analytics:** `pricing_toggle`, `pricing_cta_click {tier}`, `founding_cta_click`

---

#### 9. Trust Section: "Where the Money Is" + "Safe by Design" (replaces Integrations & Security)

**Purpose:** Answer her two real objections: *Is this real and current?* and *Is this room safe?*

**Left: "Where the Money Is"** (headline: "Curated From South Florida's Real Resources")
- A two-column text index, styled like a magazine contents page, of the first resources curated in the brief:
  - Florida SBDC at FIU
  - Florida SBDC at FAU
  - Florida Women's Business Center
  - Miami-Dade Business Navigator
  - Miami Bayside Foundation
  - Urban League of Broward SBLF
  - Grameen America
  - SBA South Florida District
  - Broward SCORE
- Each row shows a type tag (`ADVISING`, `CDFI LOAN`, `MICROLOAN`, `MENTORS`) and the counties served
- Disclaimer (DM Mono, 12px): "Fanm curates public resources and is not affiliated with or endorsed by these organizations. Eligibility and deadlines change, so every listing shows the date we last verified it."
- **CTA:** "Browse the Directory →" (the free tier)

**Right: "Safe by Design"** (headline: "A Room Built for Sharing, Not Selling")
- **Badges** (custom SVG marks in an Ink line style, not certification badges): *Vetted Members*, *Named Moderators*, *Private by Default*, *No Unsolicited Pitching*
- **Feature list:**
  - Every member is vetted before joining
  - Posted community guidelines, enforced by named moderators
  - Members-only spaces, where nothing is public unless you choose
  - One tap to report or block
  - Your data stays protected with encrypted sign-in (magic link) and row-level security
  - Private messages open only when a Giver accepts your ask
- **Link:** "Read Our Community Guidelines"

**Technical Specifications:**
- **Background:** Paper with a 1px Ink rule dividing the two halves
- **Layout:** A 50/50 split on desktop, stacked on mobile (Safe by Design first on mobile, because safety is the bigger objection)
- **Padding:** 120px top/bottom
- **Badges:** 64px custom SVG marks

---

#### 10. Demo / Video Section ("Take the Tour")

**Purpose:** A self-serve walkthrough for visitors not ready to join. **This is the same backup video recorded for the Dec 14 presentation**, so one asset does two jobs.

**Components:**
- **Headline:** "See *The Issue* in Action"
- **Video player:**
  - A Hero Video Dialog with a 16:9 poster frame showing the app on a phone, held in a founder's hand against a terracotta wall, with a centered play button (a Paper circle with an Ink triangle)
  - Length: 2–3 minutes, following the demo flow: onboarding → *The Issue* → For You → Path → Learn → Give & Ask
  - Self-hosted MP4/WebM (H.264, 1080p) or unlisted Vimeo, with autoplay off, captions on and a transcript link
- **Chapter timestamps** (DM Mono list beside the video): `00:00 Your profile · 00:25 The Issue · 00:55 For You · 01:25 The Path · 01:50 Learn · 02:10 The Table`
- **Secondary CTA:** "Seen enough? Join free and get your first issue Monday."

**Technical Specifications:**
- **Container:** 16:9, max-width 900px, centered
- **Loading:** The video is lazy-loaded and only fetched on play
- **Captions:** A WebVTT captions file is required
- **Analytics:** `video_play`, `video_progress {25,50,75,100}`

---

#### 11. Final CTA Section (The Back Cover)

**Purpose:** A last, calm and confident invitation.

**Components:**
- **Kicker:** `FANM VANYAN · STRONG WOMEN, TOGETHER`
- **Headline (Bodoni Moda Display):** "You Weren't Meant to Build *Alone.*"
- **Supporting text:** "Join free and get your first issue Monday, with your matches, your next step and your circle. Founding rates for the first 100."
- **Dual CTAs:**
  - **Primary:** "Join Free" (large, Paper button with Ink text on the dark background)
  - **Secondary:** "Become a Founding Giver" (Paper outline)
- **Trust elements** (DM Mono, with dot separators): `FREE TO START · NO CREDIT CARD · CANCEL ANYTIME · SET UP IN 2 MINUTES`

**Visual Design:**
- **Background:** The full Fanm dusk gradient at 160deg, with an Ink scrim behind the text for AA contrast. This is the one place the gradient plays big.
- **Layout:** Centered, with text at a max-width of 800px
- **Padding:** 160px top/bottom on desktop, 96px on mobile

**Technical Specifications:**
- **Buttons:** 60px tall on desktop
- **Animation:** The headline reveals line by line on scroll, and the gradient doesn't animate
- **Contrast:** Paper text on the gradient must sit over the scrim. Verify AA at every stop.

---

#### 12. Footer (The Colophon)

**Structure:** Five columns on Ink `#161412` with Paper text (it inverts in Night Edition: a Cocoa background)

- **Column 1: The Fanm Collective**
  - Wordmark (Paper version)
  - Tagline: "From scattered to funded, together."
  - Social icons: Instagram, LinkedIn, TikTok, YouTube. Instagram comes first because that's where she lives.
  - © 2026 The Fanm Collective
- **Column 2: Inside:** The Issue · The Edit · The Path · The Clinic · The Table · Circles
- **Column 3: Learn:** The Library (guides) · Events & Replays · Founder Stories · Free Trainings
- **Column 4: Collective:** About · Become a Giver · For Sponsors · Press · Contact
- **Column 5: Legal:** Privacy Policy · Terms of Service · Community Guidelines · Cookie Policy · Accessibility Statement

**Newsletter signup** (integrated as a full-width row above the columns):
- **Headline:** "Get *The Issue* in Your Inbox"
- **Copy:** "One email every Monday with South Florida deadlines, one next step, and the stories behind the funding."
- **Elements:** An underline-only email input and a "Subscribe" button. It writes to the waitlist table with `source = newsletter`.

**Technical Specifications:**
- **Columns:** 5 equal columns on desktop, 2–3 on tablet, and a single column on mobile with collapsible accordion sections
- **Padding:** 96px top, 40px bottom
- **Typography:** Jost 14px for links, DM Mono 12px uppercase for column headers, 1.7 line height
- **Links:** Paper at 80% opacity, rising to 100% with an underline on hover
- **Social icons:** 24×24px, 1.5px stroke

---

### Visual Style Guide

*This page inherits everything from the Fanm Collective Brand Identity & Design System. The values below override the generic template.*

#### Color Palette

**Primary brand colors:**
- **Primary (signature accent and CTAs):** Terracotta `#B5552F`
- **Secondary (color-block sections):** Oxblood `#7A2E2A`, Cocoa `#4A2C22`
- **Accent washes:** Blush `#E9C6B1`, Ochre `#C8913A` (backgrounds and highlights only, with Ink text)
- **Gradient:** `linear-gradient(160deg, #F4EEE4 0%, #E9C6B1 18%, #C8913A 38%, #B5552F 56%, #7A2E2A 72%, #4A2C22 86%, #161412 100%)`. Use it only in the final CTA and as thin accent rules.

**Neutral colors:**

| Role | Day Edition (light) | Night Edition (dark) |
|---|---|---|
| Background | Paper `#F4EEE4` | Ink `#161412` |
| Surface / cards | Bone `#E8DFD0` | Cocoa `#4A2C22` |
| Text primary | Ink `#161412` | Paper `#F4EEE4` |
| Text secondary | Taupe `#6B635A` | `#BDB2A4` |
| Borders and rules | Ink `#161412` (1px) | Paper at 30% opacity |

**Semantic colors:** Success Palm `#4F6B3A` · Warning Amber `#9A5B0F` · Error Rouge `#A3271F` · Info Atlantic `#2F5E73`

#### Typography

**Font families:**
- **Headings:** Bodoni Moda (Display, H1–H3, pull quotes; never below 24px)
- **Body and UI:** Jost
- **Mono (metadata, figures, dates, sources):** DM Mono

**Type scale (landing page):**

| Style | Desktop | Mobile | Font / Weight | Line Height |
|---|---|---|---|---|
| Display (cover line) | 128px | 56px | Bodoni Moda 400 / italic | 0.9 |
| H1 | 72px | 44px | Bodoni Moda 400 | 1.0 |
| H2 | 52px | 34px | Bodoni Moda 400 | 1.05 |
| H3 | 36px | 26px | Bodoni Moda 400 | 1.15 |
| H4 | 24px | 20px | Jost 500 | 1.3 |
| Kicker | 13px | 12px | Jost 500, uppercase, 0.2em tracking | 1.4 |
| Deck / Body Large | 20px | 18px | Jost 300 | 1.6 |
| Body | 17px | 17px | Jost 400 | 1.7 |
| Small | 14px | 14px | Jost 400 | 1.6 |
| Caption / Source | 12px | 12px | DM Mono 400, uppercase, 0.08em tracking | 1.4 |
| Stat figure | 56px | 40px | Bodoni Moda 400 | 1.0 |

Use `clamp()` for fluid sizing between breakpoints. Headlines over 48px use −0.02em tracking.

#### Spacing System

- **Base unit:** 4px, following the design tokens
- **Scale:** 4, 8, 16, 24, 40, 64, 96, 120, 160px
- **Section padding:** 120px top/bottom on desktop, 96px on tablet, 72px on mobile. Use 160px for the final CTA.
- **Component padding:** Large 40px, medium 24px, small 16px

#### Component Styles

**Buttons:**
- **Primary:** Terracotta background, Paper text, **square corners (0 radius)**, 16px × 32px padding, Jost 500, 14px uppercase with 0.12em tracking. On hover it changes to Oxblood with a 4px arrow slide, and it scales to 0.98 when pressed.
- **Secondary:** Transparent with a 1px Ink border and Ink text, the same dimensions. On hover it fills with Ink and the text turns Paper.
- **Text / Ghost:** Ink text with a 1px underline that draws left to right on hover

**Cards and panels:**
- Paper or Bone surfaces with a 1px Ink border (or a top rule only), **0 radius and no box-shadow**. On hover the border goes from 1px to 2px; there's no lift. For editorial structure, use rules and white space instead of shadows.

**Input fields:**
- An underline-only style, 48px tall, with a 1px Ink bottom border, transparent background and 17px Jost text. The label is a kicker above the field. On focus the underline becomes 2px Terracotta, with a visible focus ring for keyboard users.

**Iconography:**
- Heroicons outline at a 1.5px stroke. Sizes: 20px inline, 24px standard, 32px feature. Icons are used sparingly: Roman numerals, rules and type do most of the visual work.

#### Animation & Interactions

- **Timing:** Fast 200ms (hovers), medium 350ms (transitions), slow 600ms (reveals)
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` for all motion. **Don't use bounce easing**, because it's off-brand.
- **Common animations:** Fade (opacity 0 → 1), Rise (translateY 16px → 0), Line-by-line Text Reveal for headlines, and an underline draw for links
- **Scroll animations:** Triggered by an intersection observer at 20% visibility, with a 100ms stagger between siblings. Each section gets **one** animated moment.
- **Reduced motion:** All reveals become instant or simple fades, and the marquee and ticker stop

#### Responsive Breakpoints

- **Mobile:** 0–767px (the primary design target is 375px)
- **Tablet:** 768–1023px
- **Desktop:** 1024–1439px
- **Large desktop:** 1440px and up
- **Container max-widths:** Narrative 680px · Narrow 900px · Default 1200px · Wide 1440px

---

### Technical Requirements

#### Stack (from SPEC.md)

- React + Vite PWA, with the landing page on route `/` (logged-out) and app screens behind auth
- Tailwind CSS + DaisyUI (`fanm-light` / `fanm-dark`), with brand tokens in one file
- Supabase (Auth magic link, Postgres, Row Level Security), with Edge Functions for any server-side logic
- Netlify, deploying from GitHub
- Framer Motion for reveals, plus Tailwind animations

#### New Data (adds to SPEC.md's nine tables)

| Table | Key columns | Notes |
|---|---|---|
| `waitlist` | id, name, email, county, source (`founding`, `newsletter`, `calculator`, `circle`, `giver`, `sponsor`, `roadmap`), payload (jsonb), consent (bool), created_at | Insert-only for anonymous users through RLS. Only admins can read. It powers the Founding counter through a security-definer function that returns only the count. |

Sponsor inquiries use `waitlist` with `source = sponsor` and store organization, role and interest in `payload`.

#### Performance

- **Lighthouse:** 90+ across Performance, Accessibility, Best Practices and SEO (mobile)
- **LCP:** Under 2.5s on 4G, with the hero image preloaded in AVIF/WebP
- **First Contentful Paint:** Under 1.5s
- **Fonts:** Self-hosted WOFF2, subset, with only the used weights loaded (Bodoni Moda 400/400i/600, Jost 300/400/500, DM Mono 400/500) and `font-display: swap`. Preload Bodoni Moda 400 and Jost 400.
- **JS:** Code-split the calculator, video dialog and pricing comparison table

#### Image Optimization

- AVIF/WebP with a JPEG fallback, and art-directed `<picture>` crops (4:5 mobile, 3:2 or 3:4 desktop)
- Lazy-load everything below the fold, with responsive `srcset`
- Size budgets: photos 200KB or less, UI screenshots 120KB or less, SVGs optimized with SVGO
- Blurred Paper-toned placeholders (LQIP)

#### Code Architecture

```
/src
  /pages/Landing.jsx
  /components/landing
    Masthead/          // Section 1
    Cover/             // Section 2
    Problem/           // Section 3
    Solution/          // Section 4
    InsideCollective/  // Section 5
    CostCalculator/    // Section 6
    FoundingVoices/    // Section 7
    Pricing/           // Section 8
    TrustSafety/       // Section 9
    Tour/              // Section 10
    BackCover/         // Section 11
    Colophon/          // Section 12
  /components/editorial  // Kicker, PullQuote, DropCap, Rule, Figure, SampleLabel
  /components/ui         // Button, Input, Toggle, Accordion, Dialog
  /lib/copy/landing.js   // All landing copy in one file for easy A/B swaps and Writer-agent edits
  /lib/analytics.js
```

- Functional components with hooks. Theme state lives in React Context and syncs with the DaisyUI `data-theme`.
- All landing copy lives in `/lib/copy/landing.js`, so the **Writer** agent can revise the voice without touching layout code.
- `<SampleLabel>` wraps any sample content. A single `VITE_DEMO_MODE` flag shows the labels in the demo and hides sample-only sections in production.

#### Accessibility (WCAG 2.1 AA)

- Semantic landmarks (`header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`) and one H1 (the cover line), with no skipped heading levels
- Alt text written like photo captions, and `alt=""` for decorative grain and rules
- Contrast of 4.5:1 for body text and 3:1 for large text. **Terracotta is never used for body text on Paper**, and text over images or gradients always sits on a scrim.
- A visible 2px Terracotta focus ring (Ochre in dark mode) with a 3px offset
- Toggle, accordion and dialog follow WAI-ARIA patterns, and calculator results announce through `aria-live="polite"`
- Respect `prefers-reduced-motion` and `prefers-color-scheme`
- Bodoni Moda is never used below 24px, body text is 17px or larger, and lines are about 68 characters maximum
- Test with VoiceOver (iOS and macOS) and NVDA, plus keyboard-only navigation

#### SEO

- **Title (50–60 characters):** "The Fanm Collective · Funding & Growth for South Florida Founders"
- **Meta description (150–160 characters):** "A curated South Florida funding hub and founder community. Weekly matched grants, loans and mentors, a clear next step, and a circle that shares. Join free."
- Open Graph and Twitter Card tags with a 1200×630 editorial share card (cover line over a portrait)
- JSON-LD for `Organization`, `WebSite` and `FAQPage` (pricing FAQ). Don't use `Product` review markup until real reviews exist.
- Local SEO terms in copy and headings: Miami-Dade, Broward, Palm Beach, South Florida
- `sitemap.xml`, `robots.txt` and canonical URLs, configured in Netlify

#### Analytics & Tracking

- **Recommended:** Privacy-friendly Plausible or Netlify Analytics for the class build. GA4 is optional if the professor requires it, with a cookie banner that defaults to declining non-essential cookies.
- **Events:**
  - `hero_cta_click`
  - `tour_open`
  - `video_play` and `video_progress`
  - `calculator_interact` and `calculator_cta_click`
  - `pricing_toggle` and `pricing_cta_click {tier}`
  - `founding_cta_click`
  - `giver_cta_click`
  - `sponsor_form_submit`
  - `newsletter_submit`
  - `scroll_depth {25,50,75,100}`
- **A/B testing:** Copy variants live in `/lib/copy/landing.js` behind a simple feature flag. (Google Optimize was shut down in 2023, so don't specify it.)
- Heatmaps (for example Microsoft Clarity) only after launch, with consent.

#### Forms & Lead Capture

**Join Free:** Routes straight to Screen 1 onboarding (magic link). There's no extra form.

**Reserve Your Spot / Founding Member form** (demo replacement for checkout):
- First name (required)
- Email (required, validated)
- County (select: Miami-Dade, Broward, Palm Beach, Other)
- Business stage (select: Idea, Launch, Loan-ready, Funded, Scale)
- Plan interest (preselected from the CTA)
- Consent checkbox with a privacy policy link (required)

**Become a Giver form:** Name, email, business, years in business, county, and how she'd like to give (multi-select from the Give menu: office hours, mentor, template, review, introduction, micro-grant), plus consent.

**Sponsor inquiry form:** Name, work email, organization, role, interest (sponsor a grant, sponsor a program, events, research snapshot) and a message, plus consent.

- **Validation:** Real-time, with plain-English messages ("That email is missing an @ — mind checking it?")
- **Submission:** Loading state → success screen in an editorial style ("You're in. Your first issue arrives Monday.") → friendly error with a retry
- **Storage:** The Supabase `waitlist` table, with insert-only RLS. No CRM in the demo; export to CSV later.

#### Browser Support

Chrome, Firefox, Safari and Edge (last 2 versions), Mobile Safari on iOS 15+, and Chrome Mobile on Android 10+. Test PWA install on iOS Safari and Android Chrome.

---

### Content Guidelines (Fanm Voice)

#### Voice & Tone

- **Warm, direct and composed:** The big sister who's been through it and now edits the magazine
- **Confident, never hype:** Assert value plainly, with no countdown timers, exclamation stacks or "secret formulas"
- **Clear and concise:** Short, declarative cover lines, and body copy at roughly an 8th-grade reading level
- **Benefit-led, honest:** Tie every feature to what she gets this week, but never promise funding
- **Rooted:** Use local names (counties, neighborhoods) and occasional Kreyòl touches ("Fanm vanyan") where they fit naturally

#### Copywriting Principles

- **Lead with her next step, not the feature:** "Know what to apply for this week" before "AI matching"
- **Be specific with real numbers only:** "$1,500–$5,000 per proposal" (sourced), never invented win rates
- **Address objections head-on:** Is it current? (last-verified dates) Is it safe? (vetted, moderated) Can I afford it? (free to start)
- **Use her words:** "building with what I have," "where do I even start," "funding-ready," "gatekeeping," "my village"
- **Words to use:** Next step, curated, verified, circle, together, funding-ready, pass it down, your issue
- **Words to avoid:** Hustle, crush it, guaranteed, secret, hack, first-ever, only, boss babe, "Transform your business"
- **Urgency that's real:** The founding rate is limited to 100 members, and deadlines are real dates. No false scarcity.

#### Example Copy Snippets

**Cover line options:**
- "From Scattered to Funded, *Together.*"
- "Know Exactly What to Apply For. *Every Monday.*"
- "The Money Moved. *We Found It, Locally.*"

**Feature example (The Edit):**
"**Matched, Not Listed.** Stop saving links that go nowhere. Every week, Fanm matches you to the South Florida grants, loans and mentors that fit your county, your stage and your revenue, with who qualifies, the real deadline, and the date we last checked it. One listing, one next step."

**CTA copy:**
- "Join Free" (not "Sign Up")
- "Take the 2-Minute Tour"
- "Claim a Founding Spot"
- "See What Going It Alone Really Costs" (calculator)
- "Become a Founding Giver"
- "Partner With Us" (sponsors)

---

### Development Handoff Notes

#### Agent Ownership (from SPEC.md's agent suite)

| Section | Lead agent | Support |
|---|---|---|
| Copy file, headlines, FAQ | **Writer** | Product Lead (voice check) |
| Stats, sources, curated resource index | **Content Curator** | QA (link check) |
| Tokens, editorial primitives, section layouts | **Designer** | Builder |
| Sections, forms, calculator, `waitlist` table | **Builder** | Architect (RLS, migration) |
| Accessibility, contrast, phone test, Lighthouse | **QA** | Designer |
| Scope cuts and checks against the demo flow | **Product Lead** | All |

#### Priority Order (fits the Dec 10–14 build plan)

The landing page is the *front door*. It must not crowd out the app screens, so it ships in a lean version first.

1. **Demo-critical (Fri Dec 12, on the "rest" day):** Masthead, Cover, Problem, Inside the Collective (3 spreads minimum), Pricing (static, Reserve form), Back Cover, Colophon
2. **Polish day (Sat Dec 13):** Solution Before/After, Trust & Safety, Tour section (drop in the backup video once recorded), Founding counter
3. **After the demo:** The Real Cost calculator, Founding Voices with real quotes, sponsor form, comparison table, A/B variants

**Cut order if time runs short:** Calculator → Founding Voices → comparison table → Tour section (link the video in the nav instead). **Never cut:** Cover, Problem, Pricing, and the "Join Free" → onboarding handoff.

#### Testing Checklist

- [ ] The 375px phone view is checked section by section, and the PWA installs from the landing page
- [ ] "Join Free" lands on Screen 1 onboarding, and magic-link login works end to end
- [ ] Every CTA routes correctly. Paid CTAs open the Reserve form (no checkout in the demo).
- [ ] Forms validate, submit to `waitlist`, show success and errors, and anonymous users can't read rows
- [ ] Every stat has a working source link and a verified date
- [ ] Every sample element shows `SAMPLE` in demo mode, and none appear with demo mode off
- [ ] Lighthouse mobile scores are 90+, and the hero image is preloaded
- [ ] AA contrast is checked on Paper, Bone, Oxblood and the gradient (with scrim). Focus rings are visible. Reduced motion is respected.
- [ ] Day and Night Editions render correctly in every section
- [ ] No Solopreneur Studio or SMAKK material is anywhere in the repo or assets
- [ ] Counsel review is completed before going public (positioning, "Is Fanm only for Black women?" FAQ)

#### Design Assets Needed

- Fanm wordmark and monogram in SVG (Ink and Paper versions)
- Hero portrait, licensed or commissioned: a South Florida founder in her workspace, at a 4:5 ratio, with warm natural light
- 3–6 UI screenshots from the built app (For You, Path, Learn, Give & Ask), exported @2x
- Before/After collage assets (Before can be an illustrated mock)
- Custom SVG marks: Roman numerals I–VI, Safe by Design badges, last-verified stamp, county markers
- Paper grain texture tile (SVG or tiny PNG)
- Tour video: MP4 H.264 1080p, about 2–3 minutes, with a WebVTT captions file (doubles as the demo backup video)
- Open Graph share card, 1200×630
- Written consent from any real person whose name, photo or quote appears

---

### Conversion Considerations

#### A/B Testing Opportunities (after launch)

- Cover line variants (the three options above)
- "Join Free" vs. "Get Your First Issue"
- Pricing default: Member monthly vs. annual
- Founding banner above vs. below the tiers
- Hero portrait vs. hero product card as the dominant visual
- Calculator placement (before vs. after Pricing)

#### Personalization Opportunities

- **County-aware copy:** A `?county=broward` parameter or saved preference changes the masthead strip, the hero kicker and the first resource examples
- **Stage-aware pricing highlight:** Idea or Launch visitors see Member highlighted, and Funded or Scale visitors see Circle and "Become a Giver" emphasized
- **Returning visitors:** "Welcome back. Your issue is waiting" with a Sign In CTA

#### Exit Intent (light touch, on brand)

- Desktop only, shown once per visitor, with no takeover modal. A slim bottom bar reads: "Not ready? Get *The Issue* by email every Monday," with an email field. Hidden with reduced motion; it appears without animation.

---

### Success Metrics

#### Primary KPIs (after public launch)

- **Free signups (Join Free → completed onboarding):** 4–6% of visitors (warm, community-driven traffic)
- **Founding Member reservations:** 100 spots filled. Track the weekly fill rate.
- **Giver applications:** 15–25 founding Givers before launch
- **Scroll depth:** 60% or more of visitors reach Pricing
- **Time on page:** 2+ minutes on average

#### Secondary Metrics

- Tour video play rate and 75% completion
- Calculator usage → signup rate
- Newsletter signups
- Sponsor inquiries
- Mobile vs. desktop conversion (mobile is expected to dominate)
- Traffic source conversion (Instagram, partner referrals, events)

#### Class Demo Success (Dec 14)

- The landing page loads on a phone in under 3 seconds over venue Wi-Fi
- The flow from landing → Join Free → onboarding → *The Issue* runs live without errors
- The agent suite folder (`.claude/agents/`) is shown, with this PRD saved as `PRD.md` in the repo

---

### Open Questions

*Resolved Dec 10, 2026. See **Decisions** at the end of Part V for the full answers.*

- [x] **Founding Member:** full Member access (not Circle), $149 a year, locked while active, plus the 90-day extras
- [x] **Grant writing add-on:** $750 standard, $1,500 complex, at member rates
- [x] **Hero photography:** no photo in the hero for the demo (the V2 Cocoa hero); credited Pexels photo for the Giver sample; commission a local shoot after launch
- [ ] **Founding Givers:** process and consent form are ready; **owner action** to ask the first 1–3 people
- [ ] **Counsel:** default wording and rules are drafted; **owner action** to book a one-hour review

*This PRD is written for AI-assisted development in Claude Code. Saved as part of `PRD.md` next to `SPEC.md`, and the agent suite can build from it section by section.*

---

# Part V

## Competitive Analysis, Product Additions & Offers

*Added Dec 10, 2026, after reviewing Grants.gov, GrantStation, Candid, Access Ventures and The Circle Community (MN). The Science.org funding-search page could not be retrieved. Updated Dec 10, 2026 (afternoon) with Fund.Fwd, Fund Black Founders and Integrality; see "Second review" below.*

### What the market review showed

| Site | What it does well | Gap Fanm fills |
|---|---|---|
| **Grants.gov** | Free federal grant search, application guides, RSS alerts, a learning center and a dedicated grant-scam prevention section | Built for organizations applying for federal grants, not for individual small-business owners. No local matching or next steps |
| **GrantStation** | Paid membership (marketed at "41¢ a day") with funder research, a prospect tracker and Decision Matrix, a Grant Readiness Roadmap, a Proposal Reviewer, and partner access programs sold through libraries, schools and volume buyers | Built for nonprofit grant staff. National, not local. No community |
| **Candid** | Very large nonprofit and funder database, free registration with a profile and dashboard, data credibility and a transparency seal | Serves nonprofits and funders. A research tool, not a guide |
| **Access Ventures** | Catalytic and blended capital; a $20,000 unrestricted fellowship with 10 months of mentorship; clear "people drive change" positioning | Not local to South Florida, and not a membership product |
| **The Circle Community (MN)** | Micro-grants ($2.5K–$5K) bundled with a year of membership, implementation support and resource matching; scholarships; an annual forum; "ripple effect" framing | Minnesota only. Publishes no outcome data |
| **Fund.Fwd** (fundfwd.app, by Venture for T.H.E.M.) | Grants, accelerators, fellowships and pitch competitions in one search; live counts in the hero; VentureAI trained on its own talks and panels; a video library; a reviewed Business Board; iOS and Android apps with alerts. Free, or $9.99 a month for Premium (unlimited AI, 7-day early access to new listings, Business Board listing) | National, and includes nonprofits. No local South Florida focus, no human verification dates, no live clinic, pods or Givers. **The closest competitor, and cheaper than Member** |
| **Fund Black Founders** (fundblackfounders.com) | Rewards-based, flexible crowdfunding (founders keep what they raise) for the "Friends, Family and Fans" round; 5% platform fee plus card processing; vetted campaigns; quiz-based start; a pooled fund split across campaigns monthly; coaching and pitch prep | Crowdfunding only, not a funding guide. Its homepage shows campaigns that ended about 1,000 days ago, which is exactly the stale-content problem Fanm Verified solves |
| **Integrality** (integralityllc.com, Dallas) | An 8-question, 5-minute Growth Readiness diagnostic that emails a score, a tier and 3–5 prioritized moves and recommends a service tier; a "Founder or CEO?" identity quiz; a three-pain router; a 90-Day Operating Sprint | Consulting for $1M+ businesses, not early-stage founders. Relies on big-brand logos and large outcome claims that Fanm's rules don't allow |

**The positioning line this gives us:**
> Grants.gov lists. GrantStation and Candid research. All three are built for nonprofits. Fanm is built for for-profit Black women founders in South Florida. It tells her exactly what she qualifies for this week, and puts a circle around her.

The brief's guardrail still applies: say "built for," not "the only."

**Updated positioning line (after the second review):**
> Fund.Fwd lists national opportunities for underrepresented founders and nonprofits. Fund Black Founders helps you crowdfund. Consultants like Integrality start at $1M in revenue. Fanm is built for for-profit Black women founders in South Florida: local listings checked by people, one next step every Monday, and a circle that has already walked the road.

Fund.Fwd also says "curated," so curation alone is not the difference. Lead with **local + for-profit + human-verified + a circle**.

### Second review: what to borrow

**From Fund.Fwd**
- **Live counts in the hero.** Show "X open South Florida opportunities this week" pulled from `resources` (open, verified, not expired). It's real proof before launch and fits the no-fake-proof rule.
- **Early access as the Member perk.** Members see new listings on Monday; Free sees them 7 days later. Apply the delay only to listings with 30+ days left before the deadline, so free users never miss a short window.
- **Metered AI.** Free members get 3 funding-assistant questions a month; Member is unlimited.
- **AI grounded in our own content.** Record every monthly clinic, add it to the Library, and ground the funding assistant in Library and clinic content. It becomes an asset competitors can't copy.
- **Business Board → "Shop the Collective."** Members list their business (logo, description, website, county), reviewed before it goes live, so buyers, sponsors and Givers can find them.
- **Honest FAQ answers.** Add "Does Fanm guarantee funding? No." and "Can I rely on the AI's answers? It can make mistakes and doesn't replace a lawyer, accountant or financial advisor."
- **Price pressure.** Premium at $9.99 makes Member at $29 look expensive. The pitch must name what $29 buys that Fund.Fwd doesn't (local verified listings, live clinics, pods, Givers). Consider a lower entry tier (see open questions).

**From Fund Black Founders**
- **"Raise from your village" stage on the Fanm Path.** A Learn guide and checklist for a rewards crowdfunding campaign, including lining up supporters before launch. Point to existing platforms; Fanm does not handle payments.
- **Matching in Sponsor a Cohort.** A sponsor matches what a member raises from her village, up to a cap. It's a stronger story than a plain grant pool and true to "each one teach one." Counsel sets eligibility.
- **The Fanm Fund.** Givers contribute to one pool that is spread across sponsored seats or micro-grants each month. It packages Sponsor a Seat for individual Givers.
- **The stale-listing warning.** Their homepage still shows long-ended campaigns. Use this in the pitch as the reason for Fanm Verified: expired listings hide automatically, and every listing shows a last-verified date.

**From Integrality**
- **Scorecard = full diagnostic funnel.** Email capture → score → Fanm Path stage → 3 things to fix → a recommended plan (Free, Member or Circle) → results emailed instantly → "Book a clinic seat" with her plan in hand.
- **Identity quiz: "Side Hustle or CEO?"** A short (10–12 question) quiz that speaks to Nadi's wish to be seen as a serious CEO. Phase 2.
- **"Which one are you?" router.** One block that sends Builders, Givers and Sponsors to their own path.
- **"Your business in 90 days."** A future-state list (clean books, complete package, one application submitted, a pod that knows your numbers) that supports the Funding-Ready in 90 Days offer.
- **Next-event strip.** The next clinic date on the homepage.
- **Don't copy:** the big-brand "trusted by" bar, large outcome stats and named testimonials. Fanm's hard rules still apply.

### Product additions (update to SPEC.md)

1. **Business type in onboarding.** Add `entity_type` to `profiles` (`for_profit_llc`, `sole_prop`, `corporation`, `nonprofit`) and `entity_types[]` to `resources`. The Matcher hides opportunities a member's business type can't use. This is the clearest proof that the matching works.
2. **Fanm Verified.** Add `verified` (bool) and `verified_by` to `resources`. Every listing card shows the Verified mark next to "Last verified." Add a "Before you pay anyone" scam checklist to Learn, and the rule "Never pay to apply for a grant" in the FAQ.
3. **Funding-Ready Scorecard (lead magnet).** A free 8-question, 2-minute quiz. It returns a score, the member's Fanm Path stage and the three things to fix first. New table: `scorecards` (id, email, answers jsonb, score, stage, created_at), insert-only for anonymous users. It feeds onboarding and the waitlist, and doubles as a live demo for the pitch.
4. **Shortlist tracker.** Expand `saved_resources.status` to `saved → applying → submitted → funded → declined`. This gives members a pipeline view and gives Fanm real outcome data.
5. **Shareable funding-ready profile.** A member's profile (business, stage, readiness score, Path progress) can be shared by private link with lenders, buyers and sponsors. Phase 2.
6. **Sponsored seats.** New table: `sponsored_seats` (id, sponsor_name, sponsor_type [giver, company, chamber, library], seats, assigned_profile_ids[], period). Givers can fund one seat, and organizations can buy seats in bulk, the way GrantStation sells access through partners.
7. **Public results dashboard.** Track and publish founders matched, applications submitted, dollars won and asks answered, updated quarterly. Peers like The Circle Community publish none of this, so it's a differentiator for investors and sponsors.
8. **Live opportunity count.** A security-definer function returns the count of open, verified, unexpired `resources` for the landing hero (optionally by county). Demo-critical.
9. **Scorecard results flow.** Extend `scorecards` with `recommended_plan` (`free`, `member`, `circle`) and `top_fixes` (jsonb). An Edge Function emails the results through the Writer agent. Demo-critical.
10. **Auto-expire listings.** Listings past their deadline, or not verified in 60 days, drop out of the feed automatically, and the Curator agent flags them for review.
11. **Early access window.** Add `published_at` to `resources`. Free members see a listing 7 days after `published_at`, unless it closes within 30 days. Post-demo.
12. **Metered funding assistant.** Add `ai_questions_used` and `ai_period_start` to `profiles`; Free gets 3 a month. Post-demo.
13. **Shop the Collective.** New table: `business_listings` (id, profile_id, name, logo_url, description, website, county, status [`pending`, `live`, `hidden`], reviewed_by, created_at). Members only, reviewed before going live. Post-demo.
14. **Village raise + sponsor match.** New `match_pledges` (id, profile_id, sponsor_id, raised_amount, match_cap, status) and a Fanm Path checklist for a rewards crowdfunding campaign. No payments in Fanm. Counsel review required. Post-demo.

### Website changes (made to the V2 design canvas)

- **Hero:** a "Take the free Funding-Ready Scorecard →" link, and microcopy reading "Every listing verified."
- **How it works:** the line "Most grant databases are built for nonprofits. Fanm filters for for-profit businesses like yours." Step 01 now asks for business type.
- **New Scorecard band** (Terracotta) after How it works: "Are you funding-ready? Find out in two minutes," with a "Get my free score →" button.
- **What you get:** Monday Matches mentions the shortlist tracker. The Feed card mentions business-type filtering, Fanm Verified and "never pay to apply."
- **Pricing:**
  - The Founding banner is now the **Funding-Ready in 90 Days** offer.
  - Prices are framed in cents a day: about 41¢ a day for Founding, about 68¢ a day for Member annual.
  - A new **Sponsor a founder's seat** block.
- **FAQ:** the listings answer now covers Fanm Verified and the never-pay rule.
- **Partners & investors:** a fourth "Results, published" point, and the partner banner is now the **Sponsor a Cohort** offer.

**To make after the second review:**
- **Hero:** replace any sample figures with the live opportunity count, and add a slim "Next funding clinic: [date]" strip.
- **Scorecard band:** say what she gets ("Your score, your stage, 3 things to fix and the plan that fits, sent to your inbox").
- **New block, "Which one are you?":** I'm building (Builder) · I've been there (Giver) · I want to invest in founders (Sponsor).
- **New block, "Your business in 90 days":** beside or after the Funding-Ready in 90 Days banner.
- **FAQ:** add "Does Fanm guarantee funding?" and "Can I rely on the AI's answers?"
- **Partners & investors:** add a "Village match" line to Sponsor a Cohort and a Fanm Fund line to Sponsor a Seat.
- **Pitch deck:** one competitive slide with Fund.Fwd, Fund Black Founders and Integrality next to Fanm, using the updated positioning line.

### The offers

**Offer 1, for founders: Funding-Ready in 90 Days (Founding Member)**
- **Price:** $149 a year, first 100 members (about 41¢ a day), rate locked
- **What's included:**
  - The free Scorecard
  - A 90-day Fanm Path plan
  - Monday Matches with business-type filtering
  - Three monthly live clinics
  - One Giver review of her loan or grant package
- **Promise:** her funding package is complete and ready to submit within 90 days, or Fanm keeps working with her free until it is. The promise covers the work, never funding outcomes.

**Offer 2, for sponsors: Sponsor a Cohort**
- **Who it's for:** banks, corporations and economic development groups
- **What the sponsor gets:**
  - 25 sponsored memberships
  - A micro-grant pool (for example 5 × $2,500–$5,000), with eligibility set by counsel
  - A sponsor-named pitch night
  - Quarterly results reports
- **Suggested starting price:** $15K–$25K per cohort. This is a hypothesis to test in sponsor conversations, not a researched rate.
- **Pitch angle for banks:** a pipeline of founders who are ready to borrow. The program may support their community reinvestment goals, but each bank must confirm that with its own compliance team. Fanm makes no compliance claims.

**Offer 3, add-on: Sponsor a Seat**
- **Price:** $249 a year per founder, the Member annual rate
- **How it works:** Givers, companies, chambers and libraries fund seats one at a time or in bulk. Each one teach one, with money behind it.

### Before December 14: traction

- Publish the waitlist and Scorecard page and aim for **25–50 real signups** before the pitch. Real numbers beat projections in a Shark Tank format.
- Have one or two founding Givers ready to be named, with their consent.
- Build a one-slide summary: problem → Fanm → the three offers → the ask.

### Decisions (Dec 10, 2026)

*Every open question in this PRD, answered. Items marked **Owner action** need a real person (you, counsel or a Giver); everything they need is below.*

#### Pricing and offers

**1. Founding Member: what's included?**
Full **Member** access (not Circle) for **$149 a year**, locked for as long as she stays a member, for the first 100. It also includes the Funding-Ready in 90 Days extras: a 90-day Path plan, three live clinics and one Giver review of her package. Circles stay separate at $149 a month, and Founding Members get the first invitation to each new Circle. *Why:* Circle at $149 a year would cost Fanm money on every Giver-led session, and Member at $149 a year is already a clear deal against $249.

**2. Grant-writing add-on fee**
- **Standard application, $750 member rate:** a local or foundation grant under $25K, or a short-form application
- **Complex project, $1,500:** federal or multi-part grants, or a full SBA or CDFI loan package
- Writers are vetted freelancers. They keep 80%, and Fanm keeps 20% to cover matching and quality review.
- **Never a percentage of the award.** Paying grant writers a commission on what's won goes against professional grant-writing ethics, and many funders don't allow it.
- These rates sit well below the $1,500–$5,000 market range for one proposal. **Owner action:** confirm that two or three South Florida writers will accept them before launch.
- The calculator now uses `GRANT_ADDON_FEE = 750`.

**3. Member price vs. Fund.Fwd Premium ($9.99)**
Keep **$29 a month / $249 a year** and keep three tiers for the demo; a fourth tier adds confusion four days out. Answer the gap in two ways:
- **Free gets stronger:** a Monday email with her top 3 matches, so the free experience already beats a national list.
- **Member gets a clear "why $29" line:** "Local listings checked by people, a live clinic every month, a pod that knows your numbers, and Givers who answer your asks." Use the comparison slide in the pitch.
Test a lower tier (for example, $12 a month for Monday Matches plus the full feed) after launch if conversion from Free is under 3%.

**4. Sponsor a Cohort price**
Two packages for sponsor conversations:

| Package | Includes | Price |
|---|---|---|
| **Cohort** | 25 sponsored Member seats for a year (about $6,225 at retail), a sponsor-named pitch night, quarterly results reports | **$15,000** |
| **Cohort + Match** | Everything in Cohort, plus a $10,000 pool for village-raise matches or micro-grants | **$25,000** |

The pool money goes from the sponsor to founders (see #6). The rest covers seats, the event, reporting and staff time. **Owner action:** test these numbers in one or two bank or chamber conversations, and adjust after.

#### Funding programs (drafted for counsel)

**5. Micro-grant and match eligibility**
- **Who can apply:** members in good standing for 60+ days; for-profit businesses based in Miami-Dade, Broward or Palm Beach; under $250K in annual revenue; a completed Scorecard
- **No criteria based on race, sex or any other protected trait.** Fanm's marketing speaks to Black women founders, but every dollar is open to every eligible member.
- **Selection:** a three-person panel (one sponsor representative, one Giver, one Fanm moderator) scores applications on a published rubric: readiness, use of funds, and community impact. Panelists step out where there's a conflict of interest.
- Results and the rubric are published every quarter.

**6. Sponsor match: cap and who holds the money**
- **1:1 match, up to $1,000 per founder** per campaign. Matches are paid only after the campaign closes and the funds raised are confirmed.
- **Fanm never holds the money.** The sponsor pays founders directly through its own grant process, or through a partner fiscal sponsor or CDFI. Fanm tracks pledges in `match_pledges` and shares the results.

**7. Fanm Fund: donation or purchase?**
It's a **purchase of gifted memberships**, not a donation. A Giver buys one or more Member seats ($249 a year each), and Fanm assigns them each month to members on a waiting list. All copy says **"not tax-deductible."** Fanm offers no cash micro-grants from its own funds; cash only comes from sponsors, as described in #6.

**8. Counsel review: Owner action**
Book one hour. Bring this list:
1. The public positioning ("built for Black women founders, open to all")
2. The FAQ answer to "Is Fanm only for Black women?" (Part IV, Section 8)
3. Eligibility rules for micro-grants and matches (#5)
4. How sponsor money flows (#6) and the Fanm Fund wording (#7)
5. The grant-writer agreement, including the no-commission rule (#2)
6. The Funding-Ready in 90 Days promise ("we keep working with you free until your package is ready")
7. The Business Board terms (#11) and the Giver consent form (#10)

#### Content and community

**9. "Raise from your village" partner platform**
**Stay neutral.** The Learn guide compares three or four rewards crowdfunding platforms side by side (fees, all-or-nothing vs. keep-what-you-raise, audience). The Curator agent checks each platform's current fees before the guide is published. Fanm takes no referral fees, so the advice stays honest.

**10. Founding Givers: Owner action**
- **Who to ask:** three founders in your own network who have been in business 3+ years or have $250K+ in revenue, live in the three counties, and have received a grant or loan before.
- **The ask, in one line:** "Would you be one of our founding Givers? It's one hour a month of office hours or one package review, and we'd feature you on the site with your permission."
- **Consent form** (a short Google or Tally form): name, business, county, years in business, how she'll give (from the Give menu), a photo upload, a quote, and a checkbox to approve her name, photo and quote for the website and pitch, with the right to take it down at any time.
- Until a real Giver signs, the spotlight stays labeled `SAMPLE`.

**11. Business Board ("Shop the Collective") rules**
- **Who approves:** a named moderator reviews every listing within 3 business days. Approved listings go live; rejected ones get a reason and can be fixed.
- **Who can list:** any paid member with a real, operating business, meaning an active website, shop or social page.
- **Not allowed:** MLM or recruiting-based offers; "get funded fast," credit-repair or loan-brokering services that charge upfront; financial products or crypto; adult content; anything illegal; and copied logos or photos.
- One tap to report a listing. Two valid reports hide it until a moderator reviews.

**12. Hero photography**
For the demo, keep the **V2 Cocoa hero with no photo**; it's fast and fully on-brand. Credit the Pexels photographer on the Giver sample (Pexels doesn't require credit, but it's good practice). After launch, commission a half-day local shoot with three or four real members, using the art direction in Part III.

#### Scorecard

**13. The 8 questions and scoring**
Each question scores 0–3 points (24 possible). Score = points ÷ 24 × 100, rounded. The quiz also asks for first name, email and county, which aren't scored.

| # | Question | Answers (points) | Fix line if she scores low |
|---|---|---|---|
| 1 | Is your business registered? | Not yet (0) · Sole proprietor, no EIN (1) · Sole proprietor with EIN (2) · LLC or corporation with EIN (3) | Register your business and get a free EIN from the IRS. Most grants and loans ask for both. |
| 2 | Do you have a business bank account? | No, it's mixed with personal (0) · Yes, but I still mix them (1) · Yes, used only for business (3) | Open a business account and run every sale and expense through it. It's the first thing lenders check. |
| 3 | How do you track your money? | I don't yet (0) · Receipts or a spreadsheet, sometimes (1) · Updated every month (2) · Software or a bookkeeper, with a profit and loss statement (3) | Get your books current and produce a simple profit and loss statement. |
| 4 | How many years of business tax returns have you filed? | None yet (0) · One year (2) · Two or more (3) | File this year's business return on time. Many loans ask for two years. |
| 5 | What's your average monthly revenue over the last 6 months? | No revenue yet (0) · Under $2K (1) · $2K–$10K (2) · Over $10K (3) | Focus on steady monthly sales first. Some programs fund pre-revenue businesses, and your matches will show them. |
| 6 | Do you know how much funding you need, and for what? | Not yet (0) · A rough number (1) · A number and what it buys (2) · A written budget showing how it pays back (3) | Write down the amount, what it buys and how it helps you earn more. |
| 7 | Do you have a business plan or pitch? | No (0) · It's in my head (1) · A one-page plan or a deck (2) · A plan and deck updated in the last 6 months (3) | Write a one-page plan. The Library has a template. |
| 8 | Do you know your personal credit score? | I don't know (0) · Under 600 (1) · 600–679 (2) · 680 or higher (3) · Prefer not to say (1) | Check your score for free and know where you stand before you apply for a loan. |

**Results**

| Score | Fanm Path stage | Headline | Recommended plan |
|---|---|---|---|
| 0–24 | I. Idea | "You're laying the foundation." | Free: start the Idea checklist |
| 25–49 | II. Launch | "You're building the base." | Member (Founding rate) |
| 50–74 | III. Loan-ready | "You're closer than you think." | Member (Founding rate), with the Funding-Ready in 90 Days plan |
| 75–89 | IV. Funded | "You're ready to apply." | Member, plus a grant-writing add-on |
| 90–100 | V. Scale | "You're ready for the room." | Circle, and an invitation to become a Giver |

- **3 things to fix:** her three lowest-scoring questions. Ties are broken in this order (easiest fix first): 2, 3, 1, 4, 6, 7, 8, 5.
- The results screen and email show her score, stage, headline, the three fix lines and the recommended plan, with one button: "Get my free matches."
- The Writer agent may rephrase the fix lines in plain language, but the scoring stays exactly as above so results are consistent.
- Save `score`, `stage`, `recommended_plan` and `top_fixes` to `scorecards`.

#### Other fixes made

- **Diary (Part II, Entry Three):** Nadi now joins a **Circle** at $149 a month, which removes the conflict with the $149-a-year Founding rate.
- **Founding Member FAQ answer (Part IV, Section 8):** drafted from Decision #1.
- **Calculator (Part IV, Section 6):** `GRANT_ADDON_FEE` set to $750.

#### Still waiting on a person

*For the class project, Part VI walks through hypothetical versions of all four.*


- [ ] **Counsel:** one-hour review of the 7 items in #8
- [ ] **Givers:** ask three people and collect signed consent forms (#10)
- [ ] **Grant writers:** confirm two or three writers at the member rates (#2)
- [ ] **Sponsors:** test the $15K and $25K packages in one or two conversations (#4)

---

# Part VI

## Illustrative Owner Actions (SAMPLE)

*Added Dec 10, 2026 for the class project. **Everything in this part is hypothetical.** Every person, firm, organization, quote and outcome is invented for illustration and must carry a `SAMPLE` label anywhere it appears (site, pitch, demo). None of it is real traction, real legal advice or a real partnership. Replace each piece with the real version after the class.*

### 1. Counsel review (SAMPLE)

**The setup:** a one-hour consult with a fictional small-business attorney, *Renée Duval, Esq.*, through a fictional South Florida law-school small-business clinic. Fanm sends the 7-item brief from Part V, Decision #8, two days ahead.

**Hypothetical outcomes:**

| # | Item | Illustrative result | Change to make |
|---|---|---|---|
| 1 | Positioning: "built for Black women founders, open to all" | Approved as marketing language | None |
| 2 | "Is Fanm only for Black women?" FAQ | Approved; keep "No program here is restricted by race" word for word | None |
| 3 | Micro-grant and match eligibility | Approved, because criteria are business-based (county, revenue, stage), not identity-based | Publish the rubric before applications open |
| 4 | Sponsor money flow and Fanm Fund | Approved, because Fanm never holds grant money and gifted seats are sold as memberships | Add "not tax-deductible" next to every Fanm Fund button |
| 5 | Grant-writer agreement | Approved with a change | Writers sign that they won't accept a commission on awards, and Fanm isn't responsible for funder decisions |
| 6 | Funding-Ready in 90 Days promise | Approved with a change | Reword to: "If your package isn't complete in 90 days, we'll keep working with you at no extra cost, as long as you've completed your checklist steps." |
| 7 | Business Board terms and Giver consent form | Approved with a change | Add a line that members can withdraw consent and have their photo and quote removed within 7 days |

**What this shows in the pitch:** the rules were written to be reviewed, and the review would mostly tighten wording, not change the model.

### 2. Founding Givers (SAMPLE)

Three fictional Givers, consistent with the existing `SAMPLE` spotlight:

| Giver | Business | County | Years | How she gives |
|---|---|---|---|---|
| **Simone Laurent** | Laurent Botanicals (skincare) | Broward | 11 | Monthly office hours; one package review per quarter |
| **Yvette Charles** | Charles & Co. Bookkeeping | Miami-Dade | 8 | A bookkeeping template; one "clean books" clinic a quarter |
| **Danielle Moïse** | Kafe Lakay (café and wholesale coffee) | Palm Beach | 6 | Introductions to two local buyers; mentor pairing |

**The ask (illustrative message, sent by text):**
> "Hi Yvette! I'm building The Fanm Collective, a funding hub for Black women founders in South Florida. Would you be one of our founding Givers? It's about an hour a month, like one bookkeeping clinic, and with your permission we'd feature you on the site. No pressure at all. Can I send you the details?"

**Consent form fields:** name · business · county · years in business · how she'll give (office hours, mentor, template, review, introduction, micro-grant) · photo upload · a 2–3 sentence quote · checkbox: "I approve The Fanm Collective using my name, photo and quote on its website and in presentations. I can ask for removal at any time, and it will be done within 7 days."

**Illustrative result:** all three say yes; Danielle asks to skip the photo and use her café logo instead.

**Sample Giver quotes** (fictional, for the `SAMPLE` spotlight only):
- Simone: "Nobody handed me a list. I'm handing one down."
- Yvette: "Clean books open doors. I'll show you how to keep yours."
- Danielle: "My first buyer came from one introduction. Let me make yours."

### 3. Grant writers (SAMPLE)

**Outreach email (illustrative):**
> **Subject:** Paid grant-writing work for South Florida small businesses
>
> Hi [Name], I'm launching The Fanm Collective, a funding and growth hub for women-owned small businesses in Miami-Dade, Broward and Palm Beach. Members will be able to hire vetted grant writers at a flat member rate: $750 for a standard application (a local or foundation grant under $25K) and $1,500 for a complex project (federal grant or full loan package). Writers keep 80%, and we bring the clients and handle matching. No commissions on awards. Would you be open to a 15-minute call?

**Three fictional writers and their illustrative answers:**

| Writer | Answer |
|---|---|
| **Marcus Belizaire**, Belizaire Grant Studio (Miami) | Yes to both rates, if clients arrive with the Fanm Scorecard and documents already gathered |
| **Tamika Rowe**, independent (Fort Lauderdale) | Yes to $1,500; counters $950 for standard applications |
| **Inès Joseph**, Joseph Proposals (West Palm Beach) | Declines; her minimum is $2,500 |

**What it suggests:** $750 works only when the client shows up prepared, which is exactly what the Fanm Path and Scorecard do. Keep $750 and $1,500, but make a **readiness score of 50+ and a completed document checklist** a requirement for the add-on. Revisit $750 if fewer than half of writers accept.

### 4. Sponsors (SAMPLE)

**One-page sponsor sheet, summarized:** the problem (scattered help, stale lists, founders who aren't loan-ready) → Fanm (local verified matches, a 90-day readiness plan, a circle of Givers) → the two packages ($15K Cohort and $25K Cohort + Match) → what the sponsor gets (a pipeline of prepared founders, a named pitch night, quarterly results) → the ask (a 20-minute call).

**Two fictional conversations:**

| Sponsor (fictional) | What they liked | Their pushback | Illustrative outcome |
|---|---|---|---|
| **Hibiscus Community Bank** (community bank, Broward) | The pipeline of founders who are ready to borrow; quarterly results | Wants all 25 seats limited to Broward; wants the bank's small-business officer at the pitch night | Verbal interest in the **$25K Cohort + Match**, pending its own compliance review. Fanm agrees to county-specific cohorts |
| **North Bay Business Alliance** (chamber, Miami-Dade) | The pitch night and member benefit | $15K is above its budget | Proposes a smaller package |

**What it suggests:** add a third, smaller package.

| Package | Includes | Price |
|---|---|---|
| **Chapter** *(new, illustrative)* | 10 sponsored seats, a co-hosted networking night, a year-end results report | **$7,500** |
| **Cohort** | 25 seats, a sponsor-named pitch night, quarterly reports | $15,000 |
| **Cohort + Match** | Cohort, plus a $10,000 match or micro-grant pool | $25,000 |

Also allow cohorts limited to one county, since sponsors care about their own service area.

### How to use this part in the pitch

- Present it as **"what we expect to hear, and how we've already planned for it,"** not as results.
- Keep the `SAMPLE` label on every name, quote and outcome on slides and in the demo.
- The strongest illustrative lesson for the panel: the $750 grant-writing rate only works because Fanm prepares founders first. That's the business model in one line.
- After the class, replace each table with the real conversations.

---

# Part VII

## V3 Website, Scorecard Screen & Current Design (source of truth)

*Added Dec 10, 2026. This part describes the V3 design on the canvas (page "V3 — PRD v2 update"): https://claude.ai/artifact/J8PPedJz6U55QkMJjKxSvV. V1 and V2 remain on their own pages as archives.*

### 1. Brand system (current)

**Tagline:** "Nobody handed you the map. We're handing it down."
- *Why:* it names the real wound (no one told her where the money was) and answers it with each one teach one. It speaks to Givers too.
- **Hero headline:** "Everything you need to get funded. *In one place. Period.*"
- **Supporting line for pitch slides:** "AI finds the money. Your circle helps you win it."

**Fonts**

| Font | Use |
|---|---|
| **Bodoni Moda** | Logo only: the FANM wordmark (hero, header, footer watermark), drop cap, large numerals. Never for body or headings |
| **Jost** | Headings (uppercase, weight 500) and all body text |
| **Playfair Display italic** | Accent words inside headings (lowercase), testimonial and Giver quotes, the Letter signature. Replaces Bodoni italic, which wasn't legible on light backgrounds |
| **DM Mono** | Small labels, metadata, sources |

**Colors**

| Name | Hex | Use |
|---|---|---|
| Paper | `#F4EEE4` | Main background |
| Ink | `#161412` | Text, dark sections |
| Terracotta | `#B5552F` | Primary buttons (white text), Scorecard band, partner banner |
| **Forest** | `#1E3A2B` | Primary accent, used lightly: ticker, closing CTA, Member card, step numbers, Path selection, calculator "Inside Fanm," FAQ + signs |
| Bone | `#E8DFD0` | Cards, calculator, partner logos section |
| Blush | `#E9C6B1` | At-a-glance band, Path section, Letter, accents on dark |
| Oxblood | `#7A2E2A` | Giver spotlight, small labels on light backgrounds |
| Cocoa | `#4A2C22` | Hero background (solid, no photo) |
| Taupe | `#5E574F` | Secondary text (passes AA on Paper and Bone) |
| Tonal green | `#2D5641` | Footer FANM watermark on Forest |
| Ochre | `#C8913A` | Small accents only (badges, pulsing dot) |

**Rules learned from review:**
- Don't put Ochre text on Forest, Forest behind the partner banner, or Forest headings on Blush (hard to read). Use black headings on light backgrounds.
- Terracotta buttons use **white** text; cream on Terracotta fails contrast.
- Square corners, 1px rules, no shadows. Sections fade up on scroll; all motion respects reduced-motion settings.

**Copy rules (updated):**
- Plain, conversion-focused words. **No magazine terms in copy:** "The Issue" is now **Monday Matches**; no page numbers, no "chapters" (use "stages").
- CTAs are first-person and specific: **"Get my free matches →," "Get my free score →," "Gift a seat."**
- No "first" or "only" claims (competitors exist). Say "built for," "in one place."
- Every invented person, number, quote or logo carries a visible SAMPLE / illustrative / fictional label.

### 2. V3 landing page: section by section

| # | Section | Background | Key content |
|---|---|---|---|
| 1 | Sticky header | Paper | FANM Collective wordmark · How it works · What you get · Pricing · FAQ · Partners · **Join free** (mobile: menu) |
| 2 | Hero | Cocoa | Strip: "For Black women founders · Miami-Dade · Broward · Palm Beach · Free to join"; FANM (100px max, 56px mobile) / THE COLLECTIVE; centered headline; description; email field + **Get my free matches →**; microcopy "Free to start · Every listing verified · Founding rate: first 100 only" |
| 3 | At a glance | Blush | Three panels: **27** open South Florida opportunities this week (sample count; live in the app) · **Next funding clinic** Thu, Jan 8 · 6 p.m. · Online + "Save my seat →" (date is a placeholder) · **Take the free Funding-Ready Scorecard →** and **See how it works ↓** buttons |
| 4 | Ticker | Forest | Counties and funding types, scrolling |
| 5 | Sound familiar? | Ink | "Forty-one tabs. Zero next steps." pile of dead links; **Make it make sense** toggle reveals the Monday Matches card; stats 1/6, $1.5–5K, 3.1% (sourced) |
| 6 | How it works | Paper | "Three steps. *Zero guesswork.*"; "Most grant databases are built for nonprofits. Fanm filters for for-profit businesses like yours"; AI line "AI does the searching and sorting. Real people verify every listing and review your package"; steps 01–03 |
| 7 | Scorecard band | Terracotta | "Are you funding-ready? *Find out in two minutes.*" "Your score, your stage on the Fanm Path, the three things to fix first and the plan that fits, sent straight to your inbox." **Get my free score →** (opens the Scorecard screen) |
| 8 | Which one are you? | Paper | Builder (**Get my free matches →**, Terracotta) · Giver (**Become a founding Giver →**, black) · Sponsor card in Ink (**See partner packages →**, cream) |
| 9 | What you get | Paper | "Everything you need. *One membership.*" Six swipe cards: Monday Matches, The Feed, The Fanm Path, Funding Clinic, Ask & Give, Circles; **Get my free matches →** |
| 10 | The Fanm Path | Blush | Clickable stages I–V with checklists; Funded stage includes "Raise from your village with a rewards crowdfunding plan"; black headings |
| 11 | Founding Giver | Oxblood | SAMPLE spotlight: Simone Laurent, Laurent Botanicals, Broward, 11 years; Playfair quote; photo credit "Made by Pixels / Pexels" |
| 12 | Results from the tribe | Paper | Labeled "Sample stories & figures · illustrative": $212K · 143 · 68 · 9 wks; 4-story slider (Keisha, Marisol, Dominique, Ayana) |
| 13 | Our partners | Bone | Six **fictional** sample logos (Meridian & Vale, Hibiscus Community Bank, Kessler Ward Capital, Anchor & Ash, Tidewell, Coralline); note: real logos only with written permission |
| 14 | Pricing | Paper | Monthly/annual switch; **Funding-Ready in 90 Days** banner (full Member access, $149/yr, ~41¢/day, checklist-based promise); **Your business in 90 days** strip; Free / Member (Forest, "Why $29" line) / Circle; **The Fanm Fund: Gift a seat** ($249, not tax-deductible) |
| 15 | Calculator | Bone | Label "Is it worth it?"; heading **"How much is doing it all alone *costing you?*"**; Fanm total includes grant writing at $750 per application |
| 16 | Why we built Fanm | Blush | The Letter, drop cap, Playfair signature, Join + Giver buttons |
| 17 | FAQ | Paper | Is Fanm just AI? · Does Fanm guarantee funding? (No) · Can I rely on the AI's answers? · Only for Black women? · Keeping listings current (Verified, 60-day auto-removal, never pay to apply) · Changing plans · What the Founding rate includes · Grant-writing pricing ($750 / $1,500, never a % of the award, readiness 50+) · Partnering |
| 18 | Partners & investors | Ink | Market stats; The model / The flywheel / The math / The engine (AI-powered, human-verified) / The proof; Terracotta banner with **Chapter $7,500 · Cohort $15,000 · Cohort + Match $25,000** (1:1 village match up to $1,000); single-county cohorts; Fanm never holds grant funds |
| 19 | Closing CTA | Forest | "You weren't meant to build *alone.*" Join + Giver buttons; tonal-green FANM watermark |
| 20 | Footer | Ink | Newsletter, links, "© 2026 The Fanm Collective · Nobody handed you the map. We're handing it down."; mobile sticky "Join free" bar |

**Placeholders to confirm before the pitch:** the opportunity count (27, sample), the clinic date (Jan 8), the Chapter package ($7,500 comes from Part VI's illustrative sponsor talks), the partners email.

### 3. Funding-Ready Scorecard screen (`/scorecard`)

A separate, distraction-free page. Opened by the Scorecard band button and the at-a-glance band button.

**Flow**
1. **Intro:** "Are you funding-ready? *Let's find out.*" · Free · 8 questions · 2 minutes · **Start my scorecard →**
2. **8 questions, one per screen** (exactly as in Part V, Decision #13). Tapping an answer advances automatically; a Forest progress bar and a Back button.
3. **Email step:** "Where should we send *your results?*" First name, email, county (Miami-Dade, Broward, Palm Beach, somewhere else). The button enables only with a name and a valid email.
4. **Results:** greeting with name and county; score out of 100 with a bar; Fanm Path stage and headline; **3 things to fix first** (lowest scores, tie order 2, 3, 1, 4, 6, 7, 8, 5; questions already at full points are skipped); Forest card with **the plan that fits you** and **Get my free matches →**; "Retake the scorecard."

**Build notes**
- Save `score`, `stage`, `recommended_plan`, `top_fixes`, name, email and county to `scorecards`; an Edge Function emails the results (Writer agent may rephrase fix lines, never the scoring).
- Demo shows "Demo: no email is actually sent" under the results.
- Results carry into onboarding so she never answers twice.

### 3a. Pricing update: Circle replaced by Level Up (Dec 14, 2026; supersedes Circle pricing everywhere above)

Source: design export "V3 / PRD v2 update". Where any earlier part mentions the Circle tier at $149 a month in 6-month cohorts, this section wins.

- **Level Up** (third tier, replaces Circle): $129 a month or $1,290 a year (two months free). Ongoing, cancel anytime, by short application. Includes everything in Member.
  - A live, hands-on intensive every month, about three hours, on Zoom or in person in South Florida. Each one ends with something finished. Topics rotate: Jan Funding (a finished grant or loan application), Feb Finance (clean books and a 12-month budget), Mar Marketing (a 90-day marketing plan), Apr Sales (a pricing sheet and a sales script), May Legal & ops (business documents in order), Jun Pitching (a 2-minute pitch, practiced live). July to December repeats the cycle at an advanced level.
  - **The Circle, once a quarter:** a small in-person mastermind of 8–10 founders led by Givers. Set 90-day goals, take the hot seat, report back next quarter. Level Up members only.
  - Priority package review; warm intros via the Giver network.
  - **Founding rate:** the first 25 members pay $99 a month, locked while active. Sponsors can fund Level Up seats.
- **Intensive drop-in:** Members can try any intensive for $59.
- **Founding Member ($149/yr) is unchanged.** Level Up is separate: at day 90, Founding Members get first shot at the 25 founding Level Up spots ($99/mo).
- **Calculator:** Fanm cost = Level Up $129 × coaching months + Member rate for the rest of the year (pro-rated $249), plus $750 per grant application. With 0 coaching months: Member $249/yr.
- **Scorecard:** the 90–100 (V. Scale) band now recommends "Level Up, and an invitation to become a Giver".
- **Model line (investors):** Free → Member at $29/mo → Level Up at $129/mo, plus $59 drop-in intensives, flat-fee grant writing and sponsor-funded programs.
- **Pillar VI** is now "Pods & Level Up": pods of 4–6 to start; Level Up adds a monthly intensive and a quarterly Giver-led Circle.
- New FAQ: "What's in Level Up?"

### 3b. Positioning update: funding AND growth hub (Dec 14, 2026; design export "V3 Web official")

- **Hero:** "Become the business *they fight to fund.*" Sub: we find and verify the grants and loans that fit your business, then train you, with industry leaders and founders who've been funded, to run, market and grow a business lenders see as an asset, not a risk. Strip: "Free to start · Every listing verified · Trained by industry leaders".
- **Nav:** What we do · Academy · Pricing · FAQ · Partners.
- **New "What we do" section** (after the marquee): "Not a funding company. *A funding and growth hub.*" Three cards: 01 Funding (we find it, people verify it), 02 Growth (we train you to run it), 03 The result (you become the asset), linking to the seal.
- **New Fanm Academy section** (after the Path): short video classes from industry experts and funded founders. Topics: Funding, Finance, Marketing, Sales, Operations, Pitching, Leadership. Six sample class cards with stock photos (fictional instructors, labeled SAMPLE). Classes are included with Member; live intensives come with Level Up. CTA "Start learning free".
- **New Fanm Ready seal section:** "No longer a risk. *An asset.*" Earn it by: 01 scoring 75+ on the Scorecard, 02 finishing the core Academy classes, 03 keeping clean books for 6+ months, 04 passing a package review by a Giver and an advisor. Fanm Ready founders are introduced first to lending and sponsor partners. "A readiness credential, not a funding guarantee · partner programs in development".
- **Copy changes:** How it works step 03 is "Train, grow and get Fanm Ready". What you get is "Funding and growth. *One membership.*" Partners is "Banks, lenders and leaders *who bet on her.*" The Member card now lists "The Fanm Academy: all classes" and "The Ask board". The Level Up card says "Ongoing, because your growth doesn't stop at funding."
- **New FAQs:** "Is Fanm a funding company?" (No: Fanm doesn't lend or grant money) and "Who teaches the Fanm Academy?"
- **Model line:** Free → Member at $29/mo (funding matches + Academy) → Level Up at $129/mo (live intensives + Circle), plus $59 drop-ins, flat-fee grant writing and sponsor-funded seats.

### 4. AI in the product (current framing)

- **On the site:** one line in How it works, "The engine" in Partners & investors, and the FAQ "Is Fanm just AI?" Kept light on purpose: Nadi distrusts anything that sounds too easy.
- **Build agents (Claude Code):** Product Lead, Architect, Designer, Builder, Content Curator, Writer, QA.
- **In-app agents:** Matcher (business type, county, stage, revenue, goal), Writer (Learn drafts, owner-approved), Curator (listings, deadlines, auto-expire), funding assistant (plain-English package gaps; Free gets 3 questions a month), Scorecard scoring and email.
- **Positioning:** "AI-powered, human-verified." Never claim "the first AI-powered funding hub."

### 5. Claude Code build prompt (landing page + Scorecard)

```
Read SPEC.md and PRD.md (Part VII is the source of truth; Parts IV and V add detail).
Build the landing page at "/" in the exact section order of Part VII §2, with the copy shown there,
and the Scorecard at "/scorecard" per Part VII §3, saving to the scorecards table.
Use the fonts and colors in Part VII §1. Square corners, no shadows, mobile-first.
Keep every SAMPLE / illustrative / fictional label. No payments: paid buttons open a Reserve form.
Explain each step in plain language and stop before anything that costs money.
```
