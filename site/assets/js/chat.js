// The Fanm Collective — funding assistant chat widget.
// Talks to the Netlify Function at /api/chat, which calls Claude with the ANTHROPIC_API_KEY
// stored in Netlify's environment variables. The key never reaches the browser.
(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const openBtn = $('#chatOpen');
  const panel = $('#chat');
  const log = $('#chatLog');
  const form = $('#chatForm');
  const input = $('#chatInput');
  if (!openBtn || !panel) return;

  const MAX_TURNS = 20; // keep the conversation (and cost) bounded
  const history = []; // [{role, content}]
  let busy = false;
  let greeted = false;

  const suggestions = [
    'Am I eligible for grants as a for-profit business?',
    "What's a CDFI loan?",
    'What do I need for a loan package?',
    "What's the difference between Member and Circle?"
  ];

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  // Minimal, safe formatting: escape everything, then allow **bold** and "- " bullet lists.
  function format(text) {
    const lines = escapeHtml(text).split('\n');
    let html = '', inList = false;
    for (const line of lines) {
      const m = line.match(/^\s*[-*•]\s+(.*)$/);
      if (m) {
        if (!inList) { html += '<ul>'; inList = true; }
        html += '<li>' + m[1] + '</li>';
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        html += line + '\n';
      }
    }
    if (inList) html += '</ul>';
    return html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n+$/, '');
  }

  function addMsg(role, text) {
    const div = document.createElement('div');
    div.className = 'msg ' + role;
    if (role === 'bot') div.innerHTML = format(text); else div.textContent = text;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  function greet() {
    if (greeted) return;
    greeted = true;
    addMsg('bot', "Hi, I'm Fanm's funding assistant. Ask me about grants, loans, getting loan-ready or how the Collective works. I'll keep it plain and point you to your next step.");
    const chips = document.createElement('div');
    chips.className = 'chips';
    suggestions.forEach((q) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = q;
      b.addEventListener('click', () => { chips.remove(); send(q); });
      chips.appendChild(b);
    });
    log.appendChild(chips);
  }

  function setOpen(open) {
    panel.hidden = !open;
    openBtn.hidden = open;
    openBtn.setAttribute('aria-expanded', String(open));
    if (open) { greet(); input.focus(); } else { openBtn.focus(); }
  }
  openBtn.addEventListener('click', () => setOpen(true));
  $('#chatClose').addEventListener('click', () => setOpen(false));
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  async function send(text) {
    text = text.trim();
    if (!text || busy) return;
    if (history.length >= MAX_TURNS * 2) {
      addMsg('err', 'This chat has reached its limit. Refresh the page to start a new one, or join free to keep going with a real person.');
      return;
    }
    busy = true;
    form.querySelector('button').disabled = true;
    addMsg('me', text);
    history.push({ role: 'user', content: text });
    const bubble = addMsg('bot', '');
    bubble.classList.add('typing');
    let reply = '';
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history })
      });
      if (!res.ok || !res.body) {
        let msg = 'The assistant is unavailable right now. Please try again in a moment.';
        try { const j = await res.json(); if (j && j.error) msg = j.error; } catch (_) { /* not JSON */ }
        throw new Error(msg);
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += dec.decode(value, { stream: true });
        bubble.classList.remove('typing');
        bubble.innerHTML = format(reply);
        log.scrollTop = log.scrollHeight;
      }
      reply += dec.decode();
      if (!reply.trim()) throw new Error('The assistant returned an empty answer. Please try again.');
      bubble.innerHTML = format(reply);
      history.push({ role: 'assistant', content: reply });
    } catch (err) {
      bubble.remove();
      history.pop(); // drop the unanswered user turn so the conversation stays valid
      addMsg('err', err.message || 'Something went wrong. Please try again.');
    } finally {
      busy = false;
      form.querySelector('button').disabled = false;
      input.focus();
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = input.value;
    input.value = '';
    send(t);
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
  });
})();
