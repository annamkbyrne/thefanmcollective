// The Fanm Collective — funding assistant chat widget.
// Talks to the Netlify Function at /api/chat, which calls Claude with the ANTHROPIC_API_KEY
// stored in Netlify's environment variables. The key never reaches the browser.
// Voice: the mic records a question and sends it to /api/stt (Deepgram speech to text);
// with read-aloud on, answers are spoken through /api/tts (Deepgram Aura). Key: DEEPGRAM_API_KEY.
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
    "What's the difference between Member and Level Up?"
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
    addMsg('bot', "Hi, I'm Fanm's funding assistant. Ask me anything about getting funded. Type, or tap the mic to talk.");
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
  $('#chatClose').addEventListener('click', () => { stopRecording(true); stopSpeaking(); setOpen(false); });
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  async function send(text) {
    text = text.trim();
    if (!text || busy) return;
    if (history.length >= MAX_TURNS * 2) {
      addMsg('err', 'This chat has reached its limit. Refresh the page to start a new one, or join free to keep going with a real person.');
      return;
    }
    busy = true;
    stopSpeaking();
    form.querySelector('button[type=submit]').disabled = true;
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
      speak(reply);
    } catch (err) {
      bubble.remove();
      history.pop(); // drop the unanswered user turn so the conversation stays valid
      addMsg('err', err.message || 'Something went wrong. Please try again.');
    } finally {
      busy = false;
      form.querySelector('button[type=submit]').disabled = false;
      if (!recorder) input.focus();
    }
  }


  // ---------- Voice ----------
  const status = $('#chatStatus');
  const micBtn = $('#micBtn');
  const voiceBtn = $('#voiceToggle');
  const setStatus = (t) => { if (status) status.textContent = t || ''; };
  let voiceOn = localStorage.getItem('fanm-voice') === 'on';
  const player = new Audio();
  let audioUrl = null;
  let speakAbort = null;

  function setVoice(on) {
    voiceOn = on;
    localStorage.setItem('fanm-voice', on ? 'on' : 'off');
    voiceBtn.setAttribute('aria-pressed', String(on));
    voiceBtn.setAttribute('aria-label', on ? 'Stop reading answers out loud' : 'Read answers out loud');
    voiceBtn.title = voiceBtn.getAttribute('aria-label');
    if (!on) stopSpeaking();
  }
  // iOS/Safari only allow audio that a tap started, so "unlock" the player during a tap.
  const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  function unlockAudio() {
    if (player.dataset.unlocked) return;
    player.src = SILENT;
    player.play().then(() => { player.pause(); player.dataset.unlocked = '1'; }).catch(() => {});
  }
  function stopSpeaking() {
    if (speakAbort) { speakAbort.abort(); speakAbort = null; }
    player.pause();
    voiceBtn.classList.remove('speaking');
  }
  async function speak(text) {
    if (!voiceOn || !text.trim()) return;
    stopSpeaking();
    const ctrl = new AbortController();
    speakAbort = ctrl;
    try {
      const res = await fetch('/api/tts', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }), signal: ctrl.signal
      });
      if (!res.ok) { setStatus("Couldn't play that answer out loud."); return; }
      const blob = await res.blob();
      if (ctrl.signal.aborted) return;
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      audioUrl = URL.createObjectURL(blob);
      player.src = audioUrl;
      voiceBtn.classList.add('speaking');
      await player.play();
    } catch (err) {
      if (err.name !== 'AbortError') setStatus('Tap the speaker to hear answers out loud.');
    } finally {
      if (speakAbort === ctrl) speakAbort = null;
    }
  }
  player.addEventListener('ended', () => voiceBtn.classList.remove('speaking'));
  voiceBtn.addEventListener('click', () => { unlockAudio(); setVoice(!voiceOn); });
  setVoice(voiceOn);

  // Recording: tap the mic, talk, and it stops by itself after a short pause (or tap again).
  let recorder = null, stream = null, audioCtx = null, chunks = [], heardSpeech = false, discard = false, timers = [];
  const canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  if (!canRecord) micBtn.hidden = true;

  function pickType() {
    const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    return types.find((t) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
  }
  function cleanup() {
    timers.forEach(clearTimeout); timers = [];
    if (stream) stream.getTracks().forEach((t) => t.stop());
    if (audioCtx) audioCtx.close().catch(() => {});
    stream = null; audioCtx = null; recorder = null;
    micBtn.setAttribute('aria-pressed', 'false');
    micBtn.setAttribute('aria-label', 'Ask with your voice');
  }
  function stopRecording(cancel) {
    if (!recorder) return;
    discard = !!cancel;
    if (recorder.state !== 'inactive') recorder.stop();
  }
  async function startRecording() {
    if (busy) return;
    stopSpeaking();
    unlockAudio();
    if (!voiceOn) setVoice(true); // talking to it means you want to hear it back
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch (err) {
      setStatus('Microphone blocked. Allow mic access in your browser to talk, or type instead.');
      return;
    }
    const type = pickType();
    recorder = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
    chunks = []; heardSpeech = false; discard = false;
    recorder.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    recorder.onstop = () => { const mime = (recorder && recorder.mimeType) || type || 'audio/webm'; cleanup(); finish(mime); };
    recorder.start();
    micBtn.setAttribute('aria-pressed', 'true');
    micBtn.setAttribute('aria-label', 'Stop recording');
    setStatus('Listening… tap the mic again when you’re done.');
    watchSilence();
    timers.push(setTimeout(() => stopRecording(false), 30000)); // hard cap: 30 seconds
  }
  // Stop automatically ~1.5 s after she stops talking; give up after 8 s of silence.
  function watchSilence() {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const src = audioCtx.createMediaStreamSource(stream);
      const an = audioCtx.createAnalyser();
      an.fftSize = 1024;
      src.connect(an);
      const buf = new Float32Array(an.fftSize);
      let quietSince = performance.now();
      const startedAt = performance.now();
      const tick = () => {
        if (!recorder || recorder.state === 'inactive') return;
        an.getFloatTimeDomainData(buf);
        let sum = 0; for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length);
        const now = performance.now();
        if (rms > 0.02) { heardSpeech = true; quietSince = now; }
        if (heardSpeech && now - quietSince > 1500) return stopRecording(false);
        if (!heardSpeech && now - startedAt > 8000) return stopRecording(true);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    } catch (_) { heardSpeech = true; /* no analyser: rely on the tap or the 30 s cap */ }
  }
  async function finish(mime) {
    const blob = new Blob(chunks, { type: mime });
    chunks = [];
    if (discard || blob.size < 2000) { setStatus(discard && !heardSpeech ? "I didn't hear anything. Tap the mic and try again." : ''); return; }
    setStatus('Got it, one moment…');
    micBtn.setAttribute('aria-busy', 'true');
    try {
      const res = await fetch('/api/stt', { method: 'POST', headers: { 'Content-Type': mime.split(';')[0] }, body: blob });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Voice is unavailable right now. Please type your question.');
      if (!data.transcript) { setStatus("I didn't catch that. Try again, a little closer to the mic."); return; }
      setStatus('');
      const chips = log.querySelector('.chips'); if (chips) chips.remove();
      send(data.transcript);
    } catch (err) {
      setStatus(err.message);
    } finally {
      micBtn.removeAttribute('aria-busy');
    }
  }
  micBtn.addEventListener('click', () => {
    if (micBtn.getAttribute('aria-busy') === 'true') return;
    if (recorder) stopRecording(false); else startRecording();
  });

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
