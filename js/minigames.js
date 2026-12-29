// 6 Complete, Full-Viewport (900x520) Real-Time Arcade Mini-Games
// Includes 3-2-1-GO countdown, FINISH freeze, particles, hitstop, shake, & live Rival Hamsters/NPCs!
window.HH = window.HH || {};

window.HH.MINIGAMES = (() => {
  const W = 900, H = 520;

  function mount(opts) {
    const { container, state, game, playerIdx, activeItem, scoreToBeat, onFinish, onAbort, onRetry, registerCleanup } = opts;
    const D = window.HH.DATA;
    const G = window.HH.GFX;
    const A = window.HH.Audio;
    const player = state.players[playerIdx];
    const cls = D.CLASSES[player.classIdx].id;
    const color = D.SLOT_COLORS[playerIdx].hex;

    A.setMusicMode(game.music || 'action');

    let shields = (cls === 'cyber' || cls === 'knight' ? 1 : 0) + (activeItem === 'shield' ? 2 : 0);
    let starTimer = activeItem === 'hyper_star' ? 8.0 : 0;
    const magnetOn = activeItem === 'magnet';
    const baseMoveMult = cls === 'rocket' ? 1.16 : cls === 'street' ? 1.14 : 1;
    const cdMult = cls === 'ninja' ? 0.65 : 1;
    const dmgMult = cls === 'tank' ? 0.65 : cls === 'knight' ? 0.70 : 1;
    const goldMult = cls === 'wizard' ? 1.25 : cls === 'rocket' ? 1.15 : 1;
    const diffMult = state.difficulty === 'chill' ? 0.8 : state.difficulty === 'insane' ? 1.3 : 1.0;

    // Build rival array (all other active players appear live in the arena!)
    const rivals = [];
    for (let i = 0; i < state.playerCount; i++) {
      if (i !== playerIdx) rivals.push({ idx: i, player: state.players[i] });
    }

    container.innerHTML = `
      <div id="mg-shell" class="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[#090b12] shadow-xl">
        <div class="bg-[#090b12] flex justify-center">
          <canvas id="mg-cv" width="${W}" height="${H}" class="${game.simultaneous ? 'max-h-[62vh] w-auto max-w-full' : 'w-full h-auto'} block cursor-crosshair"></canvas>
        </div>

        <!-- In-Game Pause Overlay -->
        <div id="mg-pause" class="hidden absolute inset-0 z-20 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div class="w-full max-w-sm rounded-2xl bg-[var(--card)] border-2 border-[#facc15] p-5 text-center space-y-3 shadow-2xl">
            <div class="text-xs font-black uppercase tracking-widest text-[#facc15]">GAME PAUSED</div>
            <h3 class="text-xl font-black text-[var(--foreground)]">${game.name}</h3>
            <p class="text-xs font-semibold text-[var(--muted-foreground)] leading-snug">${game.shortRule}</p>
            <div class="p-2.5 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-[11px] font-bold text-[var(--foreground)]">
              ${game.controls}
            </div>
            <div class="flex flex-col gap-2 pt-1">
              <button id="btn-mg-resume" type="button" class="act-btn h-10 rounded-xl bg-[#22c55e] text-[#052e16] text-sm font-black cursor-pointer">▶ RESUME GAME</button>
              ${onRetry ? `<button id="btn-mg-retry" type="button" class="act-btn h-9 rounded-xl bg-[#e8a80c] text-[#18181b] text-xs font-black cursor-pointer">🔁 RESTART RUN</button>` : ''}
              ${onAbort ? `<button id="btn-mg-quit" type="button" class="act-btn h-9 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-xs font-extrabold cursor-pointer">🏠 EXIT TO LOBBY</button>` : ''}
            </div>
          </div>
        </div>

        ${game.simultaneous ? `
        <div id="mg-touchbar" class="px-2 sm:px-3 py-2 bg-[var(--card)] border-t border-[var(--border)] grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 sm:gap-3 text-xs select-none" style="touch-action:none">
          <div id="mg-dock-left" class="flex flex-col items-start gap-1.5 min-w-0"></div>
          <div id="mg-dock-mid" class="flex flex-col items-center justify-center gap-1 shrink-0 px-0.5">
            <span class="hidden sm:inline text-[9px] font-black uppercase tracking-widest text-[#38bdf8]">VS</span>
            <button id="btn-mg-pause" type="button" class="act-btn h-7 px-2 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-[10px] sm:text-[11px] font-black cursor-pointer">⏸ Pause</button>
            <button id="btn-mg-fs" type="button" class="act-btn h-7 px-2 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-[10px] sm:text-[11px] font-black cursor-pointer" title="Toggle Fullscreen Arena">⛶ Full</button>
            <button id="btn-mg-orb" type="button" class="hidden"></button>
            <div id="mg-btns" class="hidden"></div>
          </div>
          <div id="mg-dock-right" class="flex flex-col items-end gap-1.5 min-w-0"></div>
        </div>
        ` : `
        <div id="mg-touchbar" class="px-3 py-2.5 bg-[var(--card)] border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex items-center gap-2 min-w-0">
            <button id="btn-mg-pause" type="button" class="act-btn h-7 px-2.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-[11px] font-black cursor-pointer shrink-0">⏸ Pause</button>
            <button id="btn-mg-fs" type="button" class="act-btn h-7 px-2.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-[11px] font-black cursor-pointer shrink-0" title="Toggle Fullscreen Arena">⛶ Full</button>
            <button id="btn-mg-orb" type="button" class="hidden act-btn h-7 px-2.5 rounded-lg bg-gradient-to-r from-[#facc15] to-[#f97316] text-[#18181b] text-[11px] font-black cursor-pointer shrink-0 animate-pulse">⚡ GRAB BONUS! (F)</button>
            <span class="text-[var(--muted-foreground)] font-semibold truncate">${game.controls}</span>
          </div>
          <div id="mg-btns" class="flex items-center gap-1.5 flex-wrap"></div>
        </div>
        `}
      </div>
    `;

    const shellEl = document.getElementById('mg-shell');
    const cv = document.getElementById('mg-cv');
    const ctx = cv.getContext('2d');
    const btnHost = document.getElementById('mg-btns');
    const dockLeft = document.getElementById('mg-dock-left');
    const dockRight = document.getElementById('mg-dock-right');
    const pauseEl = document.getElementById('mg-pause');
    const orbBtn = document.getElementById('btn-mg-orb');
    const particles = G.createParticles();

    let paused = false;
    function setPaused(val) {
      if (ended) return;
      paused = val;
      pauseEl.classList.toggle('hidden', !paused);
      if (!paused) lastTs = performance.now();
    }
    document.getElementById('btn-mg-pause')?.addEventListener('click', () => { A.click(); setPaused(!paused); });
    document.getElementById('btn-mg-fs')?.addEventListener('click', () => {
      A.click();
      if (!document.fullscreenElement) shellEl?.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });
    document.getElementById('btn-mg-resume')?.addEventListener('click', () => { A.click(); setPaused(false); });
    document.getElementById('btn-mg-retry')?.addEventListener('click', () => { A.click(); if (onRetry) onRetry(); });
    document.getElementById('btn-mg-quit')?.addEventListener('click', () => { A.click(); if (onAbort) onAbort(); });

    // Universal Mega-Arcade Upgrade Engine (Applies to ALL 40 Mini-Games!)
    // 1) Live Fever Streak Multiplier (tracks score momentum & grants bonus points + speed lines!)
    // 2) Live In-Arena Golden Power-Up Drops (click/tap orb, press F, or tap touchbar button!)
    // 3) Mid-Match CHAOS EVENTS (2x Score Frenzy / Hyper Turbo Speed twist mid-match!)
    // 4) Simultaneous 2-8P Opposite-Side Multi-Keyboard + Multi-Touch Engine (for Games 31-40!)
    let feverMeter = 0;      // 0..100
    let feverLvl = 0;        // 0=normal, 1=HOT ×1.5, 2=SUPER ×2, 3=🔥 FEVER ×3!
    let feverBonusPts = 0;
    let lastRawScore = 0;
    let feverAnnounced = 0;
    let powerOrb = null;     // { x, y, kind, icon, label, col, life, maxLife }
    let orbSpawnCd = 4.8;
    let orbsGrabbed = 0;
    let matchElapsed = 0;
    let chaosMode = '';      // '' | 'frenzy' | 'turbo'
    let chaosTimer = 0;
    let chaosTriggered = false;
    const multiTouchAct = {};
    const multiTouchSp = {};
    const multiStickVec = {}; // { [playerIdx]: { x: -1..1, y: -1..1, active: bool } }
    const multiStickPtrs = new Map(); // pointerId -> { idx, el, knob }
    const multiActPtrs = new Map();   // pointerId -> playerIdx
    const multiSpPtrs = new Map();    // pointerId -> playerIdx
    const humanSlotOrder = [];
    for (let i = 0; i < state.playerCount; i++) {
      if (!D.CONTROLLERS[state.players[i].ctrlIdx].isBot) humanSlotOrder.push(i);
    }

    function updateMultiStickFromEvent(entry, e) {
      const r = entry.el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const maxR = Math.max(18, r.width * 0.42);
      let dx = e.clientX - cx;
      let dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
      multiStickVec[entry.idx] = { x: dx / maxR, y: dy / maxR, active: true };
      if (entry.knob) entry.knob.style.transform = `translate(${dx}px, ${dy}px)`;
    }

    function recomputeMultiButtons() {
      for (const k of Object.keys(multiTouchAct)) multiTouchAct[k] = false;
      for (const idx of multiActPtrs.values()) multiTouchAct[idx] = true;
      for (const k of Object.keys(multiTouchSp)) multiTouchSp[k] = false;
      for (const idx of multiSpPtrs.values()) multiTouchSp[idx] = true;
    }

    const onWinPM = e => {
      const st = multiStickPtrs.get(e.pointerId);
      if (st) updateMultiStickFromEvent(st, e);
    };
    const onWinPU = e => {
      pointer.down = false;
      const st = multiStickPtrs.get(e.pointerId);
      if (st) {
        multiStickPtrs.delete(e.pointerId);
        multiStickVec[st.idx] = { x: 0, y: 0, active: false };
        if (st.knob) st.knob.style.transform = 'translate(0px, 0px)';
      }
      if (multiActPtrs.delete(e.pointerId)) recomputeMultiButtons();
      if (multiSpPtrs.delete(e.pointerId)) recomputeMultiButtons();
    };

    function claimPowerOrb() {
      if (!powerOrb || ended || cdTimer > 0) return false;
      const o = powerOrb;
      powerOrb = null;
      orbsGrabbed++;
      orbBtn?.classList.add('hidden');
      if (o.kind === 'star') {
        starTimer = Math.max(starTimer, 4.5);
        A.star();
        particles.ring(o.x, o.y, '#facc15', 95, 0.38);
        particles.text(o.x, o.y - 24, '🌟 MINI-STAR 4.5s!!', '#facc15', 19);
      } else if (o.kind === 'shield') {
        shields++;
        A.shield();
        particles.ring(o.x, o.y, '#38bdf8', 85, 0.35);
        particles.text(o.x, o.y - 24, '🛡️ +1 MEGA SHIELD!', '#38bdf8', 18);
      } else if (o.kind === 'gems') {
        const pts = Math.round(45 * goldMult);
        feverBonusPts += pts;
        A.coin();
        particles.burst(o.x, o.y, '#facc15', 22, 220);
        particles.text(o.x, o.y - 24, `💎 JACKPOT +${pts}!`, '#4ade80', 19);
      } else {
        feverMeter = 100;
        const pts = Math.round(30 * goldMult);
        feverBonusPts += pts;
        A.perfect();
        particles.ring(o.x, o.y, '#f97316', 110, 0.4);
        particles.text(o.x, o.y - 24, `🔥 INSTANT FEVER +${pts}!`, '#facc15', 20);
      }
      shake = Math.max(shake, 0.14);
      return true;
    }
    orbBtn?.addEventListener('pointerdown', e => { e.preventDefault(); claimPowerOrb(); });

    // Shared input helper (maps client coordinates to logical 900x520 canvas coordinates!)
    const pointer = { x: W / 2, y: H / 2, down: false, active: false };
    function updatePointer(e) {
      const r = cv.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * W;
      pointer.y = ((e.clientY - r.top) / r.height) * H;
      pointer.active = true;
    }
    const keys = {};
    const onKD = e => {
      if ((e.code === 'Escape' || e.code === 'KeyP') && !e.repeat && !ended) {
        e.preventDefault(); setPaused(!paused); return;
      }
      if (e.code === 'KeyF' && !e.repeat && powerOrb && !game.simultaneous) {
        e.preventDefault(); claimPowerOrb(); return;
      }
      keys[e.code] = true;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    };
    const onKU = e => { keys[e.code] = false; };
    window.addEventListener('keydown', onKD);
    window.addEventListener('keyup', onKU);
    cv.addEventListener('pointerdown', e => {
      A.unlock(); pointer.down = true; updatePointer(e);
      if (powerOrb && Math.hypot(pointer.x - powerOrb.x, pointer.y - powerOrb.y) < 54) {
        claimPowerOrb();
      }
    });
    cv.addEventListener('pointermove', e => { updatePointer(e); });
    window.addEventListener('pointermove', onWinPM);
    window.addEventListener('pointerup', onWinPU);
    window.addEventListener('pointercancel', onWinPU);

    let rafId = null;
    let ended = false;
    registerCleanup(() => {
      window.removeEventListener('keydown', onKD);
      window.removeEventListener('keyup', onKU);
      window.removeEventListener('pointermove', onWinPM);
      window.removeEventListener('pointerup', onWinPU);
      window.removeEventListener('pointercancel', onWinPU);
      cancelAnimationFrame(rafId);
    });

    // Shared arcade shell state: 3-2-1-GO countdown + FINISH slow-mo banner
    let cdTimer = 2.1; // 3..2..1..GO!
    let lastCdNum = 4;
    let goBannerT = 0;
    let finishBannerT = 0;
    let finishPayload = null;
    let shake = 0;
    let hitstop = 0;

    const api = {
      W, H, ctx, cv, btnHost, particles, keys, pointer, state,
      player, playerIdx, rivals, color, cls,
      get moveMult() {
        return (starTimer > 0 ? baseMoveMult * 1.28 : baseMoveMult)
          * (feverLvl >= 3 ? 1.09 : 1)
          * (chaosMode === 'turbo' ? 1.20 : 1);
      },
      cdMult, dmgMult, goldMult, diffMult, magnetOn, activeItem, scoreToBeat,
      getShields: () => shields,
      isStarActive: () => starTimer > 0,
      getStarTimer: () => starTimer,
      getFeverLevel: () => feverLvl,
      getChaosMode: () => chaosMode,
      getChaosMult: () => chaosMode === 'frenzy' ? 1.65 : 1.0,
      shake: (s) => { shake = Math.max(shake, s); },
      hitstop: (s) => { hitstop = Math.max(hitstop, s); },
      setupMultiControls: (actors, actLabel, spLabel) => {
        const humans = actors.filter(a => !a.isBot);
        const keyHints = ['WASD · Spc/E', 'Arrows · Ent/RSh', 'IJKL · U/O', 'TFGH · R/Y', 'Stick · 5', 'Stick · 6', 'Stick · 7', 'Stick · 8'];
        if (!humans.length) {
          if (dockLeft) dockLeft.innerHTML = `<span class="text-[11px] font-black text-amber-400">🤖 ALL-NPC BATTLE</span>`;
          if (dockRight) dockRight.innerHTML = `<span class="text-[11px] font-black text-sky-300">LIVE SIMULATION</span>`;
          return;
        }
        const leftHumans = [];
        const rightHumans = [];
        humans.forEach((a, hIdx) => {
          multiStickVec[a.idx] = { x: 0, y: 0, active: false };
          if (hIdx % 2 === 0) leftHumans.push({ a, hIdx });
          else rightHumans.push({ a, hIdx });
        });

        const buildPad = ({ a, hIdx }, side) => {
          const isRight = side === 'right';
          const hint = keyHints[hIdx] || 'Stick';
          const stickHtml = `
            <div data-mstick="${a.idx}" class="relative w-[76px] h-[76px] sm:w-[84px] sm:h-[84px] rounded-full bg-slate-900/90 border-2 shrink-0 flex items-center justify-center cursor-grab active:cursor-grabbing" style="border-color:${a.color};touch-action:none">
              <span class="pointer-events-none absolute top-1 text-[8px] font-black text-white/40">▲</span>
              <span class="pointer-events-none absolute bottom-1 text-[8px] font-black text-white/40">▼</span>
              <span class="pointer-events-none absolute left-1.5 text-[8px] font-black text-white/40">◀</span>
              <span class="pointer-events-none absolute right-1.5 text-[8px] font-black text-white/40">▶</span>
              <div data-mknob="${a.idx}" class="pointer-events-none w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-[10px] font-black text-white" style="background:${a.color};transition:transform 25ms linear">P${a.idx + 1}</div>
            </div>
          `;
          const actBtnsHtml = `
            <div class="flex flex-col gap-1 min-w-0 flex-1 ${isRight ? 'items-end' : 'items-start'}">
              <div class="flex items-center gap-1.5 max-w-full ${isRight ? 'flex-row-reverse' : ''}">
                <span class="px-1.5 py-0.5 rounded text-[10px] font-black text-white shrink-0" style="background:${a.color}">P${a.idx + 1}</span>
                <span class="text-[11px] font-black text-[var(--foreground)] truncate">${a.player.name}</span>
                <span class="hidden md:inline text-[9px] font-mono font-bold text-[var(--muted-foreground)] shrink-0">${hint}</span>
              </div>
              <div class="flex flex-wrap gap-1 ${isRight ? 'justify-end' : 'justify-start'}">
                <button type="button" data-mact="${a.idx}" class="act-btn h-8 px-2 sm:px-2.5 rounded-lg text-[10px] sm:text-[11px] font-black text-white cursor-pointer shadow" style="background:${a.color};touch-action:none">${actLabel}</button>
                <button type="button" data-msp="${a.idx}" class="act-btn h-8 px-2 sm:px-2.5 rounded-lg bg-slate-800 border border-amber-400/50 text-[10px] sm:text-[11px] font-black text-amber-300 cursor-pointer shadow" style="touch-action:none">${spLabel}</button>
              </div>
            </div>
          `;
          return `
            <div data-side="${side}" data-player-dock="${a.idx}" class="w-full max-w-[390px] flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5 p-1.5 sm:p-2 rounded-xl border-2" style="border-color:${a.color};background:${a.color}18;touch-action:none">
              ${isRight ? actBtnsHtml + stickHtml : stickHtml + actBtnsHtml}
            </div>
          `;
        };

        if (dockLeft) dockLeft.innerHTML = leftHumans.map(x => buildPad(x, 'left')).join('');
        if (dockRight) {
          dockRight.innerHTML = rightHumans.length
            ? rightHumans.map(x => buildPad(x, 'right')).join('')
            : `<div class="px-2.5 py-2 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-[10px] font-bold text-[var(--muted-foreground)] text-right">🤖 Right Side: Live AI Rivals<br/><span class="text-[#38bdf8]">Set P2 to Human for 2P Opposite Sticks!</span></div>`;
        }

        const wireHost = document.getElementById('mg-touchbar');
        wireHost?.querySelectorAll('[data-mstick]').forEach(el => {
          const idx = Number(el.getAttribute('data-mstick'));
          const knob = el.querySelector(`[data-mknob="${idx}"]`);
          el.addEventListener('pointerdown', e => {
            e.preventDefault(); A.unlock();
            const entry = { idx, el, knob };
            multiStickPtrs.set(e.pointerId, entry);
            updateMultiStickFromEvent(entry, e);
          });
        });
        wireHost?.querySelectorAll('[data-mact]').forEach(b => {
          const idx = Number(b.getAttribute('data-mact'));
          b.addEventListener('pointerdown', e => {
            e.preventDefault(); A.unlock();
            multiActPtrs.set(e.pointerId, idx);
            recomputeMultiButtons();
          });
        });
        wireHost?.querySelectorAll('[data-msp]').forEach(b => {
          const idx = Number(b.getAttribute('data-msp'));
          b.addEventListener('pointerdown', e => {
            e.preventDefault(); A.unlock();
            multiSpPtrs.set(e.pointerId, idx);
            recomputeMultiButtons();
          });
        });
      },
      getMultiInput: (actor, dt, aiGoalFn) => {
        const aiSteer = () => {
          const gGoal = aiGoalFn ? aiGoalFn(actor) : { tx: W / 2, ty: H / 2, wantAct: false, wantSp: false };
          const dx = gGoal.tx - actor.x, dy = gGoal.ty - actor.y, d = Math.hypot(dx, dy);
          const jitter = actor.isBot ? (1 - actor.skill) * 0.35 : 0;
          let ix = d > 8 ? dx / d : 0;
          let iy = d > 8 ? dy / d : 0;
          if (jitter > 0) {
            ix += Math.sin(matchElapsed * 4 + actor.idx) * jitter;
            iy += Math.cos(matchElapsed * 3.5 + actor.idx) * jitter;
          }
          const m = Math.hypot(ix, iy);
          if (m > 1) { ix /= m; iy /= m; }
          return { ix, iy, act: !!gGoal.wantAct, sp: !!gGoal.wantSp };
        };
        if (actor.isBot) return aiSteer();

        const hRank = humanSlotOrder.indexOf(actor.idx);
        const sv = multiStickVec[actor.idx] || { x: 0, y: 0, active: false };
        let ix = sv.active ? sv.x : 0;
        let iy = sv.active ? sv.y : 0;
        let act = !!multiTouchAct[actor.idx], sp = !!multiTouchSp[actor.idx];
        if (hRank === 0) {
          if (keys.KeyA) ix -= 1; if (keys.KeyD) ix += 1;
          if (keys.KeyW) iy -= 1; if (keys.KeyS) iy += 1;
          if (keys.Space) act = true;
          if (keys.KeyE || keys.ShiftLeft) sp = true;
          if (!ix && !iy && pointer.down) {
            const dx = pointer.x - actor.x, dy = pointer.y - actor.y, d = Math.hypot(dx, dy);
            if (d > 14) { ix = dx / d; iy = dy / d; }
          }
          if (humanSlotOrder.length === 1) {
            if (keys.ArrowLeft) ix -= 1; if (keys.ArrowRight) ix += 1;
            if (keys.ArrowUp) iy -= 1; if (keys.ArrowDown) iy += 1;
          }
        } else if (hRank === 1) {
          if (keys.ArrowLeft) ix -= 1; if (keys.ArrowRight) ix += 1;
          if (keys.ArrowUp) iy -= 1; if (keys.ArrowDown) iy += 1;
          if (keys.Enter || keys.Slash || keys.Numpad0) act = true;
          if (keys.ShiftRight || keys.Period) sp = true;
        } else if (hRank === 2) {
          if (keys.KeyJ) ix -= 1; if (keys.KeyL) ix += 1;
          if (keys.KeyI) iy -= 1; if (keys.KeyK) iy += 1;
          if (keys.KeyU) act = true;
          if (keys.KeyO) sp = true;
        } else if (hRank === 3) {
          if (keys.KeyF) ix -= 1; if (keys.KeyH) ix += 1;
          if (keys.KeyT) iy -= 1; if (keys.KeyG) iy += 1;
          if (keys.KeyR) act = true;
          if (keys.KeyY) sp = true;
        } else {
          if (!sv.active) {
            const st = aiSteer();
            ix = st.ix; iy = st.iy;
          }
          const digitCode = `Digit${hRank + 1}`;
          if (keys[digitCode]) act = true;
        }
        const m = Math.hypot(ix, iy);
        if (m > 1) { ix /= m; iy /= m; }
        return { ix, iy, act, sp };
      },
      drawMultiHud: (actors, timeLeft, totalTime, bannerText = '') => {
        ctx.save();
        ctx.fillStyle = 'rgba(10,12,20,0.88)';
        G.roundRect(ctx, 10, 8, W - 20, 56, 12); ctx.fill();
        ctx.strokeStyle = chaosMode ? '#facc15' : 'rgba(56,189,248,0.35)';
        ctx.lineWidth = chaosMode ? 2.5 : 1.5; ctx.stroke();

        // Top row: Live Match Title + Timer Bar + Chaos Event Pill
        ctx.fillStyle = '#38bdf8'; ctx.font = '900 12px ui-monospace, monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(bannerText || `⚡ ${actors.length}P LIVE BATTLE`, 22, 22);

        const bw = 200, bx = W / 2 - bw / 2;
        ctx.fillStyle = 'rgba(255,255,255,0.14)'; G.roundRect(ctx, bx, 14, bw, 15, 7); ctx.fill();
        const frac = Math.max(0, Math.min(1, timeLeft / totalTime));
        ctx.fillStyle = timeLeft < 5 ? '#ef4444' : '#22c55e';
        G.roundRect(ctx, bx, 14, bw * frac, 15, 7); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 11px ui-monospace, monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${Math.max(0, timeLeft).toFixed(1)}s`, W / 2, 21.5);

        ctx.textAlign = 'right';
        ctx.fillStyle = chaosMode ? '#facc15' : '#94a3b8'; ctx.font = '900 11px ui-monospace, monospace';
        ctx.fillText(
          chaosMode === 'frenzy' ? '🔥 2× SCORE FRENZY!' : chaosMode === 'turbo' ? '⚡ HYPER TURBO SPEED!' : 'ALL PLAYERS LIVE!',
          W - 22, 22
        );

        // Bottom row inside HUD: Live 2–8 Player Mini-Scoreboard Strip!
        const n = actors.length;
        const maxScore = Math.max(1, ...actors.map(a => a.score));
        const slotW = (W - 36) / n;
        for (let i = 0; i < n; i++) {
          const a = actors[i];
          const sx = 18 + i * slotW;
          const isLead = a.score >= maxScore && a.score > 0;
          ctx.fillStyle = isLead ? 'rgba(250,204,21,0.18)' : 'rgba(255,255,255,0.06)';
          G.roundRect(ctx, sx, 34, slotW - 5, 24, 6); ctx.fill();
          ctx.strokeStyle = a.color; ctx.lineWidth = isLead ? 2 : 1.2; ctx.stroke();
          ctx.fillStyle = a.color; ctx.fillRect(sx + 4, 39, 5, 14);
          ctx.fillStyle = '#ffffff'; ctx.font = '900 10px -apple-system, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          const lbl = n <= 4 ? `P${i + 1} ${a.player.name.slice(0, 7)}` : `P${i + 1}`;
          ctx.fillText(`${isLead ? '👑' : ''}${lbl}`, sx + 12, 46);
          ctx.fillStyle = '#facc15'; ctx.font = '900 11px ui-monospace, monospace'; ctx.textAlign = 'right';
          ctx.fillText(`${Math.floor(a.score)}`, sx + slotW - 10, 46);
        }
        ctx.restore();
      },
      finishSimultaneous: (scoresArr, detailsArr) => {
        if (ended) return;
        ended = true;
        orbBtn?.classList.add('hidden');
        powerOrb = null;
        A.finish();
        for (let i = 0; i < 4; i++) {
          particles.burst(180 + i * 180, 260, ['#facc15', '#38bdf8', '#4ade80', '#f472b6'][i], 14, 240);
        }
        finishBannerT = 1.25;
        finishPayload = {
          multiResults: scoresArr.map((val, idx) => ({
            idx,
            value: Math.max(0, Math.floor(val || 0)),
            detail: (detailsArr && detailsArr[idx]) || `${Math.floor(val || 0)} pts`
          }))
        };
      },
      tryShield: (x, y) => {
        if (starTimer > 0) {
          A.star();
          particles.ring(x, y, '#facc15', 60, 0.3);
          particles.text(x, y - 26, 'STAR INVINCIBLE!', '#facc15', 16);
          return true;
        }
        if (shields > 0) {
          shields--; A.shield();
          particles.ring(x, y, '#38bdf8', 55, 0.35);
          particles.text(x, y - 24, 'SHIELD BLOCK!', '#38bdf8', 17);
          return true;
        }
        feverMeter = Math.max(0, feverMeter - 32);
        player.fails++;
        return false;
      },
      drawHud: (score, timeLeft, totalTime, extraLeft = '') => {
        // Track live scoring momentum across EVERY mini-game to drive Fever Bonus & Chaos Frenzy!
        if (!ended && cdTimer <= 0 && score > lastRawScore) {
          const gain = score - lastRawScore;
          if (gain >= 3) {
            feverMeter = Math.min(100, feverMeter + Math.min(24, gain * 0.48));
            const feverAdd = feverLvl === 3 ? 0.35 : feverLvl === 2 ? 0.20 : feverLvl === 1 ? 0.10 : 0;
            const chaosAdd = chaosMode === 'frenzy' ? 0.45 : 0;
            if (feverAdd + chaosAdd > 0) feverBonusPts += gain * (feverAdd + chaosAdd);
          }
        }
        lastRawScore = Math.max(0, score);
        const totalDisplayScore = Math.floor(score + feverBonusPts);

        // Sleek in-canvas arcade HUD bar across top
        ctx.save();
        ctx.fillStyle = 'rgba(10,12,20,0.86)';
        G.roundRect(ctx, 14, 10, W - 28, 46, 12); ctx.fill();
        ctx.strokeStyle = chaosMode || feverLvl >= 3 || starTimer > 0 ? '#facc15' : 'rgba(255,255,255,0.16)';
        ctx.lineWidth = chaosMode || feverLvl >= 3 || starTimer > 0 ? 2.8 : 1.5; ctx.stroke();

        // Player tag
        ctx.fillStyle = color;
        G.roundRect(ctx, 24, 19, 12, 28, 4); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 15px -apple-system, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(player.name, 44, 33);

        let rx = 44 + ctx.measureText(player.name).width + 10;
        if (starTimer > 0) {
          ctx.fillStyle = '#eab308'; G.roundRect(ctx, rx, 21, 64, 24, 6); ctx.fill();
          ctx.fillStyle = '#18181b'; ctx.font = '900 11px monospace'; ctx.fillText(`🌟${starTimer.toFixed(1)}s`, rx + 5, 33);
          rx += 70;
        }
        if (shields > 0) {
          ctx.fillStyle = '#2563eb'; G.roundRect(ctx, rx, 21, 56, 24, 6); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '800 12px monospace'; ctx.fillText(`🛡️×${shields}`, rx + 6, 33);
          rx += 62;
        }
        if (chaosMode) {
          ctx.fillStyle = chaosMode === 'frenzy' ? '#eab308' : '#0284c7';
          G.roundRect(ctx, rx, 21, 68, 24, 6); ctx.fill();
          ctx.fillStyle = '#18181b'; ctx.font = '900 10px monospace';
          ctx.fillText(chaosMode === 'frenzy' ? '🔥2×FRZY' : '⚡TURBO', rx + 5, 33);
          rx += 74;
        } else if (feverLvl >= 1) {
          const fCol = feverLvl >= 3 ? '#f97316' : feverLvl === 2 ? '#a855f7' : '#0284c7';
          const fTxt = feverLvl >= 3 ? '🔥FEVER' : feverLvl === 2 ? '⚡HOT×2' : '✨×1.5';
          ctx.fillStyle = fCol; G.roundRect(ctx, rx, 21, 66, 24, 6); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '900 11px monospace'; ctx.fillText(fTxt, rx + 5, 33);
          rx += 72;
        }
        if (activeItem === 'double') {
          ctx.fillStyle = '#d97706'; G.roundRect(ctx, rx, 21, 48, 24, 6); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '800 12px monospace'; ctx.fillText('⚡2×', rx + 6, 33);
          rx += 54;
        }
        if (extraLeft && rx < W / 2 - 125) {
          ctx.fillStyle = '#facc15'; ctx.font = '800 12px ui-monospace, monospace';
          ctx.fillText(extraLeft, rx + 4, 33);
        }

        // Center Timer Bar + Live Fever Progress Thin Underline
        const bw = 216, bx = W / 2 - bw / 2;
        ctx.fillStyle = 'rgba(255,255,255,0.14)'; G.roundRect(ctx, bx, 21, bw, 15, 7); ctx.fill();
        const frac = Math.max(0, Math.min(1, timeLeft / totalTime));
        ctx.fillStyle = timeLeft < 5 ? '#ef4444' : color;
        G.roundRect(ctx, bx, 21, bw * frac, 15, 7); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 12px ui-monospace, monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${Math.max(0, timeLeft).toFixed(1)}s`, W / 2, 28.5);
        ctx.fillStyle = 'rgba(255,255,255,0.12)'; G.roundRect(ctx, bx, 41, bw, 6, 3); ctx.fill();
        ctx.fillStyle = feverLvl >= 3 ? '#facc15' : feverLvl === 2 ? '#c084fc' : '#38bdf8';
        G.roundRect(ctx, bx, 41, bw * (feverMeter / 100), 6, 3); ctx.fill();

        // Right Score + Beat Badge
        ctx.textAlign = 'right';
        ctx.fillStyle = feverLvl >= 3 ? '#fde047' : '#facc15'; ctx.font = '900 20px ui-monospace, monospace';
        ctx.fillText(`${totalDisplayScore} PTS`, W - 24, 33);

        if (scoreToBeat !== null && scoreToBeat !== undefined && scoreToBeat > 0) {
          const eff = activeItem === 'double' ? totalDisplayScore * 2 : totalDisplayScore;
          const delta = eff - scoreToBeat;
          ctx.fillStyle = delta > 0 ? '#4ade80' : '#94a3b8';
          ctx.font = '800 12px ui-monospace, monospace';
          ctx.fillText(delta > 0 ? `+${delta} AHEAD!` : `BEAT ${scoreToBeat}`, W - 142, 33);
        }
        ctx.restore();
      },
      finishGame: (score, detail) => {
        if (ended) return;
        ended = true;
        orbBtn?.classList.add('hidden');
        powerOrb = null;
        A.finish();
        for (let i = 0; i < 4; i++) {
          particles.burst(180 + i * 180, 260, ['#facc15', '#38bdf8', '#4ade80', '#f472b6'][i], 14, 240);
        }
        finishBannerT = 1.25;
        const totalFinal = Math.max(0, Math.floor(score + feverBonusPts));
        const bonusNote = feverBonusPts >= 8 ? ` · 🔥+${Math.floor(feverBonusPts)} Fever` : '';
        finishPayload = { value: totalFinal, detail: `${detail || ''}${bonusNote}` };
      }
    };

    // Instantiate the chosen mini-game module (40 Games Total: 30 Solo/Turn + 10 Simultaneous 2-8P!)
    let gameCtrl;
    const EX = window.HH.MINIGAMES_EXTRA || {};
    const UL = window.HH.MINIGAMES_ULTRA || {};
    const MG = window.HH.MINIGAMES_MEGA || {};
    const V25 = window.HH.MINIGAMES_V25 || {};
    const V30 = window.HH.MINIGAMES_V30 || {};
    const V40 = window.HH.MINIGAMES_V40 || {};
    switch (game.id) {
      case 'smash':       gameCtrl = createBattleBallSmash(api); break;
      case 'boss':        gameCtrl = createRoboCatBoss(api); break;
      case 'obby':        gameCtrl = createVolcanoObby(api); break;
      case 'wheel':       gameCtrl = createTurboWheelGP(api); break;
      case 'heist':       gameCtrl = createLaserVaultHeist(api); break;
      case 'ufo':         gameCtrl = createAlienSkatepark(api); break;
      case 'pirate':      gameCtrl = EX.createPirateCannonClash(api); break;
      case 'gladiator':   gameCtrl = EX.createGladiatorSwordArena(api); break;
      case 'jetpack':     gameCtrl = EX.createJetpackAsteroidBlitz(api); break;
      case 'dungeon':     gameCtrl = EX.createLavaDungeonPinball(api); break;
      case 'tanks':       gameCtrl = UL.createHamsterTankRoyale(api); break;
      case 'zombies':     gameCtrl = UL.createZombieCheeseSurvival(api); break;
      case 'derby':       gameCtrl = UL.createMonsterTruckDerby(api); break;
      case 'dogfight':    gameCtrl = UL.createSkyJetDogfight(api); break;
      case 'ninjadojo':   gameCtrl = MG.createNinjaRooftop(api); break;
      case 'mechbrawl':   gameCtrl = MG.createMechaKaijuStomp(api); break;
      case 'lavafloor':   gameCtrl = MG.createSkyHexagonRoyale(api); break;
      case 'bomber':      gameCtrl = MG.createMegaBombMaze(api); break;
      case 'cyberdrift':  gameCtrl = MG.createCyberCircuitRace(api); break;
      case 'dragonclimb': gameCtrl = MG.createDragonTowerClimb(api); break;
      case 'surf':        gameCtrl = V25.createTidalSurf(api); break;
      case 'brawler':     gameCtrl = V25.createSkyBrawler(api); break;
      case 'sub':         gameCtrl = V25.createDeepSeaSub(api); break;
      case 'snowboard':   gameCtrl = V25.createAvalancheSnowboard(api); break;
      case 'spaceball':   gameCtrl = V25.createSpaceSoccer(api); break;
      case 'hoverboard':  gameCtrl = V30.createHoverboardCanyon(api); break;
      case 'wrestling':   gameCtrl = V30.createThunderWrestling(api); break;
      case 'glider':      gameCtrl = V30.createVolcanoGlider(api); break;
      case 'paintball':   gameCtrl = V30.createNeonPaintball(api); break;
      case 'treasuresub': gameCtrl = V30.createKrakenHeist(api); break;
      case 'laserfloor':  gameCtrl = V40.createLaserGridArena(api); break;
      case 'hotpotato':   gameCtrl = V40.createBombTagRoyale(api); break;
      case 'kinghill':    gameCtrl = V40.createCrownHillKing(api); break;
      case 'meteors':     gameCtrl = V40.createMeteorDome(api); break;
      case 'goldrush':    gameCtrl = V40.createMinecartGoldRush(api); break;
      case 'dodgeball':   gameCtrl = V40.createDodgeballStadium(api); break;
      case 'iceknock':    gameCtrl = V40.createIcebergKnockout(api); break;
      case 'ghosttag':    gameCtrl = V40.createHauntedLantern(api); break;
      case 'sumotrain':   gameCtrl = V40.createBulletTrainBrawl(api); break;
      case 'stargrab':    gameCtrl = V40.createGalacticStarGrab(api); break;
    }

    let lastTs = performance.now();
    function loop(now) {
      if (paused) {
        rafId = requestAnimationFrame(loop);
        return;
      }
      const rawDt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (shake > 0) shake = Math.max(0, shake - rawDt);

      // Handle 3-2-1-GO countdown
      let playDt = rawDt;
      if (cdTimer > 0) {
        cdTimer -= rawDt;
        const num = Math.ceil(cdTimer / 0.7);
        if (num !== lastCdNum && num >= 1 && num <= 3) {
          lastCdNum = num; A.countdown(false);
        }
        if (cdTimer <= 0) {
          goBannerT = 0.75; A.countdown(true);
          particles.burst(W / 2, H / 2, '#4ade80', 18, 220);
          if (starTimer > 0) A.star();
        }
        playDt = 0; // freeze actors during countdown
      } else if (ended) {
        finishBannerT -= rawDt;
        playDt = rawDt * 0.2; // cinematic slow-motion finish!
        if (finishBannerT <= 0 && finishPayload) {
          const payload = finishPayload;
          finishPayload = null;
          onFinish(payload);
          return;
        }
      } else if (hitstop > 0) {
        hitstop -= rawDt;
        playDt = 0;
      }

      if (goBannerT > 0) goBannerT -= rawDt;
      if (playDt > 0) {
        if (starTimer > 0) starTimer = Math.max(0, starTimer - playDt);

        if (!ended) {
          matchElapsed += playDt;
          // Mid-Match CHAOS EVENT Twist at 12.5s across ALL 40 Mini-Games!
          if (!chaosTriggered && matchElapsed >= 12.5) {
            chaosTriggered = true;
            chaosMode = Math.random() < 0.55 ? 'frenzy' : 'turbo';
            chaosTimer = 7.0;
            A.crown(); shake = Math.max(shake, 0.22);
            particles.ring(W / 2, H / 2, '#facc15', 220, 0.45);
            particles.text(
              W / 2, 115,
              chaosMode === 'frenzy' ? '🔥 CHAOS EVENT: 2× SCORE FRENZY!! 🔥' : '⚡ CHAOS EVENT: HYPER TURBO SPEED!! ⚡',
              '#facc15', 22
            );
          }
          if (chaosTimer > 0) {
            chaosTimer -= playDt;
            if (chaosTimer <= 0) chaosMode = '';
          }

          // Fever Streak & Golden Bonus Orbs (for Solo/Turn arenas)
          if (!game.simultaneous) {
            feverMeter = Math.max(0, feverMeter - playDt * (feverLvl >= 3 ? 8.5 : 5.5));
            const nextLvl = feverMeter >= 82 ? 3 : feverMeter >= 52 ? 2 : feverMeter >= 26 ? 1 : 0;
            if (nextLvl > feverLvl && nextLvl === 3 && feverAnnounced < 3) {
              feverAnnounced = 3;
              A.perfect();
              particles.text(W / 2, 118, '🔥 FEVER MODE ACTIVATED!! 🔥', '#facc15', 22);
            }
            if (nextLvl < 2) feverAnnounced = 0;
            feverLvl = nextLvl;

            if (!powerOrb) {
              orbSpawnCd -= playDt;
              if (orbSpawnCd <= 0) {
                orbSpawnCd = 6.2 + Math.random() * 2.2;
                const kinds = [
                  { kind: 'gems',   icon: '💎', label: '+45',    col: '#4ade80' },
                  { kind: 'star',   icon: '🌟', label: 'STAR',   col: '#facc15' },
                  { kind: 'shield', icon: '🛡️', label: 'SHIELD', col: '#38bdf8' },
                  { kind: 'fever',  icon: '🔥', label: 'FEVER',  col: '#f97316' }
                ];
                const pick = kinds[Math.floor(Math.random() * kinds.length)];
                powerOrb = {
                  ...pick,
                  x: 130 + Math.random() * (W - 260),
                  y: 120 + Math.random() * (H - 210),
                  life: 5.2, maxLife: 5.2
                };
                orbBtn?.classList.remove('hidden');
              }
            } else {
              powerOrb.life -= playDt;
              if (powerOrb.life <= 0) {
                powerOrb = null;
                orbBtn?.classList.add('hidden');
              }
            }
          }
        }

        gameCtrl.update(playDt, now);
        particles.update(playDt);
      }

      // Render frame with screen shake + universal Fever/Chaos/Spotlight FX + Live Golden Orb!
      ctx.save();
      if (shake > 0) ctx.translate((Math.random() - 0.5) * shake * 32, (Math.random() - 0.5) * shake * 26);
      gameCtrl.draw(now);
      if (window.HH.DECOR && window.HH.DECOR.drawArcadeUpgradeFX) {
        window.HH.DECOR.drawArcadeUpgradeFX(ctx, W, H, now / 1000, feverLvl, chaosMode);
      }
      if (powerOrb) {
        const t = now / 1000;
        const bob = Math.sin(t * 7) * 5;
        const ox = powerOrb.x, oy = powerOrb.y + bob;
        ctx.save();
        ctx.strokeStyle = powerOrb.col; ctx.lineWidth = 3.5;
        ctx.globalAlpha = 0.55 + Math.sin(t * 11) * 0.35;
        ctx.beginPath(); ctx.arc(ox, oy, 29 + Math.sin(t * 9) * 3, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(15,23,42,0.88)';
        ctx.beginPath(); ctx.arc(ox, oy, 23, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(powerOrb.icon, ox, oy - 1);
        ctx.fillStyle = '#facc15'; ctx.font = '900 9px monospace';
        ctx.fillText(`CLICK / F · ${powerOrb.label}`, ox, oy + 32);
        ctx.restore();
      }
      particles.draw(ctx);
      ctx.restore();

      // Countdown / GO / FINISH Arcade Overlays
      if (cdTimer > 0) {
        const num = Math.max(1, Math.ceil(cdTimer / 0.7));
        const pulse = 1 + ((cdTimer % 0.7) / 0.7) * 0.16;
        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.fillRect(0, 0, W, H);
        ctx.translate(W / 2, H / 2); ctx.scale(pulse, pulse);
        ctx.font = '900 96px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 10; ctx.strokeStyle = '#09090b'; ctx.strokeText(String(num), 0, 0);
        ctx.fillStyle = '#facc15'; ctx.fillText(String(num), 0, 0);
        ctx.restore();
        ctx.save();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = '900 18px -apple-system, sans-serif'; ctx.fillStyle = '#ffffff';
        ctx.lineWidth = 4; ctx.strokeStyle = '#09090b'; ctx.strokeText(game.name.toUpperCase(), W / 2, H / 2 + 66);
        ctx.fillText(game.name.toUpperCase(), W / 2, H / 2 + 66);
        const hintTxt = game.simultaneous
          ? `⚡ ALL ${state.playerCount} PLAYERS LIVE AT ONCE! · P1: WASD · P2: ARROWS · P3: IJKL · P4: TFGH`
          : '🔥 SCORE FAST FOR FEVER MODE · MID-MATCH CHAOS EVENTS · CLICK / [F] FOR BONUS ORBS!';
        ctx.font = '800 11.5px ui-monospace, monospace';
        const hw = Math.min(W - 40, ctx.measureText(hintTxt).width + 28);
        ctx.fillStyle = 'rgba(9,13,28,0.92)';
        G.roundRect(ctx, W / 2 - hw / 2, H / 2 + 83, hw, 26, 9); ctx.fill();
        ctx.strokeStyle = 'rgba(56,189,248,0.55)'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#7dd3fc';
        ctx.fillText(hintTxt, W / 2, H / 2 + 96);
        ctx.restore();
      } else if (goBannerT > 0) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, goBannerT * 2);
        ctx.font = '900 84px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 9; ctx.strokeStyle = '#09090b'; ctx.strokeText('GO!!', W / 2, H / 2);
        ctx.fillStyle = '#4ade80'; ctx.fillText('GO!!', W / 2, H / 2);
        ctx.restore();
      } else if (ended) {
        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, 0, W, H);
        ctx.font = '900 76px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 9; ctx.strokeStyle = '#09090b'; ctx.strokeText('FINISH!!', W / 2, H / 2);
        ctx.fillStyle = '#facc15'; ctx.fillText('FINISH!!', W / 2, H / 2);
        ctx.restore();
      }

      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);
  }

  // ===========================================================================
  // GAME 1: BATTLE BALL SMASH ARENA (Real-Time Physics Sumo + TNT + KOs!)
  // ===========================================================================
  function createBattleBallSmash(g) {
    const DURATION = 24.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const cx = g.W / 2, cy = g.H / 2 + 16;
    let timeLeft = DURATION, score = 0, kos = 0, crowns = 0;
    let arenaR = 215;

    // Player ball + AI rival balls
    const me = {
      x: cx - 105, y: cy, vx: 0, vy: 0, r: 27, spin: 0,
      boostCd: 0, boostT: 0, respawnT: 0, lastHitBy: -1, invuln: 0
    };
    const bots = g.rivals.map((rv, i) => {
      const a = ((i + 1) / (g.rivals.length + 1)) * Math.PI * 2;
      return {
        idx: rv.idx, player: rv.player,
        x: cx + Math.cos(a) * 110, y: cy + Math.sin(a) * 95,
        vx: 0, vy: 0, r: 27, spin: 0, boostCd: 1 + i * 0.6, boostT: 0,
        respawnT: 0, lastHitByMe: 0, aiTimer: 0
      };
    });
    // Guarantee at least 2 opponents even in 2P so the sumo arena is wild!
    if (bots.length < 2) {
      bots.push({
        idx: 4, player: { name: 'ArenaBot', classIdx: 6, furIdx: 4, gearIdx: 1 },
        x: cx + 100, y: cy + 60, vx: 0, vy: 0, r: 27, spin: 0, boostCd: 1.5, boostT: 0, respawnT: 0, lastHitByMe: 0
      });
    }

    let tnts = [{ x: cx, y: cy - 75 }, { x: cx, y: cy + 75 }];
    let loot = [{ x: cx + 120, y: cy, kind: 'crown' }, { x: cx - 40, y: cy - 95, kind: 'heavy' }];
    const bumpers = [
      { x: cx - 78, y: cy - 68, r: 16, glow: 0 },
      { x: cx + 78, y: cy - 68, r: 16, glow: 0 },
      { x: cx - 78, y: cy + 68, r: 16, glow: 0 },
      { x: cx + 78, y: cy + 68, r: 16, glow: 0 }
    ];
    const launchPads = [
      { x: cx - 128, y: cy, dx: 1, dy: 0, cd: 0 },
      { x: cx + 128, y: cy, dx: -1, dy: 0, cd: 0 }
    ];
    const reactor = { x: cx, y: cy, r: 22, cd: 0, pulse: 0 };
    let heavyT = 0;
    let tntCd = 3.2, lootCd = 1.9;

    g.btnHost.innerHTML = `<button id="sm-boost" type="button" class="act-btn h-8 px-3 rounded-lg bg-[#f05228] text-white font-black cursor-pointer">BOOST RAM (Space)</button>`;
    const boostBtn = document.getElementById('sm-boost');

    function triggerBoost() {
      if (me.respawnT > 0 || me.boostCd > 0) return;
      me.boostCd = 1.55 * g.cdMult;
      me.boostT = 0.3;
      let dx = 0, dy = 0;
      if (g.keys.KeyA || g.keys.ArrowLeft) dx -= 1;
      if (g.keys.KeyD || g.keys.ArrowRight) dx += 1;
      if (g.keys.KeyW || g.keys.ArrowUp) dy -= 1;
      if (g.keys.KeyS || g.keys.ArrowDown) dy += 1;
      if (dx === 0 && dy === 0) { dx = g.pointer.x - me.x; dy = g.pointer.y - me.y; }
      const len = Math.hypot(dx, dy) || 1;
      me.vx = (dx / len) * (heavyT > 0 ? 640 : 560) * g.moveMult;
      me.vy = (dy / len) * (heavyT > 0 ? 640 : 560) * g.moveMult;
      A.dash();
      g.particles.burst(me.x, me.y, heavyT > 0 ? '#facc15' : g.color, 14, 170);
    }
    boostBtn.addEventListener('pointerdown', e => { e.preventDefault(); triggerBoost(); });

    function explodeTnt(tx, ty) {
      A.boom(); g.shake(0.32); g.hitstop(0.05);
      g.particles.burst(tx, ty, '#f97316', 28, 320, 6, 0.55);
      g.particles.ring(tx, ty, '#fde047', 130, 0.45);
      const blast = (b, isMe) => {
        if (b.respawnT > 0) return;
        const dx = b.x - tx, dy = b.y - ty, d = Math.hypot(dx, dy) || 1;
        if (d < 160) {
          const f = (1 - d / 160) * 560 * (isMe ? (heavyT > 0 ? 0.35 : g.dmgMult) : 1.2);
          b.vx += (dx / d) * f; b.vy += (dy / d) * f;
          if (!isMe) b.lastHitByMe = 3.5;
        }
      };
      blast(me, true);
      bots.forEach(b => blast(b, false));
    }

    function collideBalls(a, b, aIsMe, bIsMe) {
      if (a.respawnT > 0 || b.respawnT > 0) return;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      const ra = aIsMe && heavyT > 0 ? a.r * 1.32 : a.r;
      const rb = bIsMe && heavyT > 0 ? b.r * 1.32 : b.r;
      const minD = ra + rb;
      if (d > 0 && d < minD) {
        const nx = dx / d, ny = dy / d, ov = minD - d;
        a.x -= nx * ov * 0.5; a.y -= ny * ov * 0.5;
        b.x += nx * ov * 0.5; b.y += ny * ov * 0.5;
        const rvx = b.vx - a.vx, rvy = b.vy - a.vy;
        const vn = rvx * nx + rvy * ny;
        if (vn < 0) {
          const boostA = (a.boostT > 0 ? 1.75 : 1.05) * (aIsMe && heavyT > 0 ? 1.45 : 1);
          const boostB = (b.boostT > 0 ? 1.75 : 1.05) * (bIsMe && heavyT > 0 ? 1.45 : 1);
          const tankBonus = (aIsMe && g.cls === 'tank') ? 1.25 : 1;
          const imp = -vn * 1.12;
          a.vx -= nx * imp * boostB * (aIsMe ? (heavyT > 0 ? 0.45 : g.dmgMult) : 1);
          a.vy -= ny * imp * boostB * (aIsMe ? (heavyT > 0 ? 0.45 : g.dmgMult) : 1);
          b.vx += nx * imp * boostA * tankBonus;
          b.vy += ny * imp * boostA * tankBonus;
          if (aIsMe) b.lastHitByMe = 3.5;
          if (bIsMe) a.lastHitByMe = 3.5;
          A.crash(); g.shake(0.14);
          g.particles.burst((a.x + b.x) / 2, (a.y + b.y) / 2, '#facc15', 10, 180);
          if ((aIsMe && (a.boostT > 0 || heavyT > 0)) || (bIsMe && (b.boostT > 0 || heavyT > 0))) {
            score += 15; g.hitstop(0.035);
            g.particles.text((a.x + b.x) / 2, (a.y + b.y) / 2 - 20, heavyT > 0 ? 'MEGA SLAM +15!' : 'SLAM +15!', '#facc15', 16);
          }
        }
      }
    }

    return {
      update(dt) {
        timeLeft -= dt;
        arenaR = Math.max(132, 215 - ((DURATION - timeLeft) / DURATION) * 78);
        score += dt * 4;
        if (heavyT > 0) heavyT -= dt;
        bumpers.forEach(bp => {
          if (bp.glow > 0) bp.glow = Math.max(0, bp.glow - dt * 4);
          const hitBumper = (ball, isMe) => {
            if (ball.respawnT > 0) return;
            const d = Math.hypot(ball.x - bp.x, ball.y - bp.y);
            if (d < bp.r + ball.r) {
              const nx = (ball.x - bp.x) / (d || 1), ny = (ball.y - bp.y) / (d || 1);
              ball.x = bp.x + nx * (bp.r + ball.r + 2); ball.y = bp.y + ny * (bp.r + ball.r + 2);
              ball.vx = nx * 420; ball.vy = ny * 420;
              bp.glow = 1; A.bumper(2);
              if (isMe) { score += 8; g.particles.text(bp.x, bp.y - 20, 'BOUNCE +8!', '#38bdf8', 13); }
            }
          };
          if (Math.hypot(bp.x - cx, bp.y - cy) < arenaR - 18) {
            hitBumper(me, true);
            bots.forEach(b => hitBumper(b, false));
          }
        });

        if (g.keys.Space) triggerBoost();
        if (me.boostCd > 0) me.boostCd -= dt;
        if (me.boostT > 0) me.boostT -= dt;
        if (me.invuln > 0) me.invuln -= dt;
        boostBtn.style.opacity = me.boostCd <= 0 ? '1' : '0.45';

        // Player steering
        if (me.respawnT > 0) {
          me.respawnT -= dt;
          if (me.respawnT <= 0) { me.x = cx; me.y = cy; me.vx = 0; me.vy = 0; me.invuln = 1.2; }
        } else {
          let ax = 0, ay = 0;
          if (g.keys.KeyA || g.keys.ArrowLeft) ax -= 1;
          if (g.keys.KeyD || g.keys.ArrowRight) ax += 1;
          if (g.keys.KeyW || g.keys.ArrowUp) ay -= 1;
          if (g.keys.KeyS || g.keys.ArrowDown) ay += 1;
          if (ax === 0 && ay === 0 && g.pointer.down) {
            const dx = g.pointer.x - me.x, dy = g.pointer.y - me.y, d = Math.hypot(dx, dy);
            if (d > 14) { ax = dx / d; ay = dy / d; }
          }
          const l = Math.hypot(ax, ay);
          if (l > 0) { me.vx += (ax / l) * 760 * g.moveMult * dt; me.vy += (ay / l) * 760 * g.moveMult * dt; }
          me.vx *= Math.pow(0.22, dt); me.vy *= Math.pow(0.22, dt);
          me.x += me.vx * dt; me.y += me.vy * dt;
          me.spin += Math.hypot(me.vx, me.vy) * dt * 0.04;

          if (Math.hypot(me.x - cx, me.y - cy) > arenaR + 8) {
            if (me.invuln <= 0 && g.tryShield(me.x, me.y)) {
              const a = Math.atan2(cy - me.y, cx - me.x);
              me.vx = Math.cos(a) * 380; me.vy = Math.sin(a) * 380;
              me.x = cx - Math.cos(a) * (arenaR - 14); me.y = cy - Math.sin(a) * (arenaR - 14);
            } else {
              A.ko(); g.shake(0.3);
              me.respawnT = 1.6; score = Math.max(0, score - Math.round(25 * g.dmgMult));
              g.particles.burst(me.x, me.y, '#ef4444', 20, 220);
              g.particles.text(me.x, me.y - 16, 'RING OUT! -25', '#ef4444', 18);
            }
          }
        }

        // Rival AI balls!
        bots.forEach(b => {
          if (b.lastHitByMe > 0) b.lastHitByMe -= dt;
          if (b.boostCd > 0) b.boostCd -= dt;
          if (b.boostT > 0) b.boostT -= dt;
          if (b.respawnT > 0) {
            b.respawnT -= dt;
            if (b.respawnT <= 0) {
              const a = Math.random() * Math.PI * 2;
              b.x = cx + Math.cos(a) * 50; b.y = cy + Math.sin(a) * 50; b.vx = 0; b.vy = 0;
            }
            return;
          }
          const distC = Math.hypot(b.x - cx, b.y - cy);
          let tx = me.respawnT <= 0 ? me.x : cx, ty = me.respawnT <= 0 ? me.y : cy;
          if (distC > arenaR * 0.68) { tx = cx; ty = cy; }
          const dx = tx - b.x, dy = ty - b.y, d = Math.hypot(dx, dy) || 1;
          b.vx += (dx / d) * 540 * dt; b.vy += (dy / d) * 540 * dt;
          if (b.boostCd <= 0 && d < 160 && distC < arenaR * 0.7) {
            b.boostCd = 2.8 + Math.random(); b.boostT = 0.24;
            b.vx = (dx / d) * 430; b.vy = (dy / d) * 430;
          }
          b.vx *= Math.pow(0.24, dt); b.vy *= Math.pow(0.24, dt);
          b.x += b.vx * dt; b.y += b.vy * dt; b.spin += Math.hypot(b.vx, b.vy) * dt * 0.04;

          if (Math.hypot(b.x - cx, b.y - cy) > arenaR + 8) {
            A.ko(); g.shake(0.26); b.respawnT = 2.0;
            g.particles.burst(b.x, b.y, '#facc15', 22, 240);
            if (b.lastHitByMe > 0) {
              kos++; score += 60; g.hitstop(0.05);
              g.particles.text(b.x, b.y - 20, `KO ${b.player.name}! +60`, '#4ade80', 20);
            } else {
              g.particles.text(b.x, b.y - 20, `${b.player.name} FELL!`, '#94a3b8', 15);
            }
          }
        });

        // Ball-to-ball physics!
        bots.forEach(b => collideBalls(me, b, true, false));
        for (let i = 0; i < bots.length; i++) for (let j = i + 1; j < bots.length; j++) collideBalls(bots[i], bots[j], false, false);

        // TNT barrels & Crown Loot
        tntCd -= dt;
        if (tntCd <= 0 && tnts.length < 3) {
          const a = Math.random() * 6.28, r = 35 + Math.random() * (arenaR - 60);
          tnts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }); tntCd = 3.8;
        }
        tnts = tnts.filter(t => {
          const hitMe = me.respawnT <= 0 && Math.hypot(me.x - t.x, me.y - t.y) < 42;
          const hitBot = bots.some(b => b.respawnT <= 0 && Math.hypot(b.x - t.x, b.y - t.y) < 42);
          if (hitMe || hitBot) { explodeTnt(t.x, t.y); return false; }
          return Math.hypot(t.x - cx, t.y - cy) < arenaR - 12;
        });

        lootCd -= dt;
        if (lootCd <= 0 && loot.length < 3) {
          const a = Math.random() * 6.28, r = 45 + Math.random() * (arenaR - 65);
          loot.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, kind: Math.random() < 0.32 ? 'heavy' : 'crown' }); lootCd = 2.4;
        }
        loot = loot.filter(l => {
          if (g.magnetOn && me.respawnT <= 0 && Math.hypot(l.x - me.x, l.y - me.y) < 130) {
            l.x += (me.x - l.x) * dt * 6; l.y += (me.y - l.y) * dt * 6;
          }
          if (me.respawnT <= 0 && Math.hypot(me.x - l.x, me.y - l.y) < 38) {
            if (l.kind === 'heavy') {
              heavyT = 6.0; score += 30; A.star();
              g.particles.ring(me.x, me.y, '#facc15', 85, 0.4);
              g.particles.text(l.x, l.y - 18, '⚡ MEGA HEAVY BALL!!', '#facc15', 18);
            } else {
              crowns++; const pts = Math.round(25 * g.goldMult); score += pts; A.coin();
              g.particles.burst(l.x, l.y, '#facc15', 14, 160);
              g.particles.text(l.x, l.y - 16, `+${pts} CROWN!`, '#facc15', 16);
            }
            return false;
          }
          return Math.hypot(l.x - cx, l.y - cy) < arenaR - 10;
        });

        launchPads.forEach(lp => {
          if (lp.cd > 0) lp.cd -= dt;
          if (me.respawnT <= 0 && lp.cd <= 0 && Math.hypot(me.x - lp.x, me.y - lp.y) < 34) {
            lp.cd = 1.4;
            me.vx = lp.dx * 610 * g.moveMult; me.vy += (Math.random() - 0.5) * 90;
            me.boostT = 0.25; score += 15; A.dash();
            g.particles.burst(lp.x, lp.y, '#22c55e', 12, 180);
            g.particles.text(lp.x, lp.y - 22, '🚀 LAUNCH PAD +15!', '#4ade80', 14);
          }
        });
        if (reactor.cd > 0) reactor.cd -= dt;
        if (reactor.pulse > 0) reactor.pulse -= dt;
        if (me.respawnT <= 0 && reactor.cd <= 0 && Math.hypot(me.x - reactor.x, me.y - reactor.y) < reactor.r + me.r) {
          reactor.cd = 5.0; reactor.pulse = 0.55;
          const pts = Math.round(40 * g.goldMult); score += pts;
          A.boom(); g.shake(0.28); g.hitstop(0.04);
          g.particles.ring(reactor.x, reactor.y, '#38bdf8', 215, 0.45);
          g.particles.text(reactor.x, reactor.y - 30, `⚡ REACTOR SHOCKWAVE +${pts}!!`, '#38bdf8', 19);
          bots.forEach(b => {
            if (b.respawnT > 0) return;
            const dx = b.x - reactor.x, dy = b.y - reactor.y, d = Math.hypot(dx, dy) || 1;
            if (d < 220) { b.vx += (dx / d) * 600; b.vy += (dy / d) * 600; b.lastHitByMe = 4.0; }
          });
        }
        if (timeLeft <= 0) g.finishGame(score, `${kos} KOs · ${crowns} crowns`);
      },
      draw(now) {
        const ctx = g.ctx;
        const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, 560);
        bg.addColorStop(0, '#161b2e'); bg.addColorStop(1, '#06080f');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);
        window.HH.DECOR?.draw(ctx, 'smash', g.W, g.H, now / 1000);

        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        for (let i = 0; i < 28; i++) ctx.fillRect((i * 97) % g.W, (i * 59) % g.H, 2, 2);

        ctx.strokeStyle = 'rgba(239,68,68,0.25)'; ctx.lineWidth = 4; ctx.setLineDash([12, 10]);
        ctx.beginPath(); ctx.arc(cx, cy, arenaR + 18, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);

        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = arenaR < 165 ? '#ef4444' : '#38bdf8'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(cx, cy, arenaR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, arenaR * 0.55, 0, Math.PI * 2); ctx.stroke();

        // Boost Launch Pads + Center Shockwave Reactor Pillar
        launchPads.forEach(lp => {
          if (Math.hypot(lp.x - cx, lp.y - cy) >= arenaR - 18) return;
          ctx.save(); ctx.translate(lp.x, lp.y);
          ctx.fillStyle = lp.cd > 0 ? '#1e293b' : '#16a34a';
          ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2.5;
          G.roundRect(ctx, -22, -16, 44, 32, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ffffff'; ctx.font = '900 13px monospace'; ctx.textAlign = 'center';
          ctx.fillText(lp.dx > 0 ? '>>>' : '<<<', 0, 5);
          ctx.restore();
        });
        ctx.save();
        ctx.fillStyle = reactor.cd <= 0 ? '#0284c7' : '#334155';
        ctx.strokeStyle = reactor.cd <= 0 ? '#38bdf8' : '#64748b'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(reactor.x, reactor.y, reactor.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = reactor.cd <= 0 ? '#facc15' : '#94a3b8'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center';
        ctx.fillText(reactor.cd <= 0 ? '⚡CORE' : Math.ceil(reactor.cd) + 's', reactor.x, reactor.y + 4);
        ctx.restore();

        // Bouncy Neon Pinball Bumpers
        bumpers.forEach(bp => {
          if (Math.hypot(bp.x - cx, bp.y - cy) >= arenaR - 18) return;
          ctx.fillStyle = bp.glow > 0.1 ? '#ffffff' : '#0ea5e9';
          ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(bp.x, bp.y, bp.r * (1 + bp.glow * 0.25), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });

        tnts.forEach(t => {
          ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.5;
          G.roundRect(ctx, t.x - 16, t.y - 16, 32, 32, 6); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fef08a'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('TNT', t.x, t.y + 1);
        });

        loot.forEach(l => {
          if (l.kind === 'heavy') {
            ctx.fillStyle = '#a855f7'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(l.x, l.y + Math.sin(now / 150) * 4, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fff'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center'; ctx.fillText('BIG', l.x, l.y + 4);
          } else {
            G.drawCrownIcon(ctx, l.x, l.y + Math.sin(now / 180 + l.x) * 4, 1.05);
          }
        });

        bots.forEach(b => {
          if (b.respawnT > 0) return;
          G.drawFighter(ctx, b.x, b.y, b.player, b.idx, {
            scale: 0.88, inBall: true, tilt: b.spin, expression: b.boostT > 0 ? 'excited' : 'happy', nameTag: b.player.name
          });
        });

        if (me.respawnT <= 0) {
          G.drawFighter(ctx, me.x, me.y, g.player, g.playerIdx, {
            scale: heavyT > 0 ? 1.24 : 0.92, inBall: true, tilt: me.spin,
            expression: me.boostT > 0 || heavyT > 0 ? 'excited' : 'happy',
            shieldCount: g.getShields(), magnetOn: g.magnetOn,
            alpha: me.invuln > 0 && Math.floor(now / 70) % 2 ? 0.5 : 1,
            nameTag: heavyT > 0 ? `MEGA ${heavyT.toFixed(1)}s` : 'YOU'
          });
        }

        g.drawHud(score, timeLeft, DURATION, heavyT > 0 ? `🔥 MEGA BALL ${heavyT.toFixed(1)}s · KOs ${kos}` : `KOs: ${kos}`);
      }
    };
  }

  // ===========================================================================
  // GAME 2: ROBO-CAT MECH RAID (25s Move, Aim & Shoot Plasma Blasters vs Boss!)
  // ===========================================================================
  function createRoboCatBoss(g) {
    const DURATION = 25.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const cx = g.W / 2, cy = g.H / 2 + 18;
    let timeLeft = DURATION, score = 0, phase = 1, bossHp = 18, bossMaxHp = 18, breaks = 0, dronesDown = 0;
    let px = 150, py = 360, facing = 1, invuln = 0, dashCd = 0, fireCd = 0, spreadT = 0;
    let laserAngle = 0, orbCd = 0.7, droneCd = 2.4, dropCd = 3.2;
    let bullets = [], orbs = [], drones = [], drops = [];
    const bunkers = [
      { x: 235, y: 215, w: 30, h: 120 },
      { x: 635, y: 215, w: 30, h: 120 }
    ];
    const turrets = [
      { x: 112, y: 155, activeT: 0, fireCd: 0 },
      { x: 788, y: 405, activeT: 0, fireCd: 0 }
    ];

    g.btnHost.innerHTML = `<button id="bs-roll" type="button" class="act-btn h-8 px-3 rounded-lg bg-[#0fa39f] text-white font-black cursor-pointer">DODGE ROLL (Space)</button>`;
    const rollBtn = document.getElementById('bs-roll');

    function dodgeRoll() {
      if (dashCd > 0) return;
      dashCd = 1.45 * g.cdMult; invuln = Math.max(invuln, 0.52);
      let dx = 0, dy = 0;
      if (g.keys.KeyA || g.keys.ArrowLeft) dx -= 1; if (g.keys.KeyD || g.keys.ArrowRight) dx += 1;
      if (g.keys.KeyW || g.keys.ArrowUp) dy -= 1; if (g.keys.KeyS || g.keys.ArrowDown) dy += 1;
      if (dx === 0 && dy === 0) dx = facing;
      const l = Math.hypot(dx, dy) || 1;
      px = Math.max(40, Math.min(g.W - 40, px + (dx / l) * 95));
      py = Math.max(76, Math.min(g.H - 36, py + (dy / l) * 95));
      A.dash(); g.particles.burst(px, py, '#38bdf8', 12, 160);
    }
    rollBtn.addEventListener('pointerdown', e => { e.preventDefault(); dodgeRoll(); });

    return {
      update(dt) {
        timeLeft -= dt; score += dt * 4;
        if (invuln > 0) invuln -= dt; if (dashCd > 0) dashCd -= dt;
        if (fireCd > 0) fireCd -= dt; if (spreadT > 0) spreadT -= dt;
        rollBtn.style.opacity = dashCd <= 0 ? '1' : '0.45';
        if (g.keys.Space) dodgeRoll();

        // 360 Movement
        let vx = 0, vy = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) vx -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) vx += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) vy -= 1;
        if (g.keys.KeyS || g.keys.ArrowDown) vy += 1;
        if (vx === 0 && vy === 0 && g.pointer.down) {
          const dx = g.pointer.x - px, dy = g.pointer.y - py, d = Math.hypot(dx, dy);
          if (d > 20) { vx = dx / d; vy = dy / d; }
        }
        const vl = Math.hypot(vx, vy);
        if (vl > 0) {
          px = Math.max(38, Math.min(g.W - 38, px + (vx / vl) * 285 * g.moveMult * dt));
          py = Math.max(76, Math.min(g.H - 34, py + (vy / vl) * 285 * g.moveMult * dt));
          if (Math.abs(vx) > 0.1) facing = vx > 0 ? 1 : -1;
        }

        // Auto-Fire Plasma Blasters toward nearest Drone or Boss (or cursor when aiming!)
        if (fireCd <= 0) {
          fireCd = spreadT > 0 ? 0.17 : 0.24;
          let tx = cx, ty = cy;
          if (drones.length > 0) {
            let best = drones[0], bd = Math.hypot(best.x - px, best.y - py);
            drones.forEach(d => { const dd = Math.hypot(d.x - px, d.y - py); if (dd < bd) { best = d; bd = dd; } });
            if (bd < 260) { tx = best.x; ty = best.y; }
          }
          const baseA = Math.atan2(ty - py, tx - px);
          const shots = spreadT > 0 ? [-0.28, -0.14, 0, 0.14, 0.28] : [0];
          shots.forEach(off => {
            bullets.push({ x: px, y: py, vx: Math.cos(baseA + off) * 590, vy: Math.sin(baseA + off) * 590 });
          });
          A.shoot();
        }

        laserAngle += dt * (0.95 + phase * 0.24);

        // Boss Fireballs & Homing Yarn Missiles (in Phase 2+!)
        orbCd -= dt;
        if (orbCd <= 0) {
          const base = Math.atan2(py - cy, px - cx);
          const cnt = phase >= 3 ? 3 : phase === 2 ? 2 : 1;
          for (let i = 0; i < cnt; i++) {
            const ang = base + (i - (cnt - 1) / 2) * 0.34;
            orbs.push({
              x: cx + Math.cos(ang) * 44, y: cy + Math.sin(ang) * 44,
              vx: Math.cos(ang) * (205 + phase * 25), vy: Math.sin(ang) * (205 + phase * 25),
              homing: phase >= 2 && i === 0
            });
          }
          orbCd = Math.max(0.56, 1.02 - phase * 0.12);
        }

        // Mini Hover-Drones
        droneCd -= dt;
        if (droneCd <= 0 && drones.length < 4) {
          const side = Math.random() < 0.5 ? 24 : g.W - 24;
          drones.push({ x: side, y: 95 + Math.random() * (g.H - 140), hp: 2 });
          droneCd = 2.6;
        }

        // Powerup Drops (Spread Shot & Gold Core)
        dropCd -= dt;
        if (dropCd <= 0 && drops.length < 3) {
          let x = 90 + Math.random() * (g.W - 180), y = 95 + Math.random() * (g.H - 145);
          if (Math.hypot(x - cx, y - cy) < 110) x = px < cx ? g.W - 120 : 120;
          drops.push({ x, y, kind: Math.random() < 0.45 ? 'spread' : 'gold' });
          dropCd = 3.2;
        }

        const hurt = () => {
          if (invuln > 0) return;
          invuln = 0.95; g.shake(0.24);
          if (!g.tryShield(px, py)) {
            const pen = Math.round(20 * g.dmgMult); score = Math.max(0, score - pen); A.bonk();
            g.particles.burst(px, py, '#ef4444', 16, 180);
            g.particles.text(px, py - 24, `HIT! -${pen}`, '#ef4444', 17);
          }
        };

        if (Math.hypot(px - cx, py - cy) < 62) hurt();

        // Twin Laser Sweep collision
        const cyc = (DURATION - timeLeft) % 4.8;
        if (cyc > 2.3 && cyc < 3.9) {
          const beams = phase >= 2 ? 2 : 1;
          for (let b = 0; b < beams; b++) {
            const a = laserAngle + b * Math.PI, dx = px - cx, dy = py - cy;
            const proj = dx * Math.cos(a) + dy * Math.sin(a), perp = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a));
            if (proj > 44 && perp < 20) hurt();
          }
        }

        // Update bullets
        bullets = bullets.filter(b => {
          b.x += b.vx * dt; b.y += b.vy * dt;
          // Hit Boss
          if (Math.hypot(b.x - cx, b.y - cy) < 46) {
            bossHp--; score += 6;
            g.particles.burst(b.x, b.y, '#4ade80', 5, 130, 3, 0.25);
            if (bossHp <= 0) {
              breaks++; phase++; bossMaxHp = 18 + phase * 5; bossHp = bossMaxHp;
              const bp = Math.round(100 * g.goldMult); score += bp;
              A.boom(); g.shake(0.4); g.hitstop(0.06);
              g.particles.burst(cx, cy, '#facc15', 34, 300, 6, 0.7);
              g.particles.ring(cx, cy, '#4ade80', 140, 0.5);
              g.particles.text(cx, cy - 48, `PHASE ${phase - 1} SHATTERED! +${bp}`, '#facc15', 22);
            }
            return false;
          }
          // Hit Drones
          for (let i = drones.length - 1; i >= 0; i--) {
            const d = drones[i];
            if (Math.hypot(b.x - d.x, b.y - d.y) < 22) {
              d.hp--;
              g.particles.burst(b.x, b.y, '#38bdf8', 6, 120, 3, 0.25);
              if (d.hp <= 0) {
                dronesDown++; score += 22; A.boom();
                g.particles.burst(d.x, d.y, '#f97316', 16, 190);
                g.particles.text(d.x, d.y - 14, '+22 DRONE!', '#4ade80', 15);
                drones.splice(i, 1);
              }
              return false;
            }
          }
          return b.x > 0 && b.x < g.W && b.y > 0 && b.y < g.H;
        });

        orbs = orbs.filter(o => {
          o.x += o.vx * dt; o.y += o.vy * dt;
          if (Math.hypot(o.x - px, o.y - py) < 24) { hurt(); return false; }
          return o.x > -20 && o.x < g.W + 20 && o.y > -20 && o.y < g.H + 20;
        });

        drones.forEach(d => {
          const ang = Math.atan2(py - d.y, px - d.x);
          d.x += Math.cos(ang) * 92 * dt; d.y += Math.sin(ang) * 92 * dt;
          if (Math.hypot(d.x - px, d.y - py) < 28) hurt();
        });

        drops = drops.filter(dr => {
          if (g.magnetOn && Math.hypot(dr.x - px, dr.y - py) < 140) { dr.x += (px - dr.x) * dt * 6; dr.y += (py - dr.y) * dt * 6; }
          if (Math.hypot(dr.x - px, dr.y - py) < 32) {
            if (dr.kind === 'spread') {
              spreadT = 5.0; A.perfect();
              g.particles.text(dr.x, dr.y - 16, 'TRIPLE SHOT!!', '#38bdf8', 18);
            } else {
              const pts = Math.round(35 * g.goldMult); score += pts; A.coin();
              g.particles.text(dr.x, dr.y - 16, `+${pts} CORE!`, '#facc15', 17);
            }
            return false;
          }
          return true;
        });

        orbs = orbs.filter(o => !bunkers.some(bk => o.x > bk.x - 8 && o.x < bk.x + bk.w + 8 && o.y > bk.y - 8 && o.y < bk.y + bk.h + 8));
        turrets.forEach(tu => {
          if (tu.activeT > 0) {
            tu.activeT -= dt; tu.fireCd -= dt;
            if (tu.fireCd <= 0) {
              tu.fireCd = 0.32;
              const a = Math.atan2(cy - tu.y, cx - tu.x);
              bullets.push({ x: tu.x, y: tu.y, vx: Math.cos(a) * 620, vy: Math.sin(a) * 620 });
              A.turret();
            }
          } else if (Math.hypot(px - tu.x, py - tu.y) < 34) {
            tu.activeT = 6.5; tu.fireCd = 0.1;
            score += Math.round(25 * g.goldMult); A.levelup();
            g.particles.ring(tu.x, tu.y, '#4ade80', 75, 0.4);
            g.particles.text(tu.x, tu.y - 24, '🔫 TURRET ONLINE +25!', '#4ade80', 15);
          }
        });
        if (timeLeft <= 0) g.finishGame(score, `${breaks} phases · ${dronesDown} drones`);
      },
      draw(now) {
        const ctx = g.ctx;
        ctx.fillStyle = '#0c0f18'; ctx.fillRect(0, 0, g.W, g.H);
        ctx.strokeStyle = '#192030'; ctx.lineWidth = 1.5;
        for (let x = 45; x < g.W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, g.H); ctx.stroke(); }
        for (let y = 60; y < g.H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(g.W, y); ctx.stroke(); }

        window.HH.DECOR?.draw(ctx, 'boss', g.W, g.H, now / 1000);
        // Laser Sweep
        const cyc = (DURATION - timeLeft) % 4.8;
        const lFire = cyc > 2.3 && cyc < 3.9, lWarn = cyc > 1.3 && cyc <= 2.3;
        if (lWarn || lFire) {
          const beams = phase >= 2 ? 2 : 1;
          for (let b = 0; b < beams; b++) {
            ctx.save(); ctx.translate(cx, cy); ctx.rotate(laserAngle + b * Math.PI);
            ctx.fillStyle = lFire ? 'rgba(239,68,68,0.48)' : 'rgba(250,204,21,0.16)';
            ctx.fillRect(42, -10, g.W, 20);
            if (lFire) { ctx.fillStyle = '#fff'; ctx.fillRect(42, -3, g.W, 6); }
            ctx.restore();
          }
        }

        // Giant Robo-Cat Mech Boss + HP Bar right below it!
        ctx.fillStyle = phase >= 3 ? '#7f1d1d' : '#475569';
        ctx.strokeStyle = phase >= 3 ? '#facc15' : '#e2e8f0'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(cx, cy, 44, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 34, cy - 26); ctx.lineTo(cx - 28, cy - 58); ctx.lineTo(cx - 8, cy - 38);
        ctx.moveTo(cx + 8, cy - 38); ctx.lineTo(cx + 28, cy - 58); ctx.lineTo(cx + 34, cy - 26); ctx.fill(); ctx.stroke();
        ctx.fillStyle = lFire ? '#ef4444' : '#facc15';
        ctx.beginPath(); ctx.arc(cx - 14, cy - 5, 7, 0, Math.PI * 2); ctx.arc(cx + 14, cy - 5, 7, 0, Math.PI * 2); ctx.fill();
        // Boss HP bar
        ctx.fillStyle = '#18181b'; G.roundRect(ctx, cx - 50, cy + 52, 100, 10, 5); ctx.fill();
        ctx.fillStyle = '#ef4444'; G.roundRect(ctx, cx - 48, cy + 54, 96 * Math.max(0, bossHp / bossMaxHp), 6, 3); ctx.fill();

        // Powerup Drops
        drops.forEach(dr => {
          ctx.fillStyle = dr.kind === 'spread' ? '#38bdf8' : '#facc15';
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
          G.roundRect(ctx, dr.x - 14, dr.y - 14, 28, 28, 7); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#0f172a'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(dr.kind === 'spread' ? '3×' : '★', dr.x, dr.y + 1);
        });

        // Blast-Proof Concrete Cover Bunkers + Hackable Flank Turrets
        bunkers.forEach(bk => {
          ctx.fillStyle = '#334155'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
          G.roundRect(ctx, bk.x, bk.y, bk.w, bk.h, 6); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#facc15'; ctx.fillRect(bk.x + 5, bk.y + 10, bk.w - 10, 6); ctx.fillRect(bk.x + 5, bk.y + bk.h - 16, bk.w - 10, 6);
        });
        turrets.forEach(tu => {
          ctx.save(); ctx.translate(tu.x, tu.y);
          ctx.fillStyle = tu.activeT > 0 ? '#14532d' : '#1e293b';
          ctx.strokeStyle = tu.activeT > 0 ? '#4ade80' : '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.rotate(Math.atan2(cy - tu.y, cx - tu.x));
          ctx.fillStyle = tu.activeT > 0 ? '#4ade80' : '#94a3b8';
          ctx.fillRect(4, -5, 22, 10);
          ctx.restore();
          ctx.fillStyle = tu.activeT > 0 ? '#4ade80' : '#38bdf8'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
          ctx.fillText(tu.activeT > 0 ? `ON ${tu.activeT.toFixed(1)}s` : '⚡TURRET', tu.x, tu.y + 34);
        });

        // Drones
        drones.forEach(d => {
          ctx.fillStyle = '#334155'; ctx.strokeStyle = '#f97316'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(d.x, d.y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(d.x, d.y, 6, 0, Math.PI * 2); ctx.fill();
        });

        // Bullets & Orbs
        bullets.forEach(b => { ctx.fillStyle = '#4ade80'; ctx.beginPath(); ctx.arc(b.x, b.y, 5.5, 0, Math.PI * 2); ctx.fill(); });
        orbs.forEach(o => { ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(o.x, o.y, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });

        // Player Fighter
        G.drawFighter(ctx, px, py, g.player, g.playerIdx, {
          scale: 0.9, facing, runCycle: now / 70, expression: invuln > 0 ? 'dizzy' : 'excited',
          shieldCount: g.getShields(), magnetOn: g.magnetOn,
          alpha: invuln > 0 && Math.floor(now / 65) % 2 ? 0.5 : 1
        });

        g.drawHud(score, timeLeft, DURATION, `BOSS PH.${phase}${spreadT > 0 ? ' · 3× SHOT!' : ''}`);
      }
    };
  }

  // ===========================================================================
  // GAME 3: VOLCANO OBBY RUN (24s Scrolling Platformer + Stomp Slimes + Rivals!)
  // ===========================================================================
  function createVolcanoObby(g) {
    const DURATION = 24.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    let timeLeft = DURATION, score = 0, stomps = 0, stompChain = 0, gems = 0;
    const px = 210;
    let py = 280, vy = 0, jumps = 2, dashT = 0, dashCd = 0, oofT = 0, dist = 0, fireCd = 1.9;
    let plats = [{ x: 40, y: 340, baseY: 340, w: 320, type: 'solid', stepped: false, fall: 0, ph: 0 }];
    let slimes = [], coins = [], fireballs = [];
    let ziplines = [{ x: 460, y: 155, w: 230, used: false }];
    let pendulums = [{ x: 760, anchorY: 68, len: 145, ph: 0.5 }];
    let arches = [{ x: 640, y: 245, got: false }];
    let zipT = 0;

    // Rival racers running visually on the platforms!
    const ghosts = g.rivals.slice(0, 3).map((rv, i) => ({
      idx: rv.idx, player: rv.player, x: 140 + i * 75, y: 310, offset: i * 1.9
    }));

    g.btnHost.innerHTML = `
      <button id="ob-j" type="button" class="act-btn h-8 px-4 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-black cursor-pointer">JUMP ×2 (Space)</button>
      <button id="ob-d" type="button" class="act-btn h-8 px-3 rounded-lg bg-[#0fa39f] text-white font-black cursor-pointer">AIR-DASH (E)</button>
    `;
    const bJ = document.getElementById('ob-j'), bD = document.getElementById('ob-d');

    function spawnPlat(x) {
      const r = Math.random();
      const type = r < 0.22 ? 'spring' : r < 0.44 ? 'crumble' : r < 0.65 ? 'moving' : 'solid';
      const w = type === 'spring' ? 100 : 130 + Math.random() * 75;
      const y = 215 + Math.random() * 145;
      plats.push({ x, y, baseY: y, w, type, stepped: false, fall: 0, ph: Math.random() * 6 });
      if (type === 'solid' && Math.random() < 0.56) {
        slimes.push({ x: x + w * 0.5, y: y - 16, minX: x + 20, maxX: x + w - 20, dir: 1, alive: true });
      }
      if (Math.random() < 0.85) {
        const isRing = Math.random() < 0.25;
        coins.push({ x: x + w * 0.5, y: y - (isRing ? 82 : 52), gold: isRing || Math.random() < 0.3, ring: isRing, got: false });
      }
      if (Math.random() < 0.36) ziplines.push({ x: x + 20, y: Math.max(115, y - 125), w: 200, used: false });
      if (Math.random() < 0.32) pendulums.push({ x: x + w * 0.5, anchorY: 66, len: 120 + Math.random() * 45, ph: Math.random() * 6 });
      if (Math.random() < 0.28) arches.push({ x: x + w * 0.5, y: y - 44, got: false });
    }
    let nx = 410; while (nx < g.W + 360) { spawnPlat(nx); nx += 205 + Math.random() * 70; }

    let prevSpace = false, prevDash = false;
    function doJump() { if (jumps > 0) { vy = jumps === 2 ? -515 : -460; jumps--; A.boing(); g.particles.burst(px, py + 18, '#fde047', 6, 90, 3, 0.25); } }
    function doDash() { if (dashCd <= 0) { dashT = 0.28; dashCd = 1.45 * g.cdMult; vy = 0; A.dash(); g.particles.burst(px, py, '#38bdf8', 12, 160); } }
    bJ.addEventListener('pointerdown', e => { e.preventDefault(); doJump(); });
    bD.addEventListener('pointerdown', e => { e.preventDefault(); doDash(); });
    g.cv.addEventListener('pointerdown', () => doJump());

    return {
      update(dt, now) {
        timeLeft -= dt;
        if (oofT > 0) oofT -= dt; if (dashCd > 0) dashCd -= dt; if (dashT > 0) dashT -= dt;
        bD.style.opacity = dashCd <= 0 ? '1' : '0.45';

        const spNow = !!(g.keys.Space || g.keys.ArrowUp || g.keys.KeyW);
        if (spNow && !prevSpace) doJump(); prevSpace = spNow;
        const dNow = !!(g.keys.KeyE || g.keys.ShiftLeft || g.keys.ShiftRight);
        if (dNow && !prevDash) doDash(); prevDash = dNow;

        const spd = (dashT > 0 ? 525 : (270 + (DURATION - timeLeft) * 5.8)) * g.moveMult;
        dist += spd * dt;
        score += dt * 9;

        const prevY = py;
        if (dashT <= 0) { vy += 1180 * dt; py += vy * dt; }

        plats.forEach(p => {
          p.x -= spd * dt;
          if (p.type === 'moving') p.y = p.baseY + Math.sin(now / 420 + p.ph) * 38;
          if (p.stepped && p.type === 'crumble') p.fall += 195 * dt;
          const top = p.y + p.fall;
          if (vy >= 0 && px + 18 > p.x && px - 18 < p.x + p.w && prevY + 22 <= top + 14 && py + 22 >= top) {
            py = top - 22; p.stepped = true; stompChain = 0;
            if (p.type === 'spring') {
              vy = -675; jumps = 1; score += 18; A.perfect();
              g.particles.burst(px, top, '#4ade80', 14, 170);
              g.particles.text(px, py - 24, 'MEGA SPRING +18!', '#4ade80', 17);
            } else { vy = 0; jumps = 2; }
          }
        });
        plats = plats.filter(p => p.x + p.w > -60 && p.fall < 180);
        const rm = plats.reduce((m, p) => Math.max(m, p.x + p.w), 0);
        if (rm < g.W + 240) spawnPlat(rm + 75 + Math.random() * 75);

        // Stompable Slimes with Chain Combos!
        slimes.forEach(s => {
          s.x -= spd * dt; s.minX -= spd * dt; s.maxX -= spd * dt;
          s.x += s.dir * 55 * dt;
          if (s.x < s.minX) s.dir = 1; if (s.x > s.maxX) s.dir = -1;
          if (s.alive && Math.hypot(s.x - px, s.y - py) < 34) {
            if (vy > 40 || dashT > 0 || py < s.y - 6) {
              s.alive = false; stomps++; stompChain++; vy = -465; jumps = 1;
              const pts = Math.round((35 + (stompChain - 1) * 15) * g.goldMult); score += pts; A.pop(4 + stompChain); g.hitstop(0.035);
              g.particles.burst(s.x, s.y, '#4ade80', 16, 190);
              g.particles.text(s.x, s.y - 18, stompChain > 1 ? `×${stompChain} STOMP +${pts}!!` : `STOMP +${pts}!`, '#4ade80', 18);
            } else {
              s.alive = false; stompChain = 0;
              if (!g.tryShield(px, py)) {
                oofT = 0.5; g.shake(0.2); const pen = Math.round(16 * g.dmgMult); score = Math.max(0, score - pen); A.bonk();
                g.particles.text(px, py - 22, `SLIMED! -${pen}`, '#ef4444', 17);
              }
            }
          }
        });
        slimes = slimes.filter(s => s.alive && s.x > -40);

        // Erupting Lava Fireballs
        fireCd -= dt;
        if (fireCd <= 0) {
          fireballs.push({ x: g.W - 60, y: g.H - 42, vx: -spd * 0.55, vy: -610 });
          fireCd = 2.0;
        }
        fireballs = fireballs.filter(f => {
          f.x += f.vx * dt; f.vy += 840 * dt; f.y += f.vy * dt;
          if (dashT <= 0 && Math.hypot(f.x - px, f.y - py) < 30) {
            if (!g.tryShield(px, py)) {
              oofT = 0.55; g.shake(0.24); const pen = Math.round(18 * g.dmgMult); score = Math.max(0, score - pen); A.bonk();
              g.particles.text(px, py - 22, `FIREBALL! -${pen}`, '#f97316', 18);
            }
            return false;
          }
          return f.y < g.H + 30;
        });

        // Obby Gems
        coins.forEach(c => {
          c.x -= spd * dt;
          if (g.magnetOn && !c.got && Math.hypot(c.x - px, c.y - py) < 135) { c.x += (px - c.x) * dt * 7; c.y += (py - c.y) * dt * 7; }
          if (!c.got && Math.hypot(c.x - px, c.y - py) < 34) {
            c.got = true; gems++;
            const pts = Math.round((c.gold ? 35 : 18) * (c.gold ? g.goldMult : 1)); score += pts;
            if (c.gold) A.perfect(); else A.coin();
            g.particles.burst(c.x, c.y, c.gold ? '#facc15' : '#38bdf8', 10, 140);
            g.particles.text(c.x, c.y - 14, `+${pts}`, c.gold ? '#facc15' : '#38bdf8', 16);
          }
        });
        coins = coins.filter(c => !c.got && c.x > -30);

        // Lava rescue bounce
        if (py > g.H - 58) {
          py = g.H - 72; vy = -620; jumps = 2;
          if (!g.tryShield(px, py)) {
            oofT = 0.6; g.shake(0.26); const pen = Math.round(18 * g.dmgMult); score = Math.max(0, score - pen); A.bonk();
            g.particles.burst(px, g.H - 48, '#f97316', 18, 210);
            g.particles.text(px, py - 24, `LAVA OOF! -${pen}`, '#f97316', 19);
          }
        }

        // Keep visual rival ghosts hopping nicely along nearby platforms
        ghosts.forEach(gh => {
          gh.x = 120 + ((gh.offset * 120 + Math.sin(now / 900 + gh.offset) * 140 + 260) % 440);
          const under = plats.find(p => gh.x >= p.x && gh.x <= p.x + p.w);
          const targetY = under ? under.y - 22 : 240 - Math.abs(Math.sin(now / 260 + gh.offset)) * 80;
          gh.y += (targetY - gh.y) * Math.min(1, dt * 8);
        });

        if (zipT > 0) { zipT -= dt; vy = 0; jumps = 2; }
        ziplines.forEach(z => {
          z.x -= spd * dt;
          if (px > z.x && px < z.x + z.w && Math.abs(py - 18 - z.y) < 28 && vy > -240) {
            py = z.y + 20; vy = 0; zipT = 0.14; jumps = 2;
            if (!z.used) {
              z.used = true; const pts = Math.round(35 * g.goldMult); score += pts; A.whoosh();
              g.particles.burst(px, z.y, '#38bdf8', 12, 160);
              g.particles.text(px, z.y - 16, `⚡ ZIPLINE +${pts}!`, '#38bdf8', 16);
            }
          }
        });
        ziplines = ziplines.filter(z => z.x + z.w > -80);
        pendulums.forEach(p => {
          p.x -= spd * dt;
          const ang = Math.sin(now / 520 + p.ph) * 0.72;
          const bx = p.x + Math.sin(ang) * p.len, by = p.anchorY + Math.cos(ang) * p.len;
          p.bx = bx; p.by = by;
          if (Math.hypot(bx - px, by - py) < 30 && oofT <= 0 && dashT <= 0) {
            oofT = 0.9;
            if (!g.tryShield(px, py)) {
              score = Math.max(0, score - Math.round(20 * g.dmgMult)); A.bonk(); g.shake(0.22);
              g.particles.text(px, py - 24, 'WRECKING BALL -20!', '#f97316', 16);
            }
          }
        });
        pendulums = pendulums.filter(p => p.x > -120);
        arches.forEach(ar => {
          ar.x -= spd * dt;
          if (!ar.got && Math.abs(ar.x - px) < 28 && Math.abs(ar.y - py) < 58) {
            ar.got = true; const pts = Math.round(40 * g.goldMult); score += pts; A.crown();
            g.particles.ring(ar.x, ar.y, '#facc15', 70, 0.4);
            g.particles.text(ar.x, ar.y - 36, `🏛️ CHECKPOINT ARCH +${pts}!`, '#facc15', 16);
          }
        });
        arches = arches.filter(ar => ar.x > -80);
        if (timeLeft <= 0) g.finishGame(score, `${stomps} stomps · ${gems} gems`);
      },
      draw(now) {
        const ctx = g.ctx;
        const bg = ctx.createLinearGradient(0, 0, 0, g.H); bg.addColorStop(0, '#160e16'); bg.addColorStop(1, '#3b150e');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);

        window.HH.DECOR?.draw(ctx, 'obby', g.W, g.H, now / 1000);
        // Parallax Volcano Mountains
        ctx.fillStyle = '#261214';
        for (let i = 0; i < 4; i++) {
          const mx = ((i * 340 - (dist * 0.15) % 340) + 1360) % 1360 - 200;
          ctx.beginPath(); ctx.moveTo(mx, g.H); ctx.lineTo(mx + 150, 175 + (i % 2) * 40); ctx.lineTo(mx + 300, g.H); ctx.fill();
        }

        // Bubbling Lava Pit
        const lg = ctx.createLinearGradient(0, g.H - 58, 0, g.H); lg.addColorStop(0, '#f97316'); lg.addColorStop(1, '#dc2626');
        ctx.fillStyle = lg; ctx.fillRect(0, g.H - 54, g.W, 54);

        // Overhead Cyber Ziplines, Gold Arches & Swinging Wrecking Balls
        ziplines.forEach(z => {
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.moveTo(z.x, z.y); ctx.lineTo(z.x + z.w, z.y); ctx.stroke();
          ctx.fillStyle = '#facc15';
          ctx.beginPath(); ctx.arc(z.x, z.y, 7, 0, Math.PI * 2); ctx.arc(z.x + z.w, z.y, 7, 0, Math.PI * 2); ctx.fill();
        });
        arches.forEach(ar => {
          ctx.strokeStyle = ar.got ? '#4ade80' : '#facc15'; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(ar.x, ar.y + 8, 34, Math.PI, 0); ctx.stroke();
          ctx.fillStyle = '#78350f'; ctx.fillRect(ar.x - 37, ar.y + 8, 8, 44); ctx.fillRect(ar.x + 29, ar.y + 8, 8, 44);
        });
        pendulums.forEach(p => {
          const bx = p.bx ?? p.x, by = p.by ?? (p.anchorY + p.len);
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(p.x, p.anchorY); ctx.lineTo(bx, by); ctx.stroke();
          ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(bx, by, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });

        plats.forEach(p => {
          ctx.fillStyle = p.type === 'spring' ? '#22c55e' : p.type === 'crumble' ? '#ea580c' : p.type === 'moving' ? '#38bdf8' : '#64748b';
          ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
          G.roundRect(ctx, p.x, p.y + p.fall, p.w, 20, 5); ctx.fill(); ctx.stroke();
        });

        slimes.forEach(s => {
          ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#14532d'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(s.x, s.y, 16, Math.PI, 0); ctx.lineTo(s.x + 16, s.y + 8); ctx.lineTo(s.x - 16, s.y + 8); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#18181b'; ctx.beginPath(); ctx.arc(s.x - 5, s.y - 3, 2.5, 0, Math.PI * 2); ctx.arc(s.x + 5, s.y - 3, 2.5, 0, Math.PI * 2); ctx.fill();
        });

        fireballs.forEach(f => { ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(f.x, f.y, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
        coins.forEach(c => { ctx.fillStyle = c.gold ? '#facc15' : '#38bdf8'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(c.x, c.y + Math.sin(now / 170 + c.x) * 5, c.gold ? 13 : 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });

        // Visual rival racers (translucent ghost competitors)
        ghosts.forEach(gh => {
          G.drawFighter(ctx, gh.x, gh.y, gh.player, gh.idx, { scale: 0.78, facing: 1, runCycle: now / 55, alpha: 0.55, nameTag: gh.player.name });
        });

        G.drawFighter(ctx, px, py, g.player, g.playerIdx, {
          scale: 0.96, facing: 1, runCycle: now / 55,
          expression: oofT > 0 ? 'dizzy' : dashT > 0 ? 'excited' : 'happy',
          shieldCount: g.getShields(), magnetOn: g.magnetOn, tilt: dashT > 0 ? 0.3 : 0, nameTag: 'YOU'
        });

        g.drawHud(score, timeLeft, DURATION, `STOMPS: ${stomps}`);
      }
    };
  }

  // ===========================================================================
  // GAME 4: TURBO WHEEL GRAND PRIX (24s 3-Lane High-Speed Cage Speedway Race!)
  // ===========================================================================
  function createTurboWheelGP(g) {
    const DURATION = 26.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const LANES = [225, 325, 425];
    const SKY_Y = 128;
    let timeLeft = DURATION, score = 0, koSpins = 0, skyBonus = 0;
    let lane = 1, py = LANES[1], jumpY = 0, jumpVy = 0;
    let skyT = 0, rocketT = 0, bonkT = 0, trackOff = 0, finalLapDone = false;
    let heldItem = 'shell'; // Start armed with a Homing Cheese Shell for instant kart-combat fun!
    const ITEM_META = {
      shell:     { icon: '🐢', label: 'CHEESE SHELL', col: '#22c55e' },
      rocket:    { icon: '🚀', label: 'BULLET ROCKET', col: '#f97316' },
      lightning: { icon: '⚡', label: 'LIGHTNING ZAP', col: '#eab308' }
    };

    const rivals = g.rivals.slice(0, 4).map((rv, i) => ({
      idx: rv.idx, player: rv.player,
      x: 340 + i * 115, lane: i % 3, spinT: 0, swapCd: 1.4 + i * 0.7
    }));
    if (rivals.length < 2) {
      rivals.push({ idx: 5, player: { name: 'SpeedBot', classIdx: 7, furIdx: 6, gearIdx: 3 }, x: 460, lane: 0, spinT: 0, swapCd: 1.5 });
    }

    let items = [];
    let skyCoins = [];
    let shells = [];
    let overpasses = [{ x: 640, got: false }];
    let spawnT = 0.25, skyCoinT = 0.2, overT = 4.2;

    g.btnHost.innerHTML = `
      <button id="wh-up" type="button" class="act-btn h-8 px-3 rounded-lg bg-[var(--muted)] border border-[var(--border)] font-black cursor-pointer">▲</button>
      <button id="wh-dn" type="button" class="act-btn h-8 px-3 rounded-lg bg-[var(--muted)] border border-[var(--border)] font-black cursor-pointer">▼</button>
      <button id="wh-jmp" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#f05228] text-white font-black cursor-pointer">JUMP (Spc)</button>
      <button id="wh-wpn" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#22c55e] text-[#052e16] font-black cursor-pointer">🐢 SHELL (E)</button>
    `;
    const bUp = document.getElementById('wh-up'), bDn = document.getElementById('wh-dn');
    const bJmp = document.getElementById('wh-jmp'), bWpn = document.getElementById('wh-wpn');

    function moveLane(d) {
      if (skyT > 0) return;
      const nl = Math.max(0, Math.min(2, lane + d));
      if (nl !== lane) { lane = nl; A.whoosh(); }
    }
    function doJump() {
      if (jumpY <= 1 && skyT <= 0) { jumpVy = 550; A.boing(); g.particles.burst(195, py + 12, '#fde047', 8, 120); }
    }
    function useWeapon() {
      if (!heldItem) return;
      const w = heldItem; heldItem = null;
      if (w === 'shell') {
        shells.push({ x: 225, y: skyT > 0 ? SKY_Y : py, vx: 780, vy: 0 });
        A.missile(); g.shake(0.12);
        g.particles.text(230, py - 28, '🐢 HOMING SHELL!!', '#4ade80', 18);
      } else if (w === 'rocket') {
        rocketT = 2.6; A.rev(); g.shake(0.24);
        g.particles.ring(195, py, '#f97316', 110, 0.45);
        g.particles.text(220, py - 32, '🚀 BULLET HAMSTER!!', '#f97316', 22);
      } else if (w === 'lightning') {
        A.zap(); g.shake(0.32); g.hitstop(0.05);
        let hits = 0;
        rivals.forEach(rv => {
          rv.spinT = 2.4; hits++; koSpins++;
          g.particles.burst(rv.x, LANES[rv.lane], '#facc15', 20, 240);
        });
        items = items.filter(it => it.kind !== 'tire' && it.kind !== 'boulder' && it.kind !== 'oil');
        const pts = Math.round((55 + hits * 20) * g.goldMult);
        score += pts;
        g.particles.text(g.W / 2, 190, `⚡ MEGA LIGHTNING +${pts}!!`, '#facc15', 25, 1.1);
      }
    }

    bUp.addEventListener('pointerdown', e => { e.preventDefault(); moveLane(-1); });
    bDn.addEventListener('pointerdown', e => { e.preventDefault(); moveLane(1); });
    bJmp.addEventListener('pointerdown', e => { e.preventDefault(); doJump(); });
    bWpn.addEventListener('pointerdown', e => { e.preventDefault(); useWeapon(); });

    let prevU = false, prevD = false, prevJ = false, prevW = false;
    return {
      update(dt) {
        timeLeft -= dt;
        if (bonkT > 0) bonkT -= dt;
        if (rocketT > 0) rocketT -= dt;
        if (skyT > 0) skyT -= dt;

        if (!finalLapDone && timeLeft < 8.5) {
          finalLapDone = true; A.alert(); g.shake(0.2);
          g.particles.text(g.W / 2, 175, '🏁 FINAL LAP OVERDRIVE!!', '#facc15', 24, 1.3);
        }

        const u = !!(g.keys.KeyW || g.keys.ArrowUp), d = !!(g.keys.KeyS || g.keys.ArrowDown);
        const j = !!g.keys.Space, w = !!(g.keys.KeyE || g.keys.ShiftLeft || g.keys.ShiftRight);
        if (u && !prevU) moveLane(-1); prevU = u;
        if (d && !prevD) moveLane(1); prevD = d;
        if (j && !prevJ) doJump(); prevJ = j;
        if (w && !prevW) useWeapon(); prevW = w;

        if (heldItem) {
          const m = ITEM_META[heldItem];
          bWpn.style.opacity = '1'; bWpn.style.background = m.col;
          bWpn.textContent = `${m.icon} ${m.label} (E)`;
        } else {
          bWpn.style.opacity = '0.4'; bWpn.style.background = '#334155';
          bWpn.textContent = 'GET ? BOX';
        }

        const finalMult = finalLapDone ? 1.28 : 1;
        const speed = (rocketT > 0 ? 780 : skyT > 0 ? 600 : 410) * finalMult * g.moveMult;
        trackOff = (trackOff + speed * dt) % 90;
        score += dt * (rocketT > 0 ? 32 : skyT > 0 ? 24 : 13) * finalMult;

        const targetY = skyT > 0 ? SKY_Y : LANES[lane];
        py += (targetY - py) * Math.min(1, dt * 16);
        if (jumpY > 0 || jumpVy > 0) {
          jumpY += jumpVy * dt; jumpVy -= 1550 * dt;
          if (jumpY < 0) { jumpY = 0; jumpVy = 0; }
        }

        spawnT -= dt;
        if (spawnT <= 0) {
          spawnT = finalLapDone ? 0.42 : 0.56;
          const r = Math.random();
          const ln = Math.floor(Math.random() * 3);
          const kind = r < 0.17 ? 'box' : r < 0.31 ? 'ramp' : r < 0.46 ? 'boost' : r < 0.64 ? 'coin' : r < 0.78 ? 'tire' : r < 0.90 ? 'boulder' : 'oil';
          items.push({ x: g.W + 60, lane: ln, kind });
        }

        if (skyT > 0) {
          skyCoinT -= dt;
          if (skyCoinT <= 0) {
            skyCoinT = 0.14;
            skyCoins.push({ x: g.W + 30, y: SKY_Y + Math.sin(timeLeft * 8) * 14 });
          }
        }
        for (let si = skyCoins.length - 1; si >= 0; si--) {
          skyCoins[si].x -= speed * dt;
          if (skyCoins[si].x < -30) { skyCoins.splice(si, 1); continue; }
          if (skyT > 0 && Math.abs(skyCoins[si].x - 195) < 36) {
            skyCoins.splice(si, 1); skyBonus++;
            const pts = Math.round(18 * g.goldMult); score += pts; A.coin();
            g.particles.burst(195, SKY_Y, '#facc15', 8, 130);
            g.particles.text(195, SKY_Y - 22, `+${pts}`, '#facc15', 15);
          }
        }

        for (let hi = shells.length - 1; hi >= 0; hi--) {
          const sh = shells[hi];
          const tgt = rivals.find(rv => rv.spinT <= 0 && rv.x > sh.x - 40);
          if (tgt) sh.vy += (LANES[tgt.lane] - sh.y) * 9 * dt;
          sh.x += sh.vx * dt; sh.y += sh.vy * dt;
          if (sh.x > g.W + 40) { shells.splice(hi, 1); continue; }
          for (const rv of rivals) {
            if (rv.spinT <= 0 && Math.hypot(sh.x - rv.x, sh.y - LANES[rv.lane]) < 42) {
              rv.spinT = 2.2; koSpins++; shells.splice(hi, 1);
              const pts = Math.round(60 * g.goldMult); score += pts;
              A.boom(); g.shake(0.22); g.hitstop(0.04);
              g.particles.burst(rv.x, LANES[rv.lane], '#4ade80', 22, 240);
              g.particles.text(rv.x, LANES[rv.lane] - 28, `SHELL KO +${pts}!!`, '#4ade80', 20);
              break;
            }
          }
        }

        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i];
          it.x -= (it.kind === 'boulder' ? speed * 1.25 : speed) * dt;
          if (it.x < -70) { items.splice(i, 1); continue; }
          if (skyT > 0) continue;

          if (it.lane === lane && Math.abs(it.x - 195) < 38) {
            if (it.kind === 'box') {
              items.splice(i, 1);
              const pool = ['shell', 'rocket', 'lightning'];
              heldItem = pool[Math.floor(Math.random() * pool.length)];
              score += 20; A.levelup();
              g.particles.burst(195, py, '#facc15', 16, 180);
              g.particles.text(195, py - 26, `GOT ${ITEM_META[heldItem].icon} ${ITEM_META[heldItem].label}!`, '#facc15', 17);
            } else if (it.kind === 'ramp') {
              items.splice(i, 1);
              skyT = 3.4; score += 40; A.boing(); g.shake(0.14);
              g.particles.ring(195, py, '#38bdf8', 95, 0.4);
              g.particles.text(195, py - 30, '🌈 SKY COIN TRACK +40!!', '#38bdf8', 20);
            } else if (it.kind === 'boost') {
              items.splice(i, 1); score += 28; A.dash();
              g.particles.burst(195, py, '#4ade80', 14, 170);
              g.particles.text(195, py - 24, 'TURBO +28!', '#4ade80', 17);
            } else if (it.kind === 'coin') {
              items.splice(i, 1); const pts = Math.round(22 * g.goldMult); score += pts; A.coin();
              g.particles.text(195, py - 20, `+${pts}`, '#facc15', 15);
            } else if (rocketT > 0 || g.isStarActive()) {
              items.splice(i, 1); score += 25; A.crash(); g.shake(0.1);
              g.particles.burst(195, py, '#f97316', 16, 200);
              g.particles.text(195, py - 24, 'SMASH +25!', '#f97316', 17);
            } else if (jumpY < 32 && bonkT <= 0) {
              items.splice(i, 1); bonkT = 0.85; g.shake(0.2);
              if (!g.tryShield(195, py)) {
                const pen = Math.round((it.kind === 'boulder' ? 22 : 15) * g.dmgMult);
                score = Math.max(0, score - pen); A.bonk();
                g.particles.text(195, py - 26, `${it.kind === 'oil' ? 'OIL SPIN' : 'CRASH'} -${pen}!`, '#ef4444', 18);
              }
            }
          }
        }

        rivals.forEach(rv => {
          if (rv.spinT > 0) { rv.spinT -= dt; rv.x -= 95 * dt; }
          else {
            rv.x += Math.sin(timeLeft * 2.2 + rv.idx) * 75 * dt;
            rv.swapCd -= dt;
            if (rv.swapCd <= 0) { rv.swapCd = 1.6 + Math.random() * 1.4; rv.lane = Math.floor(Math.random() * 3); }
          }
          if (rv.x < 120) rv.x = g.W + 50;
          if (rv.x > g.W - 60) rv.x = g.W - 60;
          if (skyT <= 0 && rv.spinT <= 0 && rv.lane === lane && Math.abs(rv.x - 195) < 44 && (rocketT > 0 || g.isStarActive())) {
            rv.spinT = 2.2; koSpins++; score += 55; A.boom(); g.shake(0.2);
            g.particles.burst(rv.x, LANES[rv.lane], '#facc15', 22, 230);
            g.particles.text(rv.x, LANES[rv.lane] - 26, 'ROCKET SLAM +55!', '#facc15', 19);
          }
        });

        overT -= dt;
        if (overT <= 0) { overT = 4.8; overpasses.push({ x: g.W + 80, got: false }); }
        overpasses.forEach(ov => {
          ov.x -= (finalLapDone ? 410 : 340) * dt;
          if (!ov.got && Math.abs(ov.x - 195) < 34) {
            ov.got = true;
            const pts = Math.round(25 * g.goldMult); score += pts; A.perfect();
            if (!heldItem) {
              const pool = ['shell', 'rocket', 'lightning'];
              heldItem = pool[Math.floor(Math.random() * pool.length)];
              g.particles.text(220, 185, `🏁 PIT ARCH +${pts} + ${ITEM_META[heldItem].icon}!`, '#38bdf8', 17);
            } else {
              g.particles.text(220, 185, `🏁 SPEED ARCH +${pts}!`, '#4ade80', 17);
            }
          }
        });
        overpasses = overpasses.filter(ov => ov.x > -90);
        if (timeLeft <= 0) g.finishGame(score, `${koSpins} rival KOs · ${skyBonus} sky coins`);
      },
      draw(now) {
        const ctx = g.ctx;
        ctx.fillStyle = finalLapDone ? '#240f26' : '#111322'; ctx.fillRect(0, 0, g.W, g.H);
        window.HH.DECOR?.draw(ctx, 'wheel', g.W, g.H, now / 1000);

        ctx.fillStyle = skyT > 0 ? 'rgba(56,189,248,0.22)' : 'rgba(56,189,248,0.08)';
        ctx.fillRect(0, SKY_Y - 22, g.W, 44);
        ctx.strokeStyle = skyT > 0 ? '#38bdf8' : 'rgba(56,189,248,0.3)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(0, SKY_Y + 22); ctx.lineTo(g.W, SKY_Y + 22); ctx.stroke();
        ctx.fillStyle = 'rgba(56,189,248,0.65)'; ctx.font = '900 10px monospace'; ctx.textAlign = 'left';
        ctx.fillText('🌈 ELEVATED SKY COIN TRACK (HIT STUNT RAMPS!)', 24, SKY_Y - 8);

        LANES.forEach((ly, i) => {
          ctx.fillStyle = i % 2 === 0 ? '#1e2235' : '#171b2b';
          ctx.fillRect(0, ly - 48, g.W, 96);
          ctx.strokeStyle = finalLapDone ? '#f97316' : '#facc15'; ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = -trackOff; x < g.W + 90; x += 90) { ctx.moveTo(x, ly + 48); ctx.lineTo(x + 48, ly + 48); }
          ctx.stroke();
        });

        skyCoins.forEach(c => {
          ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(c.x, c.y, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });

        // Neon Overpass Pit-Stop Arch Structures spanning all 3 lanes!
        overpasses.forEach(ov => {
          ctx.fillStyle = '#334155'; ctx.fillRect(ov.x - 10, 168, 20, 315);
          ctx.fillStyle = ov.got ? '#22c55e' : '#38bdf8';
          G.roundRect(ctx, ov.x - 26, 160, 52, 24, 6); ctx.fill();
          ctx.fillStyle = '#090b12'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
          ctx.fillText('PIT+⚡', ov.x, 176);
        });

        items.forEach(it => {
          const y = LANES[it.lane];
          if (it.kind === 'box') {
            ctx.fillStyle = '#a855f7'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3;
            G.roundRect(ctx, it.x - 19, y - 19, 38, 38, 8); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fff'; ctx.font = '900 20px monospace'; ctx.textAlign = 'center'; ctx.fillText('?', it.x, y + 7);
          } else if (it.kind === 'ramp') {
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#f97316'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(it.x - 26, y + 18); ctx.lineTo(it.x + 26, y + 18); ctx.lineTo(it.x + 26, y - 20); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#18181b'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center'; ctx.fillText('SKY', it.x + 8, y + 12);
          } else if (it.kind === 'boost') {
            ctx.fillStyle = '#22c55e'; G.roundRect(ctx, it.x - 26, y - 16, 52, 32, 7); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.font = '900 16px monospace'; ctx.textAlign = 'center'; ctx.fillText('>>>', it.x, y + 6);
          } else if (it.kind === 'coin') {
            G.drawCrownIcon(ctx, it.x, y, 0.9);
          } else if (it.kind === 'boulder') {
            ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(it.x, y, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          } else if (it.kind === 'oil') {
            ctx.fillStyle = '#4c1d95'; ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(it.x, y + 8, 28, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          } else {
            ctx.fillStyle = '#18181b'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(it.x, y, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
        });

        shells.forEach(sh => {
          ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(sh.x, sh.y, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });

        rivals.forEach(rv => {
          G.drawFighter(ctx, rv.x, LANES[rv.lane] - 6, rv.player, rv.idx, {
            scale: 0.9, facing: 1, runCycle: now / 45,
            tilt: rv.spinT > 0 ? (now / 36) % 6.28 : 0,
            expression: rv.spinT > 0 ? 'dizzy' : 'excited', nameTag: rv.player.name
          });
        });

        if (rocketT > 0) {
          ctx.fillStyle = '#f97316';
          ctx.beginPath(); ctx.moveTo(165, py - 14); ctx.lineTo(118 - Math.random() * 20, py); ctx.lineTo(165, py + 14); ctx.closePath(); ctx.fill();
        }
        G.drawFighter(ctx, 195, py - 8 - jumpY, g.player, g.playerIdx, {
          scale: rocketT > 0 ? 1.12 : 1.0, facing: 1, runCycle: now / 32,
          expression: bonkT > 0 ? 'dizzy' : 'excited',
          shieldCount: rocketT > 0 ? 1 : g.getShields(), magnetOn: g.magnetOn,
          nameTag: skyT > 0 ? `SKY ${skyT.toFixed(1)}s` : heldItem ? ITEM_META[heldItem].icon : 'YOU'
        });

        g.drawHud(score, timeLeft, DURATION, skyT > 0 ? `🌈 SKY TRACK ${skyT.toFixed(1)}s` : heldItem ? `ITEM: ${ITEM_META[heldItem].icon} ${ITEM_META[heldItem].label}` : finalLapDone ? '🏁 FINAL LAP!' : `RIVAL KOs: ${koSpins}`);
      }
    };
  }

  // ===========================================================================
  // GAME 5: LASER VAULT BREAK-IN (25s Real Top-Down Stealth Maze!)
  // ===========================================================================
  function createLaserVaultHeist(g) {
    const DURATION = 25.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    let timeLeft = DURATION, score = 0, hauls = 0;
    let px = 78, py = 280, facing = 1, carrying = 0, rollT = 0, rollCd = 0, caughtCd = 0;
    let smokes = 1, smokeT = 0, hackT = 0, termReady = true, ventCd = 0;
    const vents = [{ x: 145, y: 120, tag: 'A' }, { x: 675, y: 450, tag: 'B' }];
    const relics = [
      { x: 350, y: 128, got: false },
      { x: 350, y: 446, got: false }
    ];

    // Marble Pillars (solid cover!)
    const pillars = [
      { x: 220, y: 140, w: 62, h: 120 },
      { x: 220, y: 330, w: 62, h: 120 },
      { x: 560, y: 140, w: 62, h: 120 },
      { x: 560, y: 330, w: 62, h: 120 }
    ];
    // 2 Patrolling Robo-Cat Guards with sweeping spotlight cones!
    const guards = [
      { x: 420, y: 170, minY: 115, maxY: 430, dir: 1, ang: 0 },
      { x: 700, y: 400, minY: 115, maxY: 430, dir: -1, ang: Math.PI }
    ];
    let laserOn = false, laserT = 1.8;
    let loot = [];
    function spawnVaultLoot() {
      loot = [
        { x: 420, y: 115, val: 25, kind: 'gem', got: false },
        { x: 420, y: 455, val: 25, kind: 'gem', got: false },
        { x: 520, y: 295, val: 40, kind: 'smoke', got: false },
        { x: 815, y: 280, val: 95, kind: 'cheese', got: false }
      ];
    }
    spawnVaultLoot();

    g.btnHost.innerHTML = `
      <button id="hs-roll" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#0fa39f] text-white font-black cursor-pointer">ROLL (Space)</button>
      <button id="hs-smoke" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#9333ea] text-white font-black cursor-pointer">💨 SMOKE (E)</button>
    `;
    const rollBtn = document.getElementById('hs-roll');
    const smokeBtn = document.getElementById('hs-smoke');
    function doRoll() { if (rollCd <= 0) { rollT = 0.42; rollCd = 1.45 * g.cdMult; A.dash(); g.particles.burst(px, py, '#38bdf8', 10, 140); } }
    function doSmoke() {
      if (smokes > 0 && smokeT <= 0) {
        smokes--; smokeT = 2.6; A.whoosh();
        g.particles.burst(px, py, '#c084fc', 24, 190);
        g.particles.ring(px, py, '#a855f7', 85, 0.45);
        g.particles.text(px, py - 28, 'SMOKE VANISH!', '#d8b4fe', 17);
      }
    }
    rollBtn.addEventListener('pointerdown', e => { e.preventDefault(); doRoll(); });
    smokeBtn.addEventListener('pointerdown', e => { e.preventDefault(); doSmoke(); });

    function blockedByPillar(nx, ny) {
      return pillars.some(p => nx + 16 > p.x && nx - 16 < p.x + p.w && ny + 16 > p.y && ny - 16 < p.y + p.h);
    }

    return {
      update(dt) {
        timeLeft -= dt;
        if (rollT > 0) rollT -= dt; if (rollCd > 0) rollCd -= dt; if (caughtCd > 0) caughtCd -= dt;
        if (smokeT > 0) smokeT -= dt;
        if (hackT > 0) hackT -= dt;
        if (termReady && Math.hypot(px - 420, py - 295) < 32) {
          termReady = false; hackT = 4.5; score += 45; A.levelup();
          g.particles.ring(420, 295, '#38bdf8', 110, 0.45);
          g.particles.text(420, 265, '💻 LASERS HACKED +45!!', '#38bdf8', 19);
        }
        rollBtn.style.opacity = rollCd <= 0 ? '1' : '0.45';
        smokeBtn.style.opacity = smokes > 0 && smokeT <= 0 ? '1' : '0.4';
        smokeBtn.textContent = smokeT > 0 ? `💨 ${smokeT.toFixed(1)}s` : `💨 SMOKE×${smokes} (E)`;
        if (g.keys.Space) doRoll();
        if (g.keys.KeyE || g.keys.ShiftLeft || g.keys.ShiftRight) doSmoke();

        let vx = 0, vy = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) vx -= 1; if (g.keys.KeyD || g.keys.ArrowRight) vx += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) vy -= 1; if (g.keys.KeyS || g.keys.ArrowDown) vy += 1;
        if (vx === 0 && vy === 0 && g.pointer.down) {
          const dx = g.pointer.x - px, dy = g.pointer.y - py, d = Math.hypot(dx, dy);
          if (d > 14) { vx = dx / d; vy = dy / d; }
        }
        const vl = Math.hypot(vx, vy);
        if (vl > 0) {
          const spd = (rollT > 0 ? 415 : smokeT > 0 ? 310 : 255) * g.moveMult;
          const nx = Math.max(36, Math.min(g.W - 36, px + (vx / vl) * spd * dt));
          const ny = Math.max(76, Math.min(g.H - 32, py + (vy / vl) * spd * dt));
          if (!blockedByPillar(nx, py)) px = nx;
          if (!blockedByPillar(px, ny)) py = ny;
          if (Math.abs(vx) > 0.1) facing = vx > 0 ? 1 : -1;
        }

        // Blinking center laser door at x = 590 (between right pillars)
        laserT -= dt;
        if (laserT <= 0) { laserOn = !laserOn; laserT = laserOn ? 1.35 : 1.75; if (laserOn) A.zap(); }

        const invisible = rollT > 0 || smokeT > 0 || g.isStarActive();
        const busted = (msg) => {
          if (caughtCd > 0) return;
          caughtCd = 1.1; g.shake(0.25);
          if (!g.tryShield(px, py)) {
            const pen = Math.round(22 * g.dmgMult); score = Math.max(0, score - pen); carrying = 0;
            px = 78; py = 280; A.bonk();
            g.particles.burst(px, py, '#ef4444', 18, 200);
            g.particles.text(px + 50, py - 24, `${msg} -${pen}`, '#ef4444', 18);
          }
        };

        if (laserOn && hackT <= 0 && !invisible && Math.abs(px - 590) < 16 && py > 258 && py < 332) busted('LASER TRIP!');

        // Guard patrol + spotlight cone check
        guards.forEach((gu, i) => {
          const alertSpeed = carrying > 0 ? 132 : 105;
          gu.y += gu.dir * alertSpeed * dt;
          if (gu.y < gu.minY) gu.dir = 1; if (gu.y > gu.maxY) gu.dir = -1;
          gu.ang = Math.PI + Math.sin(timeLeft * 2.2 + i * 2) * 0.65;
          const dx = px - gu.x, dy = py - gu.y, dist = Math.hypot(dx, dy);
          if (!invisible && hackT <= 0 && dist < 145) {
            const a = Math.atan2(dy, dx);
            let diff = Math.atan2(Math.sin(a - gu.ang), Math.cos(a - gu.ang));
            if (Math.abs(diff) < 0.36) busted('SPOTTED!');
          }
        });

        // Loot pickup
        loot.forEach(l => {
          if (l.got) return;
          if (g.magnetOn && Math.hypot(l.x - px, l.y - py) < 130) { l.x += (px - l.x) * dt * 6; l.y += (py - l.y) * dt * 6; }
          if (Math.hypot(l.x - px, l.y - py) < 34) {
            l.got = true;
            if (l.kind === 'smoke') {
              smokes++; score += 20; A.perfect();
              g.particles.burst(l.x, l.y, '#c084fc', 16, 170);
              g.particles.text(l.x, l.y - 18, '+1 SMOKE BOMB!', '#d8b4fe', 16);
              return;
            }
            const pts = Math.round(l.val * g.goldMult);
            carrying += pts; score += Math.round(pts * 0.4); A.coin();
            g.particles.burst(l.x, l.y, '#facc15', 14, 170);
            g.particles.text(l.x, l.y - 18, l.kind === 'cheese' ? 'GOT MEGA CHEDDAR! EXIT ←' : `+${pts} BAG!`, '#facc15', 16);
          }
        });

        // Deliver to Green Escape Zone on left (x < 118)
        if (carrying > 0 && px < 118) {
          hauls++; const bonus = carrying + 35; score += bonus; carrying = 0; A.perfect();
          g.particles.burst(px, py, '#4ade80', 24, 220);
          g.particles.text(px + 60, py - 24, `VAULT ESCAPE +${bonus}!`, '#4ade80', 20);
          if (loot.every(l => l.got)) spawnVaultLoot();
        }

        if (ventCd > 0) ventCd -= dt;
        if (ventCd <= 0) {
          for (let vi = 0; vi < vents.length; vi++) {
            const v = vents[vi];
            if (Math.hypot(px - v.x, py - v.y) < 28) {
              const dst = vents[1 - vi];
              px = dst.x; py = dst.y; ventCd = 2.6;
              score += Math.round(20 * g.goldMult); A.warp();
              g.particles.ring(v.x, v.y, '#a855f7', 58, 0.35);
              g.particles.ring(dst.x, dst.y, '#38bdf8', 68, 0.4);
              g.particles.text(dst.x, dst.y - 24, '🌀 VENT WARP +20!', '#38bdf8', 16);
              break;
            }
          }
        }
        relics.forEach(rl => {
          if (!rl.got && Math.hypot(px - rl.x, py - rl.y) < 32) {
            rl.got = true; const pts = Math.round(45 * g.goldMult); score += pts; A.crown();
            g.particles.burst(rl.x, rl.y, '#38bdf8', 14, 170);
            g.particles.text(rl.x, rl.y - 22, `🏺 RELIC CASE +${pts}!`, '#facc15', 16);
          }
        });
        if (timeLeft <= 0) g.finishGame(score, `${hauls} vault deliveries`);
      },
      draw(now) {
        const ctx = g.ctx;
        ctx.fillStyle = '#0d1322'; ctx.fillRect(0, 0, g.W, g.H);
        window.HH.DECOR?.draw(ctx, 'heist', g.W, g.H, now / 1000);
        if (carrying > 0 && Math.floor(now / 320) % 2 === 0) {
          ctx.fillStyle = 'rgba(239,68,68,0.07)'; ctx.fillRect(0, 0, g.W, g.H);
        }
        ctx.strokeStyle = '#192238'; ctx.lineWidth = 1.5;
        for (let x = 0; x < g.W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, g.H); ctx.stroke(); }
        for (let y = 0; y < g.H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(g.W, y); ctx.stroke(); }

        // Green Escape Zone on Left
        ctx.fillStyle = 'rgba(34,197,94,0.18)'; ctx.fillRect(14, 68, 102, g.H - 82);
        ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 3; ctx.strokeRect(14, 68, 102, g.H - 82);
        ctx.fillStyle = '#4ade80'; ctx.font = '900 13px monospace'; ctx.textAlign = 'center';
        ctx.fillText('ESCAPE', 65, 100); ctx.fillText('ZONE', 65, 118);

        // Cyan Hackable Security Terminal at center!
        ctx.fillStyle = termReady ? '#0284c7' : '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
        G.roundRect(ctx, 400, 275, 40, 40, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
        ctx.fillText(termReady ? 'HACK' : 'OFF', 420, 299);

        // Paired Teleport Air-Vents & Glass Relic Display Cases
        vents.forEach(v => {
          ctx.fillStyle = ventCd <= 0 ? '#1e1b4b' : '#1e293b';
          ctx.strokeStyle = ventCd <= 0 ? '#a855f7' : '#475569'; ctx.lineWidth = 3;
          G.roundRect(ctx, v.x - 22, v.y - 18, 44, 36, 8); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
          for (let sy = -8; sy <= 8; sy += 8) { ctx.beginPath(); ctx.moveTo(v.x - 14, v.y + sy); ctx.lineTo(v.x + 14, v.y + sy); ctx.stroke(); }
          ctx.fillStyle = '#e879f9'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
          ctx.fillText(`🌀VENT ${v.tag}`, v.x, v.y - 23);
        });
        relics.forEach(rl => {
          ctx.fillStyle = 'rgba(56,189,248,0.18)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
          G.roundRect(ctx, rl.x - 20, rl.y - 20, 40, 40, 6); ctx.fill(); ctx.stroke();
          if (!rl.got) { ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🏺', rl.x, rl.y + 7); }
        });

        // Pillars
        pillars.forEach(p => {
          ctx.fillStyle = '#334155'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3;
          G.roundRect(ctx, p.x, p.y, p.w, p.h, 8); ctx.fill(); ctx.stroke();
        });

        // Blinking laser beam between right pillars
        if (laserOn) {
          ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(590, 260); ctx.lineTo(590, 330); ctx.stroke();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(590, 260); ctx.lineTo(590, 330); ctx.stroke();
        }

        // Robo-Cat Guards + Spotlight Cones
        guards.forEach(gu => {
          ctx.save(); ctx.translate(gu.x, gu.y); ctx.rotate(gu.ang);
          ctx.fillStyle = carrying > 0 ? 'rgba(239,68,68,0.34)' : 'rgba(239,68,68,0.22)';
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 145, -0.36, 0.36); ctx.closePath(); ctx.fill();
          ctx.restore();
          ctx.fillStyle = '#ea580c'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(gu.x, gu.y, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(gu.x - 5, gu.y - 2, 3.5, 0, Math.PI * 2); ctx.arc(gu.x + 5, gu.y - 2, 3.5, 0, Math.PI * 2); ctx.fill();
        });

        // Vault Loot + Smoke Bomb Pickups
        loot.forEach(l => {
          if (l.got) return;
          if (l.kind === 'cheese') {
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(l.x - 24, l.y + 18); ctx.lineTo(l.x + 24, l.y + 18); ctx.lineTo(l.x + 10, l.y - 22); ctx.closePath(); ctx.fill(); ctx.stroke();
          } else if (l.kind === 'smoke') {
            ctx.fillStyle = '#9333ea'; ctx.strokeStyle = '#e9d5ff'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(l.x, l.y + Math.sin(now / 180) * 4, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fff'; ctx.font = '900 12px monospace'; ctx.textAlign = 'center'; ctx.fillText('💨', l.x, l.y + 5);
          } else {
            G.drawCrownIcon(ctx, l.x, l.y + Math.sin(now / 190 + l.y) * 4, 1);
          }
        });

        G.drawFighter(ctx, px, py, g.player, g.playerIdx, {
          scale: 0.88, facing, runCycle: now / 70,
          expression: caughtCd > 0 ? 'dizzy' : 'sneaky',
          tilt: rollT > 0 ? (now / 32) % 6.28 : 0,
          shieldCount: g.getShields(), magnetOn: g.magnetOn,
          alpha: smokeT > 0 ? 0.35 : (caughtCd > 0 && Math.floor(now / 70) % 2 ? 0.5 : 1),
          nameTag: smokeT > 0 ? 'VANISHED!' : carrying > 0 ? `BAG +${carrying}` : 'YOU'
        });

        g.drawHud(score, timeLeft, DURATION, smokeT > 0 ? `💨 SMOKE ${smokeT.toFixed(1)}s` : carrying > 0 ? `DELIVER +${carrying} ←` : 'GRAB LOOT →');
      }
    };
  }

  // ===========================================================================
  // GAME 6: ALIEN SKATEPARK HAVOC (24s Grind Rails, Ramps, & EMP UFO Blasts!)
  // ===========================================================================
  function createAlienSkatepark(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const GROUND_Y = g.H - 54;
    let timeLeft = DURATION, score = 0, ufosDown = 0, tricks = 0, combo = 1, comboT = 0;
    let px = g.W / 2, py = GROUND_Y, vy = 0, jumpsLeft = 2, facing = 1, invuln = 0, flipT = 0, onPlatKind = '';

    // 5 Elevated Floating Skate Platforms + 2 High Neon Grind Rails + 1 Moving Hover-Platform!
    const platforms = [
      { x: 65,  y: GROUND_Y - 82,  w: 165, kind: 'deck' },
      { x: 670, y: GROUND_Y - 82,  w: 165, kind: 'deck' },
      { x: 270, y: GROUND_Y - 120, w: 360, kind: 'rail' },
      { x: 115, y: GROUND_Y - 195, w: 185, kind: 'rail' },
      { x: 600, y: GROUND_Y - 195, w: 185, kind: 'deck' },
      { x: 365, y: GROUND_Y - 265, w: 170, kind: 'hover', baseX: 365 }
    ];
    // 2 Bounce Spring Pads + 2 Kickflip Ramps!
    const springs = [{ x: 245, y: GROUND_Y }, { x: 655, y: GROUND_Y }];
    const ramps = [{ x: 110, y: GROUND_Y }, { x: 790, y: GROUND_Y }];
    const hoops = [
      { x: 205, y: GROUND_Y - 146, cd: 0 },
      { x: 695, y: GROUND_Y - 146, cd: 0 }
    ];
    const boombox = { x: g.W / 2, y: GROUND_Y - 134, cd: 0, pulse: 0 };

    // 4 Alien Obstacles: UFO Abduction Beams, Rolling Plasma Mines, Laser Drones & Falling Meteors!
    let beams = [];
    let mines = [{ x: 180, y: GROUND_Y - 14, vx: 155 }, { x: 720, y: GROUND_Y - 14, vx: -155 }];
    let lasers = [];
    let meteors = [];
    let pickups = [];
    let beamCd = 0.85, laserCd = 2.4, meteorCd = 1.9, pickCd = 0.4;
    let prevSp = false;

    g.btnHost.innerHTML = `<button id="sk-ollie" type="button" class="act-btn h-8 px-4 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-black cursor-pointer">DOUBLE OLLIE / 360 FLIP (Space)</button>`;
    const ollieBtn = document.getElementById('sk-ollie');

    function doOllie() {
      if (jumpsLeft > 0) {
        vy = jumpsLeft === 2 ? -540 : -495;
        jumpsLeft--; flipT = 0.42; tricks++;
        combo = Math.min(5, combo + 1); comboT = 2.6;
        score += 10 * combo; A.boing();
        g.particles.burst(px, py + 18, '#38bdf8', 10, 140);
      }
    }
    ollieBtn.addEventListener('pointerdown', e => { e.preventDefault(); doOllie(); });
    g.cv.addEventListener('pointerdown', () => doOllie());

    function hurt(msg) {
      if (invuln > 0) return;
      invuln = 1.05; combo = 1; g.shake(0.24);
      if (!g.tryShield(px, py)) {
        const pen = Math.round(18 * g.dmgMult); score = Math.max(0, score - pen); A.zap();
        g.particles.burst(px, py, '#ef4444', 18, 210);
        g.particles.text(px, py - 28, `${msg} -${pen}`, '#ef4444', 18);
      }
    }

    return {
      update(dt, now) {
        timeLeft -= dt; score += dt * 5;
        if (invuln > 0) invuln -= dt;
        if (flipT > 0) flipT -= dt;
        if (comboT > 0) { comboT -= dt; if (comboT <= 0) combo = 1; }

        // Move floating top hover-platform!
        platforms.forEach(p => {
          if (p.kind === 'hover') p.x = p.baseX + Math.sin(now / 650) * 145;
        });

        const sp = !!(g.keys.Space || g.keys.ArrowUp || g.keys.KeyW);
        if (sp && !prevSp) doOllie(); prevSp = sp;

        let dir = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) dir -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) dir += 1;
        if (dir === 0 && g.pointer.active && g.pointer.down && Math.abs(g.pointer.x - px) > 16) {
          dir = g.pointer.x > px ? 1 : -1;
        }
        if (dir !== 0) { facing = dir; px += dir * 355 * g.moveMult * dt; }
        px = Math.max(36, Math.min(g.W - 36, px));

        const prevY = py;
        vy += 1260 * dt; py += vy * dt;
        onPlatKind = '';

        // Platform & Grind Rail Landing!
        if (vy >= 0) {
          for (const p of platforms) {
            if (px + 18 > p.x && px - 18 < p.x + p.w && prevY + 20 <= p.y + 12 && py + 20 >= p.y) {
              py = p.y - 20; vy = 0; jumpsLeft = 2; onPlatKind = p.kind;
              if (p.kind === 'rail') {
                score += dt * 22 * combo; comboT = Math.max(comboT, 1.5);
                if (Math.random() < 0.35) g.particles.burst(px, p.y, '#38bdf8', 2, 70);
              }
              break;
            }
          }
        }
        if (py >= GROUND_Y) { py = GROUND_Y; vy = 0; jumpsLeft = 2; onPlatKind = 'ground'; }

        // Bounce Spring Pads!
        springs.forEach(s => {
          if (Math.abs(px - s.x) < 28 && Math.abs(py - GROUND_Y) < 16 && vy >= 0) {
            vy = -720; jumpsLeft = 1; flipT = 0.6; combo = Math.min(5, combo + 1); comboT = 3.0;
            score += 25; A.perfect();
            g.particles.burst(s.x, GROUND_Y, '#4ade80', 16, 200);
            g.particles.text(s.x, GROUND_Y - 34, `SPRING LAUNCH ×${combo}!`, '#4ade80', 17);
          }
        });

        // Kickflip Ramps!
        ramps.forEach(r => {
          if (Math.abs(px - r.x) < 28 && py >= GROUND_Y - 10 && Math.abs(dir) > 0) {
            vy = -610; jumpsLeft = 1; flipT = 0.55; tricks++; combo = Math.min(5, combo + 1); comboT = 3.0;
            score += 22 * combo; A.boing();
            g.particles.burst(px, py + 14, '#facc15', 12, 160);
            g.particles.text(px, py - 28, `KICKFLIP ×${combo}!`, '#facc15', 17);
          }
        });

        // Rolling Alien Plasma Mines along ground!
        mines.forEach(m => {
          m.x += m.vx * dt;
          if (m.x < 45 || m.x > g.W - 45) m.vx *= -1;
          if (Math.hypot(px - m.x, py - m.y) < 30) hurt('PLASMA MINE!');
        });

        // Hovering Laser Turret Drones firing across platforms!
        laserCd -= dt;
        if (laserCd <= 0) {
          laserCd = 2.2;
          const fromL = Math.random() < 0.5;
          const ly = [GROUND_Y - 24, GROUND_Y - 104, GROUND_Y - 144, GROUND_Y - 215][Math.floor(Math.random() * 4)];
          lasers.push({ x: fromL ? -20 : g.W + 20, y: ly, vx: (fromL ? 1 : -1) * 330 });
          A.shoot();
        }
        lasers = lasers.filter(l => {
          l.x += l.vx * dt;
          if (Math.hypot(px - l.x, py - l.y) < 24) { hurt('DRONE LASER!'); return false; }
          return l.x > -40 && l.x < g.W + 40;
        });

        // Falling Space Meteors!
        meteorCd -= dt;
        if (meteorCd <= 0) {
          meteorCd = 1.75;
          meteors.push({ x: 80 + Math.random() * (g.W - 160), y: 60, vy: 220 + Math.random() * 90 });
        }
        meteors = meteors.filter(mt => {
          mt.y += mt.vy * dt;
          if (Math.hypot(px - mt.x, py - mt.y) < 26) { hurt('METEOR HIT!'); return false; }
          return mt.y < GROUND_Y + 12;
        });

        // UFO Abduction Tractor Beams!
        beamCd -= dt;
        if (beamCd <= 0 && beams.length < 3) {
          beams.push({ x: 95 + Math.random() * (g.W - 190), warn: 1.0, active: 1.05 });
          beamCd = 1.45; A.alert();
        }
        beams.forEach(b => {
          if (b.warn > 0) b.warn -= dt;
          else {
            b.active -= dt;
            if (Math.abs(px - b.x) < 34) hurt('ABDUCTED!');
          }
        });
        beams = beams.filter(b => b.active > 0);

        // Spawn Alien Cores & EMP Switches across all 5 elevated platforms!
        pickCd -= dt;
        if (pickCd <= 0 && pickups.length < 5) {
          const p = platforms[Math.floor(Math.random() * platforms.length)];
          const isEmp = Math.random() < 0.34;
          pickups.push({ x: p.x + 25 + Math.random() * (p.w - 50), y: p.y - 26, emp: isEmp });
          pickCd = 0.85;
        }
        pickups = pickups.filter(pk => {
          if (g.magnetOn && Math.hypot(pk.x - px, pk.y - py) < 135) { pk.x += (px - pk.x) * dt * 6; pk.y += (py - pk.y) * dt * 6; }
          if (Math.hypot(pk.x - px, pk.y - py) < 34) {
            if (pk.emp) {
              ufosDown++;
              const pts = Math.round((65 + beams.length * 25) * g.goldMult);
              score += pts; beams = []; lasers = []; meteors = [];
              A.boom(); g.shake(0.32); g.hitstop(0.05);
              g.particles.ring(pk.x, pk.y, '#38bdf8', 180, 0.5);
              g.particles.text(pk.x, pk.y - 22, `⚡ EMP BLAST +${pts}!!`, '#38bdf8', 21);
            } else {
              const pts = Math.round(16 * combo * g.goldMult); score += pts; A.coin();
              g.particles.burst(pk.x, pk.y, '#facc15', 10, 150);
              g.particles.text(pk.x, pk.y - 16, `+${pts} (×${combo})`, '#facc15', 15);
            }
            return false;
          }
          return true;
        });

        if ((px <= 52 || px >= g.W - 52) && py >= GROUND_Y - 26 && vy >= -40) {
          vy = -660; jumpsLeft = 2; flipT = 0.55; tricks++;
          score += Math.round(20 * g.goldMult); A.boing();
          g.particles.burst(px, py, '#facc15', 14, 190);
          g.particles.text(px < 200 ? 115 : g.W - 115, py - 34, '🛹 QUARTER-PIPE AIR +20!', '#facc15', 15);
        }
        hoops.forEach(hp => {
          if (hp.cd > 0) hp.cd -= dt;
          if (hp.cd <= 0 && Math.hypot(px - hp.x, py - hp.y) < 38) {
            hp.cd = 3.2; combo = Math.min(5, combo + 1); comboT = 3.0; tricks++;
            const pts = Math.round(50 * g.goldMult); score += pts; A.crown();
            g.particles.ring(hp.x, hp.y, '#facc15', 72, 0.4);
            g.particles.text(hp.x, hp.y - 26, `🔥 HOOP TRICK +${pts}!`, '#facc15', 17);
          }
        });
        if (boombox.cd > 0) boombox.cd -= dt;
        if (boombox.pulse > 0) boombox.pulse -= dt;
        if (boombox.cd <= 0 && Math.hypot(px - boombox.x, py - boombox.y) < 42) {
          boombox.cd = 5.0; boombox.pulse = 0.5;
          const pts = Math.round(45 * g.goldMult); score += pts; A.boom(); g.shake(0.24);
          g.particles.ring(boombox.x, boombox.y, '#ec4899', 230, 0.48);
          g.particles.text(boombox.x, boombox.y - 34, `🔊 SONIC BOOMBOX +${pts}!!`, '#ec4899', 19);
          mines.forEach(m => { m.vx = (m.x < boombox.x ? -1 : 1) * 260; });
          lasers = [];
        }
        if (timeLeft <= 0) g.finishGame(score, `${ufosDown} EMP blasts · ${tricks} tricks`);
      },
      draw(now) {
        const ctx = g.ctx;
        const bg = ctx.createLinearGradient(0, 0, 0, g.H);
        bg.addColorStop(0, '#070b1a'); bg.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);

        // Neon City Skyline Backdrop
        ctx.fillStyle = '#0f172a';
        for (let bx = 20; bx < g.W; bx += 78) {
          const bh = 90 + ((bx * 17) % 140);
          ctx.fillRect(bx, GROUND_Y - bh + 20, 56, bh);
        }

        // Ground Skate Deck
        window.HH.DECOR?.draw(ctx, 'ufo', g.W, g.H, now / 1000);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(0, GROUND_Y + 20, g.W, g.H - GROUND_Y);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(0, GROUND_Y + 20); ctx.lineTo(g.W, GROUND_Y + 20); ctx.stroke();

        // Multi-Tier Floating Platforms, Rails & Moving Hover-Deck!
        platforms.forEach(p => {
          if (p.kind === 'rail') {
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 7; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.w, p.y); ctx.stroke();
            ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2; ctx.stroke();
          } else {
            ctx.fillStyle = p.kind === 'hover' ? '#7e22ce' : '#334155';
            ctx.strokeStyle = p.kind === 'hover' ? '#e879f9' : '#64748b'; ctx.lineWidth = 3;
            G.roundRect(ctx, p.x, p.y, p.w, 16, 6); ctx.fill(); ctx.stroke();
          }
        });

        // Quarter-Pipe Half-Pipe Side Ramps + Floating Neon Trick Hoops + Mega Boombox!
        ctx.fillStyle = '#0ea5e9'; ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(0, GROUND_Y + 20); ctx.lineTo(0, GROUND_Y - 72); ctx.quadraticCurveTo(10, GROUND_Y + 14, 58, GROUND_Y + 20); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(g.W, GROUND_Y + 20); ctx.lineTo(g.W, GROUND_Y - 72); ctx.quadraticCurveTo(g.W - 10, GROUND_Y + 14, g.W - 58, GROUND_Y + 20); ctx.closePath(); ctx.fill(); ctx.stroke();
        hoops.forEach(hp => {
          ctx.save(); ctx.translate(hp.x, hp.y);
          ctx.strokeStyle = hp.cd <= 0 ? '#facc15' : 'rgba(148,163,184,0.4)'; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.ellipse(0, 0, 14, 30, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        });
        ctx.save(); ctx.translate(boombox.x, boombox.y);
        const bs = 1 + (boombox.pulse > 0 ? Math.sin(boombox.pulse * 35) * 0.2 : 0);
        ctx.scale(bs, bs);
        ctx.fillStyle = boombox.cd <= 0 ? '#312e81' : '#1e293b'; ctx.strokeStyle = boombox.cd <= 0 ? '#ec4899' : '#64748b'; ctx.lineWidth = 3;
        G.roundRect(ctx, -28, -18, 56, 32, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(-14, -2, 8, 0, Math.PI * 2); ctx.arc(14, -2, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f472b6'; ctx.font = '900 9px monospace'; ctx.textAlign = 'center';
        ctx.fillText(boombox.cd <= 0 ? '🔊BASS' : Math.ceil(boombox.cd) + 's', 0, -24);
        ctx.restore();

        // Bounce Spring Pads & Kickflip Ramps
        springs.forEach(s => {
          ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#bbf7d0'; ctx.lineWidth = 3;
          G.roundRect(ctx, s.x - 22, GROUND_Y + 6, 44, 14, 5); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#052e16'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center'; ctx.fillText('▲▲', s.x, GROUND_Y + 16);
        });
        ramps.forEach(r => {
          ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(r.x - 26, GROUND_Y + 20); ctx.lineTo(r.x + 26, GROUND_Y + 20); ctx.lineTo(r.x + 26, GROUND_Y - 18); ctx.closePath(); ctx.fill(); ctx.stroke();
        });

        // UFO Saucers + Abduction Tractor Beams
        beams.forEach(b => {
          const uy = 86;
          if (b.warn > 0) {
            ctx.fillStyle = 'rgba(250,204,21,0.16)'; ctx.fillRect(b.x - 32, uy, 64, GROUND_Y - uy + 20);
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.strokeRect(b.x - 32, uy, 64, GROUND_Y - uy + 20); ctx.setLineDash([]);
          } else {
            ctx.fillStyle = 'rgba(74,222,128,0.42)'; ctx.fillRect(b.x - 36, uy, 72, GROUND_Y - uy + 20);
          }
          ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(b.x, uy - 4, 16, Math.PI, 0); ctx.fill();
          ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.ellipse(b.x, uy + 4, 38, 11, 0, 0, Math.PI * 2); ctx.fill();
        });

        // Rolling Alien Plasma Mines, Drone Lasers, & Falling Meteors!
        mines.forEach(m => {
          ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(m.x, m.y, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
        lasers.forEach(l => {
          ctx.fillStyle = '#f43f5e'; G.roundRect(ctx, l.x - 16, l.y - 4, 32, 8, 4); ctx.fill();
        });
        meteors.forEach(mt => {
          ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(mt.x, mt.y, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });

        // Alien Cores & EMP Switches
        pickups.forEach(pk => {
          const bob = Math.sin(now / 160 + pk.x) * 4;
          ctx.fillStyle = pk.emp ? '#38bdf8' : '#facc15';
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(pk.x, pk.y + bob, pk.emp ? 16 : 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (pk.emp) { ctx.fillStyle = '#082f49'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center'; ctx.fillText('EMP', pk.x, pk.y + bob + 3); }
        });

        G.drawFighter(ctx, px, py, g.player, g.playerIdx, {
          scale: 0.94, facing, onSkateboard: true,
          tilt: flipT > 0 ? (now / 26) % 6.28 : 0,
          expression: invuln > 0 ? 'dizzy' : 'excited',
          shieldCount: g.getShields(), magnetOn: g.magnetOn,
          alpha: invuln > 0 && Math.floor(now / 70) % 2 ? 0.5 : 1,
          nameTag: onPlatKind === 'rail' ? `GRIND ×${combo}!` : 'YOU'
        });

        g.drawHud(score, timeLeft, DURATION, `COMBO ×${combo} · EMP: ${ufosDown} · TRICKS: ${tricks}`);
      }
    };
  }

  return { mount };
})();
