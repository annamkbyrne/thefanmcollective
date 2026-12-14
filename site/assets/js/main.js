// The Fanm Collective — landing page interactions.
// Ported from the V3 design's component logic (docs/design/landing-page-v3.html) to plain JS.
(function () {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const money = (n) => '$' + Math.round(n).toLocaleString('en-US');

  // ---------- Mobile menu ----------
  const menuBtn = $('#menuBtn');
  const menu = $('#mobileMenu');
  if (menuBtn && menu) {
    const setMenu = (open) => {
      menu.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close contents menu' : 'Open contents menu');
    };
    menuBtn.addEventListener('click', () => setMenu(menu.hidden));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  }

  // ---------- "Sound familiar?" mess toggle ----------
  const messBtn = $('#messBtn');
  if (messBtn) {
    let messy = true;
    messBtn.addEventListener('click', () => {
      messy = !messy;
      $('#messPile').hidden = !messy;
      $('#messClean').hidden = messy;
      $('#messTitle').textContent = messy ? 'Forty-one tabs. Zero next steps.' : 'Your matches. One next step.';
      $('#messBody').textContent = messy
        ? 'Dead links, closed deadlines, listicles from 2021 and a course that sold you a list. Sound familiar?'
        : 'Every Monday: only what fits your county, stage and revenue — with real deadlines and the one thing to do next.';
      messBtn.textContent = messy ? 'Make it make sense' : 'Show me the mess again';
      messBtn.setAttribute('aria-pressed', String(!messy));
    });
  }

  // ---------- The Fanm Path ----------
  const stages = [
    { num: 'I', name: 'Idea', title: 'Shape the idea', body: 'Get clear on what you sell and who buys it, with free help close to home.', steps: ['Name your offer and your customer', 'Book free SBDC advising in your county', 'Draft a one-page plan'] },
    { num: 'II', name: 'Launch', title: 'Make it real', body: 'Set the business up properly so money can find it later.', steps: ['Register your business and get an EIN', 'Open a separate business bank account', 'Make first sales and track every one'] },
    { num: 'III', name: 'Loan-ready', title: 'Get your house in order', body: 'Lenders fund clean books and clear numbers. This stage gets you there.', steps: ['Keep clean books for 6–12 months', 'Know your credit and your cash flow', 'Build your loan package with an advisor'] },
    { num: 'IV', name: 'Funded', title: 'Go get it', body: 'Apply to the grants and loans that actually fit — with a Giver checking your work.', steps: ['Apply to matched grants and CDFI loans', 'Get your package reviewed by a Giver', 'Raise from your village with a rewards crowdfunding plan', 'Track every application in one place'] },
    { num: 'V', name: 'Scale', title: 'Grow, then give', body: 'Build the team and systems — then pass it down to the next founder.', steps: ['Hire help and build systems', 'Pursue bigger capital and retail', 'Become a Giver'] }
  ];
  const stageWrap = $('#pathStages');
  if (stageWrap) {
    const pickStage = (i) => {
      const s = stages[i];
      $$('.stage', stageWrap).forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
      $('#pathNum').textContent = s.num;
      $('#pathTitle').textContent = s.title;
      $('#pathBody').textContent = s.body;
      const ol = $('#pathSteps');
      ol.innerHTML = '';
      s.steps.forEach((t, n) => {
        const li = document.createElement('li');
        li.style.cssText = 'display:flex;gap:20px;align-items:baseline;border-bottom:1px solid #161412;padding:18px 0';
        li.innerHTML = '<span class="mono" style="font-size:12px;color:#1E3A2B">0' + (n + 1) + '</span><span style="font-size:19px"></span>';
        li.lastChild.textContent = t;
        ol.appendChild(li);
      });
    };
    stages.forEach((s, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'stage';
      b.innerHTML = '<span class="sf" style="display:block;font-size:clamp(36px,5vw,72px);line-height:1"><em>' + s.num + '</em></span><span class="kick" style="display:block;font-size:10px;margin-top:8px">' + s.name + '</span>';
      b.addEventListener('click', () => pickStage(i));
      stageWrap.appendChild(b);
    });
    pickStage(2);
  }

  // ---------- Results stories (SAMPLE) ----------
  const stories = [
    { kind: 'CDFI loan', result: '$15,000', detail: 'Funded in 11 weeks · Loan-ready stage', quote: 'I had forty tabs and no plan. Fanm gave me one next step a week, and a Giver tore my loan package apart before the bank ever saw it.', name: 'Keisha M.', initials: 'KM', biz: 'Hair care brand · Miami Gardens' },
    { kind: 'County grant', result: '$5,000', detail: 'Matched on a Monday · Applied in 6 days', quote: 'I would never have found that grant on my own. It showed up in my matches with the deadline and exactly who qualified.', name: 'Marisol R.', initials: 'MR', biz: 'Bakery · North Miami' },
    { kind: 'Funding package', result: '60 days', detail: 'Idea → Loan-ready on the Fanm Path', quote: 'My pod met every Wednesday. Two months later my books were clean and my package was done. That never happened when I was alone.', name: 'Dominique J.', initials: 'DJ', biz: 'Bookkeeping studio · West Palm Beach' },
    { kind: 'Giver introduction', result: '3 buyers', detail: 'Wholesale deals from one ask', quote: 'I posted one ask on the board. A Giver answered in a day and introduced me to three buyers. Each one teach one is real here.', name: 'Ayana B.', initials: 'AB', biz: 'Wellness products · Lauderhill' }
  ];
  const dotsWrap = $('#storyDots');
  if (dotsWrap) {
    let si = 0;
    const show = (i) => {
      si = (i + stories.length) % stories.length;
      const st = stories[si];
      $$('[data-story]').forEach((el) => {
        const k = el.dataset.story;
        el.textContent = k === 'quote' ? '"' + st.quote + '"' : st[k];
      });
      $$('.sdot', dotsWrap).forEach((d, j) => d.setAttribute('aria-pressed', String(j === si)));
    };
    stories.forEach((st, i) => {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'sdot';
      d.setAttribute('aria-label', 'Story ' + (i + 1) + ': ' + st.name);
      d.addEventListener('click', () => show(i));
      dotsWrap.appendChild(d);
    });
    $('#storyPrev').addEventListener('click', () => show(si - 1));
    $('#storyNext').addEventListener('click', () => show(si + 1));
    show(0);
  }

  // ---------- Pricing: monthly / annual ----------
  const billM = $('#billMonthly');
  const billA = $('#billAnnual');
  if (billM && billA) {
    const setBill = (annual) => {
      billM.classList.toggle('on', !annual);
      billA.classList.toggle('on', annual);
      billM.setAttribute('aria-pressed', String(!annual));
      billA.setAttribute('aria-pressed', String(annual));
      $('#memberPrice').textContent = annual ? '$249' : '$29';
      $('#memberUnit').textContent = annual ? '/ year' : '/ month';
      $('#memberNote').textContent = annual ? 'About 68¢ a day. You save $99.' : 'Or $249 a year — about 68¢ a day.';
    };
    billM.addEventListener('click', () => setBill(false));
    billA.addEventListener('click', () => setBill(true));
  }

  // ---------- Cost calculator ----------
  // Assumptions (shown on the page): grant writer $3,000/proposal; mastermind $275/mo;
  // Fanm Member $249/yr; Level Up $129/mo for the coaching months (includes Member), Member rate
  // for the rest of the year; grant writing $750 at member rates.
  const calc = $('#calc');
  if (calc) {
    const update = () => {
      const f = calc.elements;
      const apps = Number(f.apps.value), months = Number(f.months.value), hours = Number(f.hours.value), rate = Number(f.rate.value);
      const writer = f.writer.checked;
      const aloneWriter = writer ? apps * 3000 : 0;
      const aloneMM = months * 275;
      const alone = aloneWriter + aloneMM;
      const fanmWriter = writer ? apps * 750 : 0;
      const fanm = (months > 0 ? months * 129 + Math.round((12 - months) / 12 * 249) : 249) + fanmWriter;
      const max = Math.max(alone, fanm, 1);
      const vals = {
        aloneTotal: money(alone), aloneWriter: money(aloneWriter), aloneMM: money(aloneMM),
        fanmTotal: money(fanm), fanmWriter: money(fanmWriter),
        fanmPlan: months > 0 ? 'Level Up ' + months + ' mo × $129' + (months < 12 ? ' + Member' : '') : 'Member $249/yr',
        hoursValue: money(hours * 52 * rate)
      };
      Object.keys(vals).forEach((k) => { const el = $('[data-calc="' + k + '"]'); if (el) el.textContent = vals[k]; });
      $('[data-out="apps"]').textContent = apps;
      $('[data-out="months"]').textContent = months;
      $('[data-out="hours"]').textContent = hours;
      $('[data-out="rate"]').textContent = '$' + rate;
      $('[data-bar="alone"]').style.width = Math.max(2, (alone / max) * 100) + '%';
      $('[data-bar="fanm"]').style.width = Math.max(2, (fanm / max) * 100) + '%';
    };
    calc.addEventListener('input', update);
    calc.addEventListener('submit', (e) => e.preventDefault());
    update();
  }

  // ---------- Netlify Forms helpers ----------
  const encode = (form) => new URLSearchParams(new FormData(form)).toString();
  async function submitNetlify(form) {
    const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: encode(form) });
    if (!res.ok) throw new Error('Form submit failed: ' + res.status);
  }
  const noteFor = (form) => {
    let n = $('.form-note', form);
    if (!n) { n = document.createElement('p'); n.className = 'form-note'; n.setAttribute('role', 'status'); form.appendChild(n); }
    return n;
  };

  // Waitlist (hero + footer)
  $$('form.js-waitlist').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const note = noteFor(form);
      const btn = $('button[type=submit]', form);
      btn.disabled = true;
      try {
        await submitNetlify(form);
        form.reset();
        note.textContent = "You're on the list. Your first matches arrive Monday.";
      } catch (err) {
        note.textContent = "That didn't go through. Please try again in a moment.";
      } finally { btn.disabled = false; }
    });
  });

  // ---------- Reserve dialog ----------
  const dlg = $('#reserve');
  const rForm = $('#reserveForm');
  const plans = [
    [/^(join free|get my free matches|start free|start learning free|join the collective|save my numbers)/i, 'free'],
    [/^become a member/i, 'member'],
    [/^claim a founding spot/i, 'founding'],
    [/^apply for level up/i, 'levelup'],
    [/^drop in for \$59/i, 'intensive'],
    [/^save my seat/i, 'clinic'],
    [/^gift a seat/i, 'gift-seat'],
    [/^become a founding giver/i, 'giver'],
    [/^sponsor a cohort/i, 'sponsor'],
    [/^request the investor deck/i, 'investor']
  ];
  const copy = {
    free: ['Join free', 'Get my free matches. <em>Every Monday.</em>', 'Free to start, no credit card. Tell us where to send your matches.'],
    clinic: ['Next funding clinic', 'Save my seat. <em>Thu, Jan 8 · 6 p.m.</em>', "Live and online. We'll email you the link."],
    giver: ['Founding Givers', 'Pass it down. <em>Become a Giver.</em>', "Office hours, a package review or one good introduction. We'll reach out to talk."],
    sponsor: ['Partners', 'Sponsor a cohort. <em>Let\'s talk.</em>', "Tell us a little about your organization and we'll send the partner packages."],
    investor: ['Investors', 'Request the deck. <em>We\'ll send it.</em>', "Leave your details and we'll email the investor deck."],
    levelup: ['Level Up', 'Apply for Level Up. <em>By application.</em>', "$129 a month or $1,290 a year. The first 25 lock in $99 a month. No payment today: we'll send the short application."],
    intensive: ['Level Up intensives', 'Drop in for $59. <em>Members only.</em>', "No payment today. We'll email you the next intensive's date and topic."],
    'gift-seat': ['The Fanm Fund', 'Gift a seat. <em>$249 covers her year.</em>', "No payment today. We'll follow up to set up your gift."]
  };
  const openReserve = (plan) => {
    if (!dlg || typeof dlg.showModal !== 'function') return false;
    const c = copy[plan] || ['Reserve your spot', 'Save my place. <em>We\'ll be in touch.</em>', "No payment today. Leave your details and we'll email you when your spot opens."];
    $('#reserveKick').textContent = c[0];
    $('#reserveTitle').innerHTML = c[1];
    $('#reserveLead').textContent = c[2];
    rForm.elements.interest.value = plan;
    $('.form-note', rForm).textContent = '';
    dlg.showModal();
    return true;
  };
  $$('a.btn, a.kick').forEach((a) => {
    const text = a.textContent.trim();
    const hit = plans.find(([re]) => re.test(text));
    if (!hit) return;
    a.addEventListener('click', (e) => { if (openReserve(hit[1])) e.preventDefault(); });
  });
  if (dlg) {
    $('[data-close]', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    rForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const note = $('.form-note', rForm);
      const btn = $('button[type=submit]', rForm);
      btn.disabled = true;
      try {
        await submitNetlify(rForm);
        rForm.reset();
        note.textContent = "Saved. We'll be in touch by email.";
      } catch (err) {
        note.textContent = "That didn't go through. Please try again in a moment.";
      } finally { btn.disabled = false; }
    });
  }
})();
