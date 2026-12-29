// 4 MASSIVE Scrolling-World (1800x1100 - 2000x1200) Real-Time Arcade Mini-Games
// Every game features a smooth Follow Camera, Live Radar Minimap, & deep multi-mechanic gameplay!
// 11. Hamster Tank Royale (tanks)
// 12. Zombie Cheese Survival (zombies)
// 13. Monster Truck Demolition Derby (derby)
// 14. Sky Jet Dogfight Aces (dogfight)
window.HH = window.HH || {};

window.HH.MINIGAMES_ULTRA = (() => {
  // Shared helper: Crisp Radar Minimap rendered in bottom-right corner
  function drawMinimap(ctx, W, H, mapW, mapH, px, py, pCol, blips, extraDraw) {
    const mw = 156, mh = Math.round(mw * (mapH / mapW));
    const mx = W - mw - 16, my = H - mh - 16;
    ctx.save();
    ctx.fillStyle = 'rgba(9, 13, 24, 0.82)';
    window.HH.GFX.roundRect(ctx, mx - 4, my - 18, mw + 8, mh + 22, 10); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#94a3b8'; ctx.font = '900 9px monospace'; ctx.textAlign = 'left';
    ctx.fillText('RADAR MAP', mx + 3, my - 6);

    ctx.fillStyle = 'rgba(30,41,59,0.75)';
    ctx.fillRect(mx, my, mw, mh);

    ctx.save();
    ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip();
    if (extraDraw) extraDraw(mx, my, mw / mapW, mh / mapH);
    ctx.restore();

    blips.forEach(b => {
      const bx = mx + (b.x / mapW) * mw;
      const by = my + (b.y / mapH) * mh;
      ctx.fillStyle = b.col;
      ctx.beginPath(); ctx.arc(bx, by, b.r || 2.8, 0, Math.PI * 2); ctx.fill();
    });

    // Player bright pulsing dot
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(mx + (px / mapW) * mw, my + (py / mapH) * mh, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pCol;
    ctx.beginPath(); ctx.arc(mx + (px / mapW) * mw, my + (py / mapH) * mh, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // ===========================================================================
  // GAME 11: HAMSTER TANK ROYALE (30s, 1800x1100 Battlefield + Storm + Minimap!)
  // ===========================================================================
  function createHamsterTankRoyale(g) {
    const DURATION = 30.0;
    const MW = 1800, MH = 1100;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, wrecks = 0;
    let px = MW / 2, py = MH / 2, hullAng = 0, turAng = 0;
    let fireCd = 0, mortarCd = 0, tripleT = 0, hurtCd = 0;
    let stormR = 1050;
    const wp = G.createParticles();

    // Stone Cover Bunkers across the canyon
    const walls = [
      { x: 460, y: 280, w: 140, h: 50 }, { x: 1200, y: 280, w: 140, h: 50 },
      { x: 460, y: 760, w: 140, h: 50 }, { x: 1200, y: 760, w: 140, h: 50 },
      { x: 840, y: 460, w: 120, h: 46 }, { x: 840, y: 610, w: 120, h: 46 }
    ];
    // Destructible Supply Crates
    const crates = [];
    for (let i = 0; i < 14; i++) {
      crates.push({
        x: 180 + Math.random() * (MW - 360), y: 150 + Math.random() * (MH - 300),
        hp: 2, kind: i % 3 === 0 ? 'triple' : 'gold'
      });
    }
    // Live Rival Hamster Tanks!
    const rivals = [];
    function spawnRivalTank(idx) {
      const rv = g.rivals.length ? g.rivals[idx % g.rivals.length] : { player: g.player, idx: (g.playerIdx + 1) % 8 };
      const ang = Math.random() * Math.PI * 2;
      rivals.push({
        x: MW / 2 + Math.cos(ang) * (360 + Math.random() * 380),
        y: MH / 2 + Math.sin(ang) * (250 + Math.random() * 220),
        ang: Math.random() * 6.28, turAng: 0, hp: 3, maxHp: 3,
        shootT: 1.4 + Math.random() * 1.4, turnT: 1.0,
        player: rv.player, idx: rv.idx, col: window.HH.DATA.SLOT_COLORS[rv.idx % 8].hex
      });
    }
    for (let i = 0; i < 6; i++) spawnRivalTank(i);

    const shells = [];   // { x, y, vx, vy, friendly, r }
    const mortars = [];  // { sx, sy, tx, ty, t, dur }
    const bunkerTurrets = [
      { x: 530, y: 540, activeT: 0, fireCd: 0 },
      { x: 1270, y: 540, activeT: 0, fireCd: 0 }
    ];
    const repairDepots = [
      { x: 260, y: 540, cd: 0 },
      { x: 1540, y: 540, cd: 0 }
    ];
    let camX = px - g.W / 2, camY = py - g.H / 2;

    g.btnHost.innerHTML = `
      <button id="tk-fire" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#f05228] text-white font-black cursor-pointer">💥 FIRE (Spc)</button>
      <button id="tk-mortar" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#a855f7] text-white font-black cursor-pointer">🚀 MORTAR (E)</button>
    `;
    const fireBtn = document.getElementById('tk-fire');
    const mortarBtn = document.getElementById('tk-mortar');

    function fireShell() {
      if (fireCd > 0) return;
      fireCd = 0.25 * g.cdMult;
      const offs = tripleT > 0 ? [-0.18, 0, 0.18] : [0];
      offs.forEach(o => {
        const a = turAng + o;
        shells.push({ x: px + Math.cos(a) * 34, y: py + Math.sin(a) * 34, vx: Math.cos(a) * 720, vy: Math.sin(a) * 720, friendly: true, r: 7, bounces: 1 });
      });
      A.cannon(); g.shake(0.08);
      wp.burst(px + Math.cos(turAng) * 34, py + Math.sin(turAng) * 34, '#facc15', 7, 150);
    }

    function fireMortar() {
      if (mortarCd > 0) return;
      mortarCd = 4.2 * g.cdMult;
      const dist = 270;
      const tx = Math.max(80, Math.min(MW - 80, px + Math.cos(turAng) * dist));
      const ty = Math.max(80, Math.min(MH - 80, py + Math.sin(turAng) * dist));
      mortars.push({ sx: px, sy: py, tx, ty, t: 0, dur: 0.65 });
      A.missile(); g.shake(0.14);
    }

    fireBtn.addEventListener('pointerdown', e => { e.preventDefault(); fireShell(); });
    mortarBtn.addEventListener('pointerdown', e => { e.preventDefault(); fireMortar(); });

    function hitWall(x, y, rad) {
      return walls.some(w => x + rad > w.x && x - rad < w.x + w.w && y + rad > w.y && y - rad < w.y + w.h);
    }

    return {
      update(dt) {
        timeLeft -= dt;
        if (fireCd > 0) fireCd -= dt;
        if (mortarCd > 0) mortarCd -= dt;
        if (tripleT > 0) tripleT -= dt;
        if (hurtCd > 0) hurtCd -= dt;
        stormR = Math.max(300, stormR - dt * 23);

        mortarBtn.style.opacity = mortarCd <= 0 ? '1' : '0.45';
        mortarBtn.textContent = mortarCd <= 0 ? '🚀 MORTAR READY (E)' : `🚀 ${mortarCd.toFixed(1)}s`;

        // Tank Drive Movement
        let vx = 0, vy = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) vx -= 1; if (g.keys.KeyD || g.keys.ArrowRight) vx += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) vy -= 1; if (g.keys.KeyS || g.keys.ArrowDown) vy += 1;
        const vl = Math.hypot(vx, vy);
        if (vl > 0) {
          const spd = 275 * g.moveMult;
          const nx = Math.max(40, Math.min(MW - 40, px + (vx / vl) * spd * dt));
          const ny = Math.max(40, Math.min(MH - 40, py + (vy / vl) * spd * dt));
          if (!hitWall(nx, py, 24)) px = nx;
          if (!hitWall(px, ny, 24)) py = ny;
          hullAng = Math.atan2(vy, vx);
        }

        // Smooth Follow Camera
        camX += (Math.max(0, Math.min(MW - g.W, px - g.W / 2)) - camX) * Math.min(1, dt * 8);
        camY += (Math.max(0, Math.min(MH - g.H, py - g.H / 2)) - camY) * Math.min(1, dt * 8);

        // Turret Aiming (Mouse world coords OR auto-lock closest rival tank!)
        if (g.pointer.active) {
          turAng = Math.atan2((g.pointer.y + camY) - py, (g.pointer.x + camX) - px);
        } else if (rivals.length) {
          let best = rivals[0], bd = 9999;
          rivals.forEach(r => { const d = Math.hypot(r.x - px, r.y - py); if (d < bd) { bd = d; best = r; } });
          turAng = Math.atan2(best.y - py, best.x - px);
        }

        if (g.keys.Space || g.pointer.down) fireShell();
        if (g.keys.KeyE || g.keys.ShiftLeft || g.keys.ShiftRight) fireMortar();

        // Storm Damage Check
        if (Math.hypot(px - MW / 2, py - MH / 2) > stormR && hurtCd <= 0) {
          hurtCd = 1.0;
          if (!g.tryShield(g.W / 2, g.H / 2)) {
            const pen = Math.round(14 * g.dmgMult); score = Math.max(0, score - pen); A.zap();
            wp.text(px, py - 34, `STORM -${pen}!`, '#c084fc', 17);
          }
        }

        // Update Mortars
        for (let mi = mortars.length - 1; mi >= 0; mi--) {
          const m = mortars[mi];
          m.t += dt;
          if (m.t >= m.dur) {
            mortars.splice(mi, 1);
            A.boom(); g.shake(0.35); g.hitstop(0.05);
            wp.ring(m.tx, m.ty, '#f97316', 155, 0.5);
            wp.burst(m.tx, m.ty, '#facc15', 30, 280);
            for (let ri = rivals.length - 1; ri >= 0; ri--) {
              if (Math.hypot(rivals[ri].x - m.tx, rivals[ri].y - m.ty) < 155) {
                const dead = rivals.splice(ri, 1)[0];
                wrecks++; const pts = Math.round(110 * g.goldMult * diff);
                score += pts; A.ko();
                wp.text(dead.x, dead.y - 24, `MORTAR KO +${pts}!!`, '#facc15', 22);
                spawnRivalTank(wrecks);
              }
            }
          }
        }

        // Update Rival Tanks
        rivals.forEach(rv => {
          rv.turnT -= dt;
          const dToCenter = Math.hypot(rv.x - MW / 2, rv.y - MH / 2);
          if (dToCenter > stormR - 70) {
            rv.ang = Math.atan2(MH / 2 - rv.y, MW / 2 - rv.x);
          } else if (rv.turnT <= 0) {
            rv.turnT = 1.2 + Math.random() * 1.4;
            rv.ang += (Math.random() - 0.5) * 2.1;
          }
          const nx = Math.max(50, Math.min(MW - 50, rv.x + Math.cos(rv.ang) * 115 * diff * dt));
          const ny = Math.max(50, Math.min(MH - 50, rv.y + Math.sin(rv.ang) * 115 * diff * dt));
          if (!hitWall(nx, ny, 24)) { rv.x = nx; rv.y = ny; } else { rv.ang += 1.6; }

          const dToP = Math.hypot(px - rv.x, py - rv.y);
          rv.turAng = Math.atan2(py - rv.y, px - rv.x);
          rv.shootT -= dt;
          if (rv.shootT <= 0 && dToP < 520) {
            rv.shootT = (2.2 / diff) + Math.random() * 0.9;
            shells.push({ x: rv.x + Math.cos(rv.turAng) * 30, y: rv.y + Math.sin(rv.turAng) * 30, vx: Math.cos(rv.turAng) * 340 * diff, vy: Math.sin(rv.turAng) * 340 * diff, friendly: false, r: 7 });
          }
        });

        // Update Shells
        for (let si = shells.length - 1; si >= 0; si--) {
          const s = shells[si];
          s.x += s.vx * dt; s.y += s.vy * dt;
          if (s.x < 0 || s.x > MW || s.y < 0 || s.y > MH) { shells.splice(si, 1); continue; }
          if (hitWall(s.x, s.y, s.r)) {
            if (s.bounces > 0) { s.bounces--; s.vx = -s.vx; s.vy = -s.vy; A.parry(); wp.burst(s.x, s.y, '#38bdf8', 6, 120); }
            else { wp.burst(s.x, s.y, '#94a3b8', 5, 110); shells.splice(si, 1); continue; }
          }
          if (s.friendly) {
            let used = false;
            for (let ri = rivals.length - 1; ri >= 0; ri--) {
              const rv = rivals[ri];
              if (Math.hypot(s.x - rv.x, s.y - rv.y) < 30) {
                rv.hp--; used = true; A.pop(2);
                wp.burst(s.x, s.y, '#fb923c', 10, 170);
                if (rv.hp <= 0) {
                  rivals.splice(ri, 1); wrecks++;
                  const pts = Math.round(85 * g.goldMult * diff);
                  score += pts; A.boom(); g.shake(0.22); g.hitstop(0.04);
                  wp.burst(rv.x, rv.y, '#facc15', 26, 260);
                  wp.text(rv.x, rv.y - 26, `TANK WRECK +${pts}!`, '#facc15', 20);
                  spawnRivalTank(wrecks);
                }
                break;
              }
            }
            if (!used) {
              for (let ci = crates.length - 1; ci >= 0; ci--) {
                const cr = crates[ci];
                if (Math.hypot(s.x - cr.x, s.y - cr.y) < 26) {
                  cr.hp--; used = true; A.pop(0);
                  if (cr.hp <= 0) {
                    crates.splice(ci, 1);
                    if (cr.kind === 'triple') {
                      tripleT = 7.0; score += 35; A.perfect();
                      wp.text(cr.x, cr.y - 20, '⚡ TRIPLE SHELLS!!', '#4ade80', 18);
                    } else {
                      const pts = Math.round(35 * g.goldMult);
                      score += pts; A.coin();
                      wp.text(cr.x, cr.y - 20, `GOLD CRATE +${pts}!`, '#facc15', 17);
                    }
                  }
                  break;
                }
              }
            }
            if (used) shells.splice(si, 1);
          } else if (hurtCd <= 0 && Math.hypot(s.x - px, s.y - py) < 28) {
            shells.splice(si, 1); hurtCd = 0.9; g.shake(0.2);
            if (!g.tryShield(g.W / 2, g.H / 2)) {
              const pen = Math.round(18 * g.dmgMult); score = Math.max(0, score - pen); A.crash();
              wp.text(px, py - 30, `HIT! -${pen}`, '#ef4444', 18);
            }
          }
        }

        wp.update(dt);
        // Capturable Bunker Turrets & Repair Depot Garages!
        bunkerTurrets.forEach(bt => {
          if (bt.activeT > 0) {
            bt.activeT -= dt; bt.fireCd -= dt;
            if (bt.fireCd <= 0 && rivals.length > 0) {
              bt.fireCd = 0.55;
              let best = rivals[0], bd = 9999;
              rivals.forEach(rv => { const d = Math.hypot(rv.x - bt.x, rv.y - bt.y); if (d < bd) { bd = d; best = rv; } });
              const a = Math.atan2(best.y - bt.y, best.x - bt.x);
              shells.push({ x: bt.x, y: bt.y, vx: Math.cos(a) * 640, vy: Math.sin(a) * 640, friendly: true, r: 7, bounces: 1 });
              A.turret();
            }
          } else if (Math.hypot(px - bt.x, py - bt.y) < 48) {
            bt.activeT = 8.0; bt.fireCd = 0.1;
            const pts = Math.round(35 * g.goldMult); score += pts; A.levelup();
            wp.ring(bt.x, bt.y, '#4ade80', 95, 0.45);
            wp.text(bt.x, bt.y - 30, `📡 BUNKER CAPTURED +${pts}!`, '#4ade80', 17);
          }
        });
        repairDepots.forEach(dp => {
          if (dp.cd > 0) dp.cd -= dt;
          if (dp.cd <= 0 && Math.hypot(px - dp.x, py - dp.y) < 46) {
            dp.cd = 7.5; mortarCd = 0; tripleT = Math.max(tripleT, 5.0);
            const pts = Math.round(35 * g.goldMult); score += pts; A.star();
            wp.ring(dp.x, dp.y, '#38bdf8', 85, 0.4);
            wp.text(dp.x, dp.y - 26, `🔧 DEPOT RELOAD +${pts}!`, '#38bdf8', 16);
          }
        });
        if (timeLeft <= 0) g.finishGame(score, `${wrecks} tanks wrecked`);
      },
      draw(now) {
        const ctx = g.ctx;
        ctx.fillStyle = '#292524'; ctx.fillRect(0, 0, g.W, g.H);

        ctx.save();
        ctx.translate(-camX, -camY);

        // Canyon Desert Grid Floor
        ctx.fillStyle = '#3f362e'; ctx.fillRect(0, 0, MW, MH);
        ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 2;
        for (let x = 0; x <= MW; x += 100) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, MH); ctx.stroke(); }
        for (let y = 0; y <= MH; y += 100) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(MW, y); ctx.stroke(); }
        ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, MW - 8, MH - 8);

        window.HH.DECOR?.drawWorld(ctx, 'tanks', MW, MH, now / 1000);
        // Shrinking Plasma Storm Ring
        ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 8; ctx.setLineDash([20, 14]);
        ctx.beginPath(); ctx.arc(MW / 2, MH / 2, stormR, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);

        // Iron Canyon Bridges & Capturable Radar Bunker Turrets + Repair Depots!
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4;
        G.roundRect(ctx, 845, 210, 110, 190, 8); ctx.fill(); ctx.stroke();
        G.roundRect(ctx, 845, 700, 110, 190, 8); ctx.fill(); ctx.stroke();
        bunkerTurrets.forEach(bt => {
          ctx.fillStyle = bt.activeT > 0 ? '#14532d' : '#1e293b';
          ctx.strokeStyle = bt.activeT > 0 ? '#4ade80' : '#facc15'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(bt.x, bt.y, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = bt.activeT > 0 ? '#4ade80' : '#facc15'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
          ctx.fillText(bt.activeT > 0 ? `ON ${bt.activeT.toFixed(0)}s` : '📡CAPTURE', bt.x, bt.y + 42);
        });
        repairDepots.forEach(dp => {
          ctx.fillStyle = dp.cd <= 0 ? '#0369a1' : '#1e293b';
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          G.roundRect(ctx, dp.x - 30, dp.y - 22, 60, 44, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center';
          ctx.fillText(dp.cd <= 0 ? '🔧DEPOT' : `${Math.ceil(dp.cd)}s`, dp.x, dp.y + 4);
        });

        // Cover Bunkers
        walls.forEach(w => {
          ctx.fillStyle = '#57534e'; ctx.strokeStyle = '#a8a29e'; ctx.lineWidth = 3;
          G.roundRect(ctx, w.x, w.y, w.w, w.h, 8); ctx.fill(); ctx.stroke();
        });

        // Supply Crates
        crates.forEach(cr => {
          ctx.fillStyle = cr.kind === 'triple' ? '#15803d' : '#a16207';
          ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.5;
          G.roundRect(ctx, cr.x - 18, cr.y - 18, 36, 36, 6); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = '900 13px monospace'; ctx.textAlign = 'center';
          ctx.fillText(cr.kind === 'triple' ? '3×' : '🪙', cr.x, cr.y + 5);
        });

        // Mortar target reticles & flying shells
        mortars.forEach(m => {
          const p = m.t / m.dur;
          ctx.strokeStyle = 'rgba(249,115,22,0.75)'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(m.tx, m.ty, 155 * p, 0, Math.PI * 2); ctx.stroke();
          const mx = m.sx + (m.tx - m.sx) * p, my = m.sy + (m.ty - m.sy) * p - Math.sin(p * Math.PI) * 140;
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(mx, my, 12, 0, Math.PI * 2); ctx.fill();
        });

        // Helper to draw a Tank + Hamster Commander!
        function drawTank(x, y, hAng, tAng, col, playerObj, idx, hp, maxHp, tag) {
          ctx.save(); ctx.translate(x, y); ctx.rotate(hAng);
          ctx.fillStyle = '#18181b'; G.roundRect(ctx, -28, -24, 56, 12, 4); ctx.fill();
          G.roundRect(ctx, -28, 12, 56, 12, 4); ctx.fill();
          ctx.fillStyle = col; ctx.strokeStyle = '#09090b'; ctx.lineWidth = 3;
          G.roundRect(ctx, -24, -18, 48, 36, 8); ctx.fill(); ctx.stroke();
          ctx.restore();
          ctx.save(); ctx.translate(x, y); ctx.rotate(tAng);
          ctx.fillStyle = '#475569'; ctx.strokeStyle = '#09090b'; ctx.lineWidth = 2.5;
          G.roundRect(ctx, 0, -6, 36, 12, 4); ctx.fill(); ctx.stroke();
          ctx.restore();
          G.drawFighter(ctx, x, y - 4, playerObj, idx, { scale: 0.65, nameTag: tag });
          if (maxHp) {
            ctx.fillStyle = '#18181b'; ctx.fillRect(x - 20, y - 42, 40, 5);
            ctx.fillStyle = '#ef4444'; ctx.fillRect(x - 20, y - 42, 40 * (hp / maxHp), 5);
          }
        }

        rivals.forEach(rv => drawTank(rv.x, rv.y, rv.ang, rv.turAng, rv.col, rv.player, rv.idx, rv.hp, rv.maxHp, rv.player.name));
        drawTank(px, py, hullAng, turAng, g.color, g.player, g.playerIdx, 0, 0, 'COMMANDER');

        shells.forEach(s => {
          ctx.fillStyle = s.friendly ? '#facc15' : '#ef4444'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });

        wp.draw(ctx);
        ctx.restore();

        // Live Radar Minimap!
        drawMinimap(ctx, g.W, g.H, MW, MH, px, py, g.color, [
          ...crates.map(c => ({ x: c.x, y: c.y, col: '#facc15', r: 2 })),
          ...rivals.map(r => ({ x: r.x, y: r.y, col: '#ef4444', r: 3.4 }))
        ], (mx, my, sx, sy) => {
          ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.ellipse(mx + (MW / 2) * sx, my + (MH / 2) * sy, stormR * sx, stormR * sy, 0, 0, Math.PI * 2); ctx.stroke();
        });

        g.drawHud(score, timeLeft, DURATION, tripleT > 0 ? `⚡ TRIPLE ${tripleT.toFixed(1)}s · WRECKS ${wrecks}` : `TANK WRECKS: ${wrecks}`);
      }
    };
  }

  // ===========================================================================
  // GAME 12: ZOMBIE CHEESE SURVIVAL (32s, 1800x1100 Wave Survival + Level-Ups!)
  // ===========================================================================
  function createZombieCheeseSurvival(g) {
    const DURATION = 32.0;
    const MW = 1800, MH = 1100;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, kills = 0;
    let px = MW / 2, py = MH / 2, facing = 1;
    let level = 1, xp = 0, xpNeed = 5;
    let fireCd = 0, novaCd = 0, turretCharge = 60, hurtCd = 0;
    let camX = px - g.W / 2, camY = py - g.H / 2;
    const wp = G.createParticles();

    const zombies = []; // { kind:'mouse'|'brute'|'spitter', x, y, hp, maxHp, r, spd, hitCd }
    const shots = [];
    const gems = [];
    const turrets = []; // { x, y, life, fireCd }
    let spawnT = 0.25;
    const teslas = [
      { x: 520, y: 340, activeT: 0, zapCd: 0 },
      { x: 1280, y: 340, activeT: 0, zapCd: 0 },
      { x: 900, y: 810, activeT: 0, zapCd: 0 }
    ];
    const vats = [
      { x: 640, y: 560, active: true, cd: 0 },
      { x: 1160, y: 560, active: true, cd: 0 },
      { x: 900, y: 260, active: true, cd: 0 },
      { x: 900, y: 690, active: true, cd: 0 }
    ];

    g.btnHost.innerHTML = `
      <button id="zm-nova" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">💥 SHOCKWAVE (Spc)</button>
      <button id="zm-turret" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#22c55e] text-[#052e16] font-black cursor-pointer">🔫 TURRET (E)</button>
    `;
    const novaBtn = document.getElementById('zm-nova');
    const turretBtn = document.getElementById('zm-turret');

    function doNova() {
      if (novaCd > 0) return;
      novaCd = 2.8 * g.cdMult;
      A.boom(); g.shake(0.24);
      wp.ring(px, py, '#38bdf8', 175, 0.45);
      wp.burst(px, py, '#38bdf8', 24, 260);
      for (let i = zombies.length - 1; i >= 0; i--) {
        const z = zombies[i];
        const d = Math.hypot(z.x - px, z.y - py) || 1;
        if (d < 185) {
          z.hp -= 2;
          z.x += ((z.x - px) / d) * 95; z.y += ((z.y - py) / d) * 95;
          if (z.hp <= 0) killZombie(i);
        }
      }
    }

    function dropTurret() {
      if (turretCharge < 100) return;
      turretCharge = 0;
      turrets.push({ x: px, y: py, life: 11.0, fireCd: 0 });
      A.turret();
      wp.ring(px, py, '#4ade80', 75, 0.4);
      wp.text(px, py - 30, '🔫 AUTO-TURRET DEPLOYED!', '#4ade80', 18);
    }

    novaBtn.addEventListener('pointerdown', e => { e.preventDefault(); doNova(); });
    turretBtn.addEventListener('pointerdown', e => { e.preventDefault(); dropTurret(); });

    function killZombie(idx) {
      const z = zombies.splice(idx, 1)[0];
      kills++;
      const pts = Math.round((z.kind === 'brute' ? 55 : 22) * diff);
      score += pts;
      turretCharge = Math.min(100, turretCharge + (z.kind === 'brute' ? 18 : 8));
      gems.push({ x: z.x, y: z.y, val: z.kind === 'brute' ? 3 : 1 });
      wp.burst(z.x, z.y, '#4ade80', 12, 180);
      wp.text(z.x, z.y - 16, `+${pts}`, '#4ade80', 15);
    }

    function spawnZombie() {
      const ang = Math.random() * Math.PI * 2;
      const dist = 460 + Math.random() * 140;
      const x = Math.max(40, Math.min(MW - 40, px + Math.cos(ang) * dist));
      const y = Math.max(40, Math.min(MH - 40, py + Math.sin(ang) * dist));
      const isBrute = Math.random() < 0.18;
      zombies.push({
        kind: isBrute ? 'brute' : 'mouse', x, y,
        hp: isBrute ? 5 : 2, maxHp: isBrute ? 5 : 2,
        r: isBrute ? 28 : 17, spd: (isBrute ? 90 : 138) * diff, hitCd: 0
      });
    }
    for (let i = 0; i < 6; i++) spawnZombie();
    let supply = { x: MW * 0.68, y: MH * 0.35, active: true, cd: 0 };

    return {
      update(dt, now) {
        timeLeft -= dt;
        if (fireCd > 0) fireCd -= dt;
        if (novaCd > 0) novaCd -= dt;
        if (hurtCd > 0) hurtCd -= dt;
        turretCharge = Math.min(100, turretCharge + dt * 5);

        novaBtn.style.opacity = novaCd <= 0 ? '1' : '0.45';
        turretBtn.style.opacity = turretCharge >= 100 ? '1' : '0.45';
        turretBtn.textContent = turretCharge >= 100 ? '🔫 TURRET READY (E)' : `🔫 ${Math.floor(turretCharge)}%`;

        if (g.keys.Space) doNova();
        if (g.keys.KeyE || g.keys.ShiftLeft || g.keys.ShiftRight) dropTurret();

        let vx = 0, vy = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) vx -= 1; if (g.keys.KeyD || g.keys.ArrowRight) vx += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) vy -= 1; if (g.keys.KeyS || g.keys.ArrowDown) vy += 1;
        if (vx === 0 && vy === 0 && g.pointer.down) {
          const dx = (g.pointer.x + camX) - px, dy = (g.pointer.y + camY) - py, d = Math.hypot(dx, dy);
          if (d > 20) { vx = dx / d; vy = dy / d; }
        }
        const vl = Math.hypot(vx, vy);
        if (vl > 0) {
          const spd = (265 + level * 12) * g.moveMult;
          px = Math.max(40, Math.min(MW - 40, px + (vx / vl) * spd * dt));
          py = Math.max(40, Math.min(MH - 40, py + (vy / vl) * spd * dt));
          if (Math.abs(vx) > 0.1) facing = vx > 0 ? 1 : -1;
        }
        camX += (Math.max(0, Math.min(MW - g.W, px - g.W / 2)) - camX) * Math.min(1, dt * 8);
        camY += (Math.max(0, Math.min(MH - g.H, py - g.H / 2)) - camY) * Math.min(1, dt * 8);

        // Spawn escalating swarm!
        spawnT -= dt;
        if (spawnT <= 0 && zombies.length < 24) {
          spawnZombie();
          spawnT = Math.max(0.32, (0.78 - (DURATION - timeLeft) * 0.015) / diff);
        }

        // Auto-Fire Plasma Blasters (scales with Level!)
        if (fireCd <= 0 && zombies.length) {
          fireCd = level >= 3 ? 0.16 : 0.24;
          let nearest = zombies[0], bd = 9999;
          zombies.forEach(z => { const d = Math.hypot(z.x - px, z.y - py); if (d < bd) { bd = d; nearest = z; } });
          const ang = Math.atan2(nearest.y - py, nearest.x - px);
          const spread = level >= 5 ? [-0.2, 0, 0.2] : level >= 3 ? [-0.1, 0.1] : [0];
          spread.forEach(o => shots.push({ x: px, y: py, vx: Math.cos(ang + o) * 680, vy: Math.sin(ang + o) * 680 }));
          A.shoot();
        }

        // Friendly Auto-Turrets!
        for (let ti = turrets.length - 1; ti >= 0; ti--) {
          const tr = turrets[ti];
          tr.life -= dt; tr.fireCd -= dt;
          if (tr.life <= 0) { turrets.splice(ti, 1); continue; }
          if (tr.fireCd <= 0 && zombies.length) {
            tr.fireCd = 0.25;
            let best = zombies[0], bd = 9999;
            zombies.forEach(z => { const d = Math.hypot(z.x - tr.x, z.y - tr.y); if (d < bd) { bd = d; best = z; } });
            if (bd < 460) {
              const a = Math.atan2(best.y - tr.y, best.x - tr.x);
              shots.push({ x: tr.x, y: tr.y, vx: Math.cos(a) * 700, vy: Math.sin(a) * 700 });
              A.turret();
            }
          }
        }

        // Orbiting Sawblades (unlocked at Level 2+!)
        const bladeCount = level >= 4 ? 4 : level >= 2 ? 2 : 0;
        const tSec = now / 1000;
        const blades = [];
        for (let b = 0; b < bladeCount; b++) {
          const a = tSec * 5.2 + (b / bladeCount) * Math.PI * 2;
          blades.push({ x: px + Math.cos(a) * 76, y: py + Math.sin(a) * 76 });
        }

        // Shots collision
        for (let si = shots.length - 1; si >= 0; si--) {
          const s = shots[si];
          s.x += s.vx * dt; s.y += s.vy * dt;
          if (s.x < 0 || s.x > MW || s.y < 0 || s.y > MH) { shots.splice(si, 1); continue; }
          for (let zi = zombies.length - 1; zi >= 0; zi--) {
            const z = zombies[zi];
            if (Math.hypot(s.x - z.x, s.y - z.y) < z.r + 8) {
              shots.splice(si, 1); z.hp--; A.pop(1);
              if (z.hp <= 0) killZombie(zi);
              break;
            }
          }
        }

        // Update Zombies + Sawblade slicing + Contact damage
        for (let zi = zombies.length - 1; zi >= 0; zi--) {
          const z = zombies[zi];
          if (z.hitCd > 0) z.hitCd -= dt;
          const dx = px - z.x, dy = py - z.y, d = Math.hypot(dx, dy) || 1;
          z.x += (dx / d) * z.spd * dt; z.y += (dy / d) * z.spd * dt;

          // Sawblade hit!
          if (z.hitCd <= 0 && blades.some(bl => Math.hypot(bl.x - z.x, bl.y - z.y) < z.r + 18)) {
            z.hp -= 2; z.hitCd = 0.25; A.sword();
            if (z.hp <= 0) { killZombie(zi); continue; }
          }

          if (hurtCd <= 0 && d < z.r + 20) {
            hurtCd = 0.85; g.shake(0.2);
            if (!g.tryShield(g.W / 2, g.H / 2)) {
              const pen = Math.round(15 * g.dmgMult); score = Math.max(0, score - pen); A.bonk();
              wp.text(px, py - 28, `BITE -${pen}`, '#ef4444', 17);
            }
          }
        }

        // Scoop XP Gems -> LEVEL UP!!
        for (let gi = gems.length - 1; gi >= 0; gi--) {
          const gm = gems[gi];
          const pullR = g.magnetOn ? 240 : 120;
          const d = Math.hypot(px - gm.x, py - gm.y);
          if (d < pullR) { gm.x += (px - gm.x) * dt * 8; gm.y += (py - gm.y) * dt * 8; }
          if (d < 28) {
            gems.splice(gi, 1);
            xp += gm.val; score += 8; A.coin();
            if (xp >= xpNeed) {
              xp -= xpNeed; level++; xpNeed = Math.round(xpNeed * 1.45);
              score += 50; A.levelup(); g.shake(0.18);
              wp.ring(px, py, '#facc15', 130, 0.5);
              const msg = level === 2 ? 'LVL 2: SAWBLADES!!' : level === 3 ? 'LVL 3: TWIN BLASTERS!!' : level === 4 ? 'LVL 4: 4× SAWBLADES!!' : `LEVEL ${level} OVERDRIVE!!`;
              wp.text(px, py - 42, msg, '#facc15', 22, 1.2);
            }
          }
        }

        if (!supply.active) { supply.cd -= dt; if (supply.cd <= 0) { supply.active = true; supply.x = 220 + Math.random() * (MW - 440); supply.y = 180 + Math.random() * (MH - 360); } }
        else if (Math.hypot(px - supply.x, py - supply.y) < 36) {
          supply.active = false; supply.cd = 9.0; level++; score += 75; A.levelup(); g.shake(0.2);
          wp.ring(px, py, '#facc15', 140, 0.5);
          wp.text(px, py - 42, `📦 SUPPLY DROP → LVL ${level} (+75)!!`, '#facc15', 21);
        }
        wp.update(dt);
        // Activatable Tesla Coil Towers + Shootable Explosive Cheese-Vats!
        teslas.forEach(tl => {
          if (tl.activeT > 0) {
            tl.activeT -= dt; tl.zapCd -= dt;
            if (tl.zapCd <= 0) {
              tl.zapCd = 0.42;
              let zapped = 0;
              for (let i = zombies.length - 1; i >= 0 && zapped < 3; i--) {
                const z = zombies[i];
                if (Math.hypot(z.x - tl.x, z.y - tl.y) < 230) {
                  z.hp -= 2; zapped++;
                  wp.ring(z.x, z.y, '#38bdf8', 35, 0.2);
                  if (z.hp <= 0) {
                    kills++; score += Math.round(18 * g.goldMult);
                    gems.push({ x: z.x, y: z.y, val: 1 });
                    zombies.splice(i, 1);
                  }
                }
              }
              if (zapped > 0) A.zap();
            }
          } else if (Math.hypot(px - tl.x, py - tl.y) < 48) {
            tl.activeT = 7.5; tl.zapCd = 0.05;
            score += Math.round(30 * g.goldMult); A.levelup();
            wp.ring(tl.x, tl.y, '#38bdf8', 110, 0.45);
            wp.text(tl.x, tl.y - 30, '⚡ TESLA COIL ACTIVE +30!', '#38bdf8', 17);
          }
        });
        vats.forEach(vt => {
          if (!vt.active) { vt.cd -= dt; if (vt.cd <= 0) vt.active = true; return; }
          const hit = shots.some(s => Math.hypot(s.x - vt.x, s.y - vt.y) < 30) || Math.hypot(px - vt.x, py - vt.y) < 38;
          if (hit) {
            vt.active = false; vt.cd = 8.0;
            const pts = Math.round(60 * g.goldMult); score += pts;
            A.boom(); g.shake(0.28);
            wp.ring(vt.x, vt.y, '#facc15', 195, 0.45);
            wp.burst(vt.x, vt.y, '#f97316', 26, 280);
            wp.text(vt.x, vt.y - 26, `🧀 VAT BLAST +${pts}!!`, '#facc15', 20);
            for (let i = zombies.length - 1; i >= 0; i--) {
              if (Math.hypot(zombies[i].x - vt.x, zombies[i].y - vt.y) < 195) {
                kills++; gems.push({ x: zombies[i].x, y: zombies[i].y, val: 1 });
                zombies.splice(i, 1);
              }
            }
          }
        });
        if (timeLeft <= 0) g.finishGame(score, `LVL ${level} · ${kills} zombies blasted`);
      },
      draw(now) {
        const ctx = g.ctx;
        ctx.fillStyle = '#091410'; ctx.fillRect(0, 0, g.W, g.H);

        ctx.save();
        ctx.translate(-camX, -camY);
        ctx.fillStyle = '#11221b'; ctx.fillRect(0, 0, MW, MH);
        ctx.strokeStyle = 'rgba(74,222,128,0.08)'; ctx.lineWidth = 2;
        for (let x = 0; x <= MW; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, MH); ctx.stroke(); }
        for (let y = 0; y <= MH; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(MW, y); ctx.stroke(); }
        ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 6; ctx.strokeRect(4, 4, MW - 8, MH - 8);

        if (supply.active) { ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; G.roundRect(ctx, supply.x - 18, supply.y - 18, 36, 36, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#18181b'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center'; ctx.fillText('LVL+', supply.x, supply.y + 4); }
        window.HH.DECOR?.drawWorld(ctx, 'zombies', MW, MH, now / 1000);
        // Tesla Coil Towers & Explosive Radioactive Cheese-Vats!
        teslas.forEach(tl => {
          ctx.fillStyle = tl.activeT > 0 ? '#0369a1' : '#1e293b';
          ctx.strokeStyle = tl.activeT > 0 ? '#38bdf8' : '#64748b'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(tl.x, tl.y, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#38bdf8'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center';
          ctx.fillText(tl.activeT > 0 ? `⚡${tl.activeT.toFixed(0)}s` : '⚡TESLA', tl.x, tl.y + 4);
        });
        vats.forEach(vt => {
          if (!vt.active) return;
          ctx.fillStyle = '#ca8a04'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(vt.x, vt.y, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#18181b'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
          ctx.fillText('🧀TNT', vt.x, vt.y + 4);
        });

        // XP Gems
        gems.forEach(gm => {
          ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(gm.x, gm.y, gm.val > 1 ? 8 : 5.5, 0, Math.PI * 2); ctx.fill();
        });

        // Auto-Turrets
        turrets.forEach(tr => {
          ctx.fillStyle = '#15803d'; ctx.strokeStyle = '#bbf7d0'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(tr.x, tr.y, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#facc15'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center'; ctx.fillText('TUR', tr.x, tr.y + 4);
        });

        // Zombies
        zombies.forEach(z => {
          ctx.fillStyle = z.kind === 'brute' ? '#166534' : '#4ade80';
          ctx.strokeStyle = '#052e16'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ef4444';
          ctx.beginPath(); ctx.arc(z.x - 5, z.y - 4, 3.5, 0, Math.PI * 2); ctx.arc(z.x + 5, z.y - 4, 3.5, 0, Math.PI * 2); ctx.fill();
        });

        // Orbiting Sawblades
        const bladeCount = level >= 4 ? 4 : level >= 2 ? 2 : 0;
        const tSec = now / 1000;
        for (let b = 0; b < bladeCount; b++) {
          const a = tSec * 5.2 + (b / bladeCount) * Math.PI * 2;
          const bx = px + Math.cos(a) * 76, by = py + Math.sin(a) * 76;
          ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(bx, by, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        // Shots
        shots.forEach(s => {
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(s.x, s.y, 5, 0, Math.PI * 2); ctx.fill();
        });

        G.drawFighter(ctx, px, py, g.player, g.playerIdx, {
          scale: 0.92, facing, runCycle: now / 50,
          shieldCount: g.getShields(), magnetOn: g.magnetOn, nameTag: `LVL ${level}`
        });

        wp.draw(ctx);
        ctx.restore();

        drawMinimap(ctx, g.W, g.H, MW, MH, px, py, g.color, [
          ...turrets.map(t => ({ x: t.x, y: t.y, col: '#4ade80', r: 3.5 })),
          ...zombies.map(z => ({ x: z.x, y: z.y, col: z.kind === 'brute' ? '#facc15' : '#22c55e', r: z.kind === 'brute' ? 3.2 : 2 }))
        ]);

        g.drawHud(score, timeLeft, DURATION, `LVL ${level} (${xp}/${xpNeed} XP) · KILLS ${kills}`);
      }
    };
  }

  // ===========================================================================
  // GAME 13: MONSTER TRUCK DEMOLITION DERBY (30s, 1800x1100 Stadium + Ramps!)
  // ===========================================================================
  function createMonsterTruckDerby(g) {
    const DURATION = 30.0;
    const MW = 1800, MH = 1100;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, kos = 0, stunts = 0;
    let px = MW / 2, py = MH / 2, vx = 0, vy = 0, ang = 0;
    let nitroT = 0, nitroCd = 0, airZ = 0, airVz = 0, spikeT = 0, hurtCd = 0;
    let camX = px - g.W / 2, camY = py - g.H / 2;
    const wp = G.createParticles();

    const ramps = [
      { x: 480, y: 340, r: 46 }, { x: 1320, y: 340, r: 46 },
      { x: 480, y: 760, r: 46 }, { x: 1320, y: 760, r: 46 }
    ];
    const crushers = [
      { x: 700, y: 550, r: 38 },
      { x: 1100, y: 550, r: 38 }
    ];
    const fuelDepots = [
      { x: 900, y: 210, cd: 0 },
      { x: 900, y: 890, cd: 0 }
    ];
    const junk = [];
    for (let i = 0; i < 12; i++) {
      junk.push({ x: 180 + Math.random() * (MW - 360), y: 150 + Math.random() * (MH - 300), kind: i % 4 === 0 ? 'spike' : i % 4 === 1 ? 'barrel' : 'car' });
    }

    const rivals = [];
    function spawnRivalTruck(idx) {
      const rv = g.rivals.length ? g.rivals[idx % g.rivals.length] : { player: g.player, idx: (g.playerIdx + 1) % 8 };
      rivals.push({
        x: 200 + Math.random() * (MW - 400), y: 180 + Math.random() * (MH - 360),
        vx: 0, vy: 0, ang: Math.random() * 6.28, turnT: 0.8,
        player: rv.player, idx: rv.idx, col: window.HH.DATA.SLOT_COLORS[rv.idx % 8].hex
      });
    }
    for (let i = 0; i < 6; i++) spawnRivalTruck(i);

    g.btnHost.innerHTML = `<button id="db-nitro" type="button" class="act-btn h-8 px-4 rounded-lg bg-[#f97316] text-white font-black cursor-pointer">🔥 NITRO RAM (Space)</button>`;
    const nitroBtn = document.getElementById('db-nitro');
    function doNitro() {
      if (nitroCd <= 0) {
        nitroT = 0.65; nitroCd = 1.65 * g.cdMult;
        A.rev(); g.shake(0.14);
        wp.burst(px, py, '#f97316', 16, 220);
      }
    }
    nitroBtn.addEventListener('pointerdown', e => { e.preventDefault(); doNitro(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (nitroT > 0) nitroT -= dt;
        if (nitroCd > 0) nitroCd -= dt;
        if (spikeT > 0) spikeT -= dt;
        if (hurtCd > 0) hurtCd -= dt;

        nitroBtn.style.opacity = nitroCd <= 0 ? '1' : '0.45';
        if (g.keys.Space) doNitro();

        // Drift Truck Physics
        let ax = 0, ay = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) ax -= 1; if (g.keys.KeyD || g.keys.ArrowRight) ax += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) ay -= 1; if (g.keys.KeyS || g.keys.ArrowDown) ay += 1;
        if (ax === 0 && ay === 0 && g.pointer.down) {
          const dx = (g.pointer.x + camX) - px, dy = (g.pointer.y + camY) - py, d = Math.hypot(dx, dy);
          if (d > 24) { ax = dx / d; ay = dy / d; }
        }
        const al = Math.hypot(ax, ay);
        const accel = (nitroT > 0 ? 1850 : 1120) * g.moveMult;
        if (al > 0) {
          vx += (ax / al) * accel * dt; vy += (ay / al) * accel * dt;
          ang = Math.atan2(vy, vx);
        }
        vx *= Math.pow(0.08, dt); vy *= Math.pow(0.08, dt);
        px += vx * dt; py += vy * dt;
        if (px < 50) { px = 50; vx = Math.abs(vx) * 0.7; }
        if (px > MW - 50) { px = MW - 50; vx = -Math.abs(vx) * 0.7; }
        if (py < 50) { py = 50; vy = Math.abs(vy) * 0.7; }
        if (py > MH - 50) { py = MH - 50; vy = -Math.abs(vy) * 0.7; }

        // Stunt Ramp Airtime Physics!
        if (airZ > 0 || airVz > 0) {
          airZ += airVz * dt; airVz -= 980 * dt;
          if (airZ <= 0) {
            airZ = 0; airVz = 0; g.shake(0.2); A.boom();
            wp.ring(px, py, '#facc15', 110, 0.4);
          }
        } else {
          ramps.forEach(rm => {
            if (Math.hypot(px - rm.x, py - rm.y) < rm.r && Math.hypot(vx, vy) > 150) {
              airVz = 460; airZ = 2; stunts++;
              const pts = Math.round(50 * g.goldMult);
              score += pts; A.boing();
              wp.burst(px, py, '#f97316', 20, 220);
              wp.text(px, py - 34, `🔥 STUNT JUMP +${pts}!!`, '#facc15', 21);
            }
          });
        }

        camX += (Math.max(0, Math.min(MW - g.W, px - g.W / 2)) - camX) * Math.min(1, dt * 8);
        camY += (Math.max(0, Math.min(MH - g.H, py - g.H / 2)) - camY) * Math.min(1, dt * 8);

        // Crush Junk Cars & Grab Spike Grill Power-Ups!
        for (let ji = junk.length - 1; ji >= 0; ji--) {
          const jk = junk[ji];
          if (Math.hypot(px - jk.x, py - jk.y) < 42) {
            junk.splice(ji, 1);
            if (jk.kind === 'barrel') {
              const pts = Math.round(65 * g.goldMult); score += pts; A.boom(); g.shake(0.28);
              wp.ring(jk.x, jk.y, '#ef4444', 150, 0.45); wp.burst(jk.x, jk.y, '#f97316', 26, 260);
              wp.text(jk.x, jk.y - 24, `💥 FUEL BARREL +${pts}!!`, '#f97316', 20);
            } else if (jk.kind === 'spike') {
              spikeT = 6.5; score += 35; A.star();
              wp.text(jk.x, jk.y - 24, '⚡ SPIKED CRUSHER!!', '#facc15', 20);
            } else {
              const pts = Math.round(28 * g.goldMult);
              score += pts; A.crash(); g.shake(0.1);
              wp.burst(jk.x, jk.y, '#fb923c', 16, 200);
              wp.text(jk.x, jk.y - 20, `CRUSH +${pts}!`, '#fb923c', 17);
            }
            junk.push({ x: 180 + Math.random() * (MW - 360), y: 150 + Math.random() * (MH - 300), kind: Math.random() < 0.25 ? 'spike' : Math.random() < 0.5 ? 'barrel' : 'car' });
          }
        }

        // Rival Monster Trucks!
        const mySpd = Math.hypot(vx, vy);
        const powerhouse = nitroT > 0 || spikeT > 0 || airZ > 0 || g.isStarActive();
        for (let ri = rivals.length - 1; ri >= 0; ri--) {
          const rv = rivals[ri];
          rv.turnT -= dt;
          if (rv.turnT <= 0) { rv.turnT = 1.0 + Math.random() * 1.4; rv.ang += (Math.random() - 0.5) * 2.0; }
          rv.vx = Math.cos(rv.ang) * 190 * diff; rv.vy = Math.sin(rv.ang) * 190 * diff;
          rv.x += rv.vx * dt; rv.y += rv.vy * dt;
          if (rv.x < 70 || rv.x > MW - 70) rv.ang = Math.PI - rv.ang;
          if (rv.y < 70 || rv.y > MH - 70) rv.ang = -rv.ang;

          if (Math.hypot(px - rv.x, py - rv.y) < (spikeT > 0 ? 64 : 52)) {
            if (powerhouse || mySpd > 260) {
              rivals.splice(ri, 1); kos++;
              const pts = Math.round((airZ > 0 ? 105 : 75) * g.goldMult * diff);
              score += pts; A.boom(); g.shake(0.28); g.hitstop(0.05);
              wp.burst(rv.x, rv.y, '#facc15', 28, 280);
              wp.text(rv.x, rv.y - 30, airZ > 0 ? `AIR CRUSH +${pts}!!` : `T-BONE KO +${pts}!!`, '#facc15', 22);
              spawnRivalTruck(kos);
            } else if (hurtCd <= 0) {
              hurtCd = 0.9; g.shake(0.2);
              if (!g.tryShield(g.W / 2, g.H / 2)) {
                const pen = Math.round(14 * g.dmgMult); score = Math.max(0, score - pen); A.bonk();
                wp.text(px, py - 30, `BUMP -${pen}`, '#ef4444', 17);
              }
            }
          }
        }

        wp.update(dt);
        // Spinning Crusher Bumper Pillars + Pit-Lane Nitro Fuel Depots!
        crushers.forEach(cr => {
          const d = Math.hypot(px - cr.x, py - cr.y);
          if (d < cr.r + 28) {
            const nx = (px - cr.x) / (d || 1), ny = (py - cr.y) / (d || 1);
            vx = nx * 460; vy = ny * 460;
            score += 15; A.bumper(); g.shake(0.14);
            wp.burst(cr.x + nx * cr.r, cr.y + ny * cr.r, '#facc15', 12, 200);
          }
        });
        fuelDepots.forEach(fd => {
          if (fd.cd > 0) fd.cd -= dt;
          if (fd.cd <= 0 && Math.hypot(px - fd.x, py - fd.y) < 46) {
            fd.cd = 6.0; nitroCd = 0; nitroT = Math.max(nitroT, 1.0);
            const pts = Math.round(35 * g.goldMult); score += pts; A.rev();
            wp.ring(fd.x, fd.y, '#22c55e', 90, 0.4);
            wp.text(fd.x, fd.y - 26, `⛽ NITRO DEPOT +${pts}!`, '#4ade80', 17);
          }
        });
        if (timeLeft <= 0) g.finishGame(score, `${kos} T-Bone KOs · ${stunts} ramp stunts`);
      },
      draw(now) {
        const ctx = g.ctx;
        ctx.fillStyle = '#451a03'; ctx.fillRect(0, 0, g.W, g.H);

        ctx.save();
        ctx.translate(-camX, -camY);
        // Dirt Bowl Stadium Surface
        ctx.fillStyle = '#78350f'; ctx.fillRect(0, 0, MW, MH);
        ctx.strokeStyle = 'rgba(251,191,36,0.12)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(MW / 2, MH / 2, MW * 0.42, MH * 0.4, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#f97316'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, MW - 10, MH - 10);

        window.HH.DECOR?.drawWorld(ctx, 'derby', MW, MH, now / 1000);
        // Spinning Crusher Bumper Pillars & Nitro Fuel Depots!
        crushers.forEach(cr => {
          ctx.save(); ctx.translate(cr.x, cr.y); ctx.rotate(now / 260);
          ctx.fillStyle = '#334155'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(0, 0, cr.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = '#f97316'; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.moveTo(-cr.r - 10, 0); ctx.lineTo(cr.r + 10, 0); ctx.moveTo(0, -cr.r - 10); ctx.lineTo(0, cr.r + 10); ctx.stroke();
          ctx.restore();
        });
        fuelDepots.forEach(fd => {
          ctx.fillStyle = fd.cd <= 0 ? '#15803d' : '#1e293b'; ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 3;
          G.roundRect(ctx, fd.x - 32, fd.y - 22, 64, 44, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center';
          ctx.fillText(fd.cd <= 0 ? '⛽NITRO' : `${Math.ceil(fd.cd)}s`, fd.x, fd.y + 4);
        });

        // Flaming Stunt Ramps (with Overhead Circus Fire Rings!)
        ramps.forEach(rm => {
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(rm.x, rm.y - 34, 24, 0, Math.PI * 2); ctx.stroke();
        });
        ramps.forEach(rm => {
          ctx.fillStyle = '#ea580c'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 4;
          G.roundRect(ctx, rm.x - 38, rm.y - 24, 76, 48, 10); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = '900 13px monospace'; ctx.textAlign = 'center'; ctx.fillText('🔥RAMP', rm.x, rm.y + 5);
        });

        // Junk Cars & Spiked Power-ups
        junk.forEach(jk => {
          ctx.fillStyle = jk.kind === 'barrel' ? '#dc2626' : jk.kind === 'spike' ? '#eab308' : '#64748b';
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
          G.roundRect(ctx, jk.x - 20, jk.y - 12, 40, 24, 6); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#18181b'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center';
          ctx.fillText(jk.kind === 'barrel' ? '💥TNT' : jk.kind === 'spike' ? '⚡SPIKE' : 'CAR', jk.x, jk.y + 4);
        });

        function drawTruck(x, y, rot, col, playerObj, idx, sc, lift, nitro) {
          ctx.save(); ctx.translate(x, y - lift * 0.55); ctx.scale(sc, sc);
          ctx.save(); ctx.rotate(rot);
          if (nitro) {
            ctx.fillStyle = '#f97316';
            ctx.beginPath(); ctx.moveTo(-30, -10); ctx.lineTo(-54 - Math.random() * 14, 0); ctx.lineTo(-30, 10); ctx.closePath(); ctx.fill();
          }
          ctx.fillStyle = '#09090b';
          G.roundRect(ctx, -28, -28, 20, 12, 4); ctx.fill(); G.roundRect(ctx, 8, -28, 20, 12, 4); ctx.fill();
          G.roundRect(ctx, -28, 16, 20, 12, 4); ctx.fill(); G.roundRect(ctx, 8, 16, 20, 12, 4); ctx.fill();
          ctx.fillStyle = col; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
          G.roundRect(ctx, -28, -18, 56, 36, 8); ctx.fill(); ctx.stroke();
          ctx.restore();
          G.drawFighter(ctx, 0, -6, playerObj, idx, { scale: 0.65 });
          ctx.restore();
        }

        rivals.forEach(rv => drawTruck(rv.x, rv.y, rv.ang, rv.col, rv.player, rv.idx, 1, 0, false));
        const pScale = (spikeT > 0 ? 1.28 : 1.05) + airZ * 0.0022;
        drawTruck(px, py, ang, g.color, g.player, g.playerIdx, pScale, airZ, nitroT > 0);

        wp.draw(ctx);
        ctx.restore();

        drawMinimap(ctx, g.W, g.H, MW, MH, px, py, g.color, [
          ...ramps.map(rm => ({ x: rm.x, y: rm.y, col: '#facc15', r: 3 })),
          ...rivals.map(r => ({ x: r.x, y: r.y, col: '#ef4444', r: 3.4 }))
        ]);

        g.drawHud(score, timeLeft, DURATION, spikeT > 0 ? `⚡ SPIKED ${spikeT.toFixed(1)}s · KOs ${kos}` : `T-BONE KOs: ${kos} · STUNTS: ${stunts}`);
      }
    };
  }

  // ===========================================================================
  // GAME 14: SKY JET DOGFIGHT ACES (30s, 2000x1200 Cloud Sky + Homing Missiles!)
  // ===========================================================================
  function createSkyJetDogfight(g) {
    const DURATION = 30.0;
    const MW = 2000, MH = 1200;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, acesDown = 0, blimpKOs = 0;
    let px = MW / 2, py = MH / 2, ang = 0;
    let gunCd = 0, missileCd = 0, rollT = 0, rollCd = 0, hurtCd = 0;
    let camX = px - g.W / 2, camY = py - g.H / 2;
    const wp = G.createParticles();

    const clouds = Array.from({ length: 22 }, (_, i) => ({
      x: (i * 237) % MW, y: (i * 149) % MH, r: 45 + (i % 4) * 18
    }));
    const rings = Array.from({ length: 6 }, (_, i) => ({
      x: 240 + (i * 290) % (MW - 480), y: 200 + (i * 210) % (MH - 400)
    }));

    const bandits = [];
    function spawnBandit(idx) {
      const rv = g.rivals.length ? g.rivals[idx % g.rivals.length] : { player: g.player, idx: (g.playerIdx + 1) % 8 };
      bandits.push({
        x: Math.random() * MW, y: Math.random() * MH,
        ang: Math.random() * 6.28, hp: 3, maxHp: 3, shootT: 1.5,
        player: rv.player, idx: rv.idx, col: window.HH.DATA.SLOT_COLORS[rv.idx % 8].hex
      });
    }
    for (let i = 0; i < 6; i++) spawnBandit(i);

    const blimp = { x: MW * 0.72, y: MH * 0.35, hp: 16, maxHp: 16, shootT: 1.4 };
    const islands = [
      { x: 460, y: 310, r: 70, hp: 4, maxHp: 4, respawnT: 0 },
      { x: 1540, y: 330, r: 70, hp: 4, maxHp: 4, respawnT: 0 },
      { x: 1000, y: 890, r: 70, hp: 4, maxHp: 4, respawnT: 0 }
    ];
    const bullets = [];
    const missiles = []; // { x, y, vx, vy, life }
    const eShots = [];

    g.btnHost.innerHTML = `
      <button id="df-mis" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#f05228] text-white font-black cursor-pointer">🚀 MISSILES (Spc)</button>
      <button id="df-roll" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">🌀 BARREL ROLL (E)</button>
    `;
    const misBtn = document.getElementById('df-mis');
    const rollBtn = document.getElementById('df-roll');

    function fireMissiles() {
      if (missileCd > 0) return;
      missileCd = 1.9 * g.cdMult;
      [-0.4, 0, 0.4].forEach(off => {
        const a = ang + off;
        missiles.push({ x: px + Math.cos(a) * 20, y: py + Math.sin(a) * 20, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, life: 2.8 });
      });
      A.missile(); g.shake(0.12);
    }

    function doBarrelRoll() {
      if (rollCd > 0) return;
      rollT = 0.55; rollCd = 1.8 * g.cdMult;
      A.whoosh(); wp.ring(px, py, '#38bdf8', 65, 0.35);
    }

    misBtn.addEventListener('pointerdown', e => { e.preventDefault(); fireMissiles(); });
    rollBtn.addEventListener('pointerdown', e => { e.preventDefault(); doBarrelRoll(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (gunCd > 0) gunCd -= dt;
        if (missileCd > 0) missileCd -= dt;
        if (rollT > 0) rollT -= dt;
        if (rollCd > 0) rollCd -= dt;
        if (hurtCd > 0) hurtCd -= dt;

        misBtn.style.opacity = missileCd <= 0 ? '1' : '0.45';
        rollBtn.style.opacity = rollCd <= 0 ? '1' : '0.45';
        if (g.keys.Space) fireMissiles();
        if (g.keys.KeyE || g.keys.ShiftLeft || g.keys.ShiftRight) doBarrelRoll();

        // Supersonic Jet Flight Control
        let dx = 0, dy = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) dx -= 1; if (g.keys.KeyD || g.keys.ArrowRight) dx += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) dy -= 1; if (g.keys.KeyS || g.keys.ArrowDown) dy += 1;
        if (dx !== 0 || dy !== 0) {
          const targetA = Math.atan2(dy, dx);
          const diffA = Math.atan2(Math.sin(targetA - ang), Math.cos(targetA - ang));
          ang += diffA * Math.min(1, dt * 8);
        } else if (g.pointer.active) {
          const targetA = Math.atan2((g.pointer.y + camY) - py, (g.pointer.x + camX) - px);
          const diffA = Math.atan2(Math.sin(targetA - ang), Math.cos(targetA - ang));
          ang += diffA * Math.min(1, dt * 6.5);
        }

        const spd = (rollT > 0 ? 430 : 320) * g.moveMult;
        px = Math.max(40, Math.min(MW - 40, px + Math.cos(ang) * spd * dt));
        py = Math.max(40, Math.min(MH - 40, py + Math.sin(ang) * spd * dt));

        camX += (Math.max(0, Math.min(MW - g.W, px - g.W / 2)) - camX) * Math.min(1, dt * 8);
        camY += (Math.max(0, Math.min(MH - g.H, py - g.H / 2)) - camY) * Math.min(1, dt * 8);

        // Auto Vulcan Nose Cannon
        if (gunCd <= 0) {
          gunCd = 0.16;
          bullets.push({ x: px + Math.cos(ang) * 26, y: py + Math.sin(ang) * 26, vx: Math.cos(ang) * 860, vy: Math.sin(ang) * 860, life: 1.0 });
        }

        // Fly through Sky Rings for instant Boost & Points!
        rings.forEach(rg => {
          if (Math.hypot(px - rg.x, py - rg.y) < 42) {
            const pts = Math.round(35 * g.goldMult);
            score += pts; A.perfect();
            wp.burst(rg.x, rg.y, '#facc15', 16, 200);
            wp.text(rg.x, rg.y - 24, `SKY RING +${pts}!`, '#facc15', 18);
            rg.x = 180 + Math.random() * (MW - 360);
            rg.y = 180 + Math.random() * (MH - 360);
          }
        });

        // Move Sky-Cat Blimp Boss
        blimp.x += Math.cos(timeLeft * 0.4) * 65 * dt;
        blimp.y += Math.sin(timeLeft * 0.55) * 45 * dt;
        blimp.shootT -= dt;
        if (blimp.shootT <= 0 && Math.hypot(px - blimp.x, py - blimp.y) < 580) {
          blimp.shootT = 1.6 / diff;
          const a = Math.atan2(py - blimp.y, px - blimp.x);
          [-0.22, 0, 0.22].forEach(o => eShots.push({ x: blimp.x, y: blimp.y, vx: Math.cos(a + o) * 320 * diff, vy: Math.sin(a + o) * 320 * diff }));
        }

        // Bandits AI
        bandits.forEach(bd => {
          const targetA = Math.atan2(py - bd.y, px - bd.x);
          const diffA = Math.atan2(Math.sin(targetA - bd.ang), Math.cos(targetA - bd.ang));
          bd.ang += Math.max(-2.2 * dt, Math.min(2.2 * dt, diffA));
          bd.x = Math.max(50, Math.min(MW - 50, bd.x + Math.cos(bd.ang) * 185 * diff * dt));
          bd.y = Math.max(50, Math.min(MH - 50, bd.y + Math.sin(bd.ang) * 185 * diff * dt));
          bd.shootT -= dt;
          if (bd.shootT <= 0 && Math.hypot(px - bd.x, py - bd.y) < 460) {
            bd.shootT = 2.0 / diff;
            eShots.push({ x: bd.x, y: bd.y, vx: Math.cos(bd.ang) * 350, vy: Math.sin(bd.ang) * 350 });
          }
        });

        // Homing Missiles!
        for (let mi = missiles.length - 1; mi >= 0; mi--) {
          const m = missiles[mi];
          m.life -= dt;
          if (m.life <= 0) { missiles.splice(mi, 1); continue; }
          let tgt = blimp, bestD = Math.hypot(blimp.x - m.x, blimp.y - m.y);
          bandits.forEach(b => { const d = Math.hypot(b.x - m.x, b.y - m.y); if (d < bestD) { bestD = d; tgt = b; } });
          const desired = Math.atan2(tgt.y - m.y, tgt.x - m.x);
          const curA = Math.atan2(m.vy, m.vx);
          const da = Math.atan2(Math.sin(desired - curA), Math.cos(desired - curA));
          const na = curA + Math.max(-6 * dt, Math.min(6 * dt, da));
          m.vx = Math.cos(na) * 580; m.vy = Math.sin(na) * 580;
          m.x += m.vx * dt; m.y += m.vy * dt;

          if (Math.hypot(m.x - blimp.x, m.y - blimp.y) < 68) {
            missiles.splice(mi, 1); blimp.hp -= 3; score += 25; A.boom(); g.shake(0.15);
            wp.burst(m.x, m.y, '#f97316', 16, 200);
            if (blimp.hp <= 0) {
              blimpKOs++; const pts = Math.round(160 * g.goldMult * diff);
              score += pts; A.crown(); g.shake(0.38); g.hitstop(0.06);
              wp.burst(blimp.x, blimp.y, '#facc15', 38, 320);
              wp.text(blimp.x, blimp.y - 30, `BLIMP DOWN +${pts}!!`, '#facc15', 24);
              blimp.hp = blimp.maxHp; blimp.x = 300 + Math.random() * (MW - 600); blimp.y = 220 + Math.random() * (MH - 440);
            }
            continue;
          }
          for (let bi = bandits.length - 1; bi >= 0; bi--) {
            if (Math.hypot(m.x - bandits[bi].x, m.y - bandits[bi].y) < 30) {
              const dead = bandits.splice(bi, 1)[0]; missiles.splice(mi, 1);
              acesDown++; const pts = Math.round(80 * g.goldMult * diff);
              score += pts; A.boom(); g.shake(0.2);
              wp.burst(dead.x, dead.y, '#facc15', 24, 240);
              wp.text(dead.x, dead.y - 24, `FOX TWO KO +${pts}!`, '#facc15', 20);
              spawnBandit(acesDown);
              break;
            }
          }
        }

        // Vulcan Bullets
        for (let bi = bullets.length - 1; bi >= 0; bi--) {
          const b = bullets[bi];
          b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
          if (b.life <= 0) { bullets.splice(bi, 1); continue; }
          if (Math.hypot(b.x - blimp.x, b.y - blimp.y) < 62) {
            bullets.splice(bi, 1); blimp.hp--; score += 6; A.pop(1);
            if (blimp.hp <= 0) {
              blimpKOs++; const pts = Math.round(160 * g.goldMult * diff);
              score += pts; A.crown(); g.shake(0.38);
              wp.text(blimp.x, blimp.y - 30, `BLIMP DOWN +${pts}!!`, '#facc15', 24);
              blimp.hp = blimp.maxHp; blimp.x = 300 + Math.random() * (MW - 600);
            }
            continue;
          }
          for (let ai = bandits.length - 1; ai >= 0; ai--) {
            if (Math.hypot(b.x - bandits[ai].x, b.y - bandits[ai].y) < 26) {
              bullets.splice(bi, 1); bandits[ai].hp--; A.pop(2);
              if (bandits[ai].hp <= 0) {
                const dead = bandits.splice(ai, 1)[0]; acesDown++;
                const pts = Math.round(65 * g.goldMult * diff);
                score += pts; A.ko();
                wp.burst(dead.x, dead.y, '#fb923c', 20, 220);
                wp.text(dead.x, dead.y - 20, `ACE DOWN +${pts}!`, '#facc15', 18);
                spawnBandit(acesDown);
              }
              break;
            }
          }
        }

        // Enemy Shots
        for (let ei = eShots.length - 1; ei >= 0; ei--) {
          const es = eShots[ei];
          es.x += es.vx * dt; es.y += es.vy * dt;
          if (es.x < 0 || es.x > MW || es.y < 0 || es.y > MH) { eShots.splice(ei, 1); continue; }
          if (rollT <= 0 && hurtCd <= 0 && Math.hypot(es.x - px, es.y - py) < 22) {
            eShots.splice(ei, 1); hurtCd = 0.9; g.shake(0.2);
            if (!g.tryShield(g.W / 2, g.H / 2)) {
              const pen = Math.round(16 * g.dmgMult); score = Math.max(0, score - pen); A.zap();
              wp.text(px, py - 24, `HIT -${pen}`, '#ef4444', 17);
            }
          }
        }

        wp.update(dt);
        // Floating Sky-Island Fortress Radar Dishes (+75 RADAR KO!)
        islands.forEach(isl => {
          if (isl.respawnT > 0) { isl.respawnT -= dt; if (isl.respawnT <= 0) isl.hp = isl.maxHp; return; }
          const hitList = [bullets, missiles];
          hitList.forEach(arr => {
            for (let i = arr.length - 1; i >= 0; i--) {
              if (Math.hypot(arr[i].x - isl.x, arr[i].y - isl.y) < 42) {
                arr.splice(i, 1); isl.hp -= (arr === missiles ? 2 : 1);
                wp.burst(isl.x, isl.y, '#38bdf8', 10, 180); A.bumper();
                if (isl.hp <= 0) {
                  isl.respawnT = 7.5;
                  const pts = Math.round(75 * g.goldMult); score += pts;
                  A.boom(); g.shake(0.24);
                  wp.ring(isl.x, isl.y, '#facc15', 110, 0.45);
                  wp.text(isl.x, isl.y - 36, `🏝️ RADAR FORTRESS +${pts}!!`, '#facc15', 19);
                  break;
                }
              }
            }
          });
        });
        if (timeLeft <= 0) g.finishGame(score, `${acesDown} ace jets · ${blimpKOs} blimps`);
      },
      draw(now) {
        const ctx = g.ctx;
        const sky = ctx.createLinearGradient(0, 0, 0, g.H);
        sky.addColorStop(0, '#0369a1'); sky.addColorStop(1, '#38bdf8');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, g.W, g.H);

        ctx.save();
        ctx.translate(-camX, -camY);

        // Sky Boundary & Clouds
        ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, MW - 8, MH - 8);
        clouds.forEach(c => {
          ctx.fillStyle = 'rgba(255,255,255,0.28)';
          ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.arc(c.x + c.r * 0.7, c.y + 8, c.r * 0.72, 0, Math.PI * 2); ctx.fill();
        });

        window.HH.DECOR?.drawWorld(ctx, 'dogfight', MW, MH, now / 1000);
        // Floating Sky-Island Fortresses with Spinning Anti-Air Radar Dishes!
        islands.forEach(isl => {
          ctx.fillStyle = '#15803d'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.ellipse(isl.x, isl.y, isl.r, isl.r * 0.65, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (isl.respawnT <= 0) {
            ctx.save(); ctx.translate(isl.x, isl.y - 6); ctx.rotate(now / 320);
            ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(0, 0, 22, -1.1, 1.1); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.restore();
            ctx.fillStyle = '#18181b'; ctx.fillRect(isl.x - 26, isl.y - 44, 52, 6);
            ctx.fillStyle = '#facc15'; ctx.fillRect(isl.x - 26, isl.y - 44, 52 * (isl.hp / isl.maxHp), 6);
          }
        });

        // Sky Rings
        rings.forEach(rg => {
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(rg.x, rg.y, 28, 0, Math.PI * 2); ctx.stroke();
        });

        // Giant Sky-Cat Blimp Dreadnought!
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(blimp.x, blimp.y, 82, 42, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(blimp.x - 32, blimp.y - 6, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#18181b'; ctx.fillRect(blimp.x - 45, blimp.y - 56, 90, 8);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(blimp.x - 45, blimp.y - 56, 90 * (blimp.hp / blimp.maxHp), 8);

        function drawJet(x, y, a, col, rolling) {
          ctx.save(); ctx.translate(x, y); ctx.rotate(a);
          if (rolling) ctx.scale(1, Math.cos(now / 35));
          ctx.fillStyle = '#f97316';
          ctx.beginPath(); ctx.moveTo(-22, -5); ctx.lineTo(-36 - Math.random() * 10, 0); ctx.lineTo(-22, 5); ctx.closePath(); ctx.fill();
          ctx.fillStyle = col; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(28, 0); ctx.lineTo(-16, -22); ctx.lineTo(-8, 0); ctx.lineTo(-16, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#e0f2fe'; ctx.beginPath(); ctx.ellipse(6, 0, 9, 4.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        bandits.forEach(bd => drawJet(bd.x, bd.y, bd.ang, bd.col, false));
        drawJet(px, py, ang, g.color, rollT > 0);
        G.drawFighter(ctx, px, py - 24, g.player, g.playerIdx, { scale: 0.55, nameTag: 'ACE' });

        bullets.forEach(b => { ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(b.x, b.y, 4, 0, Math.PI * 2); ctx.fill(); });
        missiles.forEach(m => {
          ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(m.x, m.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
        eShots.forEach(es => { ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(es.x, es.y, 6, 0, Math.PI * 2); ctx.fill(); });

        wp.draw(ctx);
        ctx.restore();

        drawMinimap(ctx, g.W, g.H, MW, MH, px, py, g.color, [
          { x: blimp.x, y: blimp.y, col: '#facc15', r: 5 },
          ...bandits.map(b => ({ x: b.x, y: b.y, col: '#ef4444', r: 3 }))
        ]);

        g.drawHud(score, timeLeft, DURATION, `ACES: ${acesDown} · BLIMPS: ${blimpKOs}`);
      }
    };
  }

  return {
    createHamsterTankRoyale,
    createZombieCheeseSurvival,
    createMonsterTruckDerby,
    createSkyJetDogfight
  };
})();
