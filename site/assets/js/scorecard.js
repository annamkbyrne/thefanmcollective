// Funding-Ready Scorecard — scoring exactly per docs/PRD.md Part V, Decision #13 and Part VII §3.
// Each question scores 0–3 (24 possible). Score = points ÷ 24 × 100, rounded.
(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);

  const QUESTIONS = [
    { q: 'Is your business registered?', a: [['Not yet', 0], ['Sole proprietor, no EIN', 1], ['Sole proprietor with EIN', 2], ['LLC or corporation with EIN', 3]],
      fix: 'Register your business and get a free EIN from the IRS. Most grants and loans ask for both.' },
    { q: 'Do you have a business bank account?', a: [["No, it's mixed with personal", 0], ['Yes, but I still mix them', 1], ['Yes, used only for business', 3]],
      fix: "Open a business account and run every sale and expense through it. It's the first thing lenders check." },
    { q: 'How do you track your money?', a: [["I don't yet", 0], ['Receipts or a spreadsheet, sometimes', 1], ['Updated every month', 2], ['Software or a bookkeeper, with a profit and loss statement', 3]],
      fix: 'Get your books current and produce a simple profit and loss statement.' },
    { q: 'How many years of business tax returns have you filed?', a: [['None yet', 0], ['One year', 2], ['Two or more', 3]],
      fix: "File this year's business return on time. Many loans ask for two years." },
    { q: "What's your average monthly revenue over the last 6 months?", a: [['No revenue yet', 0], ['Under $2K', 1], ['$2K–$10K', 2], ['Over $10K', 3]],
      fix: 'Focus on steady monthly sales first. Some programs fund pre-revenue businesses, and your matches will show them.' },
    { q: 'Do you know how much funding you need, and for what?', a: [['Not yet', 0], ['A rough number', 1], ['A number and what it buys', 2], ['A written budget showing how it pays back', 3]],
      fix: 'Write down the amount, what it buys and how it helps you earn more.' },
    { q: 'Do you have a business plan or pitch?', a: [['No', 0], ["It's in my head", 1], ['A one-page plan or a deck', 2], ['A plan and deck updated in the last 6 months', 3]],
      fix: 'Write a one-page plan. The Library has a template.' },
    { q: 'Do you know your personal credit score?', a: [["I don't know", 0], ['Under 600', 1], ['600–679', 2], ['680 or higher', 3], ['Prefer not to say', 1]],
      fix: 'Check your score for free and know where you stand before you apply for a loan.' }
  ];
  // Ties broken easiest-fix-first: questions 2, 3, 1, 4, 6, 7, 8, 5.
  const TIE_ORDER = [2, 3, 1, 4, 6, 7, 8, 5];
  const BANDS = [
    { min: 90, stage: 'V. Scale', headline: "You're ready for the room.", plan: 'levelup', planName: 'Level Up, and an invitation to become a Giver', why: 'A hands-on intensive every month, a Giver-led Circle every quarter, priority package review and warm intros. $129 a month; the first 25 lock in $99.' },
    { min: 75, stage: 'IV. Funded', headline: "You're ready to apply.", plan: 'member', planName: 'Member, plus grant writing', why: 'Your matches every Monday, a Giver review of your package and flat-fee grant writing at member rates ($750 standard).' },
    { min: 50, stage: 'III. Loan-ready', headline: "You're closer than you think.", plan: 'member', planName: 'Member, Founding rate: Funding-Ready in 90 Days', why: 'Full Member access for $149 a year (first 100), a 90-day plan, three live clinics and one Giver review of your package.' },
    { min: 25, stage: 'II. Launch', headline: "You're building the base.", plan: 'member', planName: 'Member, Founding rate', why: 'Monday matches, the monthly live clinic and an accountability pod to get your foundation in place. $149 a year for the first 100.' },
    { min: 0, stage: 'I. Idea', headline: "You're laying the foundation.", plan: 'free', planName: 'Free: start the Idea checklist', why: 'Your top 3 matches every Monday and the Idea stage checklist on the Fanm Path. Upgrade whenever you are ready.' }
  ];

  const answers = new Array(QUESTIONS.length).fill(null);
  let idx = 0;

  function show(name) {
    document.querySelectorAll('[data-screen]').forEach((s) => { s.hidden = s.dataset.screen !== name; });
    window.scrollTo({ top: 0 });
  }

  function renderQuestion() {
    const Q = QUESTIONS[idx];
    $('#qCount').textContent = 'Question ' + (idx + 1) + ' of ' + QUESTIONS.length;
    $('#bar').style.width = (idx / QUESTIONS.length) * 100 + '%';
    $('#qText').textContent = Q.q;
    const ul = $('#opts');
    ul.innerHTML = '';
    Q.a.forEach(([label], i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt';
      b.textContent = label;
      b.setAttribute('aria-pressed', String(answers[idx] === i));
      b.addEventListener('click', () => {
        answers[idx] = i;
        b.setAttribute('aria-pressed', 'true');
        setTimeout(next, 180); // tapping an answer advances automatically
      });
      li.appendChild(b);
      ul.appendChild(li);
    });
    $('#qText').focus({ preventScroll: true });
  }

  function next() {
    if (idx < QUESTIONS.length - 1) { idx++; renderQuestion(); }
    else { show('email'); $('#emailTitle').focus({ preventScroll: true }); }
  }

  function compute() {
    const pts = answers.map((a, i) => QUESTIONS[i].a[a][1]);
    const total = pts.reduce((s, p) => s + p, 0);
    const score = Math.round((total / 24) * 100);
    const band = BANDS.find((b) => score >= b.min);
    const fixes = TIE_ORDER
      .map((n) => ({ n, p: pts[n - 1] }))
      .filter((x) => x.p < 3) // skip questions already at full points
      .sort((x, y) => x.p - y.p || TIE_ORDER.indexOf(x.n) - TIE_ORDER.indexOf(y.n))
      .slice(0, 3)
      .map((x) => ({ question: x.n, fix: QUESTIONS[x.n - 1].fix }));
    return { score, band, fixes, pts };
  }

  function renderResults(name, county) {
    const r = compute();
    $('#rGreeting').textContent = name + ' · ' + county;
    $('#rScore').textContent = r.score;
    $('#rBar').style.width = Math.max(2, r.score) + '%';
    $('#rStage').textContent = 'Your Fanm Path stage: ' + r.band.stage;
    $('#rHeadline').textContent = r.band.headline;
    const ol = $('#rFixes');
    ol.innerHTML = '';
    if (!r.fixes.length) {
      const li = document.createElement('li');
      li.className = 'fix';
      li.textContent = "Nothing major to fix. You're in great shape. Keep your books current and start applying.";
      ol.appendChild(li);
    }
    r.fixes.forEach((f, i) => {
      const li = document.createElement('li');
      li.className = 'fix';
      li.innerHTML = '<span class="num" style="font-size:28px;line-height:1;color:#1E3A2B">0' + (i + 1) + '</span><span style="font-size:18px"></span>';
      li.lastChild.textContent = f.fix;
      ol.appendChild(li);
    });
    $('#rPlan').textContent = r.band.planName;
    $('#rPlanWhy').textContent = r.band.why;
    show('results');
    $('#rHeadline').focus({ preventScroll: true });
    return r;
  }

  // Wiring
  $('#start').addEventListener('click', () => { idx = 0; show('quiz'); renderQuestion(); });
  $('#back').addEventListener('click', () => {
    if (idx === 0) show('intro'); else { idx--; renderQuestion(); }
  });
  $('#backEmail').addEventListener('click', () => { idx = QUESTIONS.length - 1; show('quiz'); renderQuestion(); });
  $('#retake').addEventListener('click', () => { answers.fill(null); idx = 0; show('intro'); });

  const form = $('#scForm');
  const nameEl = $('#scName');
  const emailEl = $('#scEmail');
  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  const gate = () => { $('#seeResults').disabled = !(nameEl.value.trim() && validEmail(emailEl.value)); };
  nameEl.addEventListener('input', gate);
  emailEl.addEventListener('input', gate);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    gate();
    if ($('#seeResults').disabled) return;
    const name = nameEl.value.trim();
    const county = form.elements.county.value;
    const r = renderResults(name, county);
    // Save the lead with Netlify Forms (best effort; results show either way).
    form.elements.score.value = r.score;
    form.elements.stage.value = r.band.stage;
    form.elements.recommended_plan.value = r.band.plan;
    form.elements.top_fixes.value = JSON.stringify(r.fixes.map((f) => f.question));
    form.elements.answers.value = JSON.stringify(r.pts);
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    }).catch(() => { /* offline or local preview: results are still shown */ });
  });
})();
