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
        <canvas id="mg-cv" width="${W}" height="${H}" class="w-full h-auto block cursor-crosshair"></canvas>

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

        <div id="mg-touchbar" class="px-3 py-2.5 bg-[var(--card)] border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex items-center gap-2 min-w-0">
            <button id="btn-mg-pause" type="button" class="act-btn h-7 px-2.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-[11px] font-black cursor-pointer shrink-0">⏸ Pause</button>
            <button id="btn-mg-fs" type="button" class="act-btn h-7 px-2.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-[11px] font-black cursor-pointer shrink-0" title="Toggle Fullscreen Arena">⛶ Full</button>
            <span class="text-[var(--muted-foreground)] font-semibold truncate">${game.controls}</span>
          </div>
          <div id="mg-btns" class="flex items-center gap-1.5 flex-wrap"></div>
        </div>
      </div>
    `;

    const shellEl = document.getElementById('mg-shell');
    const cv = document.getElementById('mg-cv');
    const ctx = cv.getContext('2d');
    const btnHost = document.getElementById('mg-btns');
    const pauseEl = document.getElementById('mg-pause');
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
      keys[e.code] = true;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    };
    const onKU = e => { keys[e.code] = false; };
    window.addEventListener('keydown', onKD);
    window.addEventListener('keyup', onKU);
    cv.addEventListener('pointerdown', e => { A.unlock(); pointer.down = true; updatePointer(e); });
    cv.addEventListener('pointermove', e => { updatePointer(e); });
    const onPU = () => { pointer.down = false; };
    window.addEventListener('pointerup', onPU);

    let rafId = null;
    let ended = false;
    registerCleanup(() => {
      window.removeEventListener('keydown', onKD);
      window.removeEventListener('keyup', onKU);
      window.removeEventListener('pointerup', onPU);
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
      W, H, ctx, cv, btnHost, particles, keys, pointer,
      player, playerIdx, rivals, color, cls,
      get moveMult() { return starTimer > 0 ? baseMoveMult * 1.28 : baseMoveMult; },
      cdMult, dmgMult, goldMult, diffMult, magnetOn, activeItem, scoreToBeat,
      getShields: () => shields,
      isStarActive: () => starTimer > 0,
      getStarTimer: () => starTimer,
      shake: (s) => { shake = Math.max(shake, s); },
      hitstop: (s) => { hitstop = Math.max(hitstop, s); },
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
        player.fails++;
        return false;
      },
      drawHud: (score, timeLeft, totalTime, extraLeft = '') => {
        // Sleek in-canvas arcade HUD bar across top
        ctx.save();
        ctx.fillStyle = 'rgba(10,12,20,0.82)';
        G.roundRect(ctx, 14, 12, W - 28, 44, 12); ctx.fill();
        ctx.strokeStyle = starTimer > 0 ? '#facc15' : 'rgba(255,255,255,0.14)'; ctx.lineWidth = starTimer > 0 ? 2.5 : 1.5; ctx.stroke();

        // Player tag
        ctx.fillStyle = color;
        G.roundRect(ctx, 24, 20, 12, 28, 4); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 15px -apple-system, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(player.name, 44, 34);

        let rx = 44 + ctx.measureText(player.name).width + 12;
        if (starTimer > 0) {
          ctx.fillStyle = '#eab308'; G.roundRect(ctx, rx, 22, 66, 24, 6); ctx.fill();
          ctx.fillStyle = '#18181b'; ctx.font = '900 11px monospace'; ctx.fillText(`🌟${starTimer.toFixed(1)}s`, rx + 6, 34);
          rx += 72;
        }
        if (shields > 0) {
          ctx.fillStyle = '#2563eb'; G.roundRect(ctx, rx, 22, 58, 24, 6); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '800 12px monospace'; ctx.fillText(`🛡️×${shields}`, rx + 7, 34);
          rx += 64;
        }
        if (activeItem === 'double') {
          ctx.fillStyle = '#d97706'; G.roundRect(ctx, rx, 22, 52, 24, 6); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '800 12px monospace'; ctx.fillText('⚡2×', rx + 7, 34);
          rx += 58;
        }
        if (extraLeft) {
          ctx.fillStyle = '#facc15'; ctx.font = '800 13px ui-monospace, monospace';
          ctx.fillText(extraLeft, rx + 4, 34);
        }

        // Center Timer Bar
        const bw = 220, bx = W / 2 - bw / 2;
        ctx.fillStyle = 'rgba(255,255,255,0.14)'; G.roundRect(ctx, bx, 26, bw, 14, 7); ctx.fill();
        const frac = Math.max(0, Math.min(1, timeLeft / totalTime));
        ctx.fillStyle = timeLeft < 5 ? '#ef4444' : color;
        G.roundRect(ctx, bx, 26, bw * frac, 14, 7); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 12px ui-monospace, monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${Math.max(0, timeLeft).toFixed(1)}s`, W / 2, 33.5);

        // Right Score + Beat Badge
        ctx.textAlign = 'right';
        ctx.fillStyle = '#facc15'; ctx.font = '900 20px ui-monospace, monospace';
        ctx.fillText(`${Math.floor(score)} PTS`, W - 26, 34);

        if (scoreToBeat !== null && scoreToBeat !== undefined && scoreToBeat > 0) {
          const eff = activeItem === 'double' ? Math.floor(score) * 2 : Math.floor(score);
          const ahead = eff > scoreToBeat;
          ctx.fillStyle = ahead ? '#22c55e' : '#94a3b8';
          ctx.font = '800 12px ui-monospace, monospace';
          ctx.fillText(ahead ? `AHEAD! (${scoreToBeat})` : `BEAT ${scoreToBeat}`, W - 140, 34);
        }
        ctx.restore();
      },
      finishGame: (score, detail) => {
        if (ended) return;
        ended = true;
        A.finish();
        finishBannerT = 1.25;
        finishPayload = { value: Math.max(0, Math.floor(score)), detail };
      }
    };

    // Instantiate the chosen mini-game module (6 Core + 4 Extra + 4 Ultra Giant-World Games = 14!)
    let gameCtrl;
    const EX = window.HH.MINIGAMES_EXTRA || {};
    const UL = window.HH.MINIGAMES_ULTRA || {};
    switch (game.id) {
      case 'smash':     gameCtrl = createBattleBallSmash(api); break;
      case 'boss':      gameCtrl = createRoboCatBoss(api); break;
      case 'obby':      gameCtrl = createVolcanoObby(api); break;
      case 'wheel':     gameCtrl = createTurboWheelGP(api); break;
      case 'heist':     gameCtrl = createLaserVaultHeist(api); break;
      case 'ufo':       gameCtrl = createAlienSkatepark(api); break;
      case 'pirate':    gameCtrl = EX.createPirateCannonClash(api); break;
      case 'gladiator': gameCtrl = EX.createGladiatorSwordArena(api); break;
      case 'jetpack':   gameCtrl = EX.createJetpackAsteroidBlitz(api); break;
      case 'dungeon':   gameCtrl = EX.createLavaDungeonPinball(api); break;
      case 'tanks':     gameCtrl = UL.createHamsterTankRoyale(api); break;
      case 'zombies':   gameCtrl = UL.createZombieCheeseSurvival(api); break;
      case 'derby':     gameCtrl = UL.createMonsterTruckDerby(api); break;
      case 'dogfight':  gameCtrl = UL.createSkyJetDogfight(api); break;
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
        gameCtrl.update(playDt, now);
        particles.update(playDt);
      }

      // Render frame with screen shake
      ctx.save();
      if (shake > 0) ctx.translate((Math.random() - 0.5) * shake * 32, (Math.random() - 0.5) * shake * 26);
      gameCtrl.draw(now);
      particles.draw(ctx);
      ctx.restore();

      // Countdown / GO / FINISH Arcade Overlays
      if (cdTimer > 0) {
        const num = Math.max(1, Math.ceil(cdTimer / 0.7));
        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.fillRect(0, 0, W, H);
        ctx.font = '900 96px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 10; ctx.strokeStyle = '#09090b'; ctx.strokeText(String(num), W / 2, H / 2);
        ctx.fillStyle = '#facc15'; ctx.fillText(String(num), W / 2, H / 2);
        ctx.font = '800 18px -apple-system, sans-serif'; ctx.fillStyle = '#ffffff';
        ctx.fillText(game.name.toUpperCase(), W / 2, H / 2 + 68);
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
    let loot = [{ x: cx + 120, y: cy }];
    let tntCd = 3.5, lootCd = 2.0;

    g.btnHost.innerHTML = `<button id="sm-boost" type="button" class="act-btn h-8 px-3 rounded-lg bg-[#f05228] text-white font-black cursor-pointer">BOOST RAM (Space)</button>`;
    const boostBtn = document.getElementById('sm-boost');

    function triggerBoost() {
      if (me.respawnT > 0 || me.boostCd > 0) return;
      me.boostCd = 1.65 * g.cdMult;
      me.boostT = 0.28;
      let dx = 0, dy = 0;
      if (g.keys.KeyA || g.keys.ArrowLeft) dx -= 1;
      if (g.keys.KeyD || g.keys.ArrowRight) dx += 1;
      if (g.keys.KeyW || g.keys.ArrowUp) dy -= 1;
      if (g.keys.KeyS || g.keys.ArrowDown) dy += 1;
      if (dx === 0 && dy === 0) { dx = g.pointer.x - me.x; dy = g.pointer.y - me.y; }
      const len = Math.hypot(dx, dy) || 1;
      me.vx = (dx / len) * 560 * g.moveMult;
      me.vy = (dy / len) * 560 * g.moveMult;
      A.dash();
      g.particles.burst(me.x, me.y, g.color, 14, 170);
    }
    boostBtn.addEventListener('pointerdown', e => { e.preventDefault(); triggerBoost(); });

    function explodeTnt(tx, ty) {
      A.boom(); g.shake(0.32); g.hitstop(0.05);
      g.particles.burst(tx, ty, '#f97316', 28, 320, 6, 0.55);
      g.particles.ring(tx, ty, '#fde047', 130, 0.45);
      const blast = (b, isMe) => {
        if (b.respawnT > 0) return;
        const dx = b.x - tx, dy = b.y - ty, d = Math.hypot(dx, dy) || 1;
        if (d < 155) {
          const f = (1 - d / 155) * 540 * (isMe ? g.dmgMult : 1.15);
          b.vx += (dx / d) * f; b.vy += (dy / d) * f;
          if (!isMe) b.lastHitByMe = 3.2;
        }
      };
      blast(me, true);
      bots.forEach(b => blast(b, false));
    }

    function collideBalls(a, b, aIsMe, bIsMe) {
      if (a.respawnT > 0 || b.respawnT > 0) return;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      const minD = a.r + b.r;
      if (d > 0 && d < minD) {
        const nx = dx / d, ny = dy / d, ov = minD - d;
        a.x -= nx * ov * 0.5; a.y -= ny * ov * 0.5;
        b.x += nx * ov * 0.5; b.y += ny * ov * 0.5;
        const rvx = b.vx - a.vx, rvy = b.vy - a.vy;
        const vn = rvx * nx + rvy * ny;
        if (vn < 0) {
          const boostA = a.boostT > 0 ? 1.75 : 1.05;
          const boostB = b.boostT > 0 ? 1.75 : 1.05;
          const tankBonus = (aIsMe && g.cls === 'tank') ? 1.25 : 1;
          const imp = -vn * 1.1;
          a.vx -= nx * imp * boostB * (aIsMe ? g.dmgMult : 1);
          a.vy -= ny * imp * boostB * (aIsMe ? g.dmgMult : 1);
          b.vx += nx * imp * boostA * tankBonus;
          b.vy += ny * imp * boostA * tankBonus;
          if (aIsMe) b.lastHitByMe = 3.5;
          if (bIsMe) a.lastHitByMe = 3.5;
          A.crash(); g.shake(0.14);
          g.particles.burst((a.x + b.x) / 2, (a.y + b.y) / 2, '#facc15', 10, 180);
          if ((aIsMe && a.boostT > 0) || (bIsMe && b.boostT > 0)) {
            score += 12; g.hitstop(0.035);
            g.particles.text((a.x + b.x) / 2, (a.y + b.y) / 2 - 20, 'SLAM +12!', '#facc15', 16);
          }
        }
      }
    }

    return {
      update(dt) {
        timeLeft -= dt;
        arenaR = Math.max(132, 215 - ((DURATION - timeLeft) / DURATION) * 78);
        score += dt * 4;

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
          loot.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }); lootCd = 2.4;
        }
        loot = loot.filter(l => {
          if (g.magnetOn && me.respawnT <= 0 && Math.hypot(l.x - me.x, l.y - me.y) < 130) {
            l.x += (me.x - l.x) * dt * 6; l.y += (me.y - l.y) * dt * 6;
          }
          if (me.respawnT <= 0 && Math.hypot(me.x - l.x, me.y - l.y) < 38) {
            crowns++; const pts = Math.round(25 * g.goldMult); score += pts; A.coin();
            g.particles.burst(l.x, l.y, '#facc15', 14, 160);
            g.particles.text(l.x, l.y - 16, `+${pts} CROWN!`, '#facc15', 16);
            return false;
          }
          return Math.hypot(l.x - cx, l.y - cy) < arenaR - 10;
        });

        if (timeLeft <= 0) g.finishGame(score, `${kos} KOs · ${crowns} crowns`);
      },
      draw(now) {
        const ctx = g.ctx;
        const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, 560);
        bg.addColorStop(0, '#161b2e'); bg.addColorStop(1, '#06080f');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);

        // Starry void beneath platform
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        for (let i = 0; i < 28; i++) ctx.fillRect((i * 97) % g.W, (i * 59) % g.H, 2, 2);

        // Danger shrink ring warning
        ctx.strokeStyle = 'rgba(239,68,68,0.25)'; ctx.lineWidth = 4; ctx.setLineDash([12, 10]);
        ctx.beginPath(); ctx.arc(cx, cy, arenaR + 18, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);

        // Neon Sumo Arena Deck
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = arenaR < 165 ? '#ef4444' : '#38bdf8'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(cx, cy, arenaR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, arenaR * 0.55, 0, Math.PI * 2); ctx.stroke();

        // TNT Barrels
        tnts.forEach(t => {
          ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.5;
          G.roundRect(ctx, t.x - 16, t.y - 16, 32, 32, 6); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fef08a'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('TNT', t.x, t.y + 1);
        });

        // Floating Golden Crowns
        loot.forEach(l => G.drawCrownIcon(ctx, l.x, l.y + Math.sin(now / 180 + l.x) * 4, 1.05));

        // Draw AI Rival Battle Balls
        bots.forEach(b => {
          if (b.respawnT > 0) return;
          G.drawFighter(ctx, b.x, b.y, b.player, b.idx, {
            scale: 0.88, inBall: true, tilt: b.spin, expression: b.boostT > 0 ? 'excited' : 'happy', nameTag: b.player.name
          });
        });

        // Draw Player Battle Ball
        if (me.respawnT <= 0) {
          G.drawFighter(ctx, me.x, me.y, g.player, g.playerIdx, {
            scale: 0.92, inBall: true, tilt: me.spin,
            expression: me.boostT > 0 ? 'excited' : 'happy',
            shieldCount: g.getShields(), magnetOn: g.magnetOn,
            alpha: me.invuln > 0 && Math.floor(now / 70) % 2 ? 0.5 : 1,
            nameTag: 'YOU'
          });
        }

        g.drawHud(score, timeLeft, DURATION, `KOs: ${kos}`);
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
          const shots = spreadT > 0 ? [-0.2, 0, 0.2] : [0];
          shots.forEach(off => {
            bullets.push({ x: px, y: py, vx: Math.cos(baseA + off) * 560, vy: Math.sin(baseA + off) * 560 });
          });
          A.shoot();
        }

        laserAngle += dt * (0.95 + phase * 0.22);

        // Boss Fireballs
        orbCd -= dt;
        if (orbCd <= 0) {
          const base = Math.atan2(py - cy, px - cx);
          const cnt = phase >= 3 ? 3 : phase === 2 ? 2 : 1;
          for (let i = 0; i < cnt; i++) {
            const ang = base + (i - (cnt - 1) / 2) * 0.34;
            orbs.push({ x: cx + Math.cos(ang) * 44, y: cy + Math.sin(ang) * 44, vx: Math.cos(ang) * (205 + phase * 25), vy: Math.sin(ang) * (205 + phase * 25) });
          }
          orbCd = Math.max(0.58, 1.05 - phase * 0.12);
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

        if (timeLeft <= 0) g.finishGame(score, `${breaks} phases · ${dronesDown} drones`);
      },
      draw(now) {
        const ctx = g.ctx;
        ctx.fillStyle = '#0c0f18'; ctx.fillRect(0, 0, g.W, g.H);
        ctx.strokeStyle = '#192030'; ctx.lineWidth = 1.5;
        for (let x = 45; x < g.W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, g.H); ctx.stroke(); }
        for (let y = 60; y < g.H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(g.W, y); ctx.stroke(); }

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
    let timeLeft = DURATION, score = 0, stomps = 0, gems = 0;
    const px = 210;
    let py = 280, vy = 0, jumps = 2, dashT = 0, dashCd = 0, oofT = 0, dist = 0, fireCd = 1.9;
    let plats = [{ x: 40, y: 340, baseY: 340, w: 320, type: 'solid', stepped: false, fall: 0, ph: 0 }];
    let slimes = [], coins = [], fireballs = [];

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
      const type = r < 0.2 ? 'spring' : r < 0.42 ? 'crumble' : r < 0.62 ? 'moving' : 'solid';
      const w = type === 'spring' ? 96 : 130 + Math.random() * 75;
      const y = 215 + Math.random() * 145;
      plats.push({ x, y, baseY: y, w, type, stepped: false, fall: 0, ph: Math.random() * 6 });
      if (type === 'solid' && Math.random() < 0.48) {
        slimes.push({ x: x + w * 0.5, y: y - 16, minX: x + 20, maxX: x + w - 20, dir: 1, alive: true });
      }
      if (Math.random() < 0.8) {
        coins.push({ x: x + w * 0.5, y: y - 52, gold: Math.random() < 0.28, got: false });
      }
    }
    let nx = 410; while (nx < g.W + 360) { spawnPlat(nx); nx += 210 + Math.random() * 70; }

    let prevSpace = false, prevDash = false;
    function doJump() { if (jumps > 0) { vy = jumps === 2 ? -510 : -455; jumps--; A.boing(); g.particles.burst(px, py + 18, '#fde047', 6, 90, 3, 0.25); } }
    function doDash() { if (dashCd <= 0) { dashT = 0.28; dashCd = 1.55 * g.cdMult; vy = 0; A.dash(); g.particles.burst(px, py, '#38bdf8', 12, 160); } }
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

        const spd = (dashT > 0 ? 520 : (270 + (DURATION - timeLeft) * 5.5)) * g.moveMult;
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
            py = top - 22; p.stepped = true;
            if (p.type === 'spring') {
              vy = -660; jumps = 1; score += 15; A.perfect();
              g.particles.burst(px, top, '#4ade80', 14, 170);
              g.particles.text(px, py - 24, 'SPRING +15!', '#4ade80', 17);
            } else { vy = 0; jumps = 2; }
          }
        });
        plats = plats.filter(p => p.x + p.w > -60 && p.fall < 180);
        const rm = plats.reduce((m, p) => Math.max(m, p.x + p.w), 0);
        if (rm < g.W + 240) spawnPlat(rm + 75 + Math.random() * 75);

        // Stompable Slimes!
        slimes.forEach(s => {
          s.x -= spd * dt; s.minX -= spd * dt; s.maxX -= spd * dt;
          s.x += s.dir * 55 * dt;
          if (s.x < s.minX) s.dir = 1; if (s.x > s.maxX) s.dir = -1;
          if (s.alive && Math.hypot(s.x - px, s.y - py) < 34) {
            if (vy > 40 || dashT > 0 || py < s.y - 6) {
              s.alive = false; stomps++; vy = -440; jumps = 1;
              const pts = Math.round(35 * g.goldMult); score += pts; A.pop(5); g.hitstop(0.035);
              g.particles.burst(s.x, s.y, '#4ade80', 16, 190);
              g.particles.text(s.x, s.y - 18, `STOMP +${pts}!`, '#4ade80', 18);
            } else {
              s.alive = false;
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

        if (timeLeft <= 0) g.finishGame(score, `${stomps} stomps · ${gems} gems`);
      },
      draw(now) {
        const ctx = g.ctx;
        const bg = ctx.createLinearGradient(0, 0, 0, g.H); bg.addColorStop(0, '#160e16'); bg.addColorStop(1, '#3b150e');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);

        // Parallax Volcano Mountains
        ctx.fillStyle = '#261214';
        for (let i = 0; i < 4; i++) {
          const mx = ((i * 340 - (dist * 0.15) % 340) + 1360) % 1360 - 200;
          ctx.beginPath(); ctx.moveTo(mx, g.H); ctx.lineTo(mx + 150, 175 + (i % 2) * 40); ctx.lineTo(mx + 300, g.H); ctx.fill();
        }

        // Bubbling Lava Pit
        const lg = ctx.createLinearGradient(0, g.H - 58, 0, g.H); lg.addColorStop(0, '#f97316'); lg.addColorStop(1, '#dc2626');
        ctx.fillStyle = lg; ctx.fillRect(0, g.H - 54, g.W, 54);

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
    const DURATION = 24.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const LANES = [205, 310, 415];
    let timeLeft = DURATION, score = 0, lane = 1, py = LANES[1], jumpY = 0, jumpVy = 0;
    let speed = 340, fever = 0, nitroT = 0, trackOffset = 0, smashes = 0, bonkT = 0;
    let props = [], spawnCd = 0.5;
    let prevUp = false, prevDn = false, prevSp = false, prevN = false;

    const rivals = g.rivals.slice(0, 3).map((rv, i) => ({
      idx: rv.idx, player: rv.player, lane: i % 3, x: 420 + i * 130, spinT: 0
    }));

    g.btnHost.innerHTML = `
      <button id="gp-u" type="button" class="act-btn h-8 px-3 rounded-lg bg-[var(--content)] border border-[var(--border)] font-black cursor-pointer">▲ Lane</button>
      <button id="gp-d" type="button" class="act-btn h-8 px-3 rounded-lg bg-[var(--content)] border border-[var(--border)] font-black cursor-pointer">▼ Lane</button>
      <button id="gp-j" type="button" class="act-btn h-8 px-3 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-black cursor-pointer">JUMP (Spc)</button>
      <button id="gp-n" type="button" class="act-btn h-8 px-3 rounded-lg bg-[#d97706] text-white font-black cursor-pointer opacity-45">NITRO (E)</button>
    `;
    const bU = document.getElementById('gp-u'), bD = document.getElementById('gp-d'), bJ = document.getElementById('gp-j'), bN = document.getElementById('gp-n');
    const upLane = () => { if (lane > 0) { lane--; A.click(); } };
    const dnLane = () => { if (lane < 2) { lane++; A.click(); } };
    const doJump = () => { if (jumpY <= 2) { jumpVy = 460; A.boing(); } };
    const doNitro = () => {
      if (fever < 100 || nitroT > 0) return;
      fever = 0; nitroT = 3.6; speed = 640; A.boom(); g.shake(0.25);
      g.particles.burst(190, py, '#facc15', 22, 240);
      g.particles.text(190, py - 34, 'FEVER NITRO!!', '#facc15', 22);
    };
    bU.addEventListener('pointerdown', e => { e.preventDefault(); upLane(); });
    bD.addEventListener('pointerdown', e => { e.preventDefault(); dnLane(); });
    bJ.addEventListener('pointerdown', e => { e.preventDefault(); doJump(); });
    bN.addEventListener('pointerdown', e => { e.preventDefault(); doNitro(); });
    g.cv.addEventListener('pointerdown', () => {
      if (g.pointer.y < 258) lane = 0; else if (g.pointer.y < 362) lane = 1; else lane = 2;
    });

    return {
      update(dt) {
        timeLeft -= dt;
        if (bonkT > 0) bonkT -= dt; if (nitroT > 0) nitroT -= dt;
        const u = !!(g.keys.KeyW || g.keys.ArrowUp); if (u && !prevUp) upLane(); prevUp = u;
        const d = !!(g.keys.KeyS || g.keys.ArrowDown); if (d && !prevDn) dnLane(); prevDn = d;
        const s = !!g.keys.Space; if (s && !prevSp) doJump(); prevSp = s;
        const n = !!(g.keys.KeyE || g.keys.ShiftLeft || g.keys.ShiftRight); if (n && !prevN) doNitro(); prevN = n;

        const targetSpd = (nitroT > 0 ? 640 : 380) * g.moveMult;
        speed += (targetSpd - speed) * Math.min(1, dt * 3);
        trackOffset = (trackOffset + speed * dt) % 90;
        score += (speed / 28) * dt;
        py += (LANES[lane] - py) * Math.min(1, dt * 16);
        if (jumpY > 0 || jumpVy > 0) { jumpY += jumpVy * dt; jumpVy -= 1180 * dt; if (jumpY <= 0) { jumpY = 0; jumpVy = 0; } }
        bN.style.opacity = (fever >= 100 && nitroT <= 0) ? '1' : '0.4';

        spawnCd -= dt;
        if (spawnCd <= 0) {
          const ln = Math.floor(Math.random() * 3);
          const r = Math.random();
          const type = r < 0.25 ? 'boost' : r < 0.58 ? 'seed' : 'tire';
          props.push({ type, lane: ln, x: g.W + 50, active: true });
          spawnCd = Math.max(0.36, 0.72 - (DURATION - timeLeft) * 0.012);
        }

        const px = 190;
        props.forEach(pr => {
          pr.x -= speed * dt;
          const sameLane = pr.lane === lane || (pr.type === 'seed' && g.magnetOn && Math.abs(pr.lane - lane) <= 1);
          if (pr.active && sameLane && Math.abs(pr.x - px) < 36) {
            if (pr.type === 'boost') {
              pr.active = false; speed = Math.min(620, speed + 170); fever = Math.min(100, fever + 26); score += 16; A.dash();
              g.particles.burst(px, py, '#22c55e', 14, 170);
              g.particles.text(px, py - 24, 'TURBO PAD +16!', '#4ade80', 16);
            } else if (pr.type === 'seed') {
              pr.active = false; fever = Math.min(100, fever + 16);
              const pts = Math.round(22 * g.goldMult); score += pts; A.coin();
              g.particles.text(px, py - 24, `+${pts} SEED!`, '#facc15', 16);
            } else if (nitroT > 0) {
              pr.active = false; smashes++; score += 35; A.boom(); g.shake(0.16);
              g.particles.burst(pr.x, py, '#f97316', 18, 220);
              g.particles.text(pr.x, py - 24, 'SMASH +35!', '#f97316', 18);
            } else if (jumpY < 32) {
              pr.active = false;
              if (!g.tryShield(px, py)) {
                bonkT = 0.5; speed = 200; g.shake(0.22);
                const pen = Math.round(16 * g.dmgMult); score = Math.max(0, score - pen); A.bonk();
                g.particles.text(px, py - 24, `TIRE! -${pen}`, '#ef4444', 17);
              }
            }
          }
        });
        props = props.filter(pr => pr.active && pr.x > -60);

        // Live Rival Racers on the 3 lanes!
        rivals.forEach(rv => {
          if (rv.spinT > 0) rv.spinT -= dt;
          rv.x += (345 - speed) * dt;
          if (rv.x < -70) { rv.x = g.W + 120 + Math.random() * 180; rv.lane = Math.floor(Math.random() * 3); }
          if (rv.x > g.W + 280) rv.x = -50;
          if (rv.spinT <= 0 && rv.lane === lane && Math.abs(rv.x - px) < 40 && nitroT > 0) {
            rv.spinT = 1.4; smashes++; score += 45; A.boom(); g.shake(0.2);
            g.particles.burst(rv.x, LANES[rv.lane], '#facc15', 18, 220);
            g.particles.text(rv.x, LANES[rv.lane] - 28, `SPINOUT +45!`, '#facc15', 19);
          }
        });

        if (timeLeft <= 0) g.finishGame(score, `${smashes} nitro smashes`);
      },
      draw(now) {
        const ctx = g.ctx;
        ctx.fillStyle = '#141320'; ctx.fillRect(0, 0, g.W, g.H);
        // Upper stadium crowd lights
        for (let i = 0; i < 12; i++) {
          ctx.fillStyle = i % 2 === 0 ? 'rgba(250,204,21,0.16)' : 'rgba(56,189,248,0.14)';
          ctx.beginPath(); ctx.arc(45 + i * 78, 108, 22, 0, Math.PI * 2); ctx.fill();
        }
        // 3 Speedway Lanes
        LANES.forEach((ly, i) => {
          ctx.fillStyle = i % 2 === 0 ? '#232530' : '#1b1d27';
          ctx.fillRect(0, ly - 52, g.W, 104);
          ctx.strokeStyle = 'rgba(250,204,21,0.45)'; ctx.lineWidth = 3; ctx.setLineDash([42, 48]);
          ctx.lineDashOffset = trackOffset;
          ctx.beginPath(); ctx.moveTo(0, ly + 52); ctx.lineTo(g.W, ly + 52); ctx.stroke(); ctx.setLineDash([]);
        });

        props.forEach(pr => {
          const ly = LANES[pr.lane];
          if (pr.type === 'boost') {
            ctx.fillStyle = '#16a34a'; G.roundRect(ctx, pr.x - 28, ly - 22, 56, 44, 8); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.font = '900 18px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('>>>', pr.x, ly + 1);
          } else if (pr.type === 'seed') {
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.ellipse(pr.x, ly, 11, 16, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          } else {
            ctx.fillStyle = '#18181b'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(pr.x, ly, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
        });

        rivals.forEach(rv => {
          G.drawFighter(ctx, rv.x, LANES[rv.lane] - 6, rv.player, rv.idx, {
            scale: 0.92, facing: 1, runCycle: now / 45,
            tilt: rv.spinT > 0 ? (now / 40) % 6.28 : 0, expression: rv.spinT > 0 ? 'dizzy' : 'excited',
            nameTag: rv.player.name
          });
        });

        G.drawFighter(ctx, 190, py - 8 - jumpY, g.player, g.playerIdx, {
          scale: 1.0, facing: 1, runCycle: now / 35,
          expression: bonkT > 0 ? 'dizzy' : nitroT > 0 ? 'excited' : 'happy',
          shieldCount: nitroT > 0 ? 1 : g.getShields(), magnetOn: g.magnetOn, nameTag: 'YOU'
        });

        g.drawHud(score, timeLeft, DURATION, nitroT > 0 ? 'NITRO ACTIVE!' : `FEVER ${Math.floor(fever)}%`);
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
    let smokes = 1, smokeT = 0;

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

        if (laserOn && !invisible && Math.abs(px - 590) < 16 && py > 258 && py < 332) busted('LASER TRIP!');

        // Guard patrol + spotlight cone check
        guards.forEach((gu, i) => {
          const alertSpeed = carrying > 0 ? 132 : 105;
          gu.y += gu.dir * alertSpeed * dt;
          if (gu.y < gu.minY) gu.dir = 1; if (gu.y > gu.maxY) gu.dir = -1;
          gu.ang = Math.PI + Math.sin(timeLeft * 2.2 + i * 2) * 0.65;
          const dx = px - gu.x, dy = py - gu.y, dist = Math.hypot(dx, dy);
          if (!invisible && dist < 145) {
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

        if (timeLeft <= 0) g.finishGame(score, `${hauls} vault deliveries`);
      },
      draw(now) {
        const ctx = g.ctx;
        ctx.fillStyle = '#0d1322'; ctx.fillRect(0, 0, g.W, g.H);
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
    const DURATION = 24.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const GROUND_Y = g.H - 68;
    const RAIL_Y = GROUND_Y - 78;
    let timeLeft = DURATION, score = 0, ufosDown = 0, tricks = 0;
    let px = g.W / 2, py = GROUND_Y, vy = 0, facing = 1, grinding = false, invuln = 0, flipT = 0;
    let beams = [], waves = [], pickups = [], beamCd = 0.9, waveCd = 2.6, pickCd = 0.55;
    let prevSp = false;

    g.btnHost.innerHTML = `<button id="sk-ollie" type="button" class="act-btn h-8 px-4 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-black cursor-pointer">OLLIE / 360 FLIP (Space)</button>`;
    const ollieBtn = document.getElementById('sk-ollie');
    function doOllie() {
      if (py >= GROUND_Y - 4 || grinding) {
        vy = -520; grinding = false; flipT = 0.45; tricks++; score += 10; A.boing();
        g.particles.burst(px, py + 18, '#38bdf8', 10, 130);
      }
    }
    ollieBtn.addEventListener('pointerdown', e => { e.preventDefault(); doOllie(); });
    g.cv.addEventListener('pointerdown', () => doOllie());

    return {
      update(dt) {
        timeLeft -= dt; score += dt * 5;
        if (invuln > 0) invuln -= dt; if (flipT > 0) flipT -= dt;
        const sp = !!(g.keys.Space || g.keys.ArrowUp || g.keys.KeyW);
        if (sp && !prevSp) doOllie(); prevSp = sp;

        let dir = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) dir -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) dir += 1;
        if (dir === 0 && g.pointer.active && g.pointer.down) {
          if (Math.abs(g.pointer.x - px) > 16) dir = g.pointer.x > px ? 1 : -1;
        }
        if (dir !== 0) {
          facing = dir;
          px = Math.max(44, Math.min(g.W - 44, px + dir * 365 * g.moveMult * dt));
        }

        // Kickflip Ramps at x=175 and x=725!
        if (py >= GROUND_Y - 4 && (Math.abs(px - 175) < 30 || Math.abs(px - 725) < 30)) {
          vy = -660; flipT = 0.65; tricks++; score += 18; A.perfect();
          g.particles.burst(px, GROUND_Y, '#facc15', 16, 180);
          g.particles.text(px, py - 32, 'MEGA RAMP +18!', '#facc15', 18);
        }

        const prevY = py;
        vy += 1180 * dt;
        py += vy * dt;

        // Neon Grind Rail (x: 290..610 at RAIL_Y)
        grinding = false;
        if (vy >= 0 && px > 290 && px < 610 && prevY <= RAIL_Y + 12 && py >= RAIL_Y) {
          py = RAIL_Y; vy = 0; grinding = true; score += dt * 32;
          if (Math.random() < 0.35) g.particles.burst(px, RAIL_Y + 22, '#38bdf8', 2, 110, 3, 0.25);
        }
        if (py >= GROUND_Y) { py = GROUND_Y; vy = 0; }

        beamCd -= dt;
        if (beamCd <= 0) {
          const tx = Math.random() < 0.55 ? Math.max(70, Math.min(g.W - 70, px + (Math.random() - 0.5) * 140)) : 80 + Math.random() * (g.W - 160);
          beams.push({ x: tx, w: 82, state: 'warn', timer: 0.95 });
          beamCd = Math.max(0.85, 1.45 - (DURATION - timeLeft) * 0.02);
        }
        waveCd -= dt;
        if (waveCd <= 0) {
          const fl = Math.random() < 0.5;
          waves.push({ x: fl ? -20 : g.W + 20, vx: (fl ? 1 : -1) * 245 });
          waveCd = 2.6;
        }
        pickCd -= dt;
        if (pickCd <= 0 && pickups.length < 4) {
          const r = Math.random();
          if (r < 0.28) pickups.push({ kind: 'emp', x: 90 + Math.random() * (g.W - 180), y: 120 + Math.random() * 140, life: 5 });
          else pickups.push({ kind: 'core', x: 100 + Math.random() * (g.W - 200), y: 140 + Math.random() * 220, life: 5 });
          pickCd = 0.9;
        }

        const hurt = (msg) => {
          if (invuln > 0) return;
          invuln = 0.95; g.shake(0.24);
          if (!g.tryShield(px, py)) {
            const pen = Math.round(20 * g.dmgMult); score = Math.max(0, score - pen); A.bonk();
            g.particles.burst(px, py, '#4ade80', 16, 180);
            g.particles.text(px, py - 24, `${msg} -${pen}`, '#ef4444', 18);
          }
        };

        beams = beams.filter(b => {
          b.timer -= dt;
          if (b.state === 'warn' && b.timer <= 0) { b.state = 'fire'; b.timer = 0.55; A.zap(); }
          if (b.state === 'fire' && Math.abs(px - b.x) < b.w / 2 + 12) hurt('BEAMED!');
          return b.timer > 0;
        });
        waves = waves.filter(wv => {
          wv.x += wv.vx * dt;
          if (py > GROUND_Y - 26 && Math.abs(wv.x - px) < 28) hurt('SHOCKWAVE!');
          return wv.x > -30 && wv.x < g.W + 30;
        });
        pickups = pickups.filter(c => {
          c.life -= dt;
          if (g.magnetOn && Math.hypot(c.x - px, c.y - py) < 145) { c.x += (px - c.x) * dt * 6; c.y += (py - c.y) * dt * 6; }
          if (Math.hypot(c.x - px, c.y - py) < 38) {
            if (c.kind === 'emp') {
              ufosDown++; beams = []; g.shake(0.28); g.hitstop(0.05); A.boom();
              const pts = Math.round(55 * g.goldMult); score += pts;
              g.particles.ring(c.x, c.y, '#38bdf8', 135, 0.45);
              g.particles.text(c.x, c.y - 20, `UFO EMP BLAST +${pts}!`, '#38bdf8', 20);
            } else {
              const pts = Math.round(28 * g.goldMult); score += pts; A.coin();
              g.particles.burst(c.x, c.y, '#facc15', 14, 160);
              g.particles.text(c.x, c.y - 16, `+${pts} CORE!`, '#facc15', 17);
            }
            return false;
          }
          return c.life > 0;
        });

        if (timeLeft <= 0) g.finishGame(score, `${ufosDown} UFOs blasted · ${tricks} tricks`);
      },
      draw(now) {
        const ctx = g.ctx;
        const bg = ctx.createLinearGradient(0, 0, 0, g.H); bg.addColorStop(0, '#070b18'); bg.addColorStop(1, '#1b1836');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);

        // Skatepark ground
        ctx.fillStyle = '#1e293b'; ctx.fillRect(0, GROUND_Y + 26, g.W, g.H - GROUND_Y);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(0, GROUND_Y + 26, g.W, 4);

        // Yellow Kickflip Ramps
        [175, 725].forEach(rx => {
          ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(rx - 36, GROUND_Y + 26); ctx.lineTo(rx + 36, GROUND_Y + 26); ctx.lineTo(rx, GROUND_Y - 12); ctx.closePath(); ctx.fill(); ctx.stroke();
        });

        // Neon Grind Rail
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(290, RAIL_Y + 24); ctx.lineTo(610, RAIL_Y + 24); ctx.stroke();
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(315, RAIL_Y + 26); ctx.lineTo(315, GROUND_Y + 26); ctx.moveTo(585, RAIL_Y + 26); ctx.lineTo(585, GROUND_Y + 26); ctx.stroke();

        // UFOs & Tractor Beams
        beams.forEach(b => {
          ctx.fillStyle = b.state === 'warn' ? 'rgba(250,204,21,0.16)' : 'rgba(74,222,128,0.42)';
          ctx.fillRect(b.x - b.w / 2, 92, b.w, GROUND_Y - 66);
          if (b.state === 'warn') { ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.strokeRect(b.x - b.w / 2, 92, b.w, GROUND_Y - 66); ctx.setLineDash([]); }
          ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(b.x, 78, 18, Math.PI, 0); ctx.fill();
          ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.ellipse(b.x, 86, 40, 12, 0, 0, Math.PI * 2); ctx.fill();
        });

        waves.forEach(wv => {
          ctx.fillStyle = '#f43f5e'; ctx.strokeStyle = '#fda4af'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(wv.x, GROUND_Y + 24, 16, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        });

        pickups.forEach(c => {
          const bob = Math.sin(now / 180 + c.x) * 5;
          if (c.kind === 'emp') {
            ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
            G.roundRect(ctx, c.x - 16, c.y - 16 + bob, 32, 32, 8); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('EMP', c.x, c.y + bob + 1);
          } else {
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(c.x, c.y + bob, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
        });

        G.drawFighter(ctx, px, py, g.player, g.playerIdx, {
          scale: 0.96, facing, onSkateboard: true,
          expression: invuln > 0 ? 'dizzy' : 'excited',
          tilt: flipT > 0 ? (now / 38) % 6.28 : 0,
          shieldCount: g.getShields(), magnetOn: g.magnetOn,
          alpha: invuln > 0 && Math.floor(now / 70) % 2 ? 0.5 : 1,
          nameTag: grinding ? '50-50 GRIND!' : 'YOU'
        });

        g.drawHud(score, timeLeft, DURATION, `EMP: ${ufosDown} · TRICKS: ${tricks}`);
      }
    };
  }

  return { mount };
})();
