// Arcade SFX & Toggleable Chiptune Soundtrack Synthesizer (Zero external audio files)
window.HH = window.HH || {};

window.HH.Audio = (() => {
  let ctx = null;
  let sfxOn = true;
  let musicOn = true;
  let musicTimer = null;
  let musicStep = 0;
  let musicMode = 'lobby'; // 'lobby' | 'board' | 'action' | 'boss'

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, dur = 0.09, type = 'triangle', vol = 0.1, delay = 0, endFreq = null) {
    if (!sfxOn) return;
    const c = ensure();
    if (!c) return;
    const now = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) o.frequency.exponentialRampToValueAtTime(Math.max(35, endFreq), now + dur);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(now);
    o.stop(now + dur + 0.02);
  }

  function musicNote(freq, dur, type, vol) {
    if (!musicOn || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(now);
    o.stop(now + dur + 0.015);
  }

  // Catchy upbeat chiptune patterns (pentatonic & energetic arcade basslines)
  const PATTERNS = {
    lobby: {
      bpm: 132,
      lead: [523.25, 0, 659.25, 587.33, 523.25, 0, 783.99, 0, 659.25, 0, 587.33, 523.25, 440, 0, 392, 0],
      bass: [130.81, 0, 130.81, 0, 164.81, 0, 196.00, 0, 174.61, 0, 174.61, 0, 196.00, 0, 146.83, 0]
    },
    board: {
      bpm: 124,
      lead: [392, 493.88, 587.33, 0, 659.25, 587.33, 493.88, 0, 523.25, 0, 659.25, 783.99, 659.25, 0, 587.33, 0],
      bass: [196, 0, 146.83, 0, 164.81, 0, 196, 0, 130.81, 0, 164.81, 0, 146.83, 0, 196, 0]
    },
    action: {
      bpm: 156,
      lead: [587.33, 0, 698.46, 880, 783.99, 698.46, 587.33, 0, 523.25, 659.25, 783.99, 0, 880, 783.99, 659.25, 0],
      bass: [146.83, 146.83, 174.61, 0, 196, 196, 174.61, 0, 130.81, 130.81, 164.81, 0, 196, 0, 220, 0]
    },
    boss: {
      bpm: 164,
      lead: [329.63, 392, 493.88, 466.16, 440, 0, 392, 329.63, 293.66, 329.63, 392, 0, 493.88, 587.33, 659.25, 0],
      bass: [110, 110, 130.81, 110, 146.83, 110, 130.81, 98, 110, 110, 146.83, 110, 164.81, 146.83, 130.81, 98]
    }
  };

  function startMusicLoop() {
    if (musicTimer) clearInterval(musicTimer);
    if (!musicOn) return;
    const pat = PATTERNS[musicMode] || PATTERNS.lobby;
    const stepMs = Math.round((60 / pat.bpm / 2) * 1000);
    musicTimer = setInterval(() => {
      if (!musicOn || !ctx || ctx.state !== 'running') return;
      const p = PATTERNS[musicMode] || PATTERNS.lobby;
      const i = musicStep % p.lead.length;
      const lf = p.lead[i];
      const bf = p.bass[i];
      if (lf) musicNote(lf, stepMs / 1000 * 0.72, 'square', 0.026);
      if (bf) musicNote(bf, stepMs / 1000 * 0.85, 'triangle', 0.04);
      musicStep++;
    }, stepMs);
  }

  return {
    unlock: () => { ensure(); if (musicOn && !musicTimer) startMusicLoop(); },
    isSfxOn: () => sfxOn,
    isMusicOn: () => musicOn,
    toggleSfx: () => { sfxOn = !sfxOn; if (sfxOn) tone(660, 0.07, 'triangle', 0.1, 0, 920); return sfxOn; },
    toggleMusic: () => {
      musicOn = !musicOn;
      ensure();
      if (musicOn) startMusicLoop();
      else if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
      return musicOn;
    },
    setMusicMode: (mode) => {
      if (musicMode === mode && musicTimer) return;
      musicMode = mode;
      musicStep = 0;
      if (musicOn) startMusicLoop();
    },
    click: () => tone(520, 0.045, 'triangle', 0.08),
    squeak: () => { tone(900, 0.055, 'sine', 0.09, 0, 1400); tone(1240, 0.055, 'sine', 0.07, 0.05, 980); },
    boing: () => tone(210, 0.2, 'sine', 0.12, 0, 650),
    hop: (n = 0) => tone(360 + n * 42, 0.075, 'triangle', 0.1, 0, 520 + n * 42),
    diceTick: () => tone(680 + Math.random() * 240, 0.035, 'square', 0.055),
    diceHit: () => { tone(440, 0.07, 'triangle', 0.12, 0, 880); tone(880, 0.12, 'triangle', 0.11, 0.06, 1175); },
    dash: () => tone(320, 0.12, 'sawtooth', 0.075, 0, 820),
    shoot: () => tone(820, 0.07, 'square', 0.065, 0, 290),
    pop: (b = 0) => tone(420 + b * 50, 0.075, 'sine', 0.11, 0, 740 + b * 60),
    coin: () => { tone(987.77, 0.06, 'square', 0.07, 0); tone(1318.5, 0.14, 'square', 0.07, 0.055); },
    crown: () => { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.16, 'triangle', 0.13, i * 0.075)); },
    boom: () => { tone(150, 0.28, 'sawtooth', 0.15, 0, 42); tone(95, 0.24, 'square', 0.1, 0.03, 38); },
    shield: () => { tone(660, 0.08, 'sine', 0.12, 0, 1180); tone(990, 0.14, 'triangle', 0.1, 0.06, 1320); },
    buy: () => { tone(587, 0.07, 'triangle', 0.1, 0); tone(880, 0.11, 'triangle', 0.11, 0.06); },
    whoosh: () => tone(560, 0.14, 'triangle', 0.08, 0, 165),
    perfect: () => { tone(659, 0.08, 'triangle', 0.12, 0); tone(880, 0.11, 'triangle', 0.12, 0.055); tone(1175, 0.15, 'sine', 0.11, 0.11); },
    alert: () => { tone(640, 0.08, 'square', 0.07, 0); tone(880, 0.11, 'square', 0.07, 0.085); },
    bonk: () => { tone(200, 0.14, 'sawtooth', 0.1, 0, 82); tone(135, 0.15, 'triangle', 0.1, 0.07, 65); },
    crash: () => { tone(180, 0.22, 'sawtooth', 0.14, 0, 52); tone(110, 0.24, 'square', 0.1, 0.04, 40); },
    ko: () => { tone(620, 0.08, 'sawtooth', 0.12, 0, 220); tone(220, 0.22, 'sawtooth', 0.13, 0.08, 65); },
    zap: () => tone(860, 0.18, 'sawtooth', 0.085, 0, 160),
    countdown: (isGo) => isGo ? tone(880, 0.22, 'square', 0.1, 0, 1175) : tone(440, 0.1, 'square', 0.08),
    finish: () => { [587.33, 783.99, 1046.5, 1174.66].forEach((f, i) => tone(f, 0.18, 'triangle', 0.13, i * 0.08)); },
    cannon: () => { tone(140, 0.24, 'sawtooth', 0.16, 0, 38); tone(85, 0.18, 'triangle', 0.14, 0.02, 32); },
    sword: () => { tone(760, 0.08, 'sawtooth', 0.08, 0, 210); tone(520, 0.06, 'triangle', 0.07, 0.03, 980); },
    parry: () => { tone(1180, 0.09, 'square', 0.1, 0, 1760); tone(1560, 0.14, 'triangle', 0.11, 0.05, 1980); },
    bumper: (b = 0) => { tone(520 + b * 65, 0.085, 'triangle', 0.13, 0, 960 + b * 75); },
    flipper: () => tone(310, 0.065, 'square', 0.08, 0, 620),
    warp: () => { tone(260, 0.12, 'sine', 0.1, 0, 880); tone(520, 0.18, 'triangle', 0.11, 0.09, 1320); },
    star: () => { [659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => tone(f, 0.11, 'square', 0.08, i * 0.055)); },
    trophy: () => { [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => tone(f, 0.14, 'triangle', 0.11, i * 0.065)); },
    missile: () => { tone(520, 0.16, 'sawtooth', 0.09, 0, 1480); tone(260, 0.14, 'triangle', 0.08, 0.03, 920); },
    levelup: () => { [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => tone(f, 0.12, 'square', 0.09, i * 0.05)); },
    rev: () => { tone(110, 0.22, 'sawtooth', 0.12, 0, 290); tone(165, 0.18, 'square', 0.07, 0.06, 360); },
    turret: () => { tone(680, 0.06, 'square', 0.07, 0, 1120); tone(920, 0.08, 'triangle', 0.08, 0.04, 1320); }
  };
})();
