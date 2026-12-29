// Full-Viewport 900x520 Widescreen 4-Act High-Context Animated Story Cutscene Engine
window.HH = window.HH || {};

window.HH.CUTSCENE = (() => {
  const W = 900, H = 520;

  function mount(opts) {
    const { container, state, game, onFinish, registerCleanup } = opts;
    const D = window.HH.DATA;
    const G = window.HH.GFX;
    const A = window.HH.Audio;
    const st = game.story;
    const DURATION = 13.6; // 4 full story acts with comfortable reading pace!
    const ACT_STARTS = [0, 3.4, 6.8, 10.2];

    A.setMusicMode(game.music || 'action');

    container.innerHTML = `
      <div class="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0b0c12] shadow-xl">
        <div class="flex items-center justify-between gap-2 px-4 py-2 bg-[#141620] border-b border-white/10">
          <div class="flex items-center gap-2 min-w-0">
            <span id="cut-pill" class="px-2.5 py-0.5 rounded-md bg-[#facc15] text-[#18181b] text-xs font-black tracking-wide shrink-0">ACT 1 · BACKSTORY</span>
            <span class="text-xs sm:text-sm font-extrabold text-white truncate">${st.chapter || game.name}</span>
            ${st.location ? `<span class="hidden lg:inline-block text-[11px] font-bold text-[#38bdf8] truncate">· 📍 ${st.location}</span>` : ''}
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button id="btn-next-act" type="button" class="act-btn h-7 px-3 rounded-lg bg-[#38bdf8]/20 hover:bg-[#38bdf8]/35 border border-[#38bdf8]/40 text-[#7dd3fc] text-xs font-extrabold cursor-pointer">
              Next Act ›
            </button>
            <button id="btn-skip-cut" type="button" class="act-btn h-7 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-extrabold cursor-pointer">
              Skip ››
            </button>
          </div>
        </div>

        <canvas id="cut-cv" width="${W}" height="${H}" class="w-full h-auto block"></canvas>

        <div class="p-3.5 sm:p-4 bg-[#141620] border-t border-white/10 space-y-2.5">
          <div class="flex items-start justify-between gap-3 min-h-[54px]">
            <div class="space-y-1.5 min-w-0 flex-1">
              <p id="cut-sub" class="text-sm sm:text-base font-bold text-white leading-snug">${st.backstory || st.act1}</p>
              <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-extrabold">
                ${st.stakes ? `<span class="text-rose-300">🔥 STAKES: ${st.stakes}</span>` : ''}
                ${st.structures ? `<span class="text-amber-300/95">🏗️ ARENA TECH: ${st.structures}</span>` : ''}
              </div>
            </div>
            <button id="btn-cut-go" type="button" class="hidden act-btn h-9 px-4 rounded-xl bg-[#facc15] text-[#18181b] text-xs font-black cursor-pointer shrink-0">
              PLAY NOW →
            </button>
          </div>
          <div class="grid grid-cols-4 gap-2">
            <div class="h-1.5 rounded-full bg-white/15 overflow-hidden"><div id="cb1" class="h-full bg-[#facc15]" style="width:0%"></div></div>
            <div class="h-1.5 rounded-full bg-white/15 overflow-hidden"><div id="cb2" class="h-full bg-[#ef4444]" style="width:0%"></div></div>
            <div class="h-1.5 rounded-full bg-white/15 overflow-hidden"><div id="cb3" class="h-full bg-[#38bdf8]" style="width:0%"></div></div>
            <div class="h-1.5 rounded-full bg-white/15 overflow-hidden"><div id="cb4" class="h-full bg-[#22c55e]" style="width:0%"></div></div>
          </div>
        </div>
      </div>
    `;

    const cv = document.getElementById('cut-cv'), ctx = cv.getContext('2d');
    const pill = document.getElementById('cut-pill'), sub = document.getElementById('cut-sub');
    const cb1 = document.getElementById('cb1'), cb2 = document.getElementById('cb2'), cb3 = document.getElementById('cb3'), cb4 = document.getElementById('cb4');
    const goBtn = document.getElementById('btn-cut-go');
    const players = state.players.slice(0, state.playerCount);

    let started = performance.now();
    let done = false, lastAct = 0, rafId = null;
    const sfx = new Set();

    const cue = (id, sec, el, fn) => { if (el >= sec && !sfx.has(id)) { sfx.add(id); fn(); } };
    const finish = () => { if (done) return; done = true; A.click(); onFinish(); };
    const nextAct = () => {
      if (done) return;
      const el = (performance.now() - started) / 1000;
      const next = ACT_STARTS.find(s => s > el + 0.12);
      if (next !== undefined) {
        A.click();
        started = performance.now() - next * 1000;
      } else {
        finish();
      }
    };

    document.getElementById('btn-next-act').addEventListener('click', nextAct);
    document.getElementById('btn-skip-cut').addEventListener('click', finish);
    goBtn.addEventListener('click', finish);
    const onKey = e => {
      if ((e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape') && performance.now() - started > 300) { e.preventDefault(); finish(); }
      else if (e.code === 'ArrowRight') { e.preventDefault(); nextAct(); }
    };
    window.addEventListener('keydown', onKey);
    registerCleanup(() => { window.removeEventListener('keydown', onKey); cancelAnimationFrame(rafId); });

    function drawSquad(y, scale, el, fn) {
      const n = players.length;
      const span = Math.min(680, n * 135);
      const sx = (W - span) / 2 + span / (n * 2);
      players.forEach((p, i) => {
        const fx = sx + (i * span) / n;
        const ex = fn ? fn(i, fx) : {};
        G.drawFighter(ctx, ex.x ?? fx, ex.y ?? y, p, i, {
          scale, facing: ex.facing ?? (i < n / 2 ? 1 : -1),
          runCycle: ex.freeze ? 0 : el * 14 + i * 1.4,
          expression: ex.expr ?? 'excited',
          inBall: ex.inBall ?? false,
          onSkateboard: ex.skate ?? false,
          tilt: ex.tilt ?? 0,
          nameTag: p.name
        });
      });
    }

    function draw(el) {
      const storyAct = el < 3.4 ? 1 : el < 6.8 ? 2 : el < 10.2 ? 3 : 4;
      const storyAt = storyAct === 1 ? el / 3.4 : storyAct === 2 ? (el - 3.4) / 3.4 : storyAct === 3 ? (el - 6.8) / 3.4 : Math.min(1, (el - 10.2) / 3.4);
      const act = storyAct <= 2 ? storyAct : 3;
      const at = storyAct <= 2 ? storyAt : Math.min(1, (el - 6.8) / 6.8);

      if (storyAct !== lastAct) {
        lastAct = storyAct;
        const pills = {
          1: ['ACT 1 · BACKSTORY', '#facc15', '#18181b', st.backstory || st.act1],
          2: ['ACT 2 · THE VILLAIN!', '#ef4444', '#ffffff', st.act2],
          3: ['ACT 3 · ARENA TECH', '#38bdf8', '#082f49', st.act3],
          4: ['ACT 4 · MISSION!', '#22c55e', '#052e16', st.act4 || st.act3]
        };
        const cfg = pills[storyAct];
        pill.textContent = cfg[0];
        pill.style.backgroundColor = cfg[1];
        pill.style.color = cfg[2];
        sub.textContent = cfg[3];
      }
      cb1.style.width = `${Math.min(100, (el / 3.4) * 100)}%`;
      cb2.style.width = `${Math.max(0, Math.min(100, ((el - 3.4) / 3.4) * 100))}%`;
      cb3.style.width = `${Math.max(0, Math.min(100, ((el - 6.8) / 3.4) * 100))}%`;
      cb4.style.width = `${Math.max(0, Math.min(100, ((el - 10.2) / 3.4) * 100))}%`;

      ctx.clearRect(0, 0, W, H);
      const shake = (storyAct === 2 && storyAt > 0.2 && storyAt < 0.55) ? (Math.random() - 0.5) * 11 : 0;
      ctx.save();
      ctx.translate(shake, shake * 0.6);

      if (game.id === 'smash') {
        const bg = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 520);
        bg.addColorStop(0, '#1e293b'); bg.addColorStop(1, '#070a12');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // Floating neon sumo arena disk
        const rad = act === 1 ? 225 : act === 2 ? 225 - at * 35 : 190;
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = act === 2 ? '#ef4444' : '#38bdf8'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.ellipse(W / 2, H * 0.62, rad * 1.45, rad * 0.62, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // TNT Barrel center
        if (act < 3 || at < 0.35) {
          ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
          G.roundRect(ctx, W / 2 - 22, H * 0.56 - 24, 44, 48, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fde047'; ctx.font = '900 15px monospace'; ctx.textAlign = 'center'; ctx.fillText('TNT', W / 2, H * 0.56 + 5);
        } else {
          G.drawStarburst(ctx, W / 2, H * 0.54, 72, 'KABOOM!!', '#f97316');
        }
        drawSquad(H * 0.62, 1.15, el, (i, fx) => ({
          inBall: true, tilt: el * (i % 2 === 0 ? 5 : -5),
          x: act === 3 ? fx + (i % 2 === 0 ? -at * 80 : at * 80) : fx,
          y: H * 0.64 + (i % 2 === 0 ? -25 : 25)
        }));
      } else if (game.id === 'boss') {
        ctx.fillStyle = '#0d1018'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#1e2230'; ctx.lineWidth = 2;
        for (let gx = 45; gx < W; gx += 60) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
        const cx = W / 2, cy = act === 1 ? -40 + at * 255 : 215;
        if (act >= 2) {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(el * 2.1);
          ctx.fillStyle = 'rgba(239,68,68,0.34)'; ctx.fillRect(-W, -12, W * 2, 24); ctx.fillRect(-12, -H, 24, H * 2);
          ctx.restore();
        }
        // Giant 40-ft Robo-Cat Boss!
        ctx.fillStyle = '#475569'; ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, 56, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 44, cy - 32); ctx.lineTo(cx - 36, cy - 76); ctx.lineTo(cx - 8, cy - 50);
        ctx.moveTo(cx + 8, cy - 50); ctx.lineTo(cx + 36, cy - 76); ctx.lineTo(cx + 44, cy - 32); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(cx - 18, cy - 6, 9, 0, Math.PI * 2); ctx.arc(cx + 18, cy - 6, 9, 0, Math.PI * 2); ctx.fill();
        if (act === 3) {
          const ry = 390 - at * 175;
          ctx.fillStyle = '#4ade80';
          ctx.beginPath(); ctx.arc(cx - 95 + at * 85, ry, 10, 0, Math.PI * 2); ctx.arc(cx + 95 - at * 85, ry, 10, 0, Math.PI * 2); ctx.fill();
          if (at > 0.5) G.drawStarburst(ctx, cx, cy, 62, 'SHATTER!', '#4ade80');
        }
        drawSquad(418, 1.15, el, () => ({ expr: act === 2 ? 'shocked' : 'excited' }));
      } else if (game.id === 'obby') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1c1215'); bg.addColorStop(1, '#3b150e');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // Parallax Volcano peaks
        ctx.fillStyle = '#291512';
        ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(200, 180); ctx.lineTo(420, H); ctx.lineTo(680, 140); ctx.lineTo(W, H); ctx.fill();
        // Lava pit
        const lg = ctx.createLinearGradient(0, H - 80, 0, H); lg.addColorStop(0, '#f97316'); lg.addColorStop(1, '#dc2626');
        ctx.fillStyle = lg; ctx.fillRect(0, H - 72, W, 72);
        // Platforms
        [150, 360, 560, 760].forEach((px, i) => {
          ctx.fillStyle = i === 1 ? '#22c55e' : i === 2 ? '#ea580c' : '#64748b';
          ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
          G.roundRect(ctx, px - 64, 330 - (i % 2) * 55 + (act === 2 && i === 2 ? at * 65 : 0), 128, 24, 6); ctx.fill(); ctx.stroke();
        });
        if (act >= 2) {
          // Green patrol slime getting stomped in Act 3!
          const sy = 252;
          ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#14532d'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(560, sy, act === 3 && at > 0.45 ? 10 : 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (act === 3 && at > 0.45) G.drawStarburst(ctx, 560, 225, 56, 'STOMP +35!', '#facc15');
        }
        const hop = Math.abs(Math.sin(el * 4.2)) * 85;
        drawSquad(292, 1.12, el, (i) => ({ y: 292 - (i % 2) * 44 - (act === 3 ? hop : hop * 0.45), facing: 1 }));
      } else if (game.id === 'wheel') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1e1b2e'); bg.addColorStop(1, '#3b2416');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // 3-Lane Neon Speedway!
        [210, 300, 390].forEach((ly, i) => {
          ctx.fillStyle = i % 2 === 0 ? '#27272f' : '#1f1f27';
          ctx.fillRect(0, ly - 40, W, 80);
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.setLineDash([24, 18]);
          ctx.beginPath(); ctx.moveTo(0, ly + 40); ctx.lineTo(W, ly + 40); ctx.stroke(); ctx.setLineDash([]);
        });
        // Boost chevrons
        for (let b = 0; b < 3; b++) {
          const bx = ((W - (el * 320 + b * 290)) % (W + 100) + W + 100) % (W + 100) - 50;
          ctx.fillStyle = '#22c55e'; G.roundRect(ctx, bx, 282, 56, 36, 8); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '900 18px monospace'; ctx.textAlign = 'center'; ctx.fillText('>>>', bx + 28, 306);
        }
        drawSquad(300, 1.15, el, (i) => ({
          x: 160 + i * 110 + (act === 3 ? at * 180 : 0),
          y: [210, 300, 390][i % 3], facing: 1, expr: 'excited'
        }));
        if (act === 3 && at > 0.35) G.drawStarburst(ctx, 620, 220, 62, 'NITRO SLAM!', '#facc15');
      } else if (game.id === 'heist') {
        ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);
        // Museum marble floor grid
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2;
        for (let x = 0; x < W; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
        for (let y = 0; y < H; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
        // Giant Mega-Cheddar pedestal
        ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(W - 150, 290); ctx.lineTo(W - 60, 290); ctx.lineTo(W - 85, 210); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Sweeping red spotlight
        if (act >= 2) {
          ctx.save(); ctx.translate(W * 0.65, 160); ctx.rotate(Math.sin(el * 2.5) * 0.45);
          ctx.fillStyle = 'rgba(239,68,68,0.28)';
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-260, 260); ctx.lineTo(-90, 320); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
        // Pillars
        ctx.fillStyle = '#475569'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
        G.roundRect(ctx, 260, 200, 56, 130, 8); ctx.fill(); ctx.stroke();
        drawSquad(385, 1.1, el, (i, fx) => ({ x: fx * 0.65 + 40 + (act === 3 ? at * 130 : 0), facing: 1, expr: act === 2 ? 'shocked' : 'sneaky', tilt: act === 3 ? at * 6.28 : 0 }));
        if (act === 2 && at > 0.35) G.drawStarburst(ctx, 480, 165, 58, 'SPOTLIGHT!', '#ef4444');
      } else if (game.id === 'ufo') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#070b18'); bg.addColorStop(1, '#1e1b3a');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, H - 64, W, 64);
        // Neon Grind Rail + Ramp!
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(260, H - 125); ctx.lineTo(620, H - 125); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(150, H - 64); ctx.lineTo(255, H - 64); ctx.lineTo(255, H - 125); ctx.closePath(); ctx.fill();
        // Saucer UFO
        const ux = W / 2 + Math.sin(el * 3) * 120, uy = act === 1 ? -30 + at * 150 : 120;
        if (act >= 2) {
          ctx.fillStyle = 'rgba(74,222,128,0.28)';
          ctx.beginPath(); ctx.moveTo(ux - 32, uy + 18); ctx.lineTo(ux + 32, uy + 18); ctx.lineTo(ux + 95, H - 60); ctx.lineTo(ux - 95, H - 60); ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(ux, uy - 6, 28, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.ellipse(ux, uy + 6, 66, 18, 0, 0, Math.PI * 2); ctx.fill();
        drawSquad(H - 94, 1.12, el, (i) => ({ skate: true, y: act === 3 && i === 0 ? H - 155 : H - 94, expr: act === 2 ? 'shocked' : 'excited' }));
        if (act === 3 && at > 0.4) G.drawStarburst(ctx, ux, uy, 60, 'EMP BLAST!', '#facc15');
      } else if (game.id === 'pirate') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0c1c36'); bg.addColorStop(0.6, '#1e3a5f'); bg.addColorStop(1, '#082f49');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // Stormy Moon & Lightning
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(140, 95, 36, 0, Math.PI * 2); ctx.fill();
        // Animated Ocean Waves
        for (let w = 0; w < 3; w++) {
          ctx.fillStyle = w === 0 ? '#0369a1' : w === 1 ? '#0284c7' : '#0c4a6e';
          ctx.beginPath(); ctx.moveTo(0, H);
          for (let x = 0; x <= W; x += 30) {
            ctx.lineTo(x, 315 + w * 42 + Math.sin(x * 0.02 + el * (3 + w)) * 12);
          }
          ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
        }
        // Hamster Pirate Galleon Ship on Left
        const sx = 240 + Math.sin(el * 2.2) * 14, sy = 315 + Math.cos(el * 3) * 8;
        ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(sx - 95, sy - 10); ctx.lineTo(sx + 105, sy - 10); ctx.lineTo(sx + 75, sy + 42); ctx.lineTo(sx - 75, sy + 42); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(sx - 6, sy - 115, 10, 105);
        ctx.beginPath(); ctx.moveTo(sx + 4, sy - 110); ctx.quadraticCurveTo(sx + 75, sy - 70, sx + 4, sy - 30); ctx.fill();
        // Giant Sea-Cat Kraken Tentacles rising in Act 2!
        if (act >= 2) {
          const rise = act === 2 ? at * 150 : 150;
          for (let k = 0; k < 3; k++) {
            const kx = 580 + k * 95;
            ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 22; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(kx, 390);
            ctx.quadraticCurveTo(kx - 28 * Math.sin(el * 4 + k), 390 - rise * 0.6, kx + 22 * Math.cos(el * 3 + k), 390 - rise);
            ctx.stroke();
          }
          if (act === 2 && at > 0.35) G.drawStarburst(ctx, 670, 210, 62, 'KRAKEN!!', '#c084fc');
        }
        // Cannonball flying in Act 3!
        if (act === 3) {
          const cx = sx + 95 + at * 340, cy = sy - 30 - Math.sin(at * Math.PI) * 90;
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
          if (at > 0.6) G.drawStarburst(ctx, 665, 250, 66, 'BROADSIDE!!', '#f97316');
        }
        drawSquad(398, 1.05, el, (i) => ({ x: 160 + i * 75, y: sy - 24, facing: 1, expr: act === 2 ? 'shocked' : 'excited' }));
      } else if (game.id === 'gladiator') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#291a12'); bg.addColorStop(1, '#5c3317');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // Colosseum Stone Arches
        ctx.fillStyle = '#785a3a'; ctx.fillRect(0, 80, W, 130);
        ctx.fillStyle = '#1f120b';
        for (let ax = 45; ax < W; ax += 110) {
          ctx.beginPath(); ctx.arc(ax + 35, 145, 34, Math.PI, 0); ctx.lineTo(ax + 69, 210); ctx.lineTo(ax + 1, 210); ctx.closePath(); ctx.fill();
        }
        // Sandy Arena Floor
        ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.ellipse(W / 2, 365, 430, 140, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 4; ctx.stroke();
        // Glowing Energy Sword Arc
        if (act >= 2) {
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 10; ctx.beginPath();
          ctx.arc(380, 320, 85, -0.8 + el * 4, 0.8 + el * 4); ctx.stroke();
          // Clockwork Rat Enemy
          ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(640 - (act === 2 ? at * 90 : 90), 320, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(630 - (act === 2 ? at * 90 : 90), 314, 5, 0, Math.PI * 2); ctx.fill();
          if (act === 3 && at > 0.35) G.drawStarburst(ctx, 540, 260, 64, 'PARRY +45!', '#38bdf8');
        }
        drawSquad(345, 1.15, el, (i, fx) => ({ x: fx * 0.72 + 40, facing: 1, expr: 'excited' }));
      } else if (game.id === 'jetpack') {
        const bg = ctx.createRadialGradient(W / 2, H / 2, 30, W / 2, H / 2, 540);
        bg.addColorStop(0, '#1e1b4b'); bg.addColorStop(1, '#020617');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // Starfield & Crystal Asteroids
        for (let s = 0; s < 40; s++) {
          ctx.fillStyle = '#e0f2fe'; ctx.fillRect(((s * 97 - el * 140) % W + W) % W, (s * 43) % H, 3, 3);
        }
        [240, 480, 710].forEach((ax, i) => {
          const rx = ((ax - el * 90) % (W + 120) + W + 120) % (W + 120) - 60;
          ctx.fillStyle = '#475569'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(rx, 150 + i * 95, 28 + i * 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
        // Space Cat Cruiser warping in!
        if (act >= 2) {
          const cx = W - (act === 2 ? at * 210 : 210), cy = 225;
          ctx.fillStyle = '#334155'; ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(cx - 85, cy); ctx.lineTo(cx + 60, cy - 48); ctx.lineTo(cx + 80, cy); ctx.lineTo(cx + 60, cy + 48); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(cx - 25, cy, 14, 0, Math.PI * 2); ctx.fill();
          if (act === 3 && at > 0.4) G.drawStarburst(ctx, cx - 30, cy - 10, 66, 'HYPER BLAST!', '#facc15');
        }
        drawSquad(305, 1.12, el, (i) => ({ x: 145 + i * 85 + (act === 3 ? at * 150 : 0), y: 270 + Math.sin(el * 4 + i) * 32, facing: 1, tilt: 0.25 }));
      } else if (game.id === 'dungeon') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#180c24'); bg.addColorStop(1, '#3b0d14');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // Pinball Table Rails + Glowing Bumpers
        ctx.strokeStyle = '#f97316'; ctx.lineWidth = 8;
        G.roundRect(ctx, 180, 40, 540, 440, 32); ctx.stroke();
        [[330, 175], [570, 175], [450, 245]].forEach(([bx, by], i) => {
          ctx.fillStyle = i === 2 ? '#ef4444' : '#facc15'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(bx, by, i === 2 ? 42 : 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
        // Twin Flippers at bottom
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 14; ctx.lineCap = 'round';
        const flip = Math.sin(el * 8) * 0.35;
        ctx.beginPath(); ctx.moveTo(310, 415); ctx.lineTo(410, 435 - flip * 45); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(590, 415); ctx.lineTo(490, 435 + flip * 45); ctx.stroke();
        // Bouncing Multiball Hamsters!
        drawSquad(320, 1.05, el, (i) => ({
          inBall: true, tilt: el * 8,
          x: 340 + Math.sin(el * 4 + i * 2.1) * 140,
          y: 250 + Math.cos(el * 5 + i * 1.7) * 95
        }));
        if (act === 3 && at > 0.35) G.drawStarburst(ctx, 450, 210, 68, '3× MULTIBALL!', '#facc15');
      } else if (game.id === 'tanks') {
        ctx.fillStyle = '#292524'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#44403c'; ctx.fillRect(0, 220, W, 300);
        // Canyon cliffs & Storm ring
        ctx.strokeStyle = act >= 2 ? '#a855f7' : '#64748b'; ctx.lineWidth = 6; ctx.setLineDash([16, 12]);
        ctx.beginPath(); ctx.ellipse(W / 2, 340, 380 - (act >= 2 ? at * 45 : 0), 155, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        // Two armored Hamster Tanks facing off!
        [[260, 345, '#f05228', 1], [640, 345, '#3b82f6', -1]].forEach(([tx, ty, col, dir]) => {
          ctx.fillStyle = '#1c1917'; G.roundRect(ctx, tx - 48, ty + 14, 96, 22, 8); ctx.fill();
          ctx.fillStyle = col; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
          G.roundRect(ctx, tx - 40, ty - 18, 80, 36, 10); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#475569'; ctx.fillRect(tx, ty - 10, dir * 56, 12);
        });
        if (act === 3) {
          const mx = 310 + at * 320, my = 320 - Math.sin(at * Math.PI) * 140;
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(mx, my, 13, 0, Math.PI * 2); ctx.fill();
          if (at > 0.65) G.drawStarburst(ctx, 640, 300, 72, 'MEGA MORTAR!', '#f97316');
        }
        drawSquad(305, players.length > 5 ? 0.85 : 1.05, el, (i, fx) => ({ x: fx, y: 300 + (i % 2) * 32 }));
      } else if (game.id === 'zombies') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#091510'); bg.addColorStop(1, '#14291f');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // Radioactive Cheese Factory Vats
        ctx.fillStyle = '#22c55e'; ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.arc(W / 2, 260, 180 + Math.sin(el * 4) * 15, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
        // Orbiting Sawblades in Act 3!
        if (act === 3) {
          for (let b = 0; b < 3; b++) {
            const a = el * 7 + (b / 3) * Math.PI * 2;
            ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(320 + Math.cos(a) * 85, 320 + Math.sin(a) * 85, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          if (at > 0.35) G.drawStarburst(ctx, 480, 210, 68, 'LEVEL UP!!', '#4ade80');
        }
        // Swarm of Zombie Robot-Mice from right
        if (act >= 2) {
          for (let z = 0; z < 5; z++) {
            const zx = 760 - (act === 2 ? at * 130 : 130) + (z % 2) * 55;
            const zy = 210 + z * 45;
            ctx.fillStyle = '#4ade80'; ctx.strokeStyle = '#14532d'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(zx, zy, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(zx - 6, zy - 3, 4, 0, Math.PI * 2); ctx.fill();
          }
        }
        drawSquad(345, players.length > 5 ? 0.85 : 1.08, el, (i, fx) => ({ x: fx * 0.6 + 60, facing: 1 }));
      } else if (game.id === 'derby') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1e1b4b'); bg.addColorStop(0.55, '#451a03'); bg.addColorStop(1, '#78350f');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // Giant Flaming Stunt Ramp
        ctx.fillStyle = '#ea580c'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(360, 415); ctx.lineTo(540, 415); ctx.lineTo(540, 310); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Monster Truck launching over the ramp!
        const tx = 160 + (act >= 2 ? at * 440 : el * 45);
        const ty = act >= 2 ? 360 - Math.sin(at * Math.PI) * 145 : 375;
        ctx.fillStyle = '#f05228'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
        G.roundRect(ctx, tx - 52, ty - 34, 104, 38, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#18181b'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(tx - 32, ty + 14, 22, 0, Math.PI * 2); ctx.arc(tx + 32, ty + 14, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (act === 3 && at > 0.4) G.drawStarburst(ctx, 560, 215, 70, 'T-BONE KO!!', '#facc15');
        drawSquad(370, players.length > 5 ? 0.82 : 1.0, el, (i, fx) => ({ x: i === 0 ? tx : fx, y: i === 0 ? ty - 42 : 405 }));
      } else if (game.id === 'dogfight') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0284c7'); bg.addColorStop(0.7, '#38bdf8'); bg.addColorStop(1, '#bae6fd');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // Billowing Clouds
        for (let c = 0; c < 6; c++) {
          const cx = ((c * 190 - el * 120) % (W + 160) + W + 160) % (W + 160) - 80;
          ctx.fillStyle = 'rgba(255,255,255,0.75)';
          ctx.beginPath(); ctx.arc(cx, 120 + (c % 3) * 125, 36, 0, Math.PI * 2); ctx.arc(cx + 32, 126 + (c % 3) * 125, 28, 0, Math.PI * 2); ctx.fill();
        }
        // Giant Sky-Cat Blimp Dreadnought!
        if (act >= 2) {
          const bx = W - (act === 2 ? at * 230 : 230), by = 180;
          ctx.fillStyle = '#475569'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.ellipse(bx, by, 105, 52, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(bx - 42, by - 6, 10, 0, Math.PI * 2); ctx.fill();
          if (act === 3 && at > 0.4) G.drawStarburst(ctx, bx - 20, by, 72, 'FOX TWO!!', '#facc15');
        }
        // Jet Fighter Squadron
        drawSquad(315, players.length > 5 ? 0.85 : 1.05, el, (i) => ({
          x: 130 + i * 75 + (act === 3 ? at * 180 : 0),
          y: 250 + Math.sin(el * 4 + i) * 35, facing: 1, tilt: 0.25
        }));
      } else if (game.id === 'ninjadojo') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#09071a'); bg.addColorStop(1, '#271042');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(760, 110, 44, 0, Math.PI * 2); ctx.fill();
        // Cyber Skyscraper Rooftops + Lantern Grapple Points
        [40, 290, 560].forEach((rx, i) => {
          ctx.fillStyle = '#1e1b4b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.fillRect(rx, 330 - (i % 2) * 45, 210, 200); ctx.strokeRect(rx, 330 - (i % 2) * 45, 210, 200);
        });
        // Glowing Grapple Lantern & Rope Swing
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(460, 150, 18, 0, Math.PI * 2); ctx.fill();
        if (act >= 2) {
          const swingX = 330 + at * 260, swingY = 250 + Math.sin(at * Math.PI) * 55;
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(460, 150); ctx.lineTo(swingX, swingY); ctx.stroke();
          if (act === 3 && at > 0.4) G.drawStarburst(ctx, 640, 240, 68, 'KATANA DASH!', '#38bdf8');
        }
        drawSquad(305, players.length > 5 ? 0.82 : 1.04, el, (i, fx) => ({
          x: i === 0 && act >= 2 ? 330 + at * 260 : fx,
          y: i === 0 && act >= 2 ? 250 + Math.sin(at * Math.PI) * 55 : 300, facing: 1
        }));
      } else if (game.id === 'mechbrawl') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#111827'); bg.addColorStop(1, '#312e81');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // Neon City Skyscrapers (crumbling in Act 2/3!)
        [100, 240, 560, 720].forEach((bx, i) => {
          const h = act === 3 && i === 2 ? 120 - at * 70 : 190 + (i % 2) * 50;
          ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
          ctx.fillRect(bx, H - h, 88, h); ctx.strokeRect(bx, H - h, 88, h);
        });
        // Giant 50-ft Hamster Battle-Mech torso
        ctx.fillStyle = '#f05228'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4;
        G.roundRect(ctx, 360, 210, 160, 175, 22); ctx.fill(); ctx.stroke();
        if (act >= 2) G.drawStarburst(ctx, 600, 245, 70, act === 3 ? 'ROCKET SALVO!' : 'KAIJU STOMP!', '#f97316');
        drawSquad(315, players.length > 5 ? 0.82 : 1.05, el, (i, fx) => ({ x: i === 0 ? 440 : fx, y: i === 0 ? 238 : 420 }));
      } else if (game.id === 'lavafloor') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0f172a'); bg.addColorStop(1, '#4c1d95');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // 3 Glowing Layers of Hexagons
        [240, 330, 420].forEach((ly, row) => {
          for (let col = 0; col < 7; col++) {
            const hx = 140 + col * 105;
            if (act >= 2 && row === 0 && col === 3) continue; // crumbled!
            ctx.fillStyle = row === 0 ? '#38bdf8' : row === 1 ? '#facc15' : '#f97316';
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
            G.roundRect(ctx, hx - 42, ly - 14, 84, 28, 10); ctx.fill(); ctx.stroke();
          }
        });
        if (act >= 2) G.drawStarburst(ctx, 455, 215, 62, act === 3 ? 'CUT THEM OFF!' : 'CRUMBLING!!', '#facc15');
        drawSquad(212, players.length > 5 ? 0.8 : 1.0, el, (i, fx) => ({ y: i === 1 && act >= 2 ? 212 + at * 110 : 212 }));
      } else if (game.id === 'bomber') {
        ctx.fillStyle = '#18181b'; ctx.fillRect(0, 0, W, H);
        // Destructible Grid Blocks + Cross-Blast Fire!
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 7; c++) {
            const gx = 150 + c * 96, gy = 135 + r * 86;
            ctx.fillStyle = (r + c) % 2 === 0 ? '#475569' : '#a16207';
            ctx.strokeStyle = '#09090b'; ctx.lineWidth = 3;
            G.roundRect(ctx, gx - 34, gy - 30, 68, 60, 8); ctx.fill(); ctx.stroke();
          }
        }
        // Center Bomb -> Cross Explosion in Act 3!
        if (act < 3) {
          ctx.fillStyle = '#09090b'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(450, 260, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(249,115,22,0.85)';
          ctx.fillRect(210, 232, 480, 56); ctx.fillRect(422, 90, 56, 340);
          G.drawStarburst(ctx, 450, 260, 74, 'CHAIN BLAST!', '#facc15');
        }
        drawSquad(390, players.length > 5 ? 0.82 : 1.0, el);
      } else if (game.id === 'cyberdrift') {
        ctx.fillStyle = '#090d1a'; ctx.fillRect(0, 0, W, H);
        // Neon Looping Circuit Track
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 86;
        ctx.beginPath(); ctx.ellipse(W / 2, H / 2 + 20, 330, 155, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(W / 2, H / 2 + 20, 372, 198, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#facc15'; ctx.setLineDash([18, 14]);
        ctx.beginPath(); ctx.ellipse(W / 2, H / 2 + 20, 330, 155, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        if (act === 3 && at > 0.35) G.drawStarburst(ctx, W / 2, 150, 66, 'DRIFT TURBO!', '#38bdf8');
        drawSquad(300, players.length > 5 ? 0.8 : 1.0, el, (i) => {
          const a = el * 2.1 + i * 0.65;
          return { x: W / 2 + Math.cos(a) * 330, y: H / 2 + 20 + Math.sin(a) * 155 };
        });
      } else if (game.id === 'dragonclimb') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1e1b4b'); bg.addColorStop(1, '#7f1d1d');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        // Castle Stone Tower & Rising Lava
        ctx.fillStyle = '#334155'; ctx.fillRect(150, 40, 600, H - 40);
        ctx.fillStyle = '#f97316'; ctx.fillRect(0, H - 55 - (act >= 2 ? at * 45 : 0), W, 110);
        // Platforms & Spring Mushroom
        [[290, 360], [560, 285], [320, 200], [590, 130]].forEach(([px, py], i) => {
          ctx.fillStyle = i === 1 ? '#a855f7' : '#94a3b8';
          G.roundRect(ctx, px - 72, py, 144, 20, 6); ctx.fill();
        });
        if (act >= 2) G.drawStarburst(ctx, 560, 220, 64, act === 3 ? 'WINGED BOOTS!' : 'LAVA RISING!', '#facc15');
        drawSquad(335, players.length > 5 ? 0.8 : 1.0, el, (i, fx) => ({ y: 335 - (act === 3 ? at * 155 : Math.abs(Math.sin(el * 5 + i)) * 55) }));
      } else if (game.id === 'surf') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#ea580c'); bg.addColorStop(1, '#0284c7');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#0ea5e9'; ctx.fillRect(0, 260, W, 260);
        if (act >= 2) {
          ctx.fillStyle = '#475569'; ctx.beginPath(); ctx.moveTo(640, 340); ctx.lineTo(665, 290); ctx.lineTo(695, 340); ctx.fill();
        }
        if (act === 3 && at > 0.35) G.drawStarburst(ctx, 450, 200, 66, '360° WAVE FLIP!', '#facc15');
        drawSquad(310, players.length > 5 ? 0.8 : 1.0, el, (i) => ({ y: 310 - Math.abs(Math.sin(el * 4 + i)) * 65, facing: 1 }));
      } else if (game.id === 'brawler') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0f172a'); bg.addColorStop(1, '#4c1d95');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4;
        G.roundRect(ctx, 140, 375, 620, 26, 8); ctx.fill(); ctx.stroke();
        G.roundRect(ctx, 320, 235, 260, 18, 6); ctx.fill(); ctx.stroke();
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, 640, 210, 68, 'RING-OUT KO!', '#facc15');
        drawSquad(345, players.length > 5 ? 0.8 : 1.0, el, (i) => ({ y: i === 0 ? 205 : 345 }));
      } else if (game.id === 'sub') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#082f49'); bg.addColorStop(1, '#020617');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(270, 280, 75, 42, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (act >= 2) {
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 26; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(640, 260); ctx.quadraticCurveTo(720, 210, 810, 290); ctx.stroke();
        }
        if (act === 3 && at > 0.35) G.drawStarburst(ctx, 640, 230, 64, 'SONAR BLAST!', '#38bdf8');
        drawSquad(385, players.length > 5 ? 0.8 : 1.0, el);
      } else if (game.id === 'snowboard') {
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#ffffff';
        for (let x = 0; x <= W; x += 60) { ctx.beginPath(); ctx.arc(x, 120 + (act >= 2 ? at * 45 : 0), 45, 0, Math.PI * 2); ctx.fill(); }
        if (act === 3 && at > 0.35) G.drawStarburst(ctx, 450, 240, 64, 'MEGA AIR!!', '#38bdf8');
        drawSquad(355, players.length > 5 ? 0.8 : 1.0, el, (i) => ({ y: 355 - Math.abs(Math.sin(el * 5 + i)) * 50 }));
      } else if (game.id === 'spaceball') {
        ctx.fillStyle = '#090d1c'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4; G.roundRect(ctx, 60, 120, W - 120, 290, 20); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(450 + (act === 3 ? at * 280 : 0), 265, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (act === 3 && at > 0.4) G.drawStarburst(ctx, 730, 265, 72, 'GOOOAAL!!', '#22c55e');
        drawSquad(360, players.length > 5 ? 0.8 : 1.0, el);
      } else if (game.id === 'hoverboard') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#090720'); bg.addColorStop(1, '#3b0764');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#38bdf8'; G.roundRect(ctx, 110, 315, 680, 14, 7); ctx.fill();
        ctx.fillStyle = '#a855f7'; G.roundRect(ctx, 210, 225, 480, 12, 6); ctx.fill();
        if (act >= 2) {
          ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(680 - at * 180, 200, 22, 0, Math.PI * 2); ctx.fill();
        }
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, 480, 200, 68, 'RAIL GRIND ×5!', '#facc15');
        drawSquad(292, players.length > 5 ? 0.8 : 1.0, el, (i) => ({ y: 292 - Math.abs(Math.sin(el * 4.5 + i)) * 55, facing: 1 }));
      } else if (game.id === 'wrestling') {
        ctx.fillStyle = '#0c0a18'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 6;
        G.roundRect(ctx, 120, 150, 660, 250, 16); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.font = '900 32px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('⚡ THUNDER CAGE ⚡', W / 2, 280);
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, 450, 220, 74, 'CAGE SUPLEX!!', '#facc15');
        drawSquad(345, players.length > 5 ? 0.8 : 1.0, el, (i) => ({ y: 345 - Math.abs(Math.sin(el * 6 + i)) * 48 }));
      } else if (game.id === 'glider') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#431407'); bg.addColorStop(1, '#f97316');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(250,204,21,0.28)'; ctx.fillRect(395, 80, 110, H - 80);
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(640, 250, 18, 42, 0, 0, Math.PI * 2); ctx.stroke();
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, 640, 210, 68, 'WING NITRO!!', '#facc15');
        drawSquad(280, players.length > 5 ? 0.8 : 1.0, el, (i) => ({ y: 280 - Math.sin(el * 3.8 + i) * 55, facing: 1 }));
      } else if (game.id === 'paintball') {
        ctx.fillStyle = '#090c18'; ctx.fillRect(0, 0, W, H);
        for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) {
          ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(56,189,248,0.45)' : 'rgba(244,63,94,0.38)';
          G.roundRect(ctx, 90 + c * 80, 110 + r * 62, 74, 56, 8); ctx.fill();
        }
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, 450, 240, 74, 'PAINT BOMB!!', '#38bdf8');
        drawSquad(345, players.length > 5 ? 0.8 : 1.0, el);
      } else if (game.id === 'treasuresub') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0c4a6e'); bg.addColorStop(1, '#020617');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(450, 140, 64, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 24; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(680, H); ctx.quadraticCurveTo(640, 320, 740, 290); ctx.stroke();
        ctx.font = '38px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('👑  💰  🦪', 450, 410);
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, 450, 270, 68, 'SONIC STUN!!', '#38bdf8');
        drawSquad(355, players.length > 5 ? 0.8 : 1.0, el);
      } else if (game.id === 'laserfloor') {
        ctx.fillStyle = '#090d1c'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(56,189,248,0.22)'; ctx.lineWidth = 2;
        for (let x = 60; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
        for (let b = 0; b < 3; b++) {
          const a = el * 1.4 + (b / 3) * Math.PI * 2;
          ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 9;
          ctx.beginPath(); ctx.moveTo(W / 2, H / 2 + 20); ctx.lineTo(W / 2 + Math.cos(a) * 420, H / 2 + 20 + Math.sin(a) * 260); ctx.stroke();
        }
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, W / 2, 210, 72, '2–8P LASER FLIP!', '#38bdf8');
        drawSquad(350, players.length > 5 ? 0.78 : 0.95, el);
      } else if (game.id === 'hotpotato') {
        ctx.fillStyle = '#141122'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(56,189,248,0.25)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(170, 260, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(730, 260, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.font = '52px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('💣', W / 2, 235 - Math.abs(Math.sin(el * 8)) * 30);
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, W / 2, 200, 72, 'TAG — RUN!!', '#ef4444');
        drawSquad(355, players.length > 5 ? 0.78 : 0.95, el, (i) => ({ x: 160 + ((i * 145 + el * 85) % 600) }));
      } else if (game.id === 'kinghill') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#2c0b0e'); bg.addColorStop(1, '#7f1d1d');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(250,204,21,0.32)'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.ellipse(W / 2, 345, 220, 75, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.font = '44px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('👑', W / 2, 220 + Math.sin(el * 5) * 10);
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, W / 2, 205, 74, 'QUAKE PUSH!!', '#facc15');
        drawSquad(345, players.length > 5 ? 0.78 : 0.95, el);
      } else if (game.id === 'meteors') {
        ctx.fillStyle = '#070b18'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(W / 2, 340, 390, 120, 0, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 4; i++) {
          const mx = 180 + i * 180, my = ((el * 260 + i * 130) % 340) + 60;
          ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(mx, my, 18, 0, Math.PI * 2); ctx.fill();
        }
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, W / 2, 210, 70, 'METEOR STORM!', '#f97316');
        drawSquad(355, players.length > 5 ? 0.78 : 0.95, el);
      } else if (game.id === 'goldrush') {
        ctx.fillStyle = '#181024'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#64748b'; ctx.fillRect(0, 330, W, 16);
        const cx = ((el * 380) % (W + 140)) - 70;
        ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4;
        G.roundRect(ctx, cx - 42, 285, 84, 48, 8); ctx.fill(); ctx.stroke();
        ctx.font = '34px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('💎   🪙   💎', W / 2, 235);
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, W / 2, 200, 70, 'TNT STEAL!!', '#facc15');
        drawSquad(365, players.length > 5 ? 0.78 : 0.95, el);
      } else if (game.id === 'dodgeball') {
        ctx.fillStyle = '#1e1b2e'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 4; ctx.strokeRect(70, 120, W - 140, 290);
        for (let i = 0; i < 4; i++) {
          const bx = 200 + ((i * 190 + el * 260) % 520);
          ctx.fillStyle = i === 0 ? '#facc15' : '#ef4444';
          ctx.beginPath(); ctx.arc(bx, 235 + Math.sin(el * 6 + i) * 35, 16, 0, Math.PI * 2); ctx.fill();
        }
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, W / 2, 210, 72, 'SUPER DEFLECT!', '#facc15');
        drawSquad(355, players.length > 5 ? 0.78 : 0.95, el);
      } else if (game.id === 'iceknock') {
        ctx.fillStyle = '#082f49'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.ellipse(W / 2, 345, 320 - at * 45, 105, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, W / 2, 205, 72, 'SPLASH KO!!', '#38bdf8');
        drawSquad(340, players.length > 5 ? 0.78 : 0.95, el);
      } else if (game.id === 'ghosttag') {
        ctx.fillStyle = '#0d091a'; ctx.fillRect(0, 0, W, H);
        ctx.font = '44px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('👻', 240 + Math.sin(el * 3) * 45, 225);
        ctx.fillText('🏮', W / 2, 215 + Math.sin(el * 5) * 10);
        ctx.fillText('👻', 660 - Math.sin(el * 3) * 45, 225);
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, W / 2, 205, 70, 'GHOST BUSTED!', '#facc15');
        drawSquad(355, players.length > 5 ? 0.78 : 0.95, el);
      } else if (game.id === 'sumotrain') {
        const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0f172a'); bg.addColorStop(1, '#312e81');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 5;
        G.roundRect(ctx, 80, 315, 740, 110, 18); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0284c7'; ctx.fillRect(92, 330, 716, 14);
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, W / 2, 210, 72, '300 MPH BRAWL!', '#facc15');
        drawSquad(335, players.length > 5 ? 0.78 : 0.95, el, (i) => ({ y: 335 - Math.abs(Math.sin(el * 5 + i)) * 35 }));
      } else if (game.id === 'stargrab') {
        const bg = ctx.createRadialGradient(W / 2, 260, 20, W / 2, 260, 480);
        bg.addColorStop(0, '#3b0764'); bg.addColorStop(1, '#020617');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(W / 2, 240, 48 + Math.sin(el * 8) * 6, 0, Math.PI * 2); ctx.stroke();
        ctx.font = '34px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🌟   ✨   🌟', W / 2, 185);
        if (act === 3 && at > 0.3) G.drawStarburst(ctx, W / 2, 215, 72, 'TRACTOR PULSE!', '#c084fc');
        drawSquad(350, players.length > 5 ? 0.78 : 0.95, el, (i) => ({ y: 345 - Math.sin(el * 3.5 + i) * 30 }));
      }

      // ENRICHED CINEMA LAYER FOR ALL 40 CUTSCENES!
      // Sweeping Stadium Spotlights + Act-Specific Anime Speed Lines / Blueprint Grid / Victory Sparkles!
      ctx.save();
      for (let i = 0; i < 2; i++) {
        const sx = i === 0 ? 120 : W - 120;
        const tx = W / 2 + Math.sin(el * 1.8 + i * 3.1) * 260;
        ctx.fillStyle = 'rgba(255,255,255,0.045)';
        ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(tx - 80, H); ctx.lineTo(tx + 80, H); ctx.closePath(); ctx.fill();
      }
      if (storyAct === 2) {
        // Dramatic Red Anime Danger Speed-Lines during Villain Reveal!
        ctx.strokeStyle = 'rgba(239,68,68,0.28)'; ctx.lineWidth = 2.5;
        for (let i = 0; i < 18; i++) {
          const a = (i / 18) * Math.PI * 2 + el * 0.4;
          ctx.beginPath();
          ctx.moveTo(W / 2 + Math.cos(a) * 320, H / 2 + Math.sin(a) * 190);
          ctx.lineTo(W / 2 + Math.cos(a) * 520, H / 2 + Math.sin(a) * 320);
          ctx.stroke();
        }
      } else if (storyAct === 3) {
        // Cyan Holographic Tactical Blueprint Grid during Arena Tech Intel!
        ctx.strokeStyle = 'rgba(56,189,248,0.12)'; ctx.lineWidth = 1;
        for (let gx = 40; gx < W; gx += 60) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
        for (let gy = 40; gy < H; gy += 60) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
      } else if (storyAct === 4) {
        // Celebratory Golden Sparkles during Final Mission Briefing!
        const spCols = ['#facc15', '#4ade80', '#38bdf8', '#f472b6'];
        for (let i = 0; i < 18; i++) {
          const sx = (i * 59 + el * 65) % W;
          const sy = (el * 85 + i * 43) % H;
          ctx.fillStyle = spCols[i % spCols.length];
          ctx.fillRect(sx, sy, 5, 5);
        }
      }
      // Simultaneous 2–8P LIVE Badge positioned cleanly below the top Act Story Banner!
      if (game.simultaneous) {
        ctx.fillStyle = 'rgba(234,179,8,0.95)';
        G.roundRect(ctx, W - 266, 90, 242, 28, 9); ctx.fill();
        ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#18181b'; ctx.font = '900 11px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`⚡ ALL ${players.length} PLAYERS LIVE AT ONCE!`, W - 145, 104);
      }
      // Bottom Squad Cast Roll Pills so every player sees themselves starring in the episode!
      const castW = Math.min(102, (W - 60) / players.length - 6);
      const startCastX = (W - (castW + 6) * players.length) / 2;
      players.forEach((p, i) => {
        const cx = startCastX + i * (castW + 6);
        const sc = D.SLOT_COLORS[i].hex;
        ctx.fillStyle = 'rgba(10,14,26,0.82)';
        G.roundRect(ctx, cx, H - 52, castW, 24, 7); ctx.fill();
        ctx.strokeStyle = sc; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 10px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`P${i + 1} ${p.name.slice(0, 8)}`, cx + castW / 2, H - 40);
      });
      ctx.restore();

      // 3-Character Squad Comic Dialogue Bubbles across Acts 1, 2 & 3!
      if (storyAct === 1 && storyAt > 0.2) {
        G.drawComicBubble(ctx, W * 0.32, H - 158, `${players[0].name}: "${st.say1}"`, W);
      } else if (storyAct === 2 && storyAt > 0.25) {
        const p2 = players[Math.min(1, players.length - 1)];
        G.drawComicBubble(ctx, W * 0.68, H - 158, `${p2.name}: "${st.say2}"`, W);
      } else if (storyAct === 3 && storyAt > 0.18 && st.say3) {
        const p3 = players[Math.min(2, players.length - 1)];
        G.drawComicBubble(ctx, W * 0.50, H - 158, `${p3.name}: "${st.say3}"`, W);
      }

      ctx.restore();

      // Cinematic Letterbox + Deep Story Context Cards for Every Act!
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(0, 0, W, 18); ctx.fillRect(0, H - 18, W, 18);

      if (storyAct === 1) {
        ctx.fillStyle = 'rgba(10,14,26,0.9)';
        G.roundRect(ctx, 24, 24, 575, 52, 12); ctx.fill();
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#facc15'; ctx.font = '900 13px -apple-system, sans-serif';
        ctx.fillText(`🎬 ${st.chapter || game.name.toUpperCase()}`, 38, 41);
        ctx.fillStyle = '#7dd3fc'; ctx.font = '800 11px ui-monospace, monospace';
        ctx.fillText(`📍 ${st.location || 'VOLCANO ISLAND ARENA'}`, 38, 60);
      } else if (storyAct === 2) {
        // Dramatic Evil Villain Speech Box!
        ctx.fillStyle = 'rgba(42,10,18,0.94)';
        G.roundRect(ctx, 36, 24, W - 72, 58, 14); ctx.fill();
        ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fca5a5'; ctx.font = '900 12px ui-monospace, monospace';
        ctx.fillText(`😈 ${st.villain || 'BOSS THREAT'} · ${st.threat || ''}`, 52, 42);
        ctx.fillStyle = '#ffffff'; ctx.font = '800 14px -apple-system, sans-serif';
        ctx.fillText(`"${st.villainSay || st.act2}"`, 52, 64);
      } else if (storyAct === 3 && st.structures) {
        ctx.fillStyle = 'rgba(8,22,38,0.93)';
        G.roundRect(ctx, 36, 24, W - 72, 50, 14); ctx.fill();
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#38bdf8'; ctx.font = '900 11px ui-monospace, monospace';
        ctx.fillText('🏗️ INTERACTIVE ARENA STRUCTURES INTEL', W / 2, 39);
        ctx.fillStyle = '#ffffff'; ctx.font = '800 13px -apple-system, sans-serif';
        ctx.fillText(st.structures, W / 2, 58);
      } else if (storyAct === 4) {
        ctx.fillStyle = 'rgba(10,24,18,0.94)';
        G.roundRect(ctx, 36, 24, W - 72, 54, 14); ctx.fill();
        ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = '900 15px -apple-system, sans-serif'; ctx.fillStyle = '#4ade80';
        ctx.fillText(st.act4 || st.act3, W / 2, 43);
        if (st.stakes) {
          ctx.font = '800 11px -apple-system, sans-serif'; ctx.fillStyle = '#fde68a';
          ctx.fillText(`🔥 ${st.stakes}`, W / 2, 63);
        }
      }
    }

    function tick(now) {
      const el = (now - started) / 1000;
      cue('a1', 0.15, el, () => A.squeak());
      cue('a2', 3.45, el, () => A.alert());
      cue('a2b', 4.3, el, () => A.boom());
      cue('a3', 6.85, el, () => A.squeak());
      cue('a4', 10.25, el, () => A.perfect());
      draw(Math.min(DURATION, el));
      if (el >= DURATION && !done) {
        goBtn.classList.remove('hidden');
        const tid = setTimeout(() => { if (!done) finish(); }, 900);
        registerCleanup(() => clearTimeout(tid));
        return;
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  return { mount };
})();
