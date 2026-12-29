// 5 BRAND-NEW Action-Packed Real-Time Arcade Mini-Games (Games 26–30)
// 26. Cyber-Hoverboard Canyon Grind (hoverboard)
// 27. Thunder-Cage Mega Wrestling (wrestling)
// 28. Volcano Hang-Glider Ring Dash (glider)
// 29. Neon Paintball Turf War (paintball)
// 30. Sunken Kraken Gold Heist (treasuresub)
window.HH = window.HH || {};

window.HH.MINIGAMES_V30 = (() => {
  // ===========================================================================
  // GAME 26: CYBER-HOVERBOARD CANYON GRIND (28s, Rail Grinds + Jump Pads + Drones!)
  // ===========================================================================
  function createHoverboardCanyon(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, grindStreak = 0, dronesKOs = 0, maxCombo = 1;

    const px = 205;
    let py = 365, vy = 0, jumpsLeft = 2, onRail = false, combo = 1, comboT = 0;
    let turboT = 0, turboCd = 0, hurtCd = 0, scroll = 0;
    let spWas = false, eWas = false;

    const rails = [
      { x: 320, y: 315, w: 230, col: '#38bdf8' },
      { x: 640, y: 245, w: 240, col: '#a855f7' },
      { x: 940, y: 345, w: 220, col: '#22c55e' }
    ];
    const items = []; // { x, y, kind: 'cell'|'ring'|'drone'|'pad', hit }
    let spawnRailT = 0.55, spawnItemT = 0.35;

    g.btnHost.innerHTML = `
      <button id="hb-jump" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">🛹 DOUBLE-JUMP (Spc)</button>
      <button id="hb-boost" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#f97316] text-white font-black cursor-pointer">⚡ PLASMA BOOST (E)</button>
    `;

    function doJump() {
      if (jumpsLeft > 0) {
        vy = jumpsLeft === 2 ? -585 : -530;
        jumpsLeft--;
        onRail = false;
        A.boing();
        g.particles.burst(px, py + 18, '#38bdf8', 10, 150);
        if (jumpsLeft === 0) g.particles.text(px, py - 28, 'DOUBLE FLIP!', '#7dd3fc', 14);
      }
    }
    function doBoost() {
      if (turboCd > 0) return;
      turboT = 1.65;
      turboCd = 3.2 * g.cdMult;
      A.rev(); g.shake(0.16);
      g.particles.ring(px, py, '#f97316', 85, 0.32);
      g.particles.text(px, py - 30, '⚡ PLASMA BOOST!!', '#facc15', 18);
    }
    document.getElementById('hb-jump')?.addEventListener('pointerdown', e => { e.preventDefault(); doJump(); });
    document.getElementById('hb-boost')?.addEventListener('pointerdown', e => { e.preventDefault(); doBoost(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) {
          g.finishGame(score, `Max Grind ×${maxCombo} · Drones Smashed: ${dronesKOs}`);
          return;
        }
        if (turboT > 0) turboT -= dt;
        if (turboCd > 0) turboCd -= dt;
        if (hurtCd > 0) hurtCd -= dt;
        if (comboT > 0) { comboT -= dt; if (comboT <= 0) combo = 1; }

        const sp = !!(g.keys.Space || g.keys.ArrowUp || g.keys.KeyW);
        const en = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (sp && !spWas) doJump();
        if (en && !eWas) doBoost();
        spWas = sp; eWas = en;

        const fastDrop = !!(g.keys.KeyS || g.keys.ArrowDown);
        const spd = (turboT > 0 ? 560 : 375) * g.moveMult;
        scroll += spd * dt;

        // Gravity & platform physics
        const prevY = py;
        vy += (fastDrop ? 2350 : 1520) * dt;
        py += vy * dt;
        onRail = false;

        // Check rails (grindable!)
        if (!fastDrop && vy >= 0) {
          for (const rl of rails) {
            if (px >= rl.x - 16 && px <= rl.x + rl.w + 16 && prevY <= rl.y - 10 && py >= rl.y - 18 && py <= rl.y + 24) {
              py = rl.y - 18;
              vy = 0;
              jumpsLeft = 2;
              onRail = true;
              grindStreak += dt;
              combo = Math.min(5, 1 + Math.floor(grindStreak * 0.9));
              maxCombo = Math.max(maxCombo, combo);
              comboT = 2.0;
              score += dt * (28 + combo * 14) * g.goldMult;
              if (Math.random() < 0.45) g.particles.burst(px - 10, py + 18, rl.col, 2, 110);
              break;
            }
          }
        }
        // Main cyber highway floor
        const floorY = 432;
        if (py >= floorY) {
          py = floorY; vy = 0; jumpsLeft = 2; grindStreak = Math.max(0, grindStreak - dt * 1.6);
        }
        if (py < 92) { py = 92; vy = Math.max(0, vy); }

        // Passive distance points
        score += dt * (10 + combo * 2.5);

        // Spawn rails & items
        spawnRailT -= dt;
        if (spawnRailT <= 0) {
          spawnRailT = 0.95 + Math.random() * 0.55;
          const ry = [205, 270, 335, 375][Math.floor(Math.random() * 4)];
          const rw = 190 + Math.random() * 140;
          const col = ['#38bdf8', '#c084fc', '#22c55e', '#facc15'][Math.floor(Math.random() * 4)];
          rails.push({ x: g.W + 40, y: ry, w: rw, col });
          // Place glowing Energy Cells right along the new rail!
          for (let k = 0; k < 3; k++) {
            items.push({ x: g.W + 75 + k * (rw / 3.4), y: ry - 34, kind: 'cell' });
          }
        }

        spawnItemT -= dt;
        if (spawnItemT <= 0) {
          spawnItemT = 0.72 / diff;
          const r = Math.random();
          const kind = r < 0.30 ? 'ring' : r < 0.48 ? 'pad' : r < 0.78 ? 'drone' : 'cell';
          const iy = kind === 'pad' ? 422 : 165 + Math.random() * 240;
          items.push({ x: g.W + 55, y: iy, kind, phase: Math.random() * 6 });
        }

        for (let i = rails.length - 1; i >= 0; i--) {
          rails[i].x -= spd * dt;
          if (rails[i].x + rails[i].w < -80) rails.splice(i, 1);
        }

        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i];
          it.x -= spd * dt;
          if (it.kind === 'drone') it.y += Math.sin((scroll * 0.015) + it.phase) * 75 * dt;
          if (it.x < -70) { items.splice(i, 1); continue; }
          if (g.magnetOn && (it.kind === 'cell' || it.kind === 'ring')) {
            const dx = px - it.x, dy = py - it.y, d = Math.hypot(dx, dy);
            if (d < 165 && d > 1) { it.x += (dx / d) * 340 * dt; it.y += (dy / d) * 340 * dt; }
          }
          if (Math.hypot(it.x - px, it.y - py) < 38) {
            if (it.kind === 'cell' || it.kind === 'ring') {
              const pts = Math.round((it.kind === 'ring' ? 45 : 20) * (1 + (combo - 1) * 0.25) * g.goldMult);
              score += pts; comboT = 2.2;
              if (it.kind === 'ring') { combo = Math.min(5, combo + 1); maxCombo = Math.max(maxCombo, combo); A.perfect(); }
              else A.coin();
              g.particles.ring(it.x, it.y, '#facc15', 48, 0.26);
              g.particles.text(it.x, it.y - 20, `+${pts}`, '#facc15', 15);
              items.splice(i, 1);
            } else if (it.kind === 'pad') {
              vy = -720; jumpsLeft = 2; combo = Math.min(5, combo + 1); maxCombo = Math.max(maxCombo, combo); comboT = 2.5;
              const pts = Math.round(35 * g.goldMult); score += pts; A.boing();
              g.particles.ring(it.x, it.y, '#4ade80', 68, 0.3);
              g.particles.text(it.x, it.y - 26, `🚀 MEGA LAUNCH +${pts}!`, '#4ade80', 17);
              items.splice(i, 1);
            } else if (it.kind === 'drone') {
              if (turboT > 0 || g.isStarActive() || vy > 120) {
                dronesKOs++;
                const pts = Math.round(65 * g.goldMult); score += pts;
                if (vy > 120) { vy = -440; jumpsLeft = 2; }
                A.ko(); g.shake(0.18);
                g.particles.burst(it.x, it.y, '#f97316', 18, 220);
                g.particles.text(it.x, it.y - 22, `💥 DRONE KO +${pts}!`, '#facc15', 17);
                items.splice(i, 1);
              } else if (hurtCd <= 0) {
                hurtCd = 0.85; combo = 1; grindStreak = 0;
                if (!g.tryShield(px, py)) {
                  score = Math.max(0, score - Math.round(24 * g.dmgMult));
                  A.bonk(); g.shake(0.22);
                  g.particles.text(px, py - 24, 'ZAPPED -24!', '#ef4444', 16);
                }
                items.splice(i, 1);
              }
            }
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        const sky = ctx.createLinearGradient(0, 0, 0, g.H);
        sky.addColorStop(0, '#090720'); sky.addColorStop(0.55, '#1e1145'); sky.addColorStop(1, '#3b0764');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, g.W, g.H);

        // Synthwave Grid Canyon Silhouettes
        ctx.fillStyle = '#140c30';
        for (let i = 0; i < 9; i++) {
          const bx = ((i * 145 - scroll * 0.18) % (g.W + 180) + g.W + 180) % (g.W + 180) - 90;
          const bh = 110 + (i % 3) * 52;
          ctx.fillRect(bx, g.H - 80 - bh, 118, bh);
          ctx.strokeStyle = 'rgba(56,189,248,0.35)'; ctx.lineWidth = 2;
          ctx.strokeRect(bx, g.H - 80 - bh, 118, bh);
        }

        if (window.HH.DECORATIONS) window.HH.DECORATIONS.draw(ctx, 'hoverboard', g.W, g.H, t);

        // Cyber Highway Floor
        ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 448, g.W, g.H - 448);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(0, 448); ctx.lineTo(g.W, 448); ctx.stroke();
        ctx.strokeStyle = 'rgba(56,189,248,0.35)'; ctx.lineWidth = 2;
        for (let x = -(scroll % 70); x < g.W; x += 70) {
          ctx.beginPath(); ctx.moveTo(x, 448); ctx.lineTo(x - 32, g.H); ctx.stroke();
        }

        // Rival hoverboarders cruising in background lane
        g.rivals.slice(0, 3).forEach((rv, i) => {
          const rx = ((scroll * (0.45 + i * 0.08) + i * 260) % (g.W + 140)) - 70;
          const ry = 426 - Math.abs(Math.sin(t * 3 + i * 2)) * 22;
          ctx.save(); ctx.globalAlpha = 0.72;
          ctx.fillStyle = '#38bdf8'; G.roundRect(ctx, rx - 18, ry + 10, 36, 7, 3); ctx.fill();
          G.drawFighter(ctx, rx, ry - 4, rv.player, rv.idx, { scale: 0.56, facing: 1 });
          ctx.restore();
        });

        // Glowing Grind Rails (fast dual-layer neon glow)
        for (const rl of rails) {
          ctx.fillStyle = 'rgba(15,23,42,0.7)';
          ctx.fillRect(rl.x + 14, rl.y + 8, 8, g.H - rl.y);
          ctx.fillRect(rl.x + rl.w - 22, rl.y + 8, 8, g.H - rl.y);
          ctx.globalAlpha = 0.28;
          ctx.fillStyle = rl.col;
          G.roundRect(ctx, rl.x - 4, rl.y - 4, rl.w + 8, 20, 10); ctx.fill();
          ctx.globalAlpha = 1;
          G.roundRect(ctx, rl.x, rl.y, rl.w, 12, 6); ctx.fill();
          ctx.fillStyle = '#ffffff'; ctx.fillRect(rl.x + 6, rl.y + 2, rl.w - 12, 3);
        }

        // Items & Laser Drones
        for (const it of items) {
          if (it.kind === 'cell') {
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(it.x, it.y, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#18181b'; ctx.font = '900 12px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('⚡', it.x, it.y + 1);
          } else if (it.kind === 'ring') {
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.ellipse(it.x, it.y, 14, 28, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.ellipse(it.x, it.y, 10, 22, 0, 0, Math.PI * 2); ctx.stroke();
          } else if (it.kind === 'pad') {
            ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#bbf7d0'; ctx.lineWidth = 3;
            G.roundRect(ctx, it.x - 24, it.y + 10, 48, 14, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ffffff'; ctx.font = '900 12px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText('▲▲', it.x, it.y + 21);
          } else if (it.kind === 'drone') {
            ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(it.x, it.y, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(it.x - 5, it.y, 6, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#fca5a5'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(it.x - 22, it.y - 14); ctx.lineTo(it.x + 22, it.y - 14); ctx.stroke();
          }
        }

        // Player Hoverboard & Hamster
        ctx.save();
        ctx.translate(px, py);
        if (turboT > 0) {
          ctx.fillStyle = 'rgba(249,115,22,0.75)';
          ctx.beginPath(); ctx.moveTo(-26, 12); ctx.lineTo(-76 - Math.random() * 24, 16); ctx.lineTo(-26, 22); ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = turboT > 0 ? '#f97316' : '#38bdf8'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
        G.roundRect(ctx, -28, 10, 56, 11, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.arc(-18, 22, 5, 0, Math.PI * 2); ctx.arc(18, 22, 5, 0, Math.PI * 2); ctx.fill();
        G.drawFighter(ctx, 0, -8, g.player, g.playerIdx, { scale: 0.9, facing: 1, squash: onRail ? 0.92 : 1 });
        ctx.restore();

        g.drawHud(score, timeLeft, DURATION, `🛹 GRIND ×${combo} ${turboCd <= 0 ? '⚡READY' : ''}`);
      }
    };
  }

  // ===========================================================================
  // GAME 27: THUNDER-CAGE MEGA WRESTLING (28s, Rope Slams + Steel Chairs + KOs!)
  // ===========================================================================
  function createThunderWrestling(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, kos = 0, ropeSlams = 0;

    const ring = { x: 115, y: 95, w: 670, h: 370 };
    const me = {
      x: 450, y: 280, vx: 0, vy: 0, facing: 1,
      leapT: 0, superRope: false, chairHits: 0,
      suplexCd: 0, suplexT: 0, hurtCd: 0, attackCd: 0
    };
    let spWas = false, eWas = false;

    const rivals = [];
    const rList = g.rivals.length ? g.rivals : [{ idx: 1, player: g.player }];
    for (let i = 0; i < 4; i++) {
      const rv = rList[i % rList.length];
      rivals.push({
        idx: rv.idx, player: rv.player,
        x: 200 + (i % 2) * 480, y: 165 + Math.floor(i / 2) * 210,
        vx: 0, vy: 0, hp: 3, stunT: 0, flash: 0, aiT: 0.5 + i * 0.4
      });
    }
    const pickups = []; // { x, y, kind: 'chair'|'belt' }
    let spawnPickT = 2.2;

    g.btnHost.innerHTML = `
      <button id="wr-slam" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#facc15] text-[#18181b] font-black cursor-pointer">💪 ELBOW SLAM (Spc)</button>
      <button id="wr-sup" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#ef4444] text-white font-black cursor-pointer">🔥 CAGE SUPLEX (E)</button>
    `;

    function doElbowSlam() {
      if (me.attackCd > 0) return;
      me.attackCd = 0.42 * g.cdMult;
      me.leapT = 0.28;
      // Check if bouncing off a ring rope!
      const nearRope = (me.x < ring.x + 56 || me.x > ring.x + ring.w - 56 || me.y < ring.y + 52 || me.y > ring.y + ring.h - 52);
      me.superRope = nearRope;
      const rad = nearRope ? 128 : (me.chairHits > 0 ? 112 : 90);
      const dmg = nearRope ? 2 : (me.chairHits > 0 ? 2 : 1);
      if (nearRope) {
        ropeSlams++;
        me.vx = (450 - me.x) * 2.2;
        me.vy = (280 - me.y) * 2.2;
        A.boing(); g.shake(0.2);
        g.particles.text(me.x, me.y - 36, '⚡ ROPE-SPRING FLYING ELBOW!!', '#facc15', 17);
      } else if (me.chairHits > 0) {
        me.chairHits--;
        A.boom(); g.shake(0.18);
        g.particles.text(me.x, me.y - 34, '🪑 STEEL CHAIR SMASH!', '#38bdf8', 16);
      } else {
        A.sword();
      }
      g.particles.ring(me.x, me.y, nearRope ? '#facc15' : '#f97316', rad, 0.28);

      for (const rv of rivals) {
        const d = Math.hypot(rv.x - me.x, rv.y - me.y);
        if (d < rad) {
          rv.hp -= dmg;
          rv.stunT = 0.85; rv.flash = 0.25;
          const a = Math.atan2(rv.y - me.y, rv.x - me.x);
          rv.vx = Math.cos(a) * (nearRope ? 460 : 320);
          rv.vy = Math.sin(a) * (nearRope ? 460 : 320);
          const pts = Math.round((nearRope ? 45 : 25) * g.goldMult);
          score += pts;
          g.particles.burst(rv.x, rv.y, '#facc15', 12, 180);
          if (rv.hp <= 0) {
            kos++;
            const koPts = Math.round(75 * g.goldMult); score += koPts;
            A.ko(); g.shake(0.22); g.hitstop(0.05);
            g.particles.text(rv.x, rv.y - 26, `🔔 PIN-FALL KO +${koPts}!`, '#4ade80', 18);
            rv.hp = 3;
            rv.x = ring.x + 70 + Math.random() * (ring.w - 140);
            rv.y = ring.y + 60 + Math.random() * (ring.h - 120);
          }
        }
      }
    }

    function doCageSuplex() {
      if (me.suplexCd > 0) return;
      me.suplexCd = 3.8 * g.cdMult;
      me.suplexT = 0.45;
      A.boom(); g.shake(0.28); g.hitstop(0.05);
      g.particles.ring(me.x, me.y, '#ef4444', 185, 0.36);
      g.particles.text(me.x, me.y - 38, '🔥 THUNDER CAGE SUPLEX!!', '#facc15', 20);
      for (const rv of rivals) {
        const d = Math.hypot(rv.x - me.x, rv.y - me.y);
        if (d < 185) {
          rv.hp -= 2; rv.stunT = 1.1; rv.flash = 0.3;
          const a = Math.atan2(rv.y - me.y, rv.x - me.x);
          rv.vx = Math.cos(a) * 520; rv.vy = Math.sin(a) * 520;
          const pts = Math.round(40 * g.goldMult); score += pts;
          if (rv.hp <= 0) {
            kos++; const koPts = Math.round(80 * g.goldMult); score += koPts; A.ko();
            g.particles.text(rv.x, rv.y - 24, `💥 SUPLEX KO +${koPts}!`, '#4ade80', 18);
            rv.hp = 3;
            rv.x = ring.x + 80 + Math.random() * (ring.w - 160);
            rv.y = ring.y + 70 + Math.random() * (ring.h - 140);
          }
        }
      }
    }
    document.getElementById('wr-slam')?.addEventListener('pointerdown', e => { e.preventDefault(); doElbowSlam(); });
    document.getElementById('wr-sup')?.addEventListener('pointerdown', e => { e.preventDefault(); doCageSuplex(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) {
          g.finishGame(score, `Pin-Fall KOs: ${kos} · Rope Slams: ${ropeSlams}`);
          return;
        }
        if (me.attackCd > 0) me.attackCd -= dt;
        if (me.suplexCd > 0) me.suplexCd -= dt;
        if (me.suplexT > 0) me.suplexT -= dt;
        if (me.leapT > 0) me.leapT -= dt;
        if (me.hurtCd > 0) me.hurtCd -= dt;

        const sp = !!g.keys.Space, en = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (sp && !spWas) doElbowSlam();
        if (en && !eWas) doCageSuplex();
        spWas = sp; eWas = en;

        let ix = 0, iy = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) ix -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) ix += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) iy -= 1;
        if (g.keys.KeyS || g.keys.ArrowDown) iy += 1;
        if (!ix && !iy && g.pointer.down) {
          const dx = g.pointer.x - me.x, dy = g.pointer.y - me.y, d = Math.hypot(dx, dy);
          if (d > 14) { ix = dx / d; iy = dy / d; }
        }
        const mag = Math.hypot(ix, iy);
        if (mag > 0.01) { ix /= mag; iy /= mag; me.facing = ix >= 0 ? 1 : -1; }
        const spd = 295 * g.moveMult;
        me.vx = me.vx * Math.exp(-8 * dt) + ix * spd * (1 - Math.exp(-8 * dt));
        me.vy = me.vy * Math.exp(-8 * dt) + iy * spd * (1 - Math.exp(-8 * dt));
        me.x = Math.max(ring.x + 28, Math.min(ring.x + ring.w - 28, me.x + me.vx * dt));
        me.y = Math.max(ring.y + 28, Math.min(ring.y + ring.h - 28, me.y + me.vy * dt));

        // Spawn Steel Chairs & Golden Championship Belts
        spawnPickT -= dt;
        if (spawnPickT <= 0 && pickups.length < 3) {
          spawnPickT = 3.2;
          pickups.push({
            x: ring.x + 85 + Math.random() * (ring.w - 170),
            y: ring.y + 65 + Math.random() * (ring.h - 130),
            kind: Math.random() < 0.55 ? 'chair' : 'belt'
          });
        }
        for (let i = pickups.length - 1; i >= 0; i--) {
          const pk = pickups[i];
          if (Math.hypot(pk.x - me.x, pk.y - me.y) < 38) {
            if (pk.kind === 'chair') {
              me.chairHits = 3;
              const pts = Math.round(35 * g.goldMult); score += pts; A.coin();
              g.particles.text(pk.x, pk.y - 22, `🪑 STEEL CHAIR ×3 (+${pts})!`, '#38bdf8', 16);
            } else {
              const pts = Math.round(75 * g.goldMult); score += pts; A.crown();
              g.particles.ring(pk.x, pk.y, '#facc15', 75, 0.35);
              g.particles.text(pk.x, pk.y - 26, `🏆 TITLE BELT +${pts}!`, '#facc15', 18);
            }
            pickups.splice(i, 1);
          }
        }

        // Rival Wrestlers AI
        for (const rv of rivals) {
          if (rv.stunT > 0) rv.stunT -= dt;
          if (rv.flash > 0) rv.flash -= dt;
          if (rv.stunT <= 0) {
            const dx = me.x - rv.x, dy = me.y - rv.y, d = Math.hypot(dx, dy) || 1;
            const rush = (140 + diff * 35);
            rv.vx += ((dx / d) * rush - rv.vx) * Math.min(1, dt * 4);
            rv.vy += ((dy / d) * rush - rv.vy) * Math.min(1, dt * 4);
          } else {
            rv.vx *= Math.exp(-5 * dt); rv.vy *= Math.exp(-5 * dt);
          }
          rv.x += rv.vx * dt; rv.y += rv.vy * dt;
          // Elastic rope bounce!
          if (rv.x < ring.x + 26) { rv.x = ring.x + 26; rv.vx = Math.abs(rv.vx) * 0.85; }
          if (rv.x > ring.x + ring.w - 26) { rv.x = ring.x + ring.w - 26; rv.vx = -Math.abs(rv.vx) * 0.85; }
          if (rv.y < ring.y + 26) { rv.y = ring.y + 26; rv.vy = Math.abs(rv.vy) * 0.85; }
          if (rv.y > ring.y + ring.h - 26) { rv.y = ring.y + ring.h - 26; rv.vy = -Math.abs(rv.vy) * 0.85; }

          if (rv.stunT <= 0 && me.hurtCd <= 0 && me.leapT <= 0 && Math.hypot(rv.x - me.x, rv.y - me.y) < 36) {
            me.hurtCd = 0.9;
            if (!g.tryShield(me.x, me.y)) {
              score = Math.max(0, score - Math.round(16 * g.dmgMult));
              A.bonk(); g.shake(0.18);
              g.particles.text(me.x, me.y - 24, 'CLOTHESLINE -16!', '#ef4444', 15);
            }
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        ctx.fillStyle = '#0c0a18'; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECORATIONS) window.HH.DECORATIONS.draw(ctx, 'wrestling', g.W, g.H, t);

        // Ring Mat
        ctx.fillStyle = '#1d4ed8';
        G.roundRect(ctx, ring.x, ring.y, ring.w, ring.h, 16); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.beginPath(); ctx.arc(450, 280, 92, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(250,204,21,0.22)'; ctx.font = '900 32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('⚡ THUNDER CAGE ⚡', 450, 280);

        // Glowing Elastic Ring Ropes + Turnbuckles
        ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 6;
        G.roundRect(ctx, ring.x, ring.y, ring.w, ring.h, 14); ctx.stroke();
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
        G.roundRect(ctx, ring.x + 8, ring.y + 8, ring.w - 16, ring.h - 16, 10); ctx.stroke();
        [[ring.x, ring.y], [ring.x + ring.w, ring.y], [ring.x, ring.y + ring.h], [ring.x + ring.w, ring.y + ring.h]].forEach(([cx, cy]) => {
          ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });

        // Pickups
        for (const pk of pickups) {
          const bob = Math.sin(t * 5 + pk.x) * 4;
          ctx.fillStyle = pk.kind === 'belt' ? '#facc15' : '#38bdf8';
          ctx.beginPath(); ctx.arc(pk.x, pk.y + bob, 19, 0, Math.PI * 2); ctx.fill();
          ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(pk.kind === 'belt' ? '🏆' : '🪑', pk.x, pk.y + bob + 1);
        }

        // Rival Wrestlers
        for (const rv of rivals) {
          G.drawFighter(ctx, rv.x, rv.y, rv.player, rv.idx, {
            scale: 0.85, facing: me.x >= rv.x ? 1 : -1,
            squash: rv.stunT > 0 ? 0.78 : 1,
            badge: rv.stunT > 0 ? '💫' : `${'❤️'.repeat(Math.max(1, rv.hp))}`
          });
        }

        // Player Wrestler
        const jumpLift = me.leapT > 0 ? Math.sin((me.leapT / 0.28) * Math.PI) * 34 : 0;
        if (me.chairHits > 0) {
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(me.x, me.y, 34, 0, Math.PI * 2); ctx.stroke();
        }
        G.drawFighter(ctx, me.x, me.y - jumpLift, g.player, g.playerIdx, {
          scale: 0.96 + (jumpLift > 5 ? 0.12 : 0), facing: me.facing,
          badge: me.chairHits > 0 ? `🪑×${me.chairHits}` : ''
        });

        g.drawHud(score, timeLeft, DURATION, `🔔 KOs:${kos} ${me.suplexCd <= 0 ? '🔥SUPLEX READY' : ''}`);
      }
    };
  }

  // ===========================================================================
  // GAME 28: VOLCANO HANG-GLIDER RING DASH (28s, Updrafts + Sky Rings + Meteors!)
  // ===========================================================================
  function createVolcanoGlider(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, rings = 0, streak = 1;

    const px = 215;
    let py = 250, vy = 0, rollT = 0, rollCd = 0, boostT = 0, boostCd = 0, hurtCd = 0, scroll = 0;
    let spWas = false, eWas = false;

    const thermals = [
      { x: 420, w: 68 }, { x: 810, w: 74 }
    ];
    const objs = []; // { x, y, kind: 'ring'|'star'|'meteor'|'bat', vy }
    let spawnT = 0.45, spawnThermT = 2.6;

    g.btnHost.innerHTML = `
      <button id="gl-roll" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">🌀 BARREL-ROLL (Spc)</button>
      <button id="gl-boost" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#f97316] text-white font-black cursor-pointer">🔥 WING NITRO (E)</button>
    `;

    function doRoll() {
      if (rollCd > 0) return;
      rollT = 0.58; rollCd = 1.05 * g.cdMult;
      A.whoosh();
      g.particles.ring(px, py, '#38bdf8', 58, 0.28);
      g.particles.text(px, py - 26, '🌀 BARREL ROLL!', '#7dd3fc', 15);
    }
    function doBoost() {
      if (boostCd > 0) return;
      boostT = 1.8; boostCd = 3.4 * g.cdMult;
      A.rev(); g.shake(0.14);
      g.particles.ring(px, py, '#f97316', 84, 0.34);
      g.particles.text(px, py - 30, '🔥 SOLAR WING NITRO!!', '#facc15', 18);
    }
    document.getElementById('gl-roll')?.addEventListener('pointerdown', e => { e.preventDefault(); doRoll(); });
    document.getElementById('gl-boost')?.addEventListener('pointerdown', e => { e.preventDefault(); doBoost(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) {
          g.finishGame(score, `Sky Rings: ${rings} · Peak Streak ×${streak}`);
          return;
        }
        if (rollT > 0) rollT -= dt;
        if (rollCd > 0) rollCd -= dt;
        if (boostT > 0) boostT -= dt;
        if (boostCd > 0) boostCd -= dt;
        if (hurtCd > 0) hurtCd -= dt;

        const sp = !!g.keys.Space, en = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (sp && !spWas) doRoll();
        if (en && !eWas) doBoost();
        spWas = sp; eWas = en;

        const spd = (boostT > 0 ? 520 : 340) * g.moveMult;
        scroll += spd * dt;

        let dirY = 0;
        if (g.keys.KeyW || g.keys.ArrowUp) dirY -= 1;
        if (g.keys.KeyS || g.keys.ArrowDown) dirY += 1;
        if (!dirY && g.pointer.down) {
          if (Math.abs(g.pointer.y - py) > 12) dirY = Math.sign(g.pointer.y - py);
        }
        // Check glowing rising Thermal Updraft Columns!
        let inThermal = false;
        for (const th of thermals) {
          if (Math.abs(px - th.x) < th.w * 0.55) { inThermal = true; break; }
        }
        if (inThermal) {
          vy -= 420 * dt;
          score += dt * 32 * g.goldMult;
          if (Math.random() < 0.35) g.particles.burst(px, py + 14, '#fde047', 2, 120);
        }

        const targetVy = dirY * 320 * g.moveMult + (inThermal ? -90 : 38);
        vy += (targetVy - vy) * Math.min(1, dt * 8);
        py = Math.max(82, Math.min(445, py + vy * dt));
        score += dt * 11;

        // Move & spawn thermals
        spawnThermT -= dt;
        if (spawnThermT <= 0) {
          spawnThermT = 2.6 + Math.random() * 1.1;
          thermals.push({ x: g.W + 60, w: 68 + Math.random() * 24 });
        }
        for (let i = thermals.length - 1; i >= 0; i--) {
          thermals[i].x -= spd * 0.72 * dt;
          if (thermals[i].x < -90) thermals.splice(i, 1);
        }

        // Spawn sky rings, stars, meteors, ash bats
        spawnT -= dt;
        if (spawnT <= 0) {
          spawnT = 0.58 / diff;
          const r = Math.random();
          const kind = r < 0.34 ? 'ring' : r < 0.54 ? 'star' : r < 0.80 ? 'meteor' : 'bat';
          objs.push({
            x: g.W + 55,
            y: kind === 'meteor' ? 95 + Math.random() * 180 : 115 + Math.random() * 305,
            vy: kind === 'meteor' ? 95 + Math.random() * 60 : 0,
            kind, phase: Math.random() * 6
          });
        }

        for (let i = objs.length - 1; i >= 0; i--) {
          const ob = objs[i];
          ob.x -= spd * dt;
          if (ob.kind === 'meteor') ob.y += ob.vy * dt;
          if (ob.kind === 'bat') ob.y += Math.sin(scroll * 0.014 + ob.phase) * 90 * dt;
          if (ob.x < -70 || ob.y > g.H + 50) { objs.splice(i, 1); continue; }
          if (Math.hypot(ob.x - px, ob.y - py) < 42) {
            if (ob.kind === 'ring' || ob.kind === 'star') {
              rings++;
              streak = Math.min(5, streak + (ob.kind === 'ring' ? 1 : 0));
              const pts = Math.round((ob.kind === 'ring' ? 42 : 28) * (1 + (streak - 1) * 0.2) * g.goldMult);
              score += pts;
              if (ob.kind === 'ring') A.perfect(); else A.coin();
              g.particles.ring(ob.x, ob.y, '#facc15', 56, 0.28);
              g.particles.text(ob.x, ob.y - 20, `+${pts}${ob.kind === 'ring' ? ` ×${streak}` : ''}`, '#facc15', 16);
              objs.splice(i, 1);
            } else if (rollT > 0 || boostT > 0 || g.isStarActive()) {
              const pts = Math.round(52 * g.goldMult); score += pts; A.ko(); g.shake(0.15);
              g.particles.burst(ob.x, ob.y, '#f97316', 16, 200);
              g.particles.text(ob.x, ob.y - 22, `💥 SHATTER +${pts}!`, '#4ade80', 16);
              objs.splice(i, 1);
            } else if (hurtCd <= 0) {
              hurtCd = 0.85; streak = 1;
              if (!g.tryShield(px, py)) {
                score = Math.max(0, score - Math.round(22 * g.dmgMult));
                A.bonk(); g.shake(0.22);
                g.particles.text(px, py - 24, 'SCORCHED -22!', '#ef4444', 16);
              }
              objs.splice(i, 1);
            }
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        const sky = ctx.createLinearGradient(0, 0, 0, g.H);
        sky.addColorStop(0, '#431407'); sky.addColorStop(0.55, '#c2410c'); sky.addColorStop(1, '#f97316');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, g.W, g.H);

        // Parallax Volcano Peaks
        ctx.fillStyle = '#290c06';
        for (let i = 0; i < 6; i++) {
          const vx = ((i * 220 - scroll * 0.16) % (g.W + 260) + g.W + 260) % (g.W + 260) - 130;
          ctx.beginPath(); ctx.moveTo(vx - 110, g.H); ctx.lineTo(vx, 220 + (i % 2) * 55); ctx.lineTo(vx + 110, g.H); ctx.closePath(); ctx.fill();
        }

        if (window.HH.DECORATIONS) window.HH.DECORATIONS.draw(ctx, 'glider', g.W, g.H, t);

        // Rising Glowing Thermal Updraft Columns
        for (const th of thermals) {
          const gr = ctx.createLinearGradient(th.x, g.H, th.x, 70);
          gr.addColorStop(0, 'rgba(250,204,21,0.38)');
          gr.addColorStop(1, 'rgba(250,204,21,0.02)');
          ctx.fillStyle = gr;
          ctx.fillRect(th.x - th.w / 2, 70, th.w, g.H - 70);
          ctx.strokeStyle = 'rgba(254,240,138,0.55)'; ctx.lineWidth = 2;
          for (let k = 0; k < 4; k++) {
            const ay = g.H - ((t * 170 + k * 110) % (g.H - 90));
            ctx.beginPath(); ctx.moveTo(th.x - 14, ay + 12); ctx.lineTo(th.x, ay); ctx.lineTo(th.x + 14, ay + 12); ctx.stroke();
          }
        }

        // Sky Rings, Stars, Lava Meteors, Magma Bats
        for (const ob of objs) {
          if (ob.kind === 'ring') {
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = 7;
            ctx.beginPath(); ctx.ellipse(ob.x, ob.y, 15, 34, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(ob.x, ob.y, 11, 28, 0, 0, Math.PI * 2); ctx.stroke();
          } else if (ob.kind === 'star') {
            ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(ob.x, ob.y, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.font = '14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('⭐', ob.x, ob.y + 1);
          } else if (ob.kind === 'meteor') {
            ctx.fillStyle = '#7f1d1d'; ctx.strokeStyle = '#f97316'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(ob.x, ob.y, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(ob.x - 5, ob.y - 4, 7, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.fillStyle = '#1e1b4b'; ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(ob.x, ob.y); ctx.lineTo(ob.x - 24, ob.y - 14 + Math.sin(t * 16) * 8);
            ctx.lineTo(ob.x - 10, ob.y + 8); ctx.lineTo(ob.x + 10, ob.y + 8);
            ctx.lineTo(ob.x + 24, ob.y - 14 + Math.sin(t * 16) * 8); ctx.closePath();
            ctx.fill(); ctx.stroke();
          }
        }

        // Player Hang-Glider + Hamster
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(Math.max(-0.35, Math.min(0.35, vy * 0.0011)) + (rollT > 0 ? rollT * 11 : 0));
        // Glider delta wing
        ctx.fillStyle = boostT > 0 ? '#facc15' : '#38bdf8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(34, -18); ctx.lineTo(-34, -30); ctx.lineTo(-22, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 6); ctx.stroke();
        G.drawFighter(ctx, 0, 8, g.player, g.playerIdx, { scale: 0.78, facing: 1 });
        ctx.restore();

        g.drawHud(score, timeLeft, DURATION, `🪂 RINGS:${rings} ×${streak} ${boostCd <= 0 ? '🔥NITRO' : ''}`);
      }
    };
  }

  // ===========================================================================
  // GAME 29: NEON PAINTBALL TURF WAR (28s, Splatoon Grid + Paint Turrets + Bombs!)
  // ===========================================================================
  function createNeonPaintball(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, splats = 0;

    const COLS = 12, ROWS = 7;
    const gx0 = 84, gy0 = 76, cw = 61, ch = 58;
    const grid = new Int8Array(COLS * ROWS); // 0=neutral, 1=player, 2=rival
    const myCol = g.color || '#38bdf8';
    const rivalCol = '#f43f5e';

    const me = { x: gx0 + cw * 1.5, y: gy0 + ch * 3.5, facing: 1, shotCd: 0, bombCd: 0, hurtCd: 0 };
    let spWas = false, eWas = false;
    const shots = []; // { x, y, vx, vy, owner: 1|2, life }
    const turrets = [
      { x: gx0 + cw * 4, y: gy0 + ch * 3.5, owner: 0, fireT: 0.9 },
      { x: gx0 + cw * 8, y: gy0 + ch * 3.5, owner: 0, fireT: 0.9 }
    ];
    const rList = g.rivals.length ? g.rivals : [{ idx: 1, player: g.player }];
    const bots = [0, 1, 2].map(i => {
      const rv = rList[i % rList.length];
      return {
        idx: rv.idx, player: rv.player,
        x: gx0 + cw * (9.5 - i * 0.6), y: gy0 + ch * (1.5 + i * 2.1),
        vx: 0, vy: 0, fireT: 0.8 + i * 0.35, respawnT: 0
      };
    });

    function paintTileAt(wx, wy, owner, radius = 0) {
      const c0 = Math.floor((wx - gx0) / cw);
      const r0 = Math.floor((wy - gy0) / ch);
      let gained = 0;
      for (let dc = -radius; dc <= radius; dc++) {
        for (let dr = -radius; dr <= radius; dr++) {
          const c = c0 + dc, r = r0 + dr;
          if (c < 0 || c >= COLS || r < 0 || r >= ROWS) continue;
          const idx = r * COLS + c;
          if (grid[idx] !== owner) {
            grid[idx] = owner;
            if (owner === 1) gained++;
          }
        }
      }
      if (gained > 0) score += Math.round(gained * 4 * g.goldMult);
    }

    function countMyTurfPct() {
      let n = 0;
      for (let i = 0; i < grid.length; i++) if (grid[i] === 1) n++;
      return Math.round((n / grid.length) * 100);
    }

    g.btnHost.innerHTML = `
      <button id="pb-blast" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">🎨 TRIPLE-BLAST (Spc)</button>
      <button id="pb-bomb" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#a855f7] text-white font-black cursor-pointer">💥 PAINT BOMB (E)</button>
    `;

    function doTripleBlast() {
      if (me.shotCd > 0) return;
      me.shotCd = 0.24 * g.cdMult;
      const baseA = g.pointer.active ? Math.atan2(g.pointer.y - me.y, g.pointer.x - me.x) : (me.facing >= 0 ? 0 : Math.PI);
      for (const off of [-0.22, 0, 0.22]) {
        const a = baseA + off;
        shots.push({ x: me.x, y: me.y, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, owner: 1, life: 0.72 });
      }
      A.hop();
      g.particles.burst(me.x, me.y, myCol, 6, 130);
    }

    function doPaintBomb() {
      if (me.bombCd > 0) return;
      me.bombCd = 3.6 * g.cdMult;
      paintTileAt(me.x, me.y, 1, 2);
      A.boom(); g.shake(0.22);
      g.particles.ring(me.x, me.y, myCol, 165, 0.36);
      g.particles.burst(me.x, me.y, myCol, 26, 260);
      g.particles.text(me.x, me.y - 32, '💥 MEGA PAINT BOMB!!', '#facc15', 19);
      for (const b of bots) {
        if (b.respawnT <= 0 && Math.hypot(b.x - me.x, b.y - me.y) < 175) {
          b.respawnT = 2.6; splats++;
          const pts = Math.round(65 * g.goldMult); score += pts; A.ko();
          g.particles.text(b.x, b.y - 22, `🎨 SPLAT KO +${pts}!`, '#4ade80', 17);
        }
      }
    }
    document.getElementById('pb-blast')?.addEventListener('pointerdown', e => { e.preventDefault(); doTripleBlast(); });
    document.getElementById('pb-bomb')?.addEventListener('pointerdown', e => { e.preventDefault(); doPaintBomb(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) {
          const pct = countMyTurfPct();
          score += Math.round(pct * 1.4 * g.goldMult);
          g.finishGame(score, `Turf Painted: ${pct}% · Rival Splats: ${splats}`);
          return;
        }
        if (me.shotCd > 0) me.shotCd -= dt;
        if (me.bombCd > 0) me.bombCd -= dt;
        if (me.hurtCd > 0) me.hurtCd -= dt;

        const sp = !!g.keys.Space, en = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (sp && !spWas) doTripleBlast();
        if (en && !eWas) doPaintBomb();
        spWas = sp; eWas = en;

        let ix = 0, iy = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) ix -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) ix += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) iy -= 1;
        if (g.keys.KeyS || g.keys.ArrowDown) iy += 1;
        if (!ix && !iy && g.pointer.down) {
          const dx = g.pointer.x - me.x, dy = g.pointer.y - me.y, d = Math.hypot(dx, dy);
          if (d > 14) { ix = dx / d; iy = dy / d; }
        }
        const mag = Math.hypot(ix, iy);
        if (mag > 0.01) { ix /= mag; iy /= mag; me.facing = ix >= 0 ? 1 : -1; }
        const spd = 290 * g.moveMult;
        me.x = Math.max(gx0 + 18, Math.min(gx0 + COLS * cw - 18, me.x + ix * spd * dt));
        me.y = Math.max(gy0 + 18, Math.min(gy0 + ROWS * ch - 18, me.y + iy * spd * dt));
        paintTileAt(me.x, me.y, 1, 0);

        // Passive Turf Income
        score += dt * (countMyTurfPct() * 0.22);

        // Capturable Paint Turrets!
        for (const tu of turrets) {
          if (Math.hypot(tu.x - me.x, tu.y - me.y) < 42 && tu.owner !== 1) {
            tu.owner = 1;
            const pts = Math.round(45 * g.goldMult); score += pts; A.perfect();
            g.particles.ring(tu.x, tu.y, myCol, 72, 0.32);
            g.particles.text(tu.x, tu.y - 26, `🎯 TURRET CAPTURED +${pts}!`, '#facc15', 16);
          }
          if (tu.owner === 1) {
            tu.fireT -= dt;
            if (tu.fireT <= 0) {
              tu.fireT = 0.72;
              const a = (timeLeft * 2.8) + tu.x;
              shots.push({ x: tu.x, y: tu.y, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, owner: 1, life: 0.75 });
            }
          }
        }

        // Rival Painters AI
        for (const b of bots) {
          if (b.respawnT > 0) {
            b.respawnT -= dt;
            if (b.respawnT <= 0) {
              b.x = gx0 + COLS * cw - 48;
              b.y = gy0 + 50 + Math.random() * (ROWS * ch - 100);
            }
            continue;
          }
          const angle = Math.sin(timeLeft * 1.4 + b.idx * 2.1) * Math.PI;
          const bSpd = (135 + diff * 30);
          b.vx += (Math.cos(angle) * bSpd - b.vx) * dt * 2.2;
          b.vy += (Math.sin(angle) * bSpd - b.vy) * dt * 2.2;
          b.x = Math.max(gx0 + 22, Math.min(gx0 + COLS * cw - 22, b.x + b.vx * dt));
          b.y = Math.max(gy0 + 22, Math.min(gy0 + ROWS * ch - 22, b.y + b.vy * dt));
          paintTileAt(b.x, b.y, 2, 0);

          b.fireT -= dt;
          if (b.fireT <= 0) {
            b.fireT = (1.35 / diff) + Math.random() * 0.4;
            const a = Math.atan2(me.y - b.y, me.x - b.x);
            shots.push({ x: b.x, y: b.y, vx: Math.cos(a) * 340, vy: Math.sin(a) * 340, owner: 2, life: 0.85 });
          }
        }

        // Paint Blobs Update
        for (let i = shots.length - 1; i >= 0; i--) {
          const s = shots[i];
          s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt;
          paintTileAt(s.x, s.y, s.owner, 0);
          if (s.life <= 0 || s.x < gx0 || s.x > gx0 + COLS * cw || s.y < gy0 || s.y > gy0 + ROWS * ch) {
            shots.splice(i, 1); continue;
          }
          if (s.owner === 1) {
            for (const b of bots) {
              if (b.respawnT <= 0 && Math.hypot(b.x - s.x, b.y - s.y) < 30) {
                b.respawnT = 2.4; splats++;
                paintTileAt(b.x, b.y, 1, 1);
                const pts = Math.round(55 * g.goldMult); score += pts; A.ko(); g.shake(0.14);
                g.particles.burst(b.x, b.y, myCol, 16, 200);
                g.particles.text(b.x, b.y - 22, `🎨 SPLAT +${pts}!`, '#facc15', 16);
                shots.splice(i, 1); break;
              }
            }
          } else if (me.hurtCd <= 0 && Math.hypot(me.x - s.x, me.y - s.y) < 26) {
            me.hurtCd = 0.85;
            if (!g.tryShield(me.x, me.y)) {
              score = Math.max(0, score - Math.round(14 * g.dmgMult));
              A.bonk(); g.shake(0.14);
              g.particles.text(me.x, me.y - 22, 'SPLATTED -14!', '#ef4444', 15);
            }
            shots.splice(i, 1);
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        ctx.fillStyle = '#090c18'; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECORATIONS) window.HH.DECORATIONS.draw(ctx, 'paintball', g.W, g.H, t);

        // Draw Paintable Neon Grid
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const v = grid[r * COLS + c];
            const tx = gx0 + c * cw, ty = gy0 + r * ch;
            ctx.fillStyle = v === 1 ? myCol : v === 2 ? rivalCol : '#1e293b';
            ctx.globalAlpha = v === 0 ? 0.85 : 0.72;
            G.roundRect(ctx, tx + 2, ty + 2, cw - 4, ch - 4, 8); ctx.fill();
            ctx.globalAlpha = 1;
            ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.5; ctx.stroke();
          }
        }

        // Paint Turrets
        for (const tu of turrets) {
          ctx.fillStyle = tu.owner === 1 ? myCol : '#475569';
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(tu.x, tu.y, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ffffff'; ctx.font = '16px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('🎯', tu.x, tu.y + 1);
        }

        // Paint Blobs
        for (const s of shots) {
          ctx.fillStyle = s.owner === 1 ? myCol : rivalCol;
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(s.x, s.y, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        // Rival Painters & Player
        for (const b of bots) {
          if (b.respawnT > 0) continue;
          G.drawFighter(ctx, b.x, b.y, b.player, b.idx, { scale: 0.78, facing: b.vx >= 0 ? 1 : -1 });
        }
        G.drawFighter(ctx, me.x, me.y, g.player, g.playerIdx, { scale: 0.9, facing: me.facing });

        g.drawHud(score, timeLeft, DURATION, `🎨 TURF:${countMyTurfPct()}% · SPLATS:${splats}`);
      }
    };
  }

  // ===========================================================================
  // GAME 30: SUNKEN KRAKEN GOLD HEIST (28s, Harpoon Grapple Claw + Kraken Boss!)
  // ===========================================================================
  function createKrakenHeist(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, hauls = 0, streak = 1;

    let subX = 450;
    const subY = 104;
    let aimAngle = Math.PI / 2, aimDir = 1;
    const claw = { state: 'idle', x: subX, y: subY + 26, vx: 0, vy: 0, caught: null };
    let pulseCd = 0, pulseT = 0, krakenStunT = 0;
    let spWas = false, eWas = false;

    const loot = [];
    function spawnLoot(count) {
      const kinds = [
        { kind: 'crown', icon: '👑', pts: 85, r: 22 },
        { kind: 'chest', icon: '💰', pts: 58, r: 24 },
        { kind: 'pearl', icon: '🦪', pts: 45, r: 20 },
        { kind: 'gem',   icon: '💎', pts: 34, r: 17 }
      ];
      for (let i = 0; i < count; i++) {
        const k = kinds[Math.floor(Math.random() * kinds.length)];
        loot.push({
          ...k,
          x: 85 + Math.random() * (g.W - 170),
          y: 235 + Math.random() * 225,
          bob: Math.random() * 6
        });
      }
    }
    spawnLoot(11);

    const hazards = [
      { kind: 'tentacle', x: 250, y: 385, baseX: 250, phase: 0 },
      { kind: 'tentacle', x: 650, y: 395, baseX: 650, phase: 2.4 },
      { kind: 'jelly', x: 180, y: 270, vx: 120 * diff },
      { kind: 'jelly', x: 720, y: 330, vx: -135 * diff }
    ];

    g.btnHost.innerHTML = `
      <button id="kh-fire" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#facc15] text-[#18181b] font-black cursor-pointer">⚓ LAUNCH HARPOON (Spc)</button>
      <button id="kh-sonic" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">📡 SONIC STUN (E)</button>
    `;

    function launchClaw() {
      if (claw.state !== 'idle') return;
      let a = aimAngle;
      if (g.pointer.active && g.pointer.y > subY + 25) {
        a = Math.max(0.28, Math.min(Math.PI - 0.28, Math.atan2(g.pointer.y - subY, g.pointer.x - subX)));
      }
      claw.state = 'extend';
      claw.x = subX; claw.y = subY + 22;
      claw.vx = Math.cos(a) * 620 * g.moveMult;
      claw.vy = Math.sin(a) * 620 * g.moveMult;
      claw.caught = null;
      A.whoosh();
    }

    function doSonic() {
      if (pulseCd > 0) return;
      pulseCd = 3.5 * g.cdMult;
      pulseT = 0.45;
      krakenStunT = 2.6;
      const pts = Math.round(45 * g.goldMult);
      score += pts;
      A.warp(); g.shake(0.18);
      g.particles.ring(subX, subY + 120, '#38bdf8', 260, 0.4);
      g.particles.text(subX, subY + 60, `📡 KRAKEN STUNNED +${pts}!`, '#7dd3fc', 18);
    }
    document.getElementById('kh-fire')?.addEventListener('pointerdown', e => { e.preventDefault(); launchClaw(); });
    document.getElementById('kh-sonic')?.addEventListener('pointerdown', e => { e.preventDefault(); doSonic(); });
    g.cv.addEventListener('pointerdown', () => { if (claw.state === 'idle') launchClaw(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) {
          g.finishGame(score, `Treasure Hauls: ${hauls} · Best Streak ×${streak}`);
          return;
        }
        if (pulseCd > 0) pulseCd -= dt;
        if (pulseT > 0) pulseT -= dt;
        if (krakenStunT > 0) krakenStunT -= dt;

        const sp = !!g.keys.Space, en = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (sp && !spWas) launchClaw();
        if (en && !eWas) doSonic();
        spWas = sp; eWas = en;

        // Pilot Submarine Left / Right
        let ix = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) ix -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) ix += 1;
        if (claw.state === 'idle') {
          subX = Math.max(95, Math.min(g.W - 95, subX + ix * 330 * g.moveMult * dt));
          aimAngle += aimDir * 1.45 * dt;
          if (aimAngle > Math.PI - 0.35) { aimAngle = Math.PI - 0.35; aimDir = -1; }
          if (aimAngle < 0.35) { aimAngle = 0.35; aimDir = 1; }
          claw.x = subX; claw.y = subY + 24;
        } else if (claw.state === 'extend') {
          claw.x += claw.vx * dt; claw.y += claw.vy * dt;
          // Check loot grab
          for (let i = loot.length - 1; i >= 0; i--) {
            const lt = loot[i];
            if (Math.hypot(lt.x - claw.x, lt.y - claw.y) < lt.r + 18) {
              claw.caught = loot.splice(i, 1)[0];
              claw.state = 'retract';
              A.coin();
              g.particles.ring(claw.x, claw.y, '#facc15', 45, 0.25);
              break;
            }
          }
          // Check hazard snag (unless Kraken stunned or Star active)
          if (claw.state === 'extend' && krakenStunT <= 0 && !g.isStarActive()) {
            for (const hz of hazards) {
              if (Math.hypot(hz.x - claw.x, hz.y - claw.y) < 32) {
                claw.state = 'retract';
                streak = 1;
                if (!g.tryShield(claw.x, claw.y)) {
                  score = Math.max(0, score - Math.round(18 * g.dmgMult));
                  A.bonk(); g.shake(0.18);
                  g.particles.text(claw.x, claw.y - 22, '⚡ KRAKEN ZAP -18!', '#ef4444', 16);
                }
                break;
              }
            }
          }
          if (claw.x < 35 || claw.x > g.W - 35 || claw.y > g.H - 22) claw.state = 'retract';
        } else if (claw.state === 'retract') {
          const dx = subX - claw.x, dy = (subY + 22) - claw.y, d = Math.hypot(dx, dy);
          const reelSpd = (claw.caught ? 540 : 720) * g.moveMult;
          if (d < 22) {
            if (claw.caught) {
              hauls++;
              const pts = Math.round(claw.caught.pts * (1 + (streak - 1) * 0.18) * g.goldMult);
              score += pts;
              streak = Math.min(5, streak + 1);
              A.perfect();
              g.particles.burst(subX, subY + 18, '#facc15', 14, 180);
              g.particles.text(subX, subY - 12, `${claw.caught.icon} +${pts} (×${streak})!`, '#facc15', 17);
              claw.caught = null;
            }
            claw.state = 'idle';
          } else {
            claw.x += (dx / d) * reelSpd * dt;
            claw.y += (dy / d) * reelSpd * dt;
          }
        }

        // Keep seabed stocked with treasure!
        if (loot.length < 7) spawnLoot(5);

        // Animate Kraken Tentacles & Electric Jellyfish
        for (const hz of hazards) {
          if (krakenStunT > 0) continue;
          if (hz.kind === 'jelly') {
            hz.x += hz.vx * dt;
            if (hz.x < 75 || hz.x > g.W - 75) hz.vx *= -1;
          } else {
            hz.phase += dt * (2.2 * diff);
            hz.x = hz.baseX + Math.sin(hz.phase) * 115;
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        const bg = ctx.createLinearGradient(0, 0, 0, g.H);
        bg.addColorStop(0, '#0c4a6e'); bg.addColorStop(0.55, '#082f49'); bg.addColorStop(1, '#020617');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECORATIONS) window.HH.DECORATIONS.draw(ctx, 'treasuresub', g.W, g.H, t);

        // Sandy Seabed + Shipwreck Ribs
        ctx.fillStyle = '#78350f';
        ctx.beginPath(); ctx.moveTo(0, 468); ctx.quadraticCurveTo(450, 444, g.W, 470); ctx.lineTo(g.W, g.H); ctx.lineTo(0, g.H); ctx.closePath(); ctx.fill();

        // Treasure Loot
        for (const lt of loot) {
          const ly = lt.y + Math.sin(t * 3 + lt.bob) * 4;
          ctx.fillStyle = 'rgba(250,204,21,0.22)';
          ctx.beginPath(); ctx.arc(lt.x, ly, lt.r + 5, 0, Math.PI * 2); ctx.fill();
          ctx.font = `${lt.r + 8}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(lt.icon, lt.x, ly + 1);
        }

        // Kraken Tentacles & Electric Jellies
        for (const hz of hazards) {
          ctx.save();
          if (krakenStunT > 0) ctx.globalAlpha = 0.45;
          if (hz.kind === 'tentacle') {
            ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 22; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(hz.baseX, g.H + 10); ctx.quadraticCurveTo((hz.baseX + hz.x) / 2, hz.y + 40, hz.x, hz.y); ctx.stroke();
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(hz.x, hz.y, 8, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(hz.x, hz.y, 18, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('⚡', hz.x, hz.y + 12);
          }
          ctx.restore();
        }

        // Aim Laser Guide (when idle)
        if (claw.state === 'idle') {
          let a = aimAngle;
          if (g.pointer.active && g.pointer.y > subY + 25) {
            a = Math.max(0.28, Math.min(Math.PI - 0.28, Math.atan2(g.pointer.y - subY, g.pointer.x - subX)));
          }
          ctx.strokeStyle = 'rgba(250,204,21,0.55)'; ctx.lineWidth = 2.5; ctx.setLineDash([8, 8]);
          ctx.beginPath(); ctx.moveTo(subX, subY + 22); ctx.lineTo(subX + Math.cos(a) * 165, subY + 22 + Math.sin(a) * 165); ctx.stroke();
          ctx.setLineDash([]);
        }

        // Harpoon Cable & Claw
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(subX, subY + 20); ctx.lineTo(claw.x, claw.y); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(claw.x, claw.y, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (claw.caught) {
          ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(claw.caught.icon, claw.x, claw.y + 14);
        }

        // Yellow Diving Bell Submarine + Hamster Pilot
        ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.ellipse(subX, subY, 48, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#7dd3fc'; ctx.beginPath(); ctx.arc(subX, subY - 2, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        G.drawFighter(ctx, subX, subY - 2, g.player, g.playerIdx, { scale: 0.54, facing: 1 });

        g.drawHud(score, timeLeft, DURATION, `💰 HAULS:${hauls} ×${streak} ${pulseCd <= 0 ? '📡SONIC READY' : ''}`);
      }
    };
  }

  return {
    createHoverboardCanyon,
    createThunderWrestling,
    createVolcanoGlider,
    createNeonPaintball,
    createKrakenHeist
  };
})();
