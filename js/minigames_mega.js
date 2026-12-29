// 6 BRAND-NEW Complex Real-Time Arcade Mini-Games (Games 15–20)
// 15. Ninja Rooftop Hook & Slash (ninjadojo)
// 16. Giant Mecha Kaiju Stomp (mechbrawl) — 1800x1100 Destructible City + Radar
// 17. Crumbling Sky-Hexagon Royale (lavafloor) — 3-Layer Hex-a-Gone Survival
// 18. Mega Bomb Maze Showdown (bomber) — Chain-Reaction Blasts + Bomb Kick
// 19. Neon Cyber-Circuit Kart Race (cyberdrift) — 1800x1100 Looping Circuit + Radar
// 20. Dragon Tower Vertical Climb (dragonclimb) — Vertical Castle Parkour + Lava
window.HH = window.HH || {};

window.HH.MINIGAMES_MEGA = (() => {
  // Local fighter wrapper mapping (ctx, x, y, radius, player, colorHex, opts) -> window.HH.GFX.drawFighter
  function drawHamster(ctx, x, y, r, player, colorHex, opts = {}) {
    const D = window.HH.DATA, G = window.HH.GFX;
    const slotIdx = (player && typeof player.id === 'number') ? player.id : 0;
    if (opts.blink && Math.floor(performance.now() / 65) % 2 === 0) return;
    if (opts.aura) {
      ctx.save();
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3.5;
      ctx.fillStyle = 'rgba(250,204,21,0.18)';
      ctx.beginPath(); ctx.arc(x, y, r + 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    G.drawFighter(ctx, x, y, player || D.DEFAULT_ROSTER[0], slotIdx, {
      scale: r / 24,
      facing: opts.flip ? -1 : 1,
      runCycle: performance.now() * 0.015,
      expression: opts.aura ? 'excited' : 'normal'
    });
  }

  function drawCheeseCoin(ctx, x, y, r) {
    ctx.save();
    ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(x - r * 0.28, y - r * 0.25, r * 0.28, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Shared clipped Radar Minimap helper for Giant-World games
  function drawMinimap(ctx, W, H, mapW, mapH, px, py, pCol, blips, extraDraw) {
    const mw = 156, mh = Math.round(mw * (mapH / mapW));
    const mx = W - mw - 16, my = H - mh - 16;
    ctx.save();
    ctx.fillStyle = 'rgba(9, 13, 24, 0.84)';
    window.HH.GFX.roundRect(ctx, mx - 4, my - 18, mw + 8, mh + 22, 10); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#94a3b8'; ctx.font = '900 9px monospace'; ctx.textAlign = 'left';
    ctx.fillText('RADAR MAP', mx + 3, my - 6);

    ctx.fillStyle = 'rgba(30,41,59,0.78)';
    ctx.fillRect(mx, my, mw, mh);

    ctx.save();
    ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip();
    if (extraDraw) extraDraw(mx, my, mw / mapW, mh / mapH);
    blips.forEach(b => {
      const bx = mx + (b.x / mapW) * mw;
      const by = my + (b.y / mapH) * mh;
      ctx.fillStyle = b.col;
      ctx.beginPath(); ctx.arc(bx, by, b.r || 2.8, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    // Player bright pulsing dot
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(mx + (px / mapW) * mw, my + (py / mapH) * mh, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pCol;
    ctx.beginPath(); ctx.arc(mx + (px / mapW) * mw, my + (py / mapH) * mh, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // ===========================================================================
  // GAME 15: NINJA ROOFTOP HOOK & SLASH (28s, Grapple Hooks + Katana + Shogun!)
  // ===========================================================================
  function createNinjaRooftop(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, slashCombo = 0, comboT = 0, bossKOs = 0;

    // Player physics
    const px = 190;
    let py = 330, vy = 0, jumps = 0, onGround = false;
    let dashT = 0, dashCd = 0, hurtCd = 0, shurikenCd = 0.25;
    let grapple = null; // { hookRef, t }
    let scrollDist = 0, baseSpeed = 300;
    let spaceWas = false, eWas = false, pWas = false;

    // Skyscraper roofs
    const roofs = [
      { x: 0, y: 380, w: 520, h: 160, col: '#1e1b4b', accent: '#ec4899' },
      { x: 600, y: 340, w: 360, h: 200, col: '#172554', accent: '#38bdf8' }
    ];
    let nextRoofX = 1040;
    const hooks = [];      // { x, y, used }
    const ninjas = [];     // { x, y, hp, throwT, roofY }
    const toriis = [{ x: 420, y: 380, used: false }]; // Glowing Neon Torii Shrine Gates!
    const scrolls = [];    // { x, y, kind }
    const shurikens = [];  // { x, y, vx, vy, friendly }
    const petals = Array.from({ length: 24 }, () => ({
      x: Math.random() * g.W, y: Math.random() * g.H,
      s: 2 + Math.random() * 3, sp: 60 + Math.random() * 90
    }));

    // Shogun Mech-Cat hovering boss on the right!
    const boss = { x: 785, y: 210, hp: 14, maxHp: 14, shootT: 1.8, respawnT: 0, flash: 0 };

    function spawnRoofChunk() {
      const gap = 95 + Math.random() * 115;
      const w = 230 + Math.random() * 240;
      const y = 275 + Math.random() * 135;
      const palette = [
        ['#1e1b4b', '#ec4899'], ['#172554', '#38bdf8'],
        ['#2e1065', '#a855f7'], ['#0f172a', '#22c55e']
      ];
      const pal = palette[Math.floor(Math.random() * palette.length)];
      const rx = nextRoofX + gap;
      roofs.push({ x: rx, y, w, h: 560 - y, col: pal[0], accent: pal[1] });

      // Lantern Grapple Hook over the chasm!
      hooks.push({ x: nextRoofX + gap * 0.55, y: Math.max(105, y - 155), used: false });

      // Golden Scrolls along the arc & roof
      for (let i = 0; i < 3; i++) {
        scrolls.push({ x: rx + 50 + i * 58, y: y - 34 - (i === 1 ? 26 : 0), kind: i === 1 ? 'scroll' : 'coin' });
      }
      // Neon Torii Shrine Gate on rooftop (dash through for +35 & Katana reset!)
      if (Math.random() < 0.65) {
        toriis.push({ x: rx + w * 0.35, y, used: false });
      }
      // Robo-Ninja guard on roof
      if (Math.random() < 0.85) {
        ninjas.push({ x: rx + w * 0.65, y: y - 24, hp: 2, throwT: 0.9 + Math.random() * 0.9, roofY: y });
      }
      nextRoofX = rx + w;
    }
    for (let i = 0; i < 4; i++) spawnRoofChunk();

    g.btnHost.innerHTML = `
      <button id="nj-jump" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">🪝 JUMP / HOOK (Spc)</button>
      <button id="nj-dash" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#ec4899] text-white font-black cursor-pointer">⚔️ KATANA DASH (E)</button>
    `;

    function triggerJumpOrHook() {
      // Check for nearby lantern hook above/ahead
      let best = null, bestD = 230;
      for (const h of hooks) {
        if (h.x < px - 30 || h.x > px + 240) continue;
        const d = Math.hypot(h.x - px, h.y - py);
        if (d < bestD && (!onGround || py > h.y + 45)) { bestD = d; best = h; }
      }
      if (best && !onGround) {
        grapple = { hook: best, t: 0.34 };
        vy = -510;
        jumps = 1;
        if (!best.used) {
          best.used = true;
          score += Math.round(25 * g.goldMult);
          g.particles.text(best.x, best.y - 24, '+25 HOOK SWING!', '#facc15', 15);
          g.particles.ring(best.x, best.y, '#facc15', 52, 0.3);
        }
        A.whoosh();
        return;
      }
      if (jumps < 2) {
        vy = jumps === 0 ? -570 : -510;
        onGround = false;
        jumps++;
        A.hop();
        g.particles.burst(px, py + 18, '#38bdf8', 7, 130, 0.3);
      }
    }

    function triggerKatanaDash() {
      if (dashCd > 0) return;
      dashT = 0.28;
      dashCd = 1.25 * g.cdMult;
      vy = Math.min(vy, -90);
      A.sword();
      g.shake(0.15);
      g.particles.ring(px + 25, py, '#ec4899', 72, 0.25);
      g.particles.burst(px + 30, py, '#38bdf8', 14, 240, 0.32);
    }

    document.getElementById('nj-jump')?.addEventListener('pointerdown', e => { e.preventDefault(); triggerJumpOrHook(); });
    document.getElementById('nj-dash')?.addEventListener('pointerdown', e => { e.preventDefault(); triggerKatanaDash(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) {
          g.finishGame(score, `Shogun KOs: ${bossKOs} · Max Combo: ×${Math.max(1, slashCombo)}`);
          return;
        }
        if (dashCd > 0) dashCd -= dt;
        if (dashT > 0) dashT -= dt;
        if (hurtCd > 0) hurtCd -= dt;
        if (comboT > 0) { comboT -= dt; if (comboT <= 0) slashCombo = 0; }
        if (grapple) { grapple.t -= dt; if (grapple.t <= 0) grapple = null; }

        const spNow = !!(g.keys.Space || g.keys.ArrowUp || g.keys.KeyW);
        const eNow = !!(g.keys.KeyE || g.keys.ShiftLeft || g.keys.ShiftRight);
        const pNow = g.pointer.down;
        if ((spNow && !spaceWas) || (pNow && !pWas)) triggerJumpOrHook();
        if (eNow && !eWas) triggerKatanaDash();
        spaceWas = spNow; eWas = eNow; pWas = pNow;

        const spd = (baseSpeed + (DURATION - timeLeft) * 6.5) * g.moveMult * (dashT > 0 ? 1.85 : 1) * (grapple ? 1.35 : 1);
        scrollDist += spd * dt;
        score += dt * 7;

        // Scroll world
        const dx = spd * dt;
        nextRoofX -= dx;
        for (const r of roofs) r.x -= dx;
        for (const h of hooks) h.x -= dx;
        for (const tr of toriis) {
          tr.x -= dx;
          if (!tr.used && Math.abs(tr.x - px) < 28 && Math.abs((tr.y - 36) - py) < 48) {
            tr.used = true; dashCd = 0;
            const pts = Math.round(35 * g.goldMult); score += pts; A.star();
            g.particles.ring(tr.x, tr.y - 34, '#ec4899', 75, 0.38);
            g.particles.text(tr.x, tr.y - 68, `⛩️ TORII SHRINE +${pts} · KATANA READY!`, '#facc15', 15);
          }
        }
        while (toriis.length > 0 && toriis[0].x < -90) toriis.shift();
        for (const n of ninjas) n.x -= dx;
        for (const s of scrolls) s.x -= dx;
        while (nextRoofX < g.W + 420) spawnRoofChunk();

        // Gravity & platform landing
        const prevY = py;
        vy += (grapple ? 880 : 1480) * dt;
        py += vy * dt;
        onGround = false;
        for (const r of roofs) {
          if (px + 16 > r.x && px - 16 < r.x + r.w && prevY + 20 <= r.y + 12 && py + 20 >= r.y && vy >= 0) {
            py = r.y - 20; vy = 0; onGround = true; jumps = 0;
          }
        }
        // Chasm recovery with automatic ninja smoke-grapple
        if (py > g.H + 35) {
          py = 140; vy = -220; jumps = 1;
          if (!g.tryShield(px, 240)) {
            score = Math.max(0, score - 25);
            A.bonk(); g.shake(0.24);
            g.particles.text(px, 220, 'SMOKE RESCUE -25', '#f97316', 16);
          }
        }

        // Auto-throw shurikens at Robo-Ninjas or Shogun Boss
        shurikenCd -= dt;
        if (shurikenCd <= 0) {
          shurikenCd = 0.34 * g.cdMult;
          let target = boss.respawnT <= 0 ? boss : null;
          for (const n of ninjas) {
            if (n.x > px && n.x < px + 460) { target = n; break; }
          }
          const ang = target ? Math.atan2(target.y - py, target.x - px) : 0;
          shurikens.push({ x: px + 20, y: py - 4, vx: Math.cos(ang) * 650, vy: Math.sin(ang) * 650, friendly: true });
          A.shoot();
        }

        // Update Robo-Ninjas
        for (let i = ninjas.length - 1; i >= 0; i--) {
          const n = ninjas[i];
          if (n.x < -60) { ninjas.splice(i, 1); continue; }
          n.throwT -= dt * diff;
          if (n.throwT <= 0 && n.x > px + 80 && n.x < g.W - 20) {
            n.throwT = 1.65 / diff;
            const ang = Math.atan2(py - n.y, px - n.x);
            shurikens.push({ x: n.x - 16, y: n.y, vx: Math.cos(ang) * 340, vy: Math.sin(ang) * 340, friendly: false });
          }
          const d = Math.hypot(n.x - px, n.y - py);
          if (d < (dashT > 0 ? 78 : 34)) {
            if (dashT > 0 || g.isStarActive() || vy > 120) {
              slashCombo++; comboT = 3.2;
              const pts = Math.round((45 + Math.min(40, slashCombo * 8)) * g.goldMult);
              score += pts;
              A.sword(); g.hitstop(0.03); g.shake(0.18);
              g.particles.burst(n.x, n.y, '#ec4899', 18, 260, 0.45);
              g.particles.text(n.x, n.y - 24, `+${pts} SLASH ×${slashCombo}!`, '#facc15', 16);
              ninjas.splice(i, 1);
              if (vy > 120) vy = -380;
            } else if (hurtCd <= 0) {
              hurtCd = 0.9;
              if (!g.tryShield(px, py)) {
                score = Math.max(0, score - Math.round(25 * g.dmgMult));
                A.bonk(); g.shake(0.24);
                g.particles.text(px, py - 24, 'NINJA HIT!', '#ef4444', 15);
              }
              ninjas.splice(i, 1);
            }
          }
        }

        // Update Shogun Mech-Cat Boss
        if (boss.respawnT > 0) {
          boss.respawnT -= dt;
          if (boss.respawnT <= 0) { boss.hp = boss.maxHp; boss.x = 785; boss.y = 200; A.alert(); }
        } else {
          if (boss.flash > 0) boss.flash -= dt;
          boss.y = 185 + Math.sin(timeLeft * 2.4) * 75;
          boss.x = 770 + Math.cos(timeLeft * 1.6) * 45;
          boss.shootT -= dt * diff;
          if (boss.shootT <= 0) {
            boss.shootT = 1.6 / diff;
            const ang = Math.atan2(py - boss.y, px - boss.x);
            for (const spread of [-0.18, 0, 0.18]) {
              shurikens.push({ x: boss.x - 32, y: boss.y, vx: Math.cos(ang + spread) * 350, vy: Math.sin(ang + spread) * 350, friendly: false });
            }
            A.cannon();
          }
        }

        // Update Shurikens & Kunai (Katana Dash PARRIES enemy kunai!)
        for (let i = shurikens.length - 1; i >= 0; i--) {
          const s = shurikens[i];
          s.x += s.vx * dt; s.y += s.vy * dt;
          if (s.x < -40 || s.x > g.W + 40 || s.y < -40 || s.y > g.H + 40) { shurikens.splice(i, 1); continue; }
          if (s.friendly) {
            let hit = false;
            for (let j = ninjas.length - 1; j >= 0; j--) {
              const n = ninjas[j];
              if (Math.hypot(s.x - n.x, s.y - n.y) < 28) {
                n.hp--; hit = true;
                g.particles.burst(s.x, s.y, '#38bdf8', 7, 150, 0.25);
                if (n.hp <= 0) {
                  score += Math.round(35 * g.goldMult);
                  A.pop();
                  g.particles.text(n.x, n.y - 20, '+35 KO!', '#38bdf8', 14);
                  ninjas.splice(j, 1);
                }
                break;
              }
            }
            if (!hit && boss.respawnT <= 0 && Math.hypot(s.x - boss.x, s.y - boss.y) < 52) {
              boss.hp--; boss.flash = 0.12; hit = true;
              score += 8; A.bumper();
              g.particles.burst(s.x, s.y, '#facc15', 8, 160, 0.25);
              if (boss.hp <= 0) {
                bossKOs++;
                const pts = Math.round(120 * g.goldMult);
                score += pts;
                boss.respawnT = 3.2;
                A.ko(); g.hitstop(0.05); g.shake(0.36);
                g.particles.burst(boss.x, boss.y, '#facc15', 32, 340, 0.7);
                g.particles.ring(boss.x, boss.y, '#ec4899', 130, 0.5);
                g.particles.text(boss.x - 40, boss.y - 20, `+${pts} SHOGUN KO!!`, '#facc15', 22);
              }
            }
            if (hit) shurikens.splice(i, 1);
          } else {
            const d = Math.hypot(s.x - px, s.y - py);
            if (dashT > 0 && d < 72) {
              // PARRY KUNAI BACK AT BOSS!
              s.friendly = true;
              const ang = Math.atan2(boss.y - s.y, boss.x - s.x);
              s.vx = Math.cos(ang) * 720; s.vy = Math.sin(ang) * 720;
              score += Math.round(30 * g.goldMult);
              A.parry();
              g.particles.text(px + 20, py - 24, '+30 PARRY!', '#22c55e', 15);
            } else if (d < 24 && hurtCd <= 0) {
              hurtCd = 0.85;
              if (!g.tryShield(px, py)) {
                score = Math.max(0, score - Math.round(20 * g.dmgMult));
                A.bonk(); g.shake(0.18);
                g.particles.text(px, py - 24, '-20 KUNAI!', '#ef4444', 15);
              }
              shurikens.splice(i, 1);
            }
          }
        }

        // Scrolls & coins
        const pullR = g.magnetOn ? 150 : 38;
        for (let i = scrolls.length - 1; i >= 0; i--) {
          const sc = scrolls[i];
          if (sc.x < -40) { scrolls.splice(i, 1); continue; }
          const d = Math.hypot(sc.x - px, sc.y - py);
          if (d < pullR && d > 28) { sc.x += ((px - sc.x) / d) * 320 * dt; sc.y += ((py - sc.y) / d) * 320 * dt; }
          if (d < 34) {
            const pts = Math.round((sc.kind === 'scroll' ? 25 : 12) * g.goldMult);
            score += pts;
            A.coin();
            g.particles.burst(sc.x, sc.y, '#facc15', 8, 130, 0.3);
            if (sc.kind === 'scroll') g.particles.text(sc.x, sc.y - 16, `+${pts} SCROLL`, '#facc15', 13);
            scrolls.splice(i, 1);
          }
        }

        // Cleanup offscreen roofs & hooks
        while (roofs.length > 0 && roofs[0].x + roofs[0].w < -120) roofs.shift();
        while (hooks.length > 0 && hooks[0].x < -80) hooks.shift();

        // Petals
        for (const p of petals) {
          p.x -= (p.sp + spd * 0.25) * dt; p.y += p.sp * 0.35 * dt;
          if (p.x < -10) { p.x = g.W + 10; p.y = Math.random() * g.H; }
          if (p.y > g.H + 10) p.y = -10;
        }
      },
      draw() {
        const ctx = g.ctx;
        // Midnight Cyber-Tokyo sky
        const sky = ctx.createLinearGradient(0, 0, 0, g.H);
        sky.addColorStop(0, '#09071a'); sky.addColorStop(0.55, '#1e1038'); sky.addColorStop(1, '#311042');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, g.W, g.H);

        // Giant Crimson Moon
        ctx.fillStyle = 'rgba(244,63,94,0.22)';
        ctx.beginPath(); ctx.arc(680, 120, 86, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fda4af';
        ctx.beginPath(); ctx.arc(680, 120, 56, 0, Math.PI * 2); ctx.fill();

        // Distant Neon Pagoda Silhouette
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        for (let i = 0; i < 8; i++) {
          const bx = ((i * 150 - scrollDist * 0.14) % 1200 + 1200) % 1200 - 120;
          const bh = 120 + (i % 3) * 55;
          ctx.fillRect(bx, g.H - bh, 86, bh);
          ctx.fillStyle = i % 2 === 0 ? 'rgba(236,72,153,0.4)' : 'rgba(56,189,248,0.4)';
          ctx.fillRect(bx + 12, g.H - bh + 18, 62, 6);
          ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        }

        window.HH.DECOR?.draw(ctx, 'ninjadojo', g.W, g.H, performance.now() / 1000);
        // Cherry blossom wind petals
        ctx.fillStyle = 'rgba(249,168,212,0.65)';
        for (const p of petals) { ctx.beginPath(); ctx.ellipse(p.x, p.y, p.s * 1.5, p.s * 0.7, 0.4, 0, Math.PI * 2); ctx.fill(); }

        // Skyscraper Roofs
        for (const r of roofs) {
          ctx.fillStyle = r.col;
          G.roundRect(ctx, r.x, r.y, r.w, r.h, 8); ctx.fill();
          ctx.fillStyle = r.accent;
          ctx.fillRect(r.x, r.y, r.w, 7);
          // Glowing windows
          ctx.fillStyle = 'rgba(250,204,21,0.28)';
          for (let wx = r.x + 18; wx < r.x + r.w - 28; wx += 34) {
            for (let wy = r.y + 24; wy < g.H - 20; wy += 36) {
              ctx.fillRect(wx, wy, 16, 20);
            }
          }
        }

        // Glowing Neon Torii Shrine Gates on Rooftops!
        for (const tr of toriis) {
          ctx.fillStyle = tr.used ? '#22c55e' : '#dc2626';
          ctx.fillRect(tr.x - 24, tr.y - 66, 8, 66); ctx.fillRect(tr.x + 16, tr.y - 66, 8, 66);
          ctx.fillStyle = tr.used ? '#4ade80' : '#facc15';
          G.roundRect(ctx, tr.x - 34, tr.y - 74, 68, 10, 4); ctx.fill();
          ctx.fillRect(tr.x - 26, tr.y - 54, 52, 6);
        }

        // Overhead Lantern Grapple Hooks
        for (const h of hooks) {
          ctx.strokeStyle = 'rgba(250,204,21,0.35)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(h.x, 0); ctx.lineTo(h.x, h.y); ctx.stroke();
          ctx.fillStyle = h.used ? '#22c55e' : '#ef4444';
          ctx.beginPath(); ctx.arc(h.x, h.y, 15, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3; ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = '900 12px monospace'; ctx.textAlign = 'center';
          ctx.fillText('🪝', h.x, h.y + 4);
        }

        // Active Grapple Rope!
        if (grapple) {
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(px, py - 10); ctx.lineTo(grapple.hook.x, grapple.hook.y); ctx.stroke();
        }

        // Golden Scrolls & Coins
        for (const sc of scrolls) {
          if (sc.kind === 'scroll') {
            ctx.fillStyle = '#facc15'; G.roundRect(ctx, sc.x - 12, sc.y - 8, 24, 16, 4); ctx.fill();
            ctx.fillStyle = '#ef4444'; ctx.fillRect(sc.x - 14, sc.y - 9, 4, 18); ctx.fillRect(sc.x + 10, sc.y - 9, 4, 18);
          } else {
            drawCheeseCoin(ctx, sc.x, sc.y, 11);
          }
        }

        // Robo-Ninjas
        for (const n of ninjas) {
          ctx.fillStyle = '#0f172a';
          ctx.beginPath(); ctx.arc(n.x, n.y, 20, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3; ctx.stroke();
          // Glowing red ninja visor
          ctx.fillStyle = '#ef4444'; ctx.fillRect(n.x - 13, n.y - 6, 22, 6);
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(n.x - 16, n.y + 4); ctx.lineTo(n.x - 34, n.y - 12); ctx.stroke();
        }

        // Shogun Mech-Cat Boss
        if (boss.respawnT <= 0) {
          ctx.save(); ctx.translate(boss.x, boss.y);
          ctx.fillStyle = boss.flash > 0 ? '#ffffff' : '#4c1d95';
          G.roundRect(ctx, -40, -34, 80, 68, 16); ctx.fill();
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3.5; ctx.stroke();
          // Samurai Kabuto horns
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.moveTo(-26, -34); ctx.lineTo(-42, -56); ctx.moveTo(26, -34); ctx.lineTo(42, -56); ctx.stroke();
          // Glowing eyes
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(-22, -10, 14, 10); ctx.fillRect(8, -10, 14, 10);
          // Boss HP Bar
          ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(-38, -52, 76, 8);
          ctx.fillStyle = '#ec4899'; ctx.fillRect(-38, -52, 76 * (boss.hp / boss.maxHp), 8);
          ctx.restore();
        }

        // Shurikens & Kunai
        for (const s of shurikens) {
          ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(timeLeft * 18);
          ctx.fillStyle = s.friendly ? '#38bdf8' : '#ef4444';
          ctx.beginPath();
          for (let k = 0; k < 4; k++) {
            const a = (k * Math.PI) / 2;
            ctx.lineTo(Math.cos(a) * 10, Math.sin(a) * 10);
            ctx.lineTo(Math.cos(a + 0.4) * 3.5, Math.sin(a + 0.4) * 3.5);
          }
          ctx.closePath(); ctx.fill();
          ctx.restore();
        }

        // Player Ninja Hamster + Katana Slash Arc
        if (dashT > 0) {
          ctx.save();
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 10; ctx.globalAlpha = 0.85;
          ctx.beginPath(); ctx.arc(px + 22, py, 54, -1.1, 1.1); ctx.stroke();
          ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.arc(px + 30, py, 44, -1.0, 1.0); ctx.stroke();
          ctx.restore();
        }
        drawHamster(ctx, px, py, 24, g.player, g.color, {
          flip: false, aura: dashT > 0 || g.isStarActive(), blink: hurtCd > 0
        });

        const extra = `⚔️ ${dashCd <= 0 ? 'KATANA READY!' : dashCd.toFixed(1) + 's'} · ×${Math.max(1, slashCombo)}`;
        g.drawHud(score, timeLeft, DURATION, extra);
      }
    };
  }

  // ===========================================================================
  // GAME 16: GIANT MECHA KAIJU STOMP (30s, 1800x1100 Destructible City + Radar!)
  // ===========================================================================
  function createMechaKaijuStomp(g) {
    const DURATION = 30.0;
    const MW = 1800, MH = 1100;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, buildingsSmashed = 0, kaijuKOs = 0;

    let px = MW / 2, py = MH / 2, ang = 0;
    let stompCd = 0, stompAnim = 0, rocketCd = 0, hurtCd = 0;
    let camX = px - g.W / 2, camY = py - g.H / 2;
    let spWas = false, eWas = false;
    const wp = G.createParticles();

    // 26 Destructible Neon Skyscrapers
    const buildings = [];
    const bCols = ['#1e3a8a', '#312e81', '#0f766e', '#581c87', '#1e293b'];
    for (let i = 0; i < 26; i++) {
      let bx, by;
      do {
        bx = 140 + Math.random() * (MW - 280);
        by = 140 + Math.random() * (MH - 280);
      } while (Math.hypot(bx - MW / 2, by - MH / 2) < 170);
      buildings.push({
        x: bx, y: by, w: 66 + (i % 3) * 18, h: 66 + ((i + 1) % 3) * 18,
        hp: 2, maxHp: 2, col: bCols[i % bCols.length], neon: i % 2 === 0 ? '#38bdf8' : '#f472b6'
      });
    }

    const cells = [];   // Power cells dropped from buildings
    const rockets = []; // Player homing rockets
    const reactors = [
      { x: 460, y: 340, alive: true, cd: 0 },
      { x: 1340, y: 340, alive: true, cd: 0 },
      { x: 900, y: 860, alive: true, cd: 0 }
    ];
    const helipads = [
      { x: 460, y: 780, cd: 0 },
      { x: 1340, y: 780, cd: 0 }
    ];
    const fireballs = []; // Kaiju plasma breath
    const shockwaves = [];

    // 4 Giant Kaiju Robo-Cats
    const kaijus = [];
    function spawnKaiju(idx) {
      const a = Math.random() * Math.PI * 2;
      kaijus.push({
        x: MW / 2 + Math.cos(a) * (460 + Math.random() * 260),
        y: MH / 2 + Math.sin(a) * (310 + Math.random() * 140),
        hp: 5, maxHp: 5, shootT: 1.4 + Math.random() * 1.2, flash: 0,
        col: ['#ef4444', '#a855f7', '#f97316', '#ec4899'][idx % 4]
      });
    }
    for (let i = 0; i < 4; i++) spawnKaiju(i);

    g.btnHost.innerHTML = `
      <button id="mc-stomp" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#facc15] text-[#18181b] font-black cursor-pointer">💥 SEISMIC POUND (Spc)</button>
      <button id="mc-rockets" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#f05228] text-white font-black cursor-pointer">🚀 6-ROCKET SALVO (E)</button>
    `;

    function damageBuilding(b, dmg) {
      b.hp -= dmg;
      wp.burst(b.x, b.y, '#94a3b8', 12, 190, 0.4);
      if (b.hp <= 0) {
        buildingsSmashed++;
        const pts = Math.round(30 * g.goldMult);
        score += pts;
        A.crash(); g.shake(0.18);
        wp.burst(b.x, b.y, b.neon, 20, 260, 0.55);
        wp.text(b.x, b.y - 22, `+${pts} TIMBER!`, '#facc15', 16);
        cells.push({ x: b.x, y: b.y });
        return true;
      }
      return false;
    }

    function damageKaiju(k, dmg, idx) {
      k.hp -= dmg; k.flash = 0.14;
      wp.burst(k.x, k.y, '#facc15', 10, 180, 0.32);
      if (k.hp <= 0) {
        kaijuKOs++;
        const pts = Math.round(110 * g.goldMult);
        score += pts;
        A.ko(); g.hitstop(0.05); g.shake(0.36);
        wp.burst(k.x, k.y, k.col, 34, 340, 0.7);
        wp.ring(k.x, k.y, '#facc15', 140, 0.45);
        wp.text(k.x, k.y - 28, `+${pts} KAIJU KO!!`, '#facc15', 22);
        kaijus.splice(idx, 1);
        spawnKaiju(kaijuKOs);
        return true;
      }
      return false;
    }

    function doSeismicPound() {
      if (stompCd > 0) return;
      stompCd = 1.65 * g.cdMult;
      stompAnim = 0.35;
      A.boom(); g.shake(0.33);
      shockwaves.push({ x: px, y: py, r: 24, maxR: 195, life: 0.38 });
      for (let i = buildings.length - 1; i >= 0; i--) {
        if (Math.hypot(buildings[i].x - px, buildings[i].y - py) < 195) {
          if (damageBuilding(buildings[i], 2)) buildings.splice(i, 1);
        }
      }
      for (let i = kaijus.length - 1; i >= 0; i--) {
        if (Math.hypot(kaijus[i].x - px, kaijus[i].y - py) < 205) {
          damageKaiju(kaijus[i], 2, i);
        }
      }
    }

    function doRocketSalvo() {
      if (rocketCd > 0) return;
      rocketCd = 2.4 * g.cdMult;
      A.missile(); g.shake(0.18);
      for (let i = 0; i < 6; i++) {
        const a = ang + (i - 2.5) * 0.24;
        rockets.push({ x: px + Math.cos(a) * 28, y: py + Math.sin(a) * 28, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, life: 2.2 });
      }
    }

    document.getElementById('mc-stomp')?.addEventListener('pointerdown', e => { e.preventDefault(); doSeismicPound(); });
    document.getElementById('mc-rockets')?.addEventListener('pointerdown', e => { e.preventDefault(); doRocketSalvo(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) {
          g.finishGame(score, `Buildings Smashed: ${buildingsSmashed} · Kaiju KOs: ${kaijuKOs}`);
          return;
        }
        if (stompCd > 0) stompCd -= dt;
        if (stompAnim > 0) stompAnim -= dt;
        if (rocketCd > 0) rocketCd -= dt;
        if (hurtCd > 0) hurtCd -= dt;

        const spNow = !!g.keys.Space, eNow = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (spNow && !spWas) doSeismicPound();
        if (eNow && !eWas) doRocketSalvo();
        spWas = spNow; eWas = eNow;

        let mx = 0, my = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) mx -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) mx += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) my -= 1;
        if (g.keys.KeyS || g.keys.ArrowDown) my += 1;
        if (!mx && !my && g.pointer.down) {
          const wx = g.pointer.x + camX, wy = g.pointer.y + camY;
          const d = Math.hypot(wx - px, wy - py);
          if (d > 18) { mx = (wx - px) / d; my = (wy - py) / d; }
        }
        const mLen = Math.hypot(mx, my);
        if (mLen > 0) {
          const spd = 290 * g.moveMult;
          px += (mx / mLen) * spd * dt;
          py += (my / mLen) * spd * dt;
          ang = Math.atan2(my, mx);
        }
        px = Math.max(55, Math.min(MW - 55, px));
        py = Math.max(55, Math.min(MH - 55, py));

        // Smash buildings by stomping right through them!
        for (let i = buildings.length - 1; i >= 0; i--) {
          const b = buildings[i];
          if (Math.hypot(b.x - px, b.y - py) < 58) {
            if (damageBuilding(b, 2)) buildings.splice(i, 1);
          }
        }
        // Respawn city blocks if city is almost flattened
        if (buildings.length < 10) {
          buildings.push({
            x: 150 + Math.random() * (MW - 300), y: 150 + Math.random() * (MH - 300),
            w: 72, h: 72, hp: 2, maxHp: 2, col: '#1e3a8a', neon: '#38bdf8'
          });
        }

        // Smash Nuclear Reactor Cooling Towers (+80 EMP Meltdown!) & Recharge on Mech Helipads!
        reactors.forEach(rc => {
          if (!rc.alive) { rc.cd -= dt; if (rc.cd <= 0) rc.alive = true; return; }
          if (Math.hypot(px - rc.x, py - rc.y) < 62) {
            rc.alive = false; rc.cd = 9.0;
            const pts = Math.round(80 * g.goldMult); score += pts;
            A.boom(); g.shake(0.32); g.hitstop(0.05);
            shockwaves.push({ x: rc.x, y: rc.y, r: 30, maxR: 280, life: 0.45 });
            wp.burst(rc.x, rc.y, '#4ade80', 30, 320, 0.6);
            wp.text(rc.x, rc.y - 30, `☢️ REACTOR MELTDOWN +${pts}!!`, '#4ade80', 22);
            for (let ki = kaijus.length - 1; ki >= 0; ki--) {
              if (Math.hypot(kaijus[ki].x - rc.x, kaijus[ki].y - rc.y) < 310) damageKaiju(kaijus[ki], 2, ki);
            }
          }
        });
        helipads.forEach(hp => {
          if (hp.cd > 0) hp.cd -= dt;
          if (hp.cd <= 0 && Math.hypot(px - hp.x, py - hp.y) < 52) {
            hp.cd = 6.5; rocketCd = 0; stompCd = 0;
            const pts = Math.round(30 * g.goldMult); score += pts; A.levelup();
            wp.ring(hp.x, hp.y, '#38bdf8', 95, 0.4);
            wp.text(hp.x, hp.y - 26, `🚁 HELIPAD RELOAD +${pts}!`, '#38bdf8', 17);
          }
        });

        // Collect Power Cells
        const pull = g.magnetOn ? 160 : 48;
        for (let i = cells.length - 1; i >= 0; i--) {
          const c = cells[i];
          const d = Math.hypot(c.x - px, c.y - py);
          if (d < pull && d > 28) { c.x += ((px - c.x) / d) * 320 * dt; c.y += ((py - c.y) / d) * 320 * dt; }
          if (d < 44) {
            score += Math.round(20 * g.goldMult);
            rocketCd = Math.max(0, rocketCd - 0.65);
            A.coin();
            wp.text(c.x, c.y - 16, '+20 CORE!', '#38bdf8', 13);
            cells.splice(i, 1);
          }
        }

        // Update Homing Rockets
        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.life -= dt;
          if (r.life <= 0) { rockets.splice(i, 1); continue; }
          // Home toward nearest Kaiju
          let best = null, bd = 650;
          for (const k of kaijus) {
            const d = Math.hypot(k.x - r.x, k.y - r.y);
            if (d < bd) { bd = d; best = k; }
          }
          if (best) {
            const ta = Math.atan2(best.y - r.y, best.x - r.x);
            r.vx += Math.cos(ta) * 1400 * dt; r.vy += Math.sin(ta) * 1400 * dt;
            const s = Math.hypot(r.vx, r.vy);
            if (s > 620) { r.vx = (r.vx / s) * 620; r.vy = (r.vy / s) * 620; }
          }
          r.x += r.vx * dt; r.y += r.vy * dt;
          let hit = false;
          for (let j = kaijus.length - 1; j >= 0; j--) {
            if (Math.hypot(kaijus[j].x - r.x, kaijus[j].y - r.y) < 48) {
              damageKaiju(kaijus[j], 1, j); hit = true; break;
            }
          }
          if (!hit) {
            for (let j = buildings.length - 1; j >= 0; j--) {
              if (Math.hypot(buildings[j].x - r.x, buildings[j].y - r.y) < 42) {
                if (damageBuilding(buildings[j], 1)) buildings.splice(j, 1);
                hit = true; break;
              }
            }
          }
          if (hit) rockets.splice(i, 1);
        }

        // Update Kaijus
        for (let i = kaijus.length - 1; i >= 0; i--) {
          const k = kaijus[i];
          if (k.flash > 0) k.flash -= dt;
          const d = Math.hypot(px - k.x, py - k.y);
          if (d > 110) {
            k.x += ((px - k.x) / d) * 110 * diff * dt;
            k.y += ((py - k.y) / d) * 110 * diff * dt;
          }
          k.shootT -= dt * diff;
          if (k.shootT <= 0 && d < 620) {
            k.shootT = 2.0 / diff;
            const a = Math.atan2(py - k.y, px - k.x);
            fireballs.push({ x: k.x, y: k.y, vx: Math.cos(a) * 320, vy: Math.sin(a) * 320, life: 2.5 });
            A.cannon();
          }
          if (d < 64 && hurtCd <= 0) {
            if (g.isStarActive()) {
              damageKaiju(k, 3, i);
            } else {
              hurtCd = 0.9;
              if (!g.tryShield(px - camX, py - camY)) {
                score = Math.max(0, score - Math.round(25 * g.dmgMult));
                A.bonk(); g.shake(0.27);
                wp.text(px, py - 36, 'KAIJU CLAW -25!', '#ef4444', 16);
              }
            }
          }
        }

        // Update Kaiju Fireballs
        for (let i = fireballs.length - 1; i >= 0; i--) {
          const f = fireballs[i];
          f.x += f.vx * dt; f.y += f.vy * dt; f.life -= dt;
          if (f.life <= 0) { fireballs.splice(i, 1); continue; }
          if (Math.hypot(f.x - px, f.y - py) < 34 && hurtCd <= 0) {
            hurtCd = 0.85;
            if (!g.tryShield(px - camX, py - camY)) {
              score = Math.max(0, score - Math.round(20 * g.dmgMult));
              A.bonk(); g.shake(0.21);
              wp.text(px, py - 32, 'PLASMA HIT -20!', '#ef4444', 15);
            }
            fireballs.splice(i, 1);
          }
        }

        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const sw = shockwaves[i];
          sw.life -= dt; sw.r += (sw.maxR - sw.r) * Math.min(1, dt * 11);
          if (sw.life <= 0) shockwaves.splice(i, 1);
        }

        wp.update(dt);
        // Smooth follow camera
        const tx = Math.max(0, Math.min(MW - g.W, px - g.W / 2));
        const ty = Math.max(0, Math.min(MH - g.H, py - g.H / 2));
        camX += (tx - camX) * Math.min(1, dt * 8);
        camY += (ty - camY) * Math.min(1, dt * 8);
      },
      draw() {
        const ctx = g.ctx;
        ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, g.W, g.H);
        ctx.save();
        ctx.translate(-camX, -camY);

        // City road grid
        ctx.fillStyle = '#111827'; ctx.fillRect(0, 0, MW, MH);
        ctx.strokeStyle = 'rgba(56,189,248,0.14)'; ctx.lineWidth = 18;
        for (let gx = 0; gx <= MW; gx += 225) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, MH); ctx.stroke(); }
        for (let gy = 0; gy <= MH; gy += 220) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(MW, gy); ctx.stroke(); }
        ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 6; ctx.strokeRect(18, 18, MW - 36, MH - 36);

        window.HH.DECOR?.drawWorld(ctx, 'mechbrawl', MW, MH, performance.now() / 1000);
        // Mech-Repair Helipads & Nuclear Reactor Cooling Towers!
        for (const hp of helipads) {
          ctx.fillStyle = hp.cd <= 0 ? '#0c4a6e' : '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(hp.x, hp.y, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#facc15'; ctx.font = '900 22px monospace'; ctx.textAlign = 'center';
          ctx.fillText('H', hp.x, hp.y + 8);
        }
        for (const rc of reactors) {
          if (!rc.alive) continue;
          ctx.fillStyle = '#14532d'; ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(rc.x, rc.y, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#4ade80'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center';
          ctx.fillText('☢️CORE', rc.x, rc.y + 4);
        }

        // Skyscrapers
        for (const b of buildings) {
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.fillRect(b.x - b.w / 2 + 8, b.y - b.h / 2 + 10, b.w, b.h);
          ctx.fillStyle = b.col;
          G.roundRect(ctx, b.x - b.w / 2, b.y - b.h / 2, b.w, b.h, 8); ctx.fill();
          ctx.strokeStyle = b.neon; ctx.lineWidth = 3; ctx.stroke();
          // Rooftop helipad/AC lights
          ctx.fillStyle = 'rgba(250,204,21,0.4)';
          ctx.fillRect(b.x - b.w * 0.28, b.y - b.h * 0.28, b.w * 0.56, b.h * 0.56);
        }

        // Power Cells
        for (const c of cells) {
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath(); ctx.arc(c.x, c.y, 12, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
        }

        // Shockwaves
        for (const sw of shockwaves) {
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 7; ctx.globalAlpha = Math.max(0, sw.life * 2.4);
          ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2); ctx.stroke();
          ctx.globalAlpha = 1;
        }

        // Giant Kaiju Robo-Cats
        for (const k of kaijus) {
          ctx.save(); ctx.translate(k.x, k.y);
          ctx.fillStyle = k.flash > 0 ? '#ffffff' : k.col;
          ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#090b12'; ctx.lineWidth = 4; ctx.stroke();
          // Cat ears
          ctx.beginPath(); ctx.moveTo(-26, -24); ctx.lineTo(-34, -48); ctx.lineTo(-8, -34); ctx.fill();
          ctx.beginPath(); ctx.moveTo(26, -24); ctx.lineTo(34, -48); ctx.lineTo(8, -34); ctx.fill();
          // Glowing visor eyes
          ctx.fillStyle = '#facc15'; ctx.fillRect(-20, -10, 14, 10); ctx.fillRect(6, -10, 14, 10);
          // HP bar
          ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(-32, -56, 64, 7);
          ctx.fillStyle = '#22c55e'; ctx.fillRect(-32, -56, 64 * (k.hp / k.maxHp), 7);
          ctx.restore();
        }

        // Rockets & Fireballs
        for (const r of rockets) {
          ctx.save(); ctx.translate(r.x, r.y); ctx.rotate(Math.atan2(r.vy, r.vx));
          ctx.fillStyle = '#f97316'; ctx.fillRect(-10, -4, 18, 8);
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(-10, 0, 5, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
        for (const f of fireballs) {
          ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(f.x, f.y, 11, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(f.x, f.y, 5, 0, Math.PI * 2); ctx.fill();
        }

        // 50-ft Player Hamster Battle-Mech!
        ctx.save(); ctx.translate(px, py);
        const sc = 1 + (stompAnim > 0 ? Math.sin(stompAnim * 9) * 0.22 : 0);
        ctx.scale(sc, sc);
        // Shoulders & Arms
        ctx.fillStyle = '#334155';
        G.roundRect(ctx, -42, -24, 84, 48, 14); ctx.fill();
        ctx.strokeStyle = g.color; ctx.lineWidth = 4; ctx.stroke();
        // Shoulder Rocket Pods
        ctx.fillStyle = '#f05228';
        ctx.fillRect(-44, -26, 14, 18); ctx.fillRect(30, -26, 14, 18);
        // Cockpit glass dome with Hamster pilot inside!
        ctx.fillStyle = '#0ea5e9'; ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
        drawHamster(ctx, 0, 2, 20, g.player, g.color, { aura: g.isStarActive(), blink: hurtCd > 0 });
        ctx.restore();

        wp.draw(ctx);
        ctx.restore();

        // Radar Minimap
        const blips = [
          ...buildings.map(b => ({ x: b.x, y: b.y, col: '#38bdf8', r: 2.2 })),
          ...kaijus.map(k => ({ x: k.x, y: k.y, col: '#ef4444', r: 4 })),
          ...cells.map(c => ({ x: c.x, y: c.y, col: '#facc15', r: 2 }))
        ];
        drawMinimap(ctx, g.W, g.H, MW, MH, px, py, g.color, blips);

        const extra = `🏢 ${buildingsSmashed} · 🦖 ${kaijuKOs} · 🚀 ${rocketCd <= 0 ? 'READY' : rocketCd.toFixed(1) + 's'}`;
        g.drawHud(score, timeLeft, DURATION, extra);
      }
    };
  }

  // ===========================================================================
  // GAME 17: CRUMBLING SKY-HEXAGON ROYALE (28s, 3-Layer Hex-a-Gone Survival!)
  // ===========================================================================
  function createSkyHexagonRoyale(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, elims = 0, floor = 3; // 3 = Top, 2 = Mid, 1 = Bottom

    const HEX_R = 30;
    const HEX_W = Math.sqrt(3) * HEX_R;
    const HEX_H = 1.5 * HEX_R;
    const COLS = 11, ROWS = 7;
    const OX = (g.W - (COLS - 0.5) * HEX_W) / 2 + 12;
    const OY = 118;

    const FLOOR_COLS = {
      3: { fill: '#06b6d4', stroke: '#a5f3fc', label: 'FLOOR 3 · SKY DECK' },
      2: { fill: '#f59e0b', stroke: '#fde68a', label: 'FLOOR 2 · SOLAR DECK' },
      1: { fill: '#ec4899', stroke: '#fbcfe8', label: 'FLOOR 1 · FINAL DECK' }
    };

    function buildFloorGrid() {
      const tiles = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          // Trim outer 4 corners for a sleek stadium hexagon shape
          if ((r === 0 || r === ROWS - 1) && (c === 0 || c === COLS - 1)) continue;
          const x = OX + c * HEX_W + (r % 2 ? HEX_W / 2 : 0);
          const y = OY + r * HEX_H;
          const isTramp = (r === 2 || r === 4) && (c === 2 || c === COLS - 3);
          tiles.push({ x, y, state: 'solid', timer: 0, tramp: isTramp }); // solid | cracking | gone
        }
      }
      return tiles;
    }

    let grids = { 3: buildFloorGrid(), 2: buildFloorGrid(), 1: buildFloorGrid() };

    // Player state
    let px = g.W / 2, py = g.H / 2 + 24;
    let jumpT = 0, dashT = 0, dashCd = 0, faceAng = 0;
    let spWas = false, eWas = false;

    // 4 Live Rival Hamsters on the same floor
    const rivals = [];
    function spawnRival(idx) {
      const rv = g.rivals.length ? g.rivals[idx % g.rivals.length] : { player: g.player, idx: (g.playerIdx + idx + 1) % 8 };
      const solid = grids[floor].filter(t => t.state === 'solid');
      const spot = solid.length ? solid[Math.floor(Math.random() * solid.length)] : { x: g.W / 2, y: g.H / 2 };
      rivals.push({
        x: spot.x, y: spot.y, vx: 0, vy: 0, jumpT: 0.65, jumpCd: 0.7,
        player: rv.player, col: window.HH.DATA.SLOT_COLORS[rv.idx % 8].hex
      });
    }
    for (let i = 0; i < 4; i++) spawnRival(i);

    // Floating Sky Crowns & Tile-Repair Orbs
    const items = [];
    let itemT = 1.4;

    g.btnHost.innerHTML = `
      <button id="hx-jump" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#22c55e] text-[#052e16] font-black cursor-pointer">⬆️ JUMP GAP (Spc)</button>
      <button id="hx-dash" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">⚡ AIR-DASH (E)</button>
    `;

    function doJump() {
      if (jumpT > 0) return;
      jumpT = 0.50;
      A.hop();
      g.particles.burst(px, py + 12, '#ffffff', 8, 120, 0.25);
    }
    function doDash() {
      if (dashCd > 0) return;
      dashT = 0.22; dashCd = 2.0 * g.cdMult;
      jumpT = Math.max(jumpT, 0.28);
      A.dash();
      g.particles.ring(px, py, '#38bdf8', 55, 0.28);
    }
    document.getElementById('hx-jump')?.addEventListener('pointerdown', e => { e.preventDefault(); doJump(); });
    document.getElementById('hx-dash')?.addEventListener('pointerdown', e => { e.preventDefault(); doDash(); });

    function findTile(grid, x, y) {
      let best = null, bd = HEX_R * 0.96;
      for (const t of grid) {
        if (t.state === 'gone') continue;
        const d = Math.hypot(t.x - x, t.y - y);
        if (d < bd) { bd = d; best = t; }
      }
      return best;
    }

    function drawHex(ctx, x, y, r) {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        const hx = x + Math.cos(a) * r, hy = y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
    }

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) {
          g.finishGame(score, `Floor Reached: ${floor} · Rival Cut-Offs: ${elims}`);
          return;
        }
        if (jumpT > 0) jumpT -= dt;
        if (dashT > 0) dashT -= dt;
        if (dashCd > 0) dashCd -= dt;

        const spNow = !!g.keys.Space, eNow = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (spNow && !spWas) doJump();
        if (eNow && !eWas) doDash();
        spWas = spNow; eWas = eNow;

        let mx = 0, my = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) mx -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) mx += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) my -= 1;
        if (g.keys.KeyS || g.keys.ArrowDown) my += 1;
        if (!mx && !my && g.pointer.down) {
          const d = Math.hypot(g.pointer.x - px, g.pointer.y - py);
          if (d > 14) { mx = (g.pointer.x - px) / d; my = (g.pointer.y - py) / d; }
        }
        const mLen = Math.hypot(mx, my);
        if (mLen > 0) {
          faceAng = Math.atan2(my, mx);
          const spd = (dashT > 0 ? 520 : 255) * g.moveMult;
          px += (mx / mLen) * spd * dt;
          py += (my / mLen) * spd * dt;
        } else if (dashT > 0) {
          px += Math.cos(faceAng) * 520 * dt;
          py += Math.sin(faceAng) * 520 * dt;
        }
        px = Math.max(50, Math.min(g.W - 50, px));
        py = Math.max(85, Math.min(g.H - 34, py));

        score += dt * (8 + floor * 2);

        const curGrid = grids[floor];

        // Update cracking tiles
        for (const t of curGrid) {
          if (t.state === 'cracking') {
            t.timer -= dt;
            if (t.timer <= 0) {
              t.state = 'gone';
              g.particles.burst(t.x, t.y, FLOOR_COLS[floor].fill, 7, 110, 0.3);
            }
          }
        }

        // Player ground check
        if (jumpT <= 0) {
          const under = findTile(curGrid, px, py);
          if (under) {
            if (under.tramp) {
              jumpT = 0.72; score += Math.round(20 * g.goldMult); A.boing();
              g.particles.ring(under.x, under.y, '#c084fc', 65, 0.35);
              g.particles.text(under.x, under.y - 24, '🟣 TRAMPOLINE +20!', '#e879f9', 15);
            } else if (under.state === 'solid') { under.state = 'cracking'; under.timer = 0.65; }
          } else {
            // Fell through gap!
            if (floor > 1) {
              floor--;
              jumpT = 0.55;
              A.warp(); g.shake(0.21);
              g.particles.ring(px, py, FLOOR_COLS[floor].fill, 95, 0.4);
              g.particles.text(px, py - 24, `DROPPED TO FLOOR ${floor}!`, '#facc15', 18);
              // Ensure landing spot on new floor has tiles
              const land = findTile(grids[floor], px, py);
              if (!land) { px = g.W / 2; py = g.H / 2 + 20; }
            } else {
              // Fell off final Floor 1 → Sky-Cannon back up onto fresh Floor 3!
              if (!g.tryShield(px, py)) {
                score = Math.max(0, score - Math.round(35 * g.dmgMult));
                A.bonk(); g.shake(0.3);
                g.particles.text(px, py - 24, 'VOID DROP -35!', '#ef4444', 18);
              }
              floor = 3;
              grids = { 3: buildFloorGrid(), 2: buildFloorGrid(), 1: buildFloorGrid() };
              px = g.W / 2; py = g.H / 2 + 20; jumpT = 0.6;
            }
          }
        }

        // Update 4 Rival Hamsters
        for (let i = rivals.length - 1; i >= 0; i--) {
          const rv = rivals[i];
          if (rv.jumpT > 0) rv.jumpT -= dt;
          if (rv.jumpCd > 0) rv.jumpCd -= dt;
          // Seek nearest intact hex tile
          let best = null, bd = 999;
          for (const t of curGrid) {
            if (t.state !== 'solid') continue;
            const d = Math.hypot(t.x - rv.x, t.y - rv.y);
            if (d > 14 && d < bd) { bd = d; best = t; }
          }
          if (best) {
            const ang = Math.atan2(best.y - rv.y, best.x - rv.x);
            rv.x += Math.cos(ang) * 175 * diff * dt;
            rv.y += Math.sin(ang) * 175 * diff * dt;
          }
          if (rv.jumpT <= 0) {
            const rt = findTile(curGrid, rv.x, rv.y);
            if (rt) {
              if (rt.state === 'solid') { rt.state = 'cracking'; rt.timer = 0.72; }
            } else if (rv.jumpCd <= 0) {
              rv.jumpT = 0.52; rv.jumpCd = 1.1;
            } else {
              // Rival eliminated!
              elims++;
              const pts = Math.round(65 * g.goldMult);
              score += pts;
              A.ko();
              g.particles.burst(rv.x, rv.y, rv.col, 16, 200, 0.45);
              g.particles.text(rv.x, rv.y - 20, `+${pts} RIVAL DROPPED!`, '#22c55e', 15);
              rivals.splice(i, 1);
              spawnRival(elims);
            }
          }
        }

        // Spawn Floating Sky Crowns & Repair Orbs
        itemT -= dt;
        if (itemT <= 0 && items.length < 4) {
          itemT = 2.0;
          const solid = curGrid.filter(t => t.state === 'solid');
          if (solid.length) {
            const spot = solid[Math.floor(Math.random() * solid.length)];
            items.push({ x: spot.x, y: spot.y, kind: Math.random() < 0.25 ? 'repair' : 'crown', life: 8 });
          }
        }
        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i];
          it.life -= dt;
          if (it.life <= 0) { items.splice(i, 1); continue; }
          if (Math.hypot(it.x - px, it.y - py) < (g.magnetOn ? 72 : 34)) {
            if (it.kind === 'repair') {
              let fixed = 0;
              for (const t of curGrid) {
                if (t.state === 'gone' && Math.hypot(t.x - px, t.y - py) < 180) { t.state = 'solid'; fixed++; }
              }
              score += 25; A.star();
              g.particles.text(it.x, it.y - 18, `REPAIRED ${fixed} HEXES!`, '#38bdf8', 15);
            } else {
              const pts = Math.round(35 * g.goldMult);
              score += pts; A.crown();
              g.particles.burst(it.x, it.y, '#facc15', 12, 160, 0.35);
              g.particles.text(it.x, it.y - 18, `+${pts} SKY CROWN!`, '#facc15', 15);
            }
            items.splice(i, 1);
          }
        }
      },
      draw() {
        const ctx = g.ctx;
        // High-altitude Sky Void background
        const bg = ctx.createLinearGradient(0, 0, 0, g.H);
        bg.addColorStop(0, '#0f172a'); bg.addColorStop(0.5, '#1e1b4b'); bg.addColorStop(1, '#312e81');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);

        window.HH.DECOR?.draw(ctx, 'lavafloor', g.W, g.H, performance.now() / 1000);
        // Faint preview of the floor underneath for 3D depth!
        if (floor > 1) {
          ctx.save(); ctx.globalAlpha = 0.16;
          for (const t of grids[floor - 1]) {
            if (t.state === 'gone') continue;
            drawHex(ctx, t.x, t.y + 16, HEX_R * 0.8);
            ctx.fillStyle = FLOOR_COLS[floor - 1].fill; ctx.fill();
          }
          ctx.restore();
        }

        // Active Floor Hexagons
        const fMeta = FLOOR_COLS[floor];
        for (const t of grids[floor]) {
          if (t.state === 'gone') continue;
          const cracking = t.state === 'cracking';
          ctx.save();
          // 3D beveled side lip
          drawHex(ctx, t.x, t.y + 6, HEX_R - 2);
          ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fill();
          // Main hex face
          drawHex(ctx, t.x, t.y, HEX_R - 2);
          ctx.fillStyle = t.tramp ? '#9333ea' : cracking ? (Math.sin(t.timer * 34) > 0 ? '#ef4444' : '#ffffff') : fMeta.fill;
          ctx.fill();
          ctx.strokeStyle = t.tramp ? '#f0abfc' : cracking ? '#fef08a' : fMeta.stroke;
          ctx.lineWidth = 2.5; ctx.stroke();
          ctx.restore();
        }

        // Items
        for (const it of items) {
          const bob = Math.sin(timeLeft * 6 + it.x) * 4;
          ctx.fillStyle = it.kind === 'repair' ? '#38bdf8' : '#facc15';
          ctx.beginPath(); ctx.arc(it.x, it.y + bob, 14, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
          ctx.font = '15px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(it.kind === 'repair' ? '🛠️' : '👑', it.x, it.y + bob + 5);
        }

        // Rival Hamsters
        for (const rv of rivals) {
          const lift = rv.jumpT > 0 ? Math.sin((rv.jumpT / 0.42) * Math.PI) * 26 : 0;
          ctx.fillStyle = 'rgba(0,0,0,0.35)';
          ctx.beginPath(); ctx.ellipse(rv.x, rv.y + 14, 15, 7, 0, 0, Math.PI * 2); ctx.fill();
          drawHamster(ctx, rv.x, rv.y - lift, 19, rv.player, rv.col, {});
        }

        // Player Hamster with jump elevation & shadow
        const pLift = jumpT > 0 ? Math.sin((jumpT / 0.5) * Math.PI) * 34 : 0;
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath(); ctx.ellipse(px, py + 15, 18 - pLift * 0.2, 8 - pLift * 0.1, 0, 0, Math.PI * 2); ctx.fill();
        drawHamster(ctx, px, py - pLift, 22 + pLift * 0.14, g.player, g.color, { aura: dashT > 0 || g.isStarActive() });

        // Floor Banner
        ctx.fillStyle = 'rgba(15,23,42,0.8)';
        G.roundRect(ctx, g.W / 2 - 115, 64, 230, 22, 8); ctx.fill();
        ctx.fillStyle = fMeta.stroke; ctx.font = '900 11px monospace'; ctx.textAlign = 'center';
        ctx.fillText(fMeta.label, g.W / 2, 79);

        const extra = `⬡ FL ${floor} · ELIMS ${elims} · ⚡ ${dashCd <= 0 ? 'READY' : dashCd.toFixed(1) + 's'}`;
        g.drawHud(score, timeLeft, DURATION, extra);
      }
    };
  }

  // ===========================================================================
  // GAME 18: MEGA BOMB MAZE SHOWDOWN (28s, Bomberman Blasts + Bomb Kick!)
  // ===========================================================================
  function createMegaBombMaze(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, kos = 0;

    const COLS = 13, ROWS = 7, CELL = 58;
    const OX = Math.round((g.W - COLS * CELL) / 2);
    const OY = 84;

    // Grid values: 0 = floor, 1 = solid stone pillar, 2 = destructible crate
    const grid = Array.from({ length: ROWS }, (_, r) =>
      Array.from({ length: COLS }, (_, c) => {
        if (r % 2 === 1 && c % 2 === 1) return 1;
        // Keep all player & rival spawn zones clear of crates
        if ((r <= 1 && c <= 1) || (r <= 1 && c >= COLS - 2) || (r >= ROWS - 2 && c <= 1) || (r >= ROWS - 2 && c >= COLS - 2)) return 0;
        if ((r === 0 || r === ROWS - 1) && c >= 5 && c <= 7) return 0;
        return Math.random() < 0.52 ? 2 : 0;
      })
    );

    const cellCenter = (c, r) => ({ x: OX + c * CELL + CELL / 2, y: OY + r * CELL + CELL / 2 });
    const toCell = (x, y) => ({ c: Math.max(0, Math.min(COLS - 1, Math.floor((x - OX) / CELL))), r: Math.max(0, Math.min(ROWS - 1, Math.floor((y - OY) / CELL))) });

    let px = cellCenter(0, 0).x, py = cellCenter(0, 0).y;
    let faceX = 1, faceY = 0;
    let fireRange = 2, maxBombs = 2, speedBoost = 1, hurtCd = 0, teleCd = 0;
    const telePads = [{ c: 2, r: 0 }, { c: 10, r: 6 }];
    const vaults = [{ c: 6, r: 2, alive: true }, { c: 6, r: 4, alive: true }];
    grid[0][2] = 0; grid[6][10] = 0; grid[2][6] = 0; grid[4][6] = 0;
    let spWas = false, eWas = false;

    const bombs = [];    // { c, r, x, y, fuse, range, owner, vx, vy }
    const blasts = [];   // { c, r, life }
    const pickups = [];  // { c, r, kind }

    // 3 Rival Hamsters + 2 Maze Golems
    const enemies = [];
    const spawnCorners = [[COLS - 1, 0], [0, ROWS - 1], [COLS - 1, ROWS - 1], [6, 0], [6, ROWS - 1]];
    function spawnEnemy(idx) {
      const sp = spawnCorners[idx % spawnCorners.length];
      const pt = cellCenter(sp[0], sp[1]);
      const isRival = idx % 3 !== 2;
      const rv = g.rivals.length ? g.rivals[idx % g.rivals.length] : { player: g.player, idx: (g.playerIdx + idx + 1) % 8 };
      enemies.push({
        x: pt.x, y: pt.y, dirX: -1, dirY: 0, moveT: 0.4, bombT: 2.4 + Math.random() * 1.5,
        isRival, player: rv.player, col: window.HH.DATA.SLOT_COLORS[rv.idx % 8].hex
      });
    }
    for (let i = 0; i < 5; i++) spawnEnemy(i);

    g.btnHost.innerHTML = `
      <button id="bm-drop" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#ef4444] text-white font-black cursor-pointer">💣 DROP BOMB (Spc)</button>
      <button id="bm-kick" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#facc15] text-[#18181b] font-black cursor-pointer">🥾 KICK BOMB (E)</button>
    `;

    function isBlocked(c, r) {
      if (c < 0 || c >= COLS || r < 0 || r >= ROWS) return true;
      return grid[r][c] !== 0;
    }

    function dropBomb(x, y, owner, range) {
      const cell = toCell(x, y);
      if (owner === 'player' && bombs.filter(b => b.owner === 'player').length >= maxBombs) return;
      if (bombs.some(b => b.c === cell.c && b.r === cell.r)) return;
      const pt = cellCenter(cell.c, cell.r);
      bombs.push({ c: cell.c, r: cell.r, x: pt.x, y: pt.y, fuse: 1.55, range, owner, vx: 0, vy: 0 });
      A.pop();
    }

    function kickBomb() {
      let best = null, bd = 76;
      for (const b of bombs) {
        const d = Math.hypot(b.x - px, b.y - py);
        if (d < bd) { bd = d; best = b; }
      }
      if (!best) return;
      best.vx = faceX * 440; best.vy = faceY * 440;
      A.dash();
      g.particles.text(best.x, best.y - 20, 'KICK!!', '#facc15', 14);
    }

    function detonate(b) {
      A.boom(); g.shake(0.18);
      const dirs = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const [dc, dr] of dirs) {
        const steps = (dc === 0 && dr === 0) ? 0 : b.range;
        for (let s = (dc === 0 && dr === 0 ? 0 : 1); s <= steps; s++) {
          const nc = b.c + dc * s, nr = b.r + dr * s;
          if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) break;
          if (grid[nr][nc] === 1) break;
          blasts.push({ c: nc, r: nr, life: 0.36 });
          // Chain-reaction other bombs!
          for (const ob of bombs) {
            if (ob !== b && ob.c === nc && ob.r === nr && ob.fuse > 0.05) ob.fuse = 0.05;
          }
          if (grid[nr][nc] === 2) {
            grid[nr][nc] = 0;
            score += Math.round(15 * g.goldMult);
            const pt = cellCenter(nc, nr);
            g.particles.burst(pt.x, pt.y, '#d97706', 10, 160, 0.35);
            if (Math.random() < 0.48) {
              const kinds = ['fire', 'bomb', 'speed', 'gold'];
              pickups.push({ c: nc, r: nr, kind: kinds[Math.floor(Math.random() * kinds.length)] });
            }
            break;
          }
        }
      }
    }

    document.getElementById('bm-drop')?.addEventListener('pointerdown', e => { e.preventDefault(); dropBomb(px, py, 'player', fireRange); });
    document.getElementById('bm-kick')?.addEventListener('pointerdown', e => { e.preventDefault(); kickBomb(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) {
          g.finishGame(score, `Blast KOs: ${kos} · Fire Range: ${fireRange} · Bombs: ${maxBombs}`);
          return;
        }
        if (hurtCd > 0) hurtCd -= dt;

        if (teleCd > 0) teleCd -= dt;
        const pCur = toCell(px, py);
        if (pCur.r === 2 && !isBlocked(toCell(px + 20, py).c, 2)) px = Math.min(OX + COLS * CELL - 20, px + 85 * dt);
        if (pCur.r === 4 && !isBlocked(toCell(px - 20, py).c, 4)) px = Math.max(OX + 20, px - 85 * dt);
        bombs.forEach(b => {
          if (b.vx === 0 && b.vy === 0) {
            if (b.r === 2) b.vx = 180;
            else if (b.r === 4) b.vx = -180;
          }
        });
        if (teleCd <= 0) {
          for (let ti = 0; ti < telePads.length; ti++) {
            const tp = telePads[ti];
            if (pCur.c === tp.c && pCur.r === tp.r) {
              const dst = cellCenter(telePads[1 - ti].c, telePads[1 - ti].r);
              px = dst.x; py = dst.y; teleCd = 2.8; score += 15; A.warp();
              g.particles.ring(dst.x, dst.y, '#a855f7', 65, 0.35);
              g.particles.text(dst.x, dst.y - 22, '🌀 WARP PAD +15!', '#e879f9', 15);
              break;
            }
          }
        }
        vaults.forEach(vt => {
          if (!vt.alive) return;
          if (blasts.some(bl => bl.c === vt.c && bl.r === vt.r)) {
            vt.alive = false;
            const pts = Math.round(90 * g.goldMult); score += pts; A.crown();
            const pt = cellCenter(vt.c, vt.r);
            g.particles.burst(pt.x, pt.y, '#facc15', 22, 220, 0.5);
            g.particles.text(pt.x, pt.y - 22, `💰 GOLD VAULT +${pts}!!`, '#facc15', 19);
          }
        });
        const spNow = !!g.keys.Space, eNow = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (spNow && !spWas) dropBomb(px, py, 'player', fireRange);
        if (eNow && !eWas) kickBomb();
        spWas = spNow; eWas = eNow;

        let mx = 0, my = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) mx -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) mx += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) my -= 1;
        if (g.keys.KeyS || g.keys.ArrowDown) my += 1;
        if (!mx && !my && g.pointer.down) {
          const dx = g.pointer.x - px, dy = g.pointer.y - py;
          if (Math.hypot(dx, dy) > 16) {
            if (Math.abs(dx) > Math.abs(dy)) mx = Math.sign(dx); else my = Math.sign(dy);
          }
        }
        if (mx || my) {
          if (Math.abs(mx) >= Math.abs(my)) { faceX = Math.sign(mx); faceY = 0; }
          else { faceX = 0; faceY = Math.sign(my); }
          const spd = 215 * speedBoost * g.moveMult;
          const nx = px + mx * spd * dt, ny = py + my * spd * dt;
          const R = 17;
          // Separate X/Y collision with smooth corner sliding
          const canWalk = (tx, ty) => {
            if (tx - R < OX || tx + R > OX + COLS * CELL || ty - R < OY || ty + R > OY + ROWS * CELL) return false;
            const corners = [[tx - R, ty - R], [tx + R, ty - R], [tx - R, ty + R], [tx + R, ty + R]];
            return corners.every(([cx, cy]) => {
              const cc = toCell(cx, cy);
              return !isBlocked(cc.c, cc.r);
            });
          };
          if (canWalk(nx, py)) px = nx;
          else if (mx !== 0) {
            // Assist aligning with corridor row center
            const cur = toCell(px, py);
            const cy = cellCenter(cur.c, cur.r).y;
            if (Math.abs(cy - py) < 22) py += Math.sign(cy - py) * 180 * dt;
          }
          if (canWalk(px, ny)) py = ny;
          else if (my !== 0) {
            const cur = toCell(px, py);
            const cx = cellCenter(cur.c, cur.r).x;
            if (Math.abs(cx - px) < 22) px += Math.sign(cx - px) * 180 * dt;
          }
        }

        // Update Bombs (including kicked sliding bombs!)
        for (let i = bombs.length - 1; i >= 0; i--) {
          const b = bombs[i];
          if (b.vx || b.vy) {
            const nx = b.x + b.vx * dt, ny = b.y + b.vy * dt;
            const nc = toCell(nx + Math.sign(b.vx) * 20, ny + Math.sign(b.vy) * 20);
            if (nx < OX + 20 || nx > OX + COLS * CELL - 20 || ny < OY + 20 || ny > OY + ROWS * CELL - 20 || isBlocked(nc.c, nc.r)) {
              b.vx = 0; b.vy = 0;
              const snap = cellCenter(b.c, b.r); b.x = snap.x; b.y = snap.y;
            } else {
              b.x = nx; b.y = ny;
              const cur = toCell(b.x, b.y); b.c = cur.c; b.r = cur.r;
              // Instant impact explosion if kicked bomb hits an enemy!
              if (enemies.some(e => Math.hypot(e.x - b.x, e.y - b.y) < 32)) b.fuse = 0;
            }
          }
          b.fuse -= dt;
          if (b.fuse <= 0) {
            bombs.splice(i, 1);
            detonate(b);
          }
        }

        // Update Blasts & check hits
        const pCell = toCell(px, py);
        for (let i = blasts.length - 1; i >= 0; i--) {
          const bl = blasts[i];
          bl.life -= dt;
          if (bl.life <= 0) { blasts.splice(i, 1); continue; }
          if (bl.c === pCell.c && bl.r === pCell.r && hurtCd <= 0) {
            hurtCd = 1.25;
            if (!g.tryShield(px, py)) {
              score = Math.max(0, score - Math.round(25 * g.dmgMult));
              A.bonk(); g.shake(0.24);
              g.particles.text(px, py - 24, 'BLAST HIT -25!', '#ef4444', 16);
            }
          }
          for (let j = enemies.length - 1; j >= 0; j--) {
            const ec = toCell(enemies[j].x, enemies[j].y);
            if (ec.c === bl.c && ec.r === bl.r) {
              kos++;
              const pts = Math.round(75 * g.goldMult);
              score += pts;
              A.ko();
              g.particles.burst(enemies[j].x, enemies[j].y, '#facc15', 18, 220, 0.45);
              g.particles.text(enemies[j].x, enemies[j].y - 20, `+${pts} BLAST KO!`, '#facc15', 16);
              enemies.splice(j, 1);
              spawnEnemy(kos + 2);
            }
          }
        }

        // Collect Power-Ups
        for (let i = pickups.length - 1; i >= 0; i--) {
          const pk = pickups[i];
          const pt = cellCenter(pk.c, pk.r);
          if (Math.hypot(pt.x - px, pt.y - py) < 34) {
            if (pk.kind === 'fire') { fireRange = Math.min(5, fireRange + 1); g.particles.text(pt.x, pt.y - 16, '🔥 FIRE RANGE+!', '#f97316', 15); A.levelup(); }
            else if (pk.kind === 'bomb') { maxBombs = Math.min(5, maxBombs + 1); g.particles.text(pt.x, pt.y - 16, '💣 EXTRA BOMB!', '#38bdf8', 15); A.levelup(); }
            else if (pk.kind === 'speed') { speedBoost = Math.min(1.45, speedBoost + 0.14); g.particles.text(pt.x, pt.y - 16, '👟 SPEED+!', '#22c55e', 15); A.star(); }
            else { score += Math.round(30 * g.goldMult); g.particles.text(pt.x, pt.y - 16, '+30 GOLD!', '#facc15', 15); A.coin(); }
            pickups.splice(i, 1);
          }
        }

        // Update Rival Hamsters & Maze Golems
        for (const e of enemies) {
          e.moveT -= dt;
          if (e.moveT <= 0) {
            e.moveT = 0.45 + Math.random() * 0.5;
            const ec = toCell(e.x, e.y);
            const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dc, dr]) => !isBlocked(ec.c + dc, ec.r + dr));
            if (dirs.length) {
              const pick = dirs[Math.floor(Math.random() * dirs.length)];
              e.dirX = pick[0]; e.dirY = pick[1];
            }
          }
          const spd = (e.isRival ? 120 : 95) * diff;
          const nx = e.x + e.dirX * spd * dt, ny = e.y + e.dirY * spd * dt;
          const nc = toCell(nx + e.dirX * 16, ny + e.dirY * 16);
          if (nx > OX + 18 && nx < OX + COLS * CELL - 18 && ny > OY + 18 && ny < OY + ROWS * CELL - 18 && !isBlocked(nc.c, nc.r)) {
            e.x = nx; e.y = ny;
          } else {
            e.moveT = 0;
          }
          if (e.isRival) {
            e.bombT -= dt * diff;
            if (e.bombT <= 0) {
              e.bombT = 3.2 / diff;
              dropBomb(e.x, e.y, 'rival', 2);
            }
          }
          if (Math.hypot(e.x - px, e.y - py) < 28 && hurtCd <= 0) {
            hurtCd = 1.0;
            if (!g.tryShield(px, py)) {
              score = Math.max(0, score - Math.round(20 * g.dmgMult));
              A.bonk(); g.shake(0.18);
              g.particles.text(px, py - 24, 'BUMPED -20!', '#ef4444', 15);
            }
          }
        }
      },
      draw() {
        const ctx = g.ctx;
        ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, g.W, g.H);
        window.HH.DECOR?.draw(ctx, 'bomber', g.W, g.H, performance.now() / 1000);
        // Dungeon border frame
        ctx.fillStyle = '#334155';
        G.roundRect(ctx, OX - 10, OY - 10, COLS * CELL + 20, ROWS * CELL + 20, 12); ctx.fill();

        // Tiles
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const x = OX + c * CELL, y = OY + r * CELL;
            ctx.fillStyle = (r + c) % 2 === 0 ? '#1e293b' : '#263348';
            ctx.fillRect(x, y, CELL, CELL);
            if (grid[r][c] === 1) {
              // Indestructible stone pillar
              ctx.fillStyle = '#64748b'; G.roundRect(ctx, x + 3, y + 3, CELL - 6, CELL - 6, 7); ctx.fill();
              ctx.fillStyle = '#94a3b8'; ctx.fillRect(x + 8, y + 8, CELL - 16, 8);
            } else if (grid[r][c] === 2) {
              // Destructible wooden crate
              ctx.fillStyle = '#b45309'; G.roundRect(ctx, x + 4, y + 4, CELL - 8, CELL - 8, 6); ctx.fill();
              ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5; ctx.stroke();
              ctx.beginPath(); ctx.moveTo(x + 8, y + 8); ctx.lineTo(x + CELL - 8, y + CELL - 8);
              ctx.moveTo(x + CELL - 8, y + 8); ctx.lineTo(x + 8, y + CELL - 8); ctx.stroke();
            }
          }
        }

        // Conveyor Belt Speed Lanes, Paired Teleporters & Golden Vault Chests!
        for (let c = 0; c < COLS; c++) {
          if (grid[2][c] === 0) {
            ctx.fillStyle = 'rgba(56,189,248,0.16)'; ctx.fillRect(OX + c * CELL + 2, OY + 2 * CELL + 8, CELL - 4, CELL - 16);
            ctx.fillStyle = '#38bdf8'; ctx.font = '900 13px monospace'; ctx.textAlign = 'center';
            ctx.fillText('>>', OX + c * CELL + CELL / 2, OY + 2 * CELL + CELL / 2 + 4);
          }
          if (grid[4][c] === 0) {
            ctx.fillStyle = 'rgba(236,72,153,0.16)'; ctx.fillRect(OX + c * CELL + 2, OY + 4 * CELL + 8, CELL - 4, CELL - 16);
            ctx.fillStyle = '#f472b6'; ctx.font = '900 13px monospace'; ctx.textAlign = 'center';
            ctx.fillText('<<', OX + c * CELL + CELL / 2, OY + 4 * CELL + CELL / 2 + 4);
          }
        }
        telePads.forEach(tp => {
          const pt = cellCenter(tp.c, tp.r);
          ctx.fillStyle = teleCd <= 0 ? '#581c87' : '#1e293b'; ctx.strokeStyle = '#e879f9'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.font = '16px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🌀', pt.x, pt.y + 6);
        });
        vaults.forEach(vt => {
          if (!vt.alive) return;
          const pt = cellCenter(vt.c, vt.r);
          ctx.fillStyle = '#ca8a04'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 3;
          G.roundRect(ctx, pt.x - 20, pt.y - 18, 40, 36, 7); ctx.fill(); ctx.stroke();
          ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('💰', pt.x, pt.y + 6);
        });

        // Pickups
        for (const pk of pickups) {
          const pt = cellCenter(pk.c, pk.r);
          ctx.fillStyle = pk.kind === 'fire' ? '#f97316' : pk.kind === 'bomb' ? '#38bdf8' : pk.kind === 'speed' ? '#22c55e' : '#facc15';
          G.roundRect(ctx, pt.x - 16, pt.y - 16, 32, 32, 8); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
          ctx.font = '16px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(pk.kind === 'fire' ? '🔥' : pk.kind === 'bomb' ? '💣' : pk.kind === 'speed' ? '👟' : '💰', pt.x, pt.y + 6);
        }

        // Bombs
        for (const b of bombs) {
          const pulse = 1 + Math.sin(b.fuse * 22) * 0.14;
          ctx.save(); ctx.translate(b.x, b.y); ctx.scale(pulse, pulse);
          ctx.fillStyle = b.owner === 'player' ? '#18181b' : '#7f1d1d';
          ctx.beginPath(); ctx.arc(0, 2, 18, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = b.fuse < 0.45 ? '#ef4444' : '#facc15'; ctx.lineWidth = 3; ctx.stroke();
          ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(6, -15, 5, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        // Fire Blasts
        for (const bl of blasts) {
          const x = OX + bl.c * CELL, y = OY + bl.r * CELL;
          ctx.save(); ctx.globalAlpha = Math.min(1, bl.life * 3.5);
          ctx.fillStyle = '#f97316'; ctx.fillRect(x + 3, y + 3, CELL - 6, CELL - 6);
          ctx.fillStyle = '#fef08a'; ctx.fillRect(x + 12, y + 12, CELL - 24, CELL - 24);
          ctx.restore();
        }

        // Enemies (Rival Hamsters & Maze Golems)
        for (const e of enemies) {
          if (e.isRival) {
            drawHamster(ctx, e.x, e.y, 19, e.player, e.col, {});
          } else {
            ctx.fillStyle = '#9333ea'; G.roundRect(ctx, e.x - 18, e.y - 18, 36, 36, 10); ctx.fill();
            ctx.strokeStyle = '#e879f9'; ctx.lineWidth = 2.5; ctx.stroke();
            ctx.fillStyle = '#facc15'; ctx.fillRect(e.x - 10, e.y - 6, 6, 6); ctx.fillRect(e.x + 4, e.y - 6, 6, 6);
          }
        }

        // Player Hamster
        drawHamster(ctx, px, py, 20, g.player, g.color, { aura: g.isStarActive(), blink: hurtCd > 0 });

        const extra = `🔥${fireRange} · 💣${maxBombs} · KOs ${kos}`;
        g.drawHud(score, timeLeft, DURATION, extra);
      }
    };
  }

  // ===========================================================================
  // GAME 19: NEON CYBER-CIRCUIT KART RACE (30s, 1800x1100 Looping Circuit!)
  // ===========================================================================
  function createCyberCircuitRace(g) {
    const DURATION = 30.0;
    const MW = 1800, MH = 1100;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, laps = 0, spinouts = 0;
    const wp = G.createParticles();

    // 8 Looping Neon Circuit Waypoints (clockwise grand-prix layout with chicane!)
    const WAYPOINTS = [
      { x: 520,  y: 200 },
      { x: 1180, y: 185 },
      { x: 1570, y: 310 },
      { x: 1580, y: 740 },
      { x: 1260, y: 920 },
      { x: 920,  y: 660 }, // Sweeping inner chicane!
      { x: 540,  y: 910 },
      { x: 225,  y: 610 }
    ];
    // Speed Chevron Boost Pads on straightaways
    const BOOST_PADS = [
      { x: 860, y: 192, ang: 0 },
      { x: 1575, y: 520, ang: Math.PI / 2 },
      { x: 740, y: 790, ang: Math.PI * 0.78 },
      { x: 350, y: 400, ang: -Math.PI * 0.34 }
    ];

    const STUNT_RAMPS = [
      { x: 1030, y: 190, cd: 0 },
      { x: 1410, y: 845, cd: 0 }
    ];
    const PIN_POSTS = [
      { x: 920, y: 545, r: 22 }, { x: 765, y: 690, r: 22 }, { x: 1085, y: 690, r: 22 }
    ];
    let px = 370, py = 240, ang = -0.1, spd = 120;
    let nextGate = 0, turboT = 0, turboCd = 0, empCd = 0, empRing = 0;
    let camX = px - g.W / 2, camY = py - g.H / 2;
    let spWas = false, eWas = false;

    // 5 Live Rival Hamster Karts racing the full circuit!
    const rivals = [];
    for (let i = 0; i < 5; i++) {
      const rv = g.rivals.length ? g.rivals[i % g.rivals.length] : { player: g.player, idx: (g.playerIdx + i + 1) % 8 };
      const wpStart = WAYPOINTS[i % WAYPOINTS.length];
      rivals.push({
        x: wpStart.x + (i - 2) * 28, y: wpStart.y + (i % 2 ? 24 : -24),
        ang: 0, gate: (i + 1) % WAYPOINTS.length, laps: 0,
        speed: (245 + (i % 3) * 24) * diff, spinT: 0,
        player: rv.player, col: window.HH.DATA.SLOT_COLORS[rv.idx % 8].hex
      });
    }

    g.btnHost.innerHTML = `
      <button id="cc-turbo" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#22c55e] text-[#052e16] font-black cursor-pointer">🔥 DRIFT TURBO (Spc)</button>
      <button id="cc-emp" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">⚡ EMP ZAP (E)</button>
    `;

    function fireTurbo() {
      if (turboCd > 0) return;
      turboT = 1.15; turboCd = 2.0 * g.cdMult;
      A.rev(); g.shake(0.14);
      wp.burst(px, py, '#38bdf8', 14, 220, 0.35);
      wp.text(px, py - 28, 'TURBO BOOST!!', '#38bdf8', 16);
    }

    function fireEmp() {
      if (empCd > 0) return;
      empCd = 2.4 * g.cdMult;
      empRing = 0.4;
      A.zap(); g.shake(0.21);
      wp.ring(px, py, '#38bdf8', 210, 0.38);
      for (const rv of rivals) {
        if (Math.hypot(rv.x - px, rv.y - py) < 215) {
          rv.spinT = 1.6;
          spinouts++;
          const pts = Math.round(55 * g.goldMult);
          score += pts;
          wp.burst(rv.x, rv.y, '#facc15', 16, 220, 0.45);
          wp.text(rv.x, rv.y - 24, `+${pts} EMP SPINOUT!`, '#facc15', 16);
        }
      }
    }

    document.getElementById('cc-turbo')?.addEventListener('pointerdown', e => { e.preventDefault(); fireTurbo(); });
    document.getElementById('cc-emp')?.addEventListener('pointerdown', e => { e.preventDefault(); fireEmp(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) {
          g.finishGame(score, `Laps Completed: ${laps} · EMP Spinouts: ${spinouts}`);
          return;
        }
        if (turboT > 0) turboT -= dt;
        if (turboCd > 0) turboCd -= dt;
        if (empCd > 0) empCd -= dt;
        if (empRing > 0) empRing -= dt;

        const spNow = !!g.keys.Space, eNow = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (spNow && !spWas) fireTurbo();
        if (eNow && !eWas) fireEmp();
        spWas = spNow; eWas = eNow;

        // Intuitive arcade top-down 360° steering (WASD / Arrows OR pointer drag!)
        let ix = 0, iy = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) ix -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) ix += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) iy -= 1;
        if (g.keys.KeyS || g.keys.ArrowDown) iy += 1;
        if (!ix && !iy && g.pointer.down) {
          const wx = g.pointer.x + camX, wy = g.pointer.y + camY;
          if (Math.hypot(wx - px, wy - py) > 20) { ix = wx - px; iy = wy - py; }
        }

        const maxSpd = (turboT > 0 ? 540 : 355) * g.moveMult;
        if (ix || iy) {
          const desired = Math.atan2(iy, ix);
          let da = desired - ang;
          while (da > Math.PI) da -= Math.PI * 2;
          while (da < -Math.PI) da += Math.PI * 2;
          ang += da * Math.min(1, dt * 10);
          spd = Math.min(maxSpd, spd + 620 * dt);
        } else {
          // Gentle auto-cruise forward so kart feels fast even between turns
          spd = Math.max(170, spd - 220 * dt);
        }

        px += Math.cos(ang) * spd * dt;
        py += Math.sin(ang) * spd * dt;
        px = Math.max(70, Math.min(MW - 70, px));
        py = Math.max(70, Math.min(MH - 70, py));
        score += (spd / 100) * dt * 2.2;

        // Drift sparks when boosting
        if (turboT > 0 && Math.random() < 0.65) {
          wp.burst(px - Math.cos(ang) * 22, py - Math.sin(ang) * 22, '#38bdf8', 2, 90, 0.2);
        }

        // Neon Stunt Jump Ramps (+45 AIR STUNT!) & Hairpin Pinball Bumpers!
        for (const sr of STUNT_RAMPS) {
          if (sr.cd > 0) sr.cd -= dt;
          if (sr.cd <= 0 && Math.hypot(sr.x - px, sr.y - py) < 58) {
            sr.cd = 3.2; turboT = 1.35;
            const pts = Math.round(45 * g.goldMult); score += pts; A.boing(); g.shake(0.18);
            wp.ring(sr.x, sr.y, '#facc15', 95, 0.4);
            wp.text(sr.x, sr.y - 26, `🚀 AIR STUNT +${pts}!!`, '#facc15', 19);
          }
        }
        for (const pp of PIN_POSTS) {
          const d = Math.hypot(px - pp.x, py - pp.y);
          if (d < pp.r + 24) {
            const nx = (px - pp.x) / (d || 1), ny = (py - pp.y) / (d || 1);
            px = pp.x + nx * (pp.r + 28); py = pp.y + ny * (pp.r + 28);
            spd = Math.max(spd, 340); score += 10; A.bumper();
            wp.burst(pp.x, pp.y, '#38bdf8', 10, 180);
          }
        }

        // Boost Chevron Pads
        for (const bp of BOOST_PADS) {
          if (Math.hypot(bp.x - px, bp.y - py) < 54 && turboT < 0.4) {
            turboT = 0.85;
            score += 15;
            A.dash();
            wp.text(bp.x, bp.y - 22, '+15 BOOST PAD!', '#22c55e', 14);
          }
        }

        // Checkpoint Gate Progression!
        const gate = WAYPOINTS[nextGate];
        if (Math.hypot(gate.x - px, gate.y - py) < 122) {
          nextGate = (nextGate + 1) % WAYPOINTS.length;
          if (nextGate === 0) {
            laps++;
            const pts = Math.round(140 * g.goldMult);
            score += pts;
            A.crown(); g.shake(0.21);
            wp.ring(px, py, '#facc15', 120, 0.45);
            wp.text(px, py - 34, `+${pts} LAP ${laps} COMPLETE!!`, '#facc15', 22);
          } else {
            const pts = Math.round(40 * g.goldMult);
            score += pts;
            A.coin();
            wp.ring(gate.x, gate.y, '#22c55e', 75, 0.3);
            wp.text(gate.x, gate.y - 24, `+${pts} GATE ${nextGate}/8`, '#22c55e', 15);
          }
        }

        // Update Rival Karts
        for (const rv of rivals) {
          if (rv.spinT > 0) {
            rv.spinT -= dt;
            rv.ang += 14 * dt;
            continue;
          }
          const t = WAYPOINTS[rv.gate];
          const ta = Math.atan2(t.y - rv.y, t.x - rv.x);
          rv.ang = ta;
          rv.x += Math.cos(ta) * rv.speed * dt;
          rv.y += Math.sin(ta) * rv.speed * dt;
          if (Math.hypot(t.x - rv.x, t.y - rv.y) < 68) {
            rv.gate = (rv.gate + 1) % WAYPOINTS.length;
            if (rv.gate === 0) rv.laps++;
          }
          // Bump rival while boosting = spinout!
          if (Math.hypot(rv.x - px, rv.y - py) < 42 && (turboT > 0 || g.isStarActive())) {
            rv.spinT = 1.4;
            spinouts++;
            const pts = Math.round(50 * g.goldMult);
            score += pts;
            A.crash(); g.shake(0.18);
            wp.burst(rv.x, rv.y, '#facc15', 14, 210, 0.4);
            wp.text(rv.x, rv.y - 24, `+${pts} SLAM KO!`, '#facc15', 16);
          }
        }

        wp.update(dt);
        const tx = Math.max(0, Math.min(MW - g.W, px - g.W / 2));
        const ty = Math.max(0, Math.min(MH - g.H, py - g.H / 2));
        camX += (tx - camX) * Math.min(1, dt * 8);
        camY += (ty - camY) * Math.min(1, dt * 8);
      },
      draw() {
        const ctx = g.ctx;
        ctx.fillStyle = '#070b18'; ctx.fillRect(0, 0, g.W, g.H);
        ctx.save();
        ctx.translate(-camX, -camY);

        // Stadium infield neon grid
        ctx.fillStyle = '#0c1326'; ctx.fillRect(0, 0, MW, MH);
        ctx.strokeStyle = 'rgba(168,85,247,0.12)'; ctx.lineWidth = 2;
        for (let gx = 0; gx <= MW; gx += 90) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, MH); ctx.stroke(); }
        for (let gy = 0; gy <= MH; gy += 90) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(MW, gy); ctx.stroke(); }

        window.HH.DECOR?.drawWorld(ctx, 'cyberdrift', MW, MH, performance.now() / 1000);
        // Draw Full Looping Neon Racetrack Ribbon!
        const traceLoop = () => {
          ctx.beginPath();
          WAYPOINTS.forEach((p, i) => { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
          ctx.closePath();
        };
        ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        // Outer neon glow curb
        traceLoop(); ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 216; ctx.stroke();
        // Asphalt track surface
        traceLoop(); ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 192; ctx.stroke();
        // Inner cyan lane stripes
        traceLoop(); ctx.strokeStyle = 'rgba(56,189,248,0.45)'; ctx.lineWidth = 4; ctx.setLineDash([28, 22]); ctx.stroke();
        ctx.setLineDash([]);

        // Stadium Grandstand Bleachers + Neon Stunt Jump Ramps + Hairpin Pinball Bumpers!
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
        G.roundRect(ctx, 640, 35, 520, 48, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.font = '900 14px monospace'; ctx.textAlign = 'center';
        ctx.fillText('🏟️ CYBER-CIRCUIT GRANDSTAND', 900, 64);
        for (const sr of STUNT_RAMPS) {
          ctx.fillStyle = sr.cd <= 0 ? '#eab308' : '#713f12'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 3;
          G.roundRect(ctx, sr.x - 36, sr.y - 22, 72, 44, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#18181b'; ctx.font = '900 12px monospace'; ctx.textAlign = 'center';
          ctx.fillText('🚀RAMP', sr.x, sr.y + 4);
        }
        for (const pp of PIN_POSTS) {
          ctx.fillStyle = '#0ea5e9'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(pp.x, pp.y, pp.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        // Boost Chevron Pads
        for (const bp of BOOST_PADS) {
          ctx.save(); ctx.translate(bp.x, bp.y); ctx.rotate(bp.ang);
          ctx.fillStyle = 'rgba(34,197,94,0.85)';
          for (const ox of [-18, 0, 18]) {
            ctx.beginPath(); ctx.moveTo(ox - 8, -22); ctx.lineTo(ox + 10, 0); ctx.lineTo(ox - 8, 22); ctx.lineTo(ox - 2, 22); ctx.lineTo(ox + 16, 0); ctx.lineTo(ox - 2, -22); ctx.closePath(); ctx.fill();
          }
          ctx.restore();
        }

        // Checkpoint Gates (highlight active next gate!)
        WAYPOINTS.forEach((pt, idx) => {
          const active = idx === nextGate;
          ctx.save(); ctx.translate(pt.x, pt.y);
          ctx.strokeStyle = active ? '#22c55e' : 'rgba(148,163,184,0.3)';
          ctx.lineWidth = active ? 6 : 2;
          ctx.beginPath(); ctx.arc(0, 0, active ? 68 + Math.sin(timeLeft * 10) * 6 : 42, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = active ? '#22c55e' : '#94a3b8';
          ctx.font = '900 18px monospace'; ctx.textAlign = 'center';
          ctx.fillText(idx === 0 ? '🏁 FINISH' : `GATE ${idx + 1}`, 0, 6);
          ctx.restore();
        });

        // Directional Arrow pointing toward next Gate
        const ng = WAYPOINTS[nextGate];
        const gAng = Math.atan2(ng.y - py, ng.x - px);
        ctx.save(); ctx.translate(px + Math.cos(gAng) * 62, py + Math.sin(gAng) * 62); ctx.rotate(gAng);
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-8, -10); ctx.lineTo(-4, 0); ctx.lineTo(-8, 10); ctx.closePath(); ctx.fill();
        ctx.restore();

        // Rival Karts
        for (const rv of rivals) {
          ctx.save(); ctx.translate(rv.x, rv.y); ctx.rotate(rv.ang);
          ctx.fillStyle = rv.col; G.roundRect(ctx, -26, -16, 52, 32, 9); ctx.fill();
          ctx.strokeStyle = '#090b12'; ctx.lineWidth = 3; ctx.stroke();
          ctx.fillStyle = '#090b12';
          ctx.fillRect(-20, -21, 14, 6); ctx.fillRect(8, -21, 14, 6);
          ctx.fillRect(-20, 15, 14, 6); ctx.fillRect(8, 15, 14, 6);
          ctx.rotate(-rv.ang);
          drawHamster(ctx, 0, -2, 15, rv.player, rv.col, {});
          ctx.restore();
        }

        // Player Kart
        ctx.save(); ctx.translate(px, py); ctx.rotate(ang);
        if (turboT > 0) {
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath(); ctx.moveTo(-26, -10); ctx.lineTo(-54 - Math.random() * 14, 0); ctx.lineTo(-26, 10); ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = g.color; G.roundRect(ctx, -28, -17, 56, 34, 10); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = '#090b12';
        ctx.fillRect(-22, -22, 15, 6); ctx.fillRect(8, -22, 15, 6);
        ctx.fillRect(-22, 16, 15, 6); ctx.fillRect(8, 16, 15, 6);
        ctx.rotate(-ang);
        drawHamster(ctx, 0, -2, 17, g.player, g.color, { aura: turboT > 0 || g.isStarActive() });
        ctx.restore();

        wp.draw(ctx);
        ctx.restore();

        // Clipped Circuit Minimap
        const blips = [
          { x: ng.x, y: ng.y, col: '#22c55e', r: 4.5 },
          ...rivals.map(r => ({ x: r.x, y: r.y, col: r.col, r: 3 }))
        ];
        drawMinimap(ctx, g.W, g.H, MW, MH, px, py, g.color, blips, (mx, my, sx, sy) => {
          ctx.strokeStyle = 'rgba(236,72,153,0.75)'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
          ctx.beginPath();
          WAYPOINTS.forEach((p, i) => {
            const x = mx + p.x * sx, y = my + p.y * sy;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          });
          ctx.closePath(); ctx.stroke();
        });

        const extra = `🏁L${laps + 1} · G${nextGate + 1}/8 · ⚡${empCd <= 0 ? 'EMP' : empCd.toFixed(1) + 's'}`;
        g.drawHud(score, timeLeft, DURATION, extra);
      }
    };
  }

  // ===========================================================================
  // GAME 20: DRAGON TOWER VERTICAL CLIMB (28s, Vertical Castle Parkour + Lava!)
  // ===========================================================================
  function createDragonTowerClimb(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, crownsGot = 0, springsHit = 0;

    // World Y decreases as you climb UPWARD! (start floor = 440)
    let px = g.W / 2, py = 400, vx = 0, vy = 0, jumps = 0, faceRight = true;
    let bestY = 400, camY = 0, lavaY = 560;
    let dashCd = 0, dashT = 0, wingsT = 0, hurtCd = 0;
    let spWas = false, eWas = false;

    const platforms = [{ x: 180, y: 430, w: 540, kind: 'solid', vx: 0, crumble: 0, gone: false }];
    const items = [];      // { x, y, kind: 'crown' | 'ruby' | 'wings' }
    const fireballs = [];  // { x, y, vx, warnT }
    let highestPlatY = 430;
    let fireT = 1.8;

    function spawnPlatformRow() {
      highestPlatY -= 78 + Math.random() * 24;
      const count = Math.random() < 0.5 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        const w = 135 + Math.random() * 90;
        const x = count === 2
          ? (i === 0 ? 110 + Math.random() * 210 : 470 + Math.random() * 220)
          : 130 + Math.random() * (g.W - 260 - w);
        const r = Math.random();
        const kind = r < 0.14 ? 'cannon' : r < 0.30 ? 'spring' : r < 0.50 ? 'moving' : r < 0.66 ? 'crumble' : 'solid';
        platforms.push({
          x, y: highestPlatY, w, kind,
          vx: kind === 'moving' ? (Math.random() < 0.5 ? 1 : -1) * (105 + Math.random() * 60) : 0,
          crumble: 0, gone: false
        });
        // Spawn treasure crowns / winged boots above platforms
        const ir = Math.random();
        if (ir < 0.14) items.push({ x: x + w / 2, y: highestPlatY - 34, kind: 'wings' });
        else if (ir < 0.55) items.push({ x: x + w / 2, y: highestPlatY - 30, kind: ir < 0.3 ? 'crown' : 'ruby' });
      }
    }
    for (let i = 0; i < 16; i++) spawnPlatformRow();

    g.btnHost.innerHTML = `
      <button id="dt-jump" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#22c55e] text-[#052e16] font-black cursor-pointer">⬆️ DOUBLE-JUMP (Spc)</button>
      <button id="dt-vault" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#a855f7] text-white font-black cursor-pointer">⚡ DASH-VAULT (E)</button>
    `;

    function doJump() {
      if (wingsT > 0) { vy = -440; A.whoosh(); return; }
      if (jumps < 2) {
        vy = jumps === 0 ? -590 : -520;
        jumps++;
        A.hop();
        g.particles.burst(px, py - camY + 18, '#facc15', 7, 120, 0.25);
      }
    }
    function doVault() {
      if (dashCd > 0) return;
      dashCd = 1.75 * g.cdMult;
      dashT = 0.24;
      vy = -440;
      vx = (faceRight ? 1 : -1) * 390;
      A.dash();
      g.particles.ring(px, py - camY, '#a855f7', 58, 0.28);
    }

    document.getElementById('dt-jump')?.addEventListener('pointerdown', e => { e.preventDefault(); doJump(); });
    document.getElementById('dt-vault')?.addEventListener('pointerdown', e => { e.preventDefault(); doVault(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) {
          const heightM = Math.max(0, Math.round((400 - bestY) / 10));
          g.finishGame(score, `Height Climbed: ${heightM}m · Crowns: ${crownsGot} · Springs: ${springsHit}`);
          return;
        }
        if (dashCd > 0) dashCd -= dt;
        if (dashT > 0) dashT -= dt;
        if (wingsT > 0) wingsT -= dt;
        if (hurtCd > 0) hurtCd -= dt;

        const spNow = !!(g.keys.Space || g.keys.ArrowUp || g.keys.KeyW);
        const eNow = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (spNow && !spWas) doJump();
        if (eNow && !eWas) doVault();
        spWas = spNow; eWas = eNow;

        let dir = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) dir -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) dir += 1;
        if (!dir && g.pointer.down) {
          if (Math.abs(g.pointer.x - px) > 18) dir = Math.sign(g.pointer.x - px);
        }
        if (dir !== 0) faceRight = dir > 0;
        if (dashT <= 0) vx = dir * 320 * g.moveMult;

        const prevY = py;
        if (wingsT > 0) {
          vy = -340;
          score += dt * 16;
        } else {
          vy += 1360 * dt;
        }
        px += vx * dt;
        py += vy * dt;
        if (px < 85) px = 85;
        if (px > g.W - 85) px = g.W - 85;

        // Track climbing score!
        if (py < bestY) {
          score += (bestY - py) * 0.24;
          bestY = py;
        }

        // Camera smoothly climbs with player
        const targetCam = Math.min(camY, py - 240);
        camY += (targetCam - camY) * Math.min(1, dt * 6);
        while (highestPlatY > camY - 350) spawnPlatformRow();

        // Update Platforms & Landings
        for (const p of platforms) {
          if (p.gone) continue;
          if (p.vx) {
            p.x += p.vx * dt;
            if (p.x < 85) { p.x = 85; p.vx = Math.abs(p.vx); }
            if (p.x + p.w > g.W - 85) { p.x = g.W - 85 - p.w; p.vx = -Math.abs(p.vx); }
          }
          if (p.crumble > 0) {
            p.crumble -= dt;
            if (p.crumble <= 0) { p.gone = true; continue; }
          }
          if (vy >= 0 && px + 16 > p.x && px - 16 < p.x + p.w && prevY + 20 <= p.y + 10 && py + 20 >= p.y) {
            py = p.y - 20;
            jumps = 0;
            if (p.kind === 'cannon') {
              vy = -1020; springsHit++; jumps = 2;
              const pts = Math.round(55 * g.goldMult); score += pts;
              A.cannon(); g.shake(0.22);
              g.particles.burst(px, py - camY + 18, '#f97316', 18, 240, 0.45);
              g.particles.text(px, py - camY - 26, `💣 CANNON BLAST +${pts}!!`, '#facc15', 18);
            } else if (p.kind === 'spring') {
              vy = -790; springsHit++;
              score += Math.round(25 * g.goldMult);
              A.boing(); g.shake(0.14);
              g.particles.burst(px, py - camY + 18, '#a855f7', 12, 180, 0.35);
              g.particles.text(px, py - camY - 22, '+25 MEGA BOUNCE!', '#e879f9', 15);
            } else {
              vy = 0;
              if (p.kind === 'crumble' && p.crumble === 0) p.crumble = 0.55;
            }
          }
        }

        // Collect Treasure Crowns, Rubies & Winged Boots
        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i];
          if (Math.hypot(it.x - px, it.y - py) < (g.magnetOn ? 85 : 34)) {
            if (it.kind === 'wings') {
              wingsT = 3.2; score += 35;
              A.star();
              g.particles.ring(px, py - camY, '#facc15', 70, 0.4);
              g.particles.text(px, py - camY - 26, '🪽 WINGED BOOTS!!', '#facc15', 18);
            } else {
              const pts = Math.round((it.kind === 'crown' ? 35 : 22) * g.goldMult);
              score += pts;
              if (it.kind === 'crown') crownsGot++;
              A.crown();
              g.particles.burst(it.x, it.y - camY, '#facc15', 10, 150, 0.3);
              g.particles.text(it.x, it.y - camY - 16, `+${pts}`, '#facc15', 14);
            }
            items.splice(i, 1);
          }
        }

        // Rising Dragon Magma
        const lavaSpeed = (68 + (DURATION - timeLeft) * 1.4) * diff;
        lavaY -= lavaSpeed * dt;
        // Keep lava menacingly near bottom of screen if player climbs super fast
        if (lavaY > camY + g.H + 80) lavaY = camY + g.H + 80;
        if (py + 16 > lavaY) {
          vy = -720; jumps = 1;
          if (!g.tryShield(px, py - camY)) {
            score = Math.max(0, score - Math.round(30 * g.dmgMult));
            A.bonk(); g.shake(0.27);
            g.particles.text(px, py - camY - 26, 'LAVA SINGE -30!', '#ef4444', 17);
          }
        }

        // Horizontal Dragon Fireballs with warning!
        fireT -= dt * diff;
        if (fireT <= 0) {
          fireT = 2.0 / diff;
          const fromLeft = Math.random() < 0.5;
          fireballs.push({
            x: fromLeft ? 75 : g.W - 75, y: py - 50 - Math.random() * 90,
            vx: (fromLeft ? 1 : -1) * 320 * diff, warnT: 0.65
          });
          A.alert();
        }
        for (let i = fireballs.length - 1; i >= 0; i--) {
          const fb = fireballs[i];
          if (fb.warnT > 0) { fb.warnT -= dt; continue; }
          fb.x += fb.vx * dt;
          if (fb.x < 40 || fb.x > g.W - 40) { fireballs.splice(i, 1); continue; }
          if (Math.hypot(fb.x - px, fb.y - py) < 28 && hurtCd <= 0) {
            hurtCd = 0.9;
            if (!g.tryShield(px, py - camY)) {
              score = Math.max(0, score - Math.round(25 * g.dmgMult));
              A.bonk(); g.shake(0.21);
              g.particles.text(px, py - camY - 24, 'FIREBALL -25!', '#ef4444', 16);
            }
            fireballs.splice(i, 1);
          }
        }
      },
      draw() {
        const ctx = g.ctx;
        // Dark Castle Tower Interior
        const bg = ctx.createLinearGradient(0, 0, 0, g.H);
        bg.addColorStop(0, '#1c1026'); bg.addColorStop(1, '#2b1322');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);

        // Scrolling Stone Brick Walls on Left & Right
        ctx.fillStyle = '#334155'; ctx.fillRect(0, 0, 74, g.H); ctx.fillRect(g.W - 74, 0, 74, g.H);
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3;
        const brickOff = ((-camY) % 40 + 40) % 40;
        for (let y = brickOff - 40; y < g.H + 40; y += 40) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(74, y); ctx.moveTo(g.W - 74, y); ctx.lineTo(g.W, y); ctx.stroke();
        }

        window.HH.DECOR?.draw(ctx, 'dragonclimb', g.W, g.H, performance.now() / 1000);
        // World-space Castle Layers
        ctx.save();
        ctx.translate(0, -camY);

        // Platforms
        for (const p of platforms) {
          if (p.gone || p.y < camY - 60 || p.y > camY + g.H + 60) continue;
          const shakeX = p.crumble > 0 ? Math.sin(p.crumble * 60) * 4 : 0;
          ctx.fillStyle = p.kind === 'cannon' ? '#1e293b' : p.kind === 'spring' ? '#9333ea' : p.kind === 'moving' ? '#0284c7' : p.kind === 'crumble' ? '#b45309' : '#475569';
          G.roundRect(ctx, p.x + shakeX, p.y, p.w, 18, 6); ctx.fill();
          ctx.strokeStyle = p.kind === 'cannon' ? '#facc15' : p.kind === 'spring' ? '#f0abfc' : p.kind === 'moving' ? '#7dd3fc' : p.kind === 'crumble' ? '#fde68a' : '#94a3b8';
          ctx.lineWidth = 2.5; ctx.stroke();
          if (p.kind === 'cannon') {
            ctx.fillStyle = '#334155'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5;
            G.roundRect(ctx, p.x + p.w / 2 - 14, p.y - 22, 28, 22, 5); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#facc15'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
            ctx.fillText('💣CANNON', p.x + p.w / 2, p.y - 27);
          } else if (p.kind === 'spring') {
            ctx.fillStyle = '#e879f9'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center';
            ctx.fillText('🍄 SPRING', p.x + p.w / 2, p.y - 5);
          }
        }

        // Items
        for (const it of items) {
          if (it.y < camY - 60 || it.y > camY + g.H + 60) continue;
          const bob = Math.sin(timeLeft * 6 + it.x) * 4;
          ctx.fillStyle = it.kind === 'wings' ? '#38bdf8' : it.kind === 'crown' ? '#facc15' : '#ec4899';
          ctx.beginPath(); ctx.arc(it.x, it.y + bob, 14, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
          ctx.font = '15px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(it.kind === 'wings' ? '🪽' : it.kind === 'crown' ? '👑' : '💎', it.x, it.y + bob + 5);
        }

        // Fireballs + Telegraphed Warnings
        for (const fb of fireballs) {
          if (fb.warnT > 0) {
            ctx.fillStyle = '#ef4444'; ctx.font = '900 20px monospace'; ctx.textAlign = 'center';
            ctx.fillText('⚠️🔥', fb.x, fb.y + 6);
          } else {
            ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(fb.x, fb.y, 15, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(fb.x, fb.y, 8, 0, Math.PI * 2); ctx.fill();
          }
        }

        // Player Hamster + Golden Wings when flying!
        if (wingsT > 0) {
          ctx.fillStyle = '#fde047';
          const flap = Math.sin(timeLeft * 24) * 8;
          ctx.beginPath(); ctx.ellipse(px - 22, py - 4 + flap, 16, 8, -0.4, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(px + 22, py - 4 + flap, 16, 8, 0.4, 0, Math.PI * 2); ctx.fill();
        }
        drawHamster(ctx, px, py, 21, g.player, g.color, {
          flip: !faceRight, aura: wingsT > 0 || dashT > 0 || g.isStarActive(), blink: hurtCd > 0
        });

        // Bubbling Rising Dragon Magma!
        const lavaGrad = ctx.createLinearGradient(0, lavaY, 0, lavaY + 140);
        lavaGrad.addColorStop(0, '#facc15'); lavaGrad.addColorStop(0.25, '#f97316'); lavaGrad.addColorStop(1, '#dc2626');
        ctx.fillStyle = lavaGrad;
        ctx.beginPath();
        ctx.moveTo(74, lavaY + 300);
        for (let lx = 74; lx <= g.W - 74; lx += 30) {
          ctx.lineTo(lx, lavaY + Math.sin(lx * 0.05 + timeLeft * 7) * 7);
        }
        ctx.lineTo(g.W - 74, lavaY + 300);
        ctx.closePath(); ctx.fill();

        ctx.restore();

        const heightM = Math.max(0, Math.round((400 - bestY) / 10));
        const extra = `🏰 ${heightM}m · 👑 ${crownsGot} · ${wingsT > 0 ? '🪽 FLYING!' : '⚡ ' + (dashCd <= 0 ? 'READY' : dashCd.toFixed(1) + 's')}`;
        g.drawHud(score, timeLeft, DURATION, extra);
      }
    };
  }

  return {
    createNinjaRooftop,
    createMechaKaijuStomp,
    createSkyHexagonRoyale,
    createMegaBombMaze,
    createCyberCircuitRace,
    createDragonTowerClimb
  };
})();
