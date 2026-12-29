// 4 Brand-New Complex, Super-Juicy 900x520 Arcade Mini-Games:
// 7. Pirate Ship Cannon Clash (Naval Battles + Broadside + Giant Kraken Boss)
// 8. Gladiator Sword Arena (360° Plasma Blade + Projectile Parry + Whirlwind Fury Spin)
// 9. Jetpack Asteroid Blitz (Zero-G Space Thrusters + Splitting Meteors + Space-Cat Cruiser)
// 10. Lava Dungeon Pinball Boss (Real Twin Flippers + 3-Ball Multiball + Dragon-Cat Boss)
window.HH = window.HH || {};

window.HH.MINIGAMES_EXTRA = (() => {
  // ===========================================================================
  // GAME 7: PIRATE SHIP CANNON CLASH (26s Naval Cannon Action + Kraken Boss!)
  // ===========================================================================
  function createPirateCannonClash(g) {
    const DURATION = 26.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    let timeLeft = DURATION, score = 0, sinks = 0, combo = 0, comboT = 0;
    let shipX = 220, shipVx = 0, fireCd = 0, broadCharge = 45, invuln = 0;

    const myShots = [];
    const enemyShots = [];
    const targets = []; // { kind:'ship'|'barrel'|'keg'|'tentacle', x, y, vx, hp, maxHp, r, shootT, rivalIdx }
    let spawnT = 0.5;
    let krakenActive = false;
    const seaForts = [
      { x: 205, y: 185, hp: 3, maxHp: 3, respawnT: 0 },
      { x: 695, y: 185, hp: 3, maxHp: 3, respawnT: 0 }
    ];
    const whirlpools = [{ x: 350, y: 290 }, { x: 560, y: 290 }];

    g.btnHost.innerHTML = `
      <button id="pr-fire" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#f05228] text-white font-black cursor-pointer">💥 CANNON (Spc)</button>
      <button id="pr-broad" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#e8a80c] text-[#18181b] font-black cursor-pointer">🏴‍☠️ BROADSIDE (E)</button>
    `;
    const fireBtn = document.getElementById('pr-fire');
    const broadBtn = document.getElementById('pr-broad');

    function getAimAngle() {
      const sy = 376;
      if (g.pointer.active) {
        return Math.atan2(Math.min(350, g.pointer.y) - sy, g.pointer.x - shipX);
      }
      // Smart auto-aim toward closest target if using keyboard only!
      let best = null, bestD = 9999;
      targets.forEach(t => {
        const d = Math.hypot(t.x - shipX, t.y - sy);
        if (d < bestD) { bestD = d; best = t; }
      });
      if (best) return Math.atan2(best.y - sy, best.x - shipX);
      return -0.55;
    }

    function fireCannon() {
      if (fireCd > 0) return;
      fireCd = 0.28 * g.cdMult;
      const ang = getAimAngle();
      myShots.push({ x: shipX + Math.cos(ang) * 32, y: 374 + Math.sin(ang) * 24, vx: Math.cos(ang) * 650, vy: Math.sin(ang) * 650, r: 9 });
      A.cannon();
      g.shake(0.08);
      g.particles.burst(shipX + Math.cos(ang) * 34, 374 + Math.sin(ang) * 24, '#facc15', 8, 160);
    }

    function fireBroadside() {
      if (broadCharge < 100) return;
      broadCharge = 0;
      const base = getAimAngle();
      for (let i = -2; i <= 2; i++) {
        const ang = base + i * 0.16;
        myShots.push({ x: shipX, y: 370, vx: Math.cos(ang) * 700, vy: Math.sin(ang) * 700, r: 12, super: true });
      }
      A.boom(); g.shake(0.32); g.hitstop(0.05);
      g.particles.ring(shipX, 370, '#f97316', 110, 0.45);
      g.particles.text(shipX, 315, '5× BROADSIDE BARRAGE!!', '#facc15', 21);
    }

    fireBtn.addEventListener('pointerdown', e => { e.preventDefault(); fireCannon(); });
    broadBtn.addEventListener('pointerdown', e => { e.preventDefault(); fireBroadside(); });

    function spawnEnemy() {
      const r = Math.random();
      if (r < 0.48) {
        // Rival Pirate Ship!
        const fromRight = Math.random() < 0.72;
        const rv = g.rivals.length ? g.rivals[Math.floor(Math.random() * g.rivals.length)] : null;
        targets.push({
          kind: 'ship', x: fromRight ? g.W + 50 : -50, y: 155 + Math.random() * 115,
          vx: (fromRight ? -1 : 1) * (88 + Math.random() * 52),
          hp: 2, maxHp: 2, r: 34, shootT: 1.3 + Math.random() * 1.1, rival: rv
        });
      } else if (r < 0.78) {
        // Floating Treasure Barrel!
        targets.push({
          kind: 'barrel', x: 160 + Math.random() * (g.W - 220), y: 125 + Math.random() * 160,
          vx: (Math.random() - 0.5) * 45, hp: 1, maxHp: 1, r: 22, shootT: 99
        });
      } else {
        // Red Powder Keg (explodes nearby enemies!)
        targets.push({
          kind: 'keg', x: 180 + Math.random() * (g.W - 240), y: 150 + Math.random() * 130,
          vx: (Math.random() - 0.5) * 35, hp: 1, maxHp: 1, r: 23, shootT: 99
        });
      }
    }

    // Spawn initial targets right away
    spawnEnemy(); spawnEnemy(); spawnEnemy();

    return {
      update(dt) {
        timeLeft -= dt;
        if (fireCd > 0) fireCd -= dt;
        if (invuln > 0) invuln -= dt;
        if (comboT > 0) { comboT -= dt; if (comboT <= 0) combo = 0; }
        broadCharge = Math.min(100, broadCharge + dt * 7);

        broadBtn.style.opacity = broadCharge >= 100 ? '1' : '0.45';
        broadBtn.textContent = broadCharge >= 100 ? '🔥 BROADSIDE READY! (E)' : `🏴‍☠️ ${Math.floor(broadCharge)}%`;

        // Ship sailing controls
        let dir = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) dir -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) dir += 1;
        shipVx = dir !== 0 ? dir * 380 * g.moveMult : shipVx * Math.pow(0.01, dt);
        shipX = Math.max(70, Math.min(g.W - 70, shipX + shipVx * dt));

        if (g.keys.Space || g.pointer.down) fireCannon();
        if (g.keys.KeyE || g.keys.ShiftLeft || g.keys.ShiftRight) fireBroadside();

        // Kraken Boss Tentacle Wave at 14s remaining!
        if (krakenActive && timeLeft < 9.5 && !targets.some(t => t.kind === 'ghost')) {
          targets.push({ kind: 'ghost', x: g.W + 50, y: 125, vx: -115, hp: 5, maxHp: 5, r: 40, shootT: 1.6 });
          A.alert(); g.particles.text(g.W / 2, 125, '👻 GOLDEN GHOST GALLEON SPOTTED!!', '#facc15', 22, 1.2);
        }
        if (!krakenActive && timeLeft < 14.5) {
          krakenActive = true;
          A.alert(); g.shake(0.35);
          g.particles.text(g.W / 2, 160, '🐙 GIANT SEA-CAT KRAKEN RISES!!', '#c084fc', 24, 1.4);
          [260, 460, 660].forEach(kx => {
            targets.push({ kind: 'tentacle', x: kx, y: 215, vx: 0, hp: 4, maxHp: 4, r: 36, shootT: 1.5 + Math.random() });
          });
        }

        spawnT -= dt;
        if (spawnT <= 0 && targets.length < 7) {
          spawnEnemy();
          spawnT = 1.45;
        }

        // Update player cannonballs
        for (let i = myShots.length - 1; i >= 0; i--) {
          const s = myShots[i];
          s.x += s.vx * dt; s.y += s.vy * dt;
          s.vy += 170 * dt; // fun subtle cannonball arc!
          if (s.x < -30 || s.x > g.W + 30 || s.y < -30 || s.y > g.H + 30) { myShots.splice(i, 1); continue; }

          // Can shoot down incoming enemy cannonballs!
          for (let ei = enemyShots.length - 1; ei >= 0; ei--) {
            if (Math.hypot(s.x - enemyShots[ei].x, s.y - enemyShots[ei].y) < 22) {
              enemyShots.splice(ei, 1);
              score += 15; A.parry();
              g.particles.burst(s.x, s.y, '#38bdf8', 10, 180);
              g.particles.text(s.x, s.y - 16, 'INTERCEPT +15!', '#38bdf8', 14);
            }
          }

          // Hit targets
          let hit = false;
          for (let ti = targets.length - 1; ti >= 0; ti--) {
            const t = targets[ti];
            if (Math.hypot(s.x - t.x, s.y - t.y) < t.r + s.r) {
              t.hp -= s.super ? 2 : 1;
              hit = true;
              A.pop(combo);
              g.particles.burst(s.x, s.y, '#fb923c', 12, 190);
              if (t.hp <= 0) {
                targets.splice(ti, 1);
                combo++; comboT = 3.2;
                const mult = Math.min(3, 1 + Math.floor(combo / 3) * 0.5);
                if (t.kind === 'keg') {
                  A.boom(); g.shake(0.35); g.hitstop(0.05);
                  g.particles.ring(t.x, t.y, '#ef4444', 155, 0.45);
                  g.particles.burst(t.x, t.y, '#f97316', 28, 280);
                  let chain = 0;
                  for (let k = targets.length - 1; k >= 0; k--) {
                    if (Math.hypot(targets[k].x - t.x, targets[k].y - t.y) < 165) {
                      targets.splice(k, 1); chain++; sinks++;
                    }
                  }
                  const pts = Math.round((50 + chain * 45) * g.goldMult);
                  score += pts; broadCharge = Math.min(100, broadCharge + 30);
                  g.particles.text(t.x, t.y - 24, `KEG BLAST +${pts}!`, '#fb923c', 22);
                } else {
                  sinks++;
                  const base = t.kind === 'ghost' ? 125 : t.kind === 'tentacle' ? 85 : t.kind === 'ship' ? 50 : 30;
                  const pts = Math.round(base * mult * (t.kind === 'barrel' ? g.goldMult : 1));
                  score += pts;
                  broadCharge = Math.min(100, broadCharge + (t.kind === 'barrel' ? 28 : 20));
                  A.ko(); g.shake(t.kind === 'tentacle' ? 0.25 : 0.14);
                  g.particles.burst(t.x, t.y, t.kind === 'tentacle' ? '#c084fc' : '#facc15', 22, 230);
                  g.particles.text(t.x, t.y - 20, `${t.kind === 'tentacle' ? 'KRAKEN' : t.kind === 'ship' ? 'SUNK' : 'LOOT'} +${pts}${combo >= 3 ? ` ×${mult.toFixed(1)}` : ''}!`, '#facc15', 18);
                }
              }
              break;
            }
          }
          if (hit && !s.super) myShots.splice(i, 1);
        }

        // Update targets & enemy cannonballs
        for (let ti = targets.length - 1; ti >= 0; ti--) {
          const t = targets[ti];
          t.x += t.vx * dt;
          if (t.kind === 'barrel' || t.kind === 'keg') {
            if (t.x < 70 || t.x > g.W - 70) t.vx *= -1;
          } else if (t.kind === 'ship' && (t.x < -90 || t.x > g.W + 90)) {
            targets.splice(ti, 1); continue;
          }
          if (t.kind === 'ship' || t.kind === 'tentacle') {
            t.shootT -= dt;
            if (t.shootT <= 0) {
              t.shootT = t.kind === 'tentacle' ? 2.1 : 2.3;
              const ang = Math.atan2(380 - t.y, shipX - t.x);
              enemyShots.push({ x: t.x, y: t.y, vx: Math.cos(ang) * 230, vy: Math.sin(ang) * 230 });
            }
          }
        }

        for (let ei = enemyShots.length - 1; ei >= 0; ei--) {
          const es = enemyShots[ei];
          es.x += es.vx * dt; es.y += es.vy * dt;
          if (es.y > g.H + 20 || es.x < -20 || es.x > g.W + 20) { enemyShots.splice(ei, 1); continue; }
          if (invuln <= 0 && Math.hypot(es.x - shipX, es.y - 385) < 42) {
            enemyShots.splice(ei, 1);
            invuln = 1.0; g.shake(0.24);
            if (!g.tryShield(shipX, 380)) {
              const pen = Math.round(18 * g.dmgMult);
              score = Math.max(0, score - pen); combo = 0; A.crash();
              g.particles.burst(shipX, 380, '#ef4444', 18, 200);
              g.particles.text(shipX, 335, `HIT! -${pen}`, '#ef4444', 18);
            }
          }
        }

        // Interactive Sea-Fort Powder-Keg Towers!
        seaForts.forEach(ft => {
          if (ft.respawnT > 0) {
            ft.respawnT -= dt;
            if (ft.respawnT <= 0) ft.hp = ft.maxHp;
            return;
          }
          for (let i = myShots.length - 1; i >= 0; i--) {
            const s = myShots[i];
            if (Math.hypot(s.x - ft.x, s.y - ft.y) < 36) {
              myShots.splice(i, 1); ft.hp--;
              A.bumper(); g.particles.burst(ft.x, ft.y, '#f97316', 10, 170);
              if (ft.hp <= 0) {
                ft.respawnT = 6.5; sinks++;
                const pts = Math.round(90 * g.goldMult); score += pts;
                A.boom(); g.shake(0.28); g.hitstop(0.04);
                g.particles.burst(ft.x, ft.y, '#facc15', 28, 300);
                g.particles.ring(ft.x, ft.y, '#ef4444', 120, 0.45);
                g.particles.text(ft.x, ft.y - 34, `🏰 FORT KABOOM +${pts}!!`, '#facc15', 20);
              }
              break;
            }
          }
        });
        if (timeLeft <= 0) g.finishGame(score, `${sinks} ships & targets sunk`);
      },
      draw(now) {
        const ctx = g.ctx;
        const t = now / 1000;
        const sky = ctx.createLinearGradient(0, 0, 0, g.H);
        sky.addColorStop(0, '#0a162b'); sky.addColorStop(0.45, '#173459'); sky.addColorStop(1, '#082f49');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, g.W, g.H);

        // Glowing Pirate Moon
        ctx.fillStyle = 'rgba(254,240,138,0.88)';
        ctx.beginPath(); ctx.arc(110, 105, 28, 0, Math.PI * 2); ctx.fill();

        // Background Ocean Waves
        for (let w = 0; w < 3; w++) {
          ctx.fillStyle = w === 0 ? 'rgba(3,105,161,0.55)' : w === 1 ? 'rgba(2,132,199,0.55)' : 'rgba(12,74,110,0.85)';
          ctx.beginPath(); ctx.moveTo(0, g.H);
          for (let x = 0; x <= g.W; x += 36) {
            ctx.lineTo(x, 220 + w * 95 + Math.sin(x * 0.018 + t * (2.5 + w)) * 10);
          }
          ctx.lineTo(g.W, g.H); ctx.closePath(); ctx.fill();
        }

        window.HH.DECOR?.draw(ctx, 'pirate', g.W, g.H, t);
        // Swirling Ocean Whirlpools + Floating Sea-Fort Cannon Towers!
        whirlpools.forEach(wp => {
          ctx.save(); ctx.translate(wp.x, wp.y); ctx.rotate(t * 3.5);
          ctx.strokeStyle = 'rgba(125,211,252,0.55)'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.ellipse(0, 0, 32, 12, 0, 0, Math.PI * 1.6); ctx.stroke();
          ctx.beginPath(); ctx.ellipse(0, 0, 18, 7, 0, Math.PI * 0.5, Math.PI * 2); ctx.stroke();
          ctx.restore();
        });
        seaForts.forEach(ft => {
          if (ft.respawnT > 0) return;
          const bob = Math.sin(t * 3 + ft.x) * 4;
          const fy = ft.y + bob;
          ctx.fillStyle = '#475569'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
          G.roundRect(ctx, ft.x - 28, fy - 24, 56, 48, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2;
          G.roundRect(ctx, ft.x - 14, fy - 36, 28, 18, 4); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fde047'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
          ctx.fillText('KEG', ft.x, fy - 24);
          ctx.fillStyle = '#18181b'; ctx.fillRect(ft.x - 22, fy + 28, 44, 6);
          ctx.fillStyle = '#f97316'; ctx.fillRect(ft.x - 22, fy + 28, 44 * (ft.hp / ft.maxHp), 6);
        });

        // Draw Targets (Ships, Barrels, Kegs, Kraken Tentacles)
        targets.forEach(tg => {
          const bob = Math.sin(t * 4 + tg.x * 0.03) * 6;
          const ty = tg.y + bob;
          if (tg.kind === 'tentacle') {
            ctx.strokeStyle = '#9333ea'; ctx.lineWidth = 24; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(tg.x, ty + 60);
            ctx.quadraticCurveTo(tg.x + Math.sin(t * 5 + tg.x) * 26, ty + 10, tg.x - Math.cos(t * 4) * 18, ty - 42);
            ctx.stroke();
            ctx.fillStyle = '#f0abfc';
            ctx.beginPath(); ctx.arc(tg.x, ty - 28, 9, 0, Math.PI * 2); ctx.fill();
            // HP Bar
            ctx.fillStyle = '#18181b'; ctx.fillRect(tg.x - 24, ty - 60, 48, 7);
            ctx.fillStyle = '#c084fc'; ctx.fillRect(tg.x - 24, ty - 60, 48 * (tg.hp / tg.maxHp), 7);
          } else if (tg.kind === 'ghost') {
            ctx.fillStyle = 'rgba(250,204,21,0.85)'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(tg.x - 44, ty); ctx.lineTo(tg.x + 44, ty); ctx.lineTo(tg.x + 30, ty + 24); ctx.lineTo(tg.x - 30, ty + 24); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.moveTo(tg.x, ty - 44); ctx.lineTo(tg.x + 34, ty - 20); ctx.lineTo(tg.x, ty - 6); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#18181b'; ctx.fillRect(tg.x - 24, ty - 54, 48, 6); ctx.fillStyle = '#facc15'; ctx.fillRect(tg.x - 24, ty - 54, 48 * (tg.hp / tg.maxHp), 6);
          } else if (tg.kind === 'ship') {
            ctx.fillStyle = '#7c2d12'; ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(tg.x - 36, ty); ctx.lineTo(tg.x + 36, ty); ctx.lineTo(tg.x + 24, ty + 20); ctx.lineTo(tg.x - 24, ty + 20); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#e2e8f0'; ctx.fillRect(tg.x - 2, ty - 38, 4, 38);
            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.moveTo(tg.x + 2, ty - 36); ctx.lineTo(tg.x + 28, ty - 22); ctx.lineTo(tg.x + 2, ty - 10); ctx.closePath(); ctx.fill();
            if (tg.rival) G.drawFighter(ctx, tg.x - 10, ty - 10, tg.rival.player, tg.rival.idx, { scale: 0.58 });
            ctx.fillStyle = '#18181b'; ctx.fillRect(tg.x - 20, ty - 48, 40, 5);
            ctx.fillStyle = '#ef4444'; ctx.fillRect(tg.x - 20, ty - 48, 40 * (tg.hp / tg.maxHp), 5);
          } else if (tg.kind === 'barrel') {
            ctx.fillStyle = '#ca8a04'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 3;
            G.roundRect(ctx, tg.x - 16, ty - 18, 32, 36, 7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#18181b'; ctx.font = '900 13px monospace'; ctx.textAlign = 'center'; ctx.fillText('💰', tg.x, ty + 5);
          } else if (tg.kind === 'keg') {
            ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3;
            G.roundRect(ctx, tg.x - 16, ty - 18, 32, 36, 7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fef08a'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center'; ctx.fillText('TNT', tg.x, ty + 4);
          }
        });

        // Aim Reticle & Cannon Line
        const aim = getAimAngle();
        ctx.strokeStyle = 'rgba(250,204,21,0.35)'; ctx.lineWidth = 2; ctx.setLineDash([8, 8]);
        ctx.beginPath(); ctx.moveTo(shipX, 376); ctx.lineTo(shipX + Math.cos(aim) * 140, 376 + Math.sin(aim) * 140); ctx.stroke(); ctx.setLineDash([]);

        // Player Pirate Galleon!
        const sbob = Math.sin(t * 4.5) * 5;
        const py = 398 + sbob;
        ctx.fillStyle = '#92400e'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(shipX - 58, py - 10); ctx.lineTo(shipX + 58, py - 10); ctx.lineTo(shipX + 42, py + 24); ctx.lineTo(shipX - 42, py + 24); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Deck Cannon Barrel
        ctx.save(); ctx.translate(shipX, py - 22); ctx.rotate(aim);
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2;
        G.roundRect(ctx, -6, -8, 34, 16, 5); ctx.fill(); ctx.stroke();
        ctx.restore();
        G.drawFighter(ctx, shipX - 24, py - 22, g.player, g.playerIdx, {
          scale: 0.9, facing: Math.cos(aim) >= 0 ? 1 : -1, expression: invuln > 0 ? 'dizzy' : 'excited',
          shieldCount: g.getShields(), nameTag: 'CAPTAIN'
        });

        // Cannonballs
        myShots.forEach(s => {
          ctx.fillStyle = s.super ? '#f97316' : '#facc15'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
        enemyShots.forEach(es => {
          ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#fecaca'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(es.x, es.y, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });

        g.drawHud(score, timeLeft, DURATION, combo >= 2 ? `🔥 ${combo}× COMBO · BROADSIDE ${Math.floor(broadCharge)}%` : `BROADSIDE ${Math.floor(broadCharge)}%`);
      }
    };
  }

  // ===========================================================================
  // GAME 8: GLADIATOR SWORD ARENA (26s 360° Blade + Parry + Whirlwind Fury!)
  // ===========================================================================
  function createGladiatorSwordArena(g) {
    const DURATION = 26.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    let timeLeft = DURATION, score = 0, kos = 0, parries = 0, combo = 0, comboT = 0;
    let px = g.W / 2, py = g.H / 2 + 20, aimAng = 0, facing = 1;
    let slashT = 0, slashCd = 0, fury = 35, spinT = 0, hurtCd = 0, bladeBuffT = 0;
    let rune = { x: g.W * 0.72, y: g.H * 0.52, active: true, cd: 0 };

    const enemies = []; // { kind:'rat'|'mage'|'knight', x, y, hp, maxHp, r, spd, shootT, hitCd, rival }
    const colPillars = [
      { x: 265, y: 195, r: 22 }, { x: 635, y: 195, r: 22 },
      { x: 265, y: 365, r: 22 }, { x: 635, y: 365, r: 22 }
    ];
    let spikeTimer = 3.0, spikesUp = 0;
    const bolts = [];   // { x, y, vx, vy, friendly }
    let spawnT = 0.4;

    g.btnHost.innerHTML = `
      <button id="gl-slash" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">⚔️ SLASH / PARRY (Spc)</button>
      <button id="gl-fury" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#facc15] text-[#18181b] font-black cursor-pointer">🌪️ FURY SPIN (E)</button>
    `;
    const slashBtn = document.getElementById('gl-slash');
    const furyBtn = document.getElementById('gl-fury');

    function doSlash() {
      if (slashCd > 0 || spinT > 0) return;
      slashT = 0.22; slashCd = 0.32 * g.cdMult;
      A.sword();
      // Instant parry check against enemy bolts!
      bolts.forEach(b => {
        if (!b.friendly && Math.hypot(b.x - px, b.y - py) < 92) {
          b.friendly = true;
          const sp = Math.hypot(b.vx, b.vy) * 1.9;
          b.vx = Math.cos(aimAng) * sp; b.vy = Math.sin(aimAng) * sp;
          parries++; score += 45; fury = Math.min(100, fury + 28);
          A.parry(); g.hitstop(0.06); g.shake(0.2);
          g.particles.ring(b.x, b.y, '#38bdf8', 75, 0.35);
          g.particles.text(b.x, b.y - 24, '⚡ PARRY +45!!', '#38bdf8', 20);
        }
      });
    }

    function doFury() {
      if (fury < 100 || spinT > 0) return;
      fury = 0; spinT = 2.4;
      A.star(); g.shake(0.25);
      g.particles.ring(px, py, '#facc15', 110, 0.45);
      g.particles.text(px, py - 34, '🌪️ WHIRLWIND FURY!!', '#facc15', 22);
    }

    slashBtn.addEventListener('pointerdown', e => { e.preventDefault(); doSlash(); });
    furyBtn.addEventListener('pointerdown', e => { e.preventDefault(); doFury(); });

    function spawnEnemy() {
      const side = Math.floor(Math.random() * 4);
      let x = side === 0 ? 40 : side === 1 ? g.W - 40 : 120 + Math.random() * (g.W - 240);
      let y = side === 2 ? 85 : side === 3 ? g.H - 40 : 120 + Math.random() * (g.H - 200);
      const r = Math.random();
      if (r < 0.52) {
        enemies.push({ kind: 'rat', x, y, hp: 1, maxHp: 1, r: 19, spd: 135, shootT: 99, hitCd: 0 });
      } else if (r < 0.80) {
        enemies.push({ kind: 'mage', x, y, hp: 2, maxHp: 2, r: 22, spd: 80, shootT: 1.5, hitCd: 0 });
      } else {
        const rv = g.rivals.length ? g.rivals[Math.floor(Math.random() * g.rivals.length)] : null;
        enemies.push({ kind: 'knight', x, y, hp: 3, maxHp: 3, r: 26, spd: 102, shootT: 99, hitCd: 0, rival: rv });
      }
    }
    spawnEnemy(); spawnEnemy(); spawnEnemy();

    return {
      update(dt) {
        timeLeft -= dt;
        if (slashT > 0) slashT -= dt;
        if (slashCd > 0) slashCd -= dt;
        if (spinT > 0) spinT -= dt;
        if (hurtCd > 0) hurtCd -= dt;
        if (bladeBuffT > 0) bladeBuffT -= dt;
        if (!rune.active) { rune.cd -= dt; if (rune.cd <= 0) { rune.active = true; rune.x = 180 + Math.random() * (g.W - 360); rune.y = 140 + Math.random() * (g.H - 220); } }
        else if (Math.hypot(px - rune.x, py - rune.y) < 34) { rune.active = false; rune.cd = 7.5; bladeBuffT = 5.5; score += 30; A.star(); g.particles.ring(px, py, '#facc15', 100, 0.4); g.particles.text(px, py - 30, '⚡ LIGHTNING BLADE!!', '#facc15', 20); }
        if (comboT > 0) { comboT -= dt; if (comboT <= 0) combo = 0; }

        furyBtn.style.opacity = fury >= 100 ? '1' : '0.45';
        furyBtn.textContent = spinT > 0 ? `🌪️ SPINNING!` : fury >= 100 ? '🔥 FURY READY! (E)' : `🌪️ FURY ${Math.floor(fury)}%`;

        let vx = 0, vy = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) vx -= 1; if (g.keys.KeyD || g.keys.ArrowRight) vx += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) vy -= 1; if (g.keys.KeyS || g.keys.ArrowDown) vy += 1;
        if (vx === 0 && vy === 0 && g.pointer.down) {
          const dx = g.pointer.x - px, dy = g.pointer.y - py, d = Math.hypot(dx, dy);
          if (d > 22) { vx = dx / d; vy = dy / d; }
        }
        const vl = Math.hypot(vx, vy);
        if (vl > 0) {
          const spd = (spinT > 0 ? 345 : 275) * g.moveMult;
          px = Math.max(55, Math.min(g.W - 55, px + (vx / vl) * spd * dt));
          py = Math.max(92, Math.min(g.H - 42, py + (vy / vl) * spd * dt));
          if (Math.abs(vx) > 0.1) facing = vx > 0 ? 1 : -1;
        }

        if (g.pointer.active) aimAng = Math.atan2(g.pointer.y - py, g.pointer.x - px);
        else if (vl > 0) aimAng = Math.atan2(vy, vx);

        if (g.keys.Space || g.pointer.down) doSlash();
        if (g.keys.KeyE || g.keys.ShiftLeft || g.keys.ShiftRight) doFury();

        spawnT -= dt;
        if (spawnT <= 0 && enemies.length < 8) { spawnEnemy(); spawnT = 1.25; }

        // Sword hit & enemy update
        for (let i = enemies.length - 1; i >= 0; i--) {
          const e = enemies[i];
          if (e.hitCd > 0) e.hitCd -= dt;
          const dx = px - e.x, dy = py - e.y, d = Math.hypot(dx, dy) || 1;
          if (e.kind === 'mage' && d < 210) {
            e.x -= (dx / d) * e.spd * 0.5 * dt; e.y -= (dy / d) * e.spd * 0.5 * dt;
          } else {
            e.x += (dx / d) * e.spd * dt; e.y += (dy / d) * e.spd * dt;
          }
          e.x = Math.max(45, Math.min(g.W - 45, e.x));
          e.y = Math.max(85, Math.min(g.H - 40, e.y));

          if (e.kind === 'mage') {
            e.shootT -= dt;
            if (e.shootT <= 0) {
              e.shootT = 2.2;
              bolts.push({ x: e.x, y: e.y, vx: (dx / d) * 245, vy: (dy / d) * 245, friendly: false });
              A.shoot();
            }
          }

          // Check player sword slash or Whirlwind Fury hit!
          const swordRange = spinT > 0 ? 112 : bladeBuffT > 0 ? 132 : 86;
          let hitBySword = false;
          if (e.hitCd <= 0 && d < swordRange + e.r) {
            if (spinT > 0 || g.isStarActive()) {
              hitBySword = true;
            } else if (slashT > 0) {
              const angToE = Math.atan2(e.y - py, e.x - px);
              const diff = Math.abs(Math.atan2(Math.sin(angToE - aimAng), Math.cos(angToE - aimAng)));
              if (diff < 1.25) hitBySword = true;
            }
          }

          if (hitBySword) {
            e.hp -= 1; e.hitCd = 0.24;
            e.x -= (dx / d) * 42; e.y -= (dy / d) * 42;
            A.pop(combo); g.particles.burst(e.x, e.y, '#38bdf8', 10, 180);
            if (e.hp <= 0) {
              enemies.splice(i, 1);
              kos++; combo++; comboT = 3.0;
              fury = Math.min(100, fury + 16);
              const base = e.kind === 'knight' ? 60 : e.kind === 'mage' ? 40 : 25;
              const pts = Math.round(base * (1 + Math.min(1, combo * 0.1)) * (e.kind === 'knight' ? g.goldMult : 1));
              score += pts; A.ko(); g.shake(0.12);
              g.particles.burst(e.x, e.y, '#facc15', 18, 220);
              g.particles.text(e.x, e.y - 18, `+${pts}${combo >= 3 ? ` ×${combo}` : ''}!`, '#facc15', 17);
            }
            continue;
          }

          // Contact damage to player
          if (hurtCd <= 0 && spinT <= 0 && d < e.r + 20) {
            hurtCd = 0.95; g.shake(0.22);
            if (!g.tryShield(px, py)) {
              const pen = Math.round(16 * g.dmgMult);
              score = Math.max(0, score - pen); combo = 0; A.bonk();
              g.particles.burst(px, py, '#ef4444', 16, 180);
              g.particles.text(px, py - 24, `OUCH -${pen}`, '#ef4444', 17);
            }
          }
        }

        // Update energy bolts (friendly parried bolts destroy enemies!)
        for (let bi = bolts.length - 1; bi >= 0; bi--) {
          const b = bolts[bi];
          b.x += b.vx * dt; b.y += b.vy * dt;
          if (b.x < 0 || b.x > g.W || b.y < 0 || b.y > g.H) { bolts.splice(bi, 1); continue; }
          if (b.friendly) {
            for (let ei = enemies.length - 1; ei >= 0; ei--) {
              if (Math.hypot(b.x - enemies[ei].x, b.y - enemies[ei].y) < enemies[ei].r + 14) {
                const killed = enemies.splice(ei, 1)[0];
                kos++; score += 55; A.boom(); g.shake(0.18);
                g.particles.burst(killed.x, killed.y, '#38bdf8', 22, 240);
                g.particles.text(killed.x, killed.y - 20, 'PARRY KO +55!', '#38bdf8', 19);
                bolts.splice(bi, 1);
                break;
              }
            }
          } else if (spinT > 0 && Math.hypot(b.x - px, b.y - py) < 92) {
            b.friendly = true; b.vx *= -1.7; b.vy *= -1.7; parries++; score += 35; A.parry();
          } else if (hurtCd <= 0 && Math.hypot(b.x - px, b.y - py) < 24) {
            bolts.splice(bi, 1); hurtCd = 0.95; g.shake(0.2);
            if (!g.tryShield(px, py)) {
              const pen = Math.round(18 * g.dmgMult);
              score = Math.max(0, score - pen); combo = 0; A.zap();
              g.particles.text(px, py - 24, `ZAP -${pen}`, '#ef4444', 17);
            }
          }
        }

        // Marble Pillars block enemy fireballs + Retractable Center Spike Trap Grate!
        for (let i = bolts.length - 1; i >= 0; i--) {
          if (!bolts[i].friendly && colPillars.some(cp => Math.hypot(bolts[i].x - cp.x, bolts[i].y - cp.y) < cp.r + 6)) {
            g.particles.burst(bolts[i].x, bolts[i].y, '#e2e8f0', 6, 120);
            bolts.splice(i, 1);
          }
        }
        spikeTimer -= dt;
        if (spikeTimer <= 0) {
          spikeTimer = 4.5; spikesUp = 1.15; A.zap();
          g.particles.ring(g.W / 2, g.H / 2 + 20, '#ef4444', 72, 0.35);
        }
        if (spikesUp > 0) {
          spikesUp -= dt;
          for (let i = enemies.length - 1; i >= 0; i--) {
            if (Math.hypot(enemies[i].x - g.W / 2, enemies[i].y - (g.H / 2 + 20)) < 58) {
              kos++; const pts = Math.round(50 * g.goldMult); score += pts; A.ko();
              g.particles.burst(enemies[i].x, enemies[i].y, '#ef4444', 16, 200);
              g.particles.text(enemies[i].x, enemies[i].y - 18, `🩸 SPIKE TRAP +${pts}!`, '#facc15', 16);
              enemies.splice(i, 1);
            }
          }
        }
        if (timeLeft <= 0) g.finishGame(score, `${kos} KOs · ${parries} parries`);
      },
      draw(now) {
        const ctx = g.ctx;
        // Colosseum Stone & Sand Floor
        ctx.fillStyle = '#3b2414'; ctx.fillRect(0, 0, g.W, g.H);
        ctx.fillStyle = '#92400e';
        ctx.beginPath(); ctx.ellipse(g.W / 2, g.H / 2 + 20, 415, 205, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 6; ctx.stroke();
        ctx.fillStyle = '#b45309';
        ctx.beginPath(); ctx.ellipse(g.W / 2, g.H / 2 + 20, 380, 175, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(254,243,199,0.22)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(g.W / 2, g.H / 2 + 20, 75, 0, Math.PI * 2); ctx.stroke();

        if (rune.active) { ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(rune.x, rune.y + Math.sin(now / 160) * 5, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#18181b'; ctx.font = '900 12px monospace'; ctx.textAlign = 'center'; ctx.fillText('⚡', rune.x, rune.y + 5); }
        window.HH.DECOR?.draw(ctx, 'gladiator', g.W, g.H, now / 1000);
        // Center Retractable Spike Trap Grate + 4 Marble Colosseum Pillars!
        ctx.save();
        ctx.fillStyle = spikesUp > 0 ? '#991b1b' : spikeTimer < 1.1 ? '#7c2d12' : '#334155';
        ctx.strokeStyle = spikesUp > 0 ? '#ef4444' : '#94a3b8'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(g.W / 2, g.H / 2 + 20, 48, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = spikesUp > 0 ? '#facc15' : '#94a3b8'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center';
        ctx.fillText(spikesUp > 0 ? '▲ SPIKES UP! ▲' : spikeTimer < 1.1 ? '⚠️ ARMED!' : 'TRAP GRATE', g.W / 2, g.H / 2 + 24);
        ctx.restore();
        colPillars.forEach(cp => {
          ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(cp.x, cp.y, cp.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(cp.x - 4, cp.y - 4, cp.r * 0.55, 0, Math.PI * 2); ctx.fill();
        });

        // Enemies
        enemies.forEach(e => {
          if (e.kind === 'knight' && e.rival) {
            G.drawFighter(ctx, e.x, e.y, e.rival.player, e.rival.idx, { scale: 0.95, expression: 'angry', nameTag: e.rival.player.name });
          } else {
            ctx.fillStyle = e.kind === 'mage' ? '#7e22ce' : e.kind === 'knight' ? '#475569' : '#64748b';
            ctx.strokeStyle = e.kind === 'mage' ? '#e879f9' : '#f8fafc'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.arc(e.x - 6, e.y - 3, 3.5, 0, Math.PI * 2); ctx.arc(e.x + 6, e.y - 3, 3.5, 0, Math.PI * 2); ctx.fill();
          }
          if (e.maxHp > 1) {
            ctx.fillStyle = '#18181b'; ctx.fillRect(e.x - 18, e.y - e.r - 12, 36, 5);
            ctx.fillStyle = '#ef4444'; ctx.fillRect(e.x - 18, e.y - e.r - 12, 36 * (e.hp / e.maxHp), 5);
          }
        });

        // Energy Bolts
        bolts.forEach(b => {
          ctx.fillStyle = b.friendly ? '#38bdf8' : '#ef4444'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(b.x, b.y, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });

        // Plasma Sword Arc / Whirlwind Cyclone!
        if (spinT > 0) {
          ctx.save(); ctx.translate(px, py); ctx.rotate(now / 35);
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 10;
          ctx.beginPath(); ctx.arc(0, 0, 82, 0, Math.PI * 1.5); ctx.stroke();
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(0, 0, 68, Math.PI, Math.PI * 2.4); ctx.stroke();
          ctx.restore();
        } else if (slashT > 0) {
          ctx.save(); ctx.translate(px, py); ctx.rotate(aimAng);
          ctx.strokeStyle = 'rgba(56,189,248,0.85)'; ctx.lineWidth = 14; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.arc(0, 0, 74, -1.1, 1.1); ctx.stroke();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.arc(0, 0, 74, -0.9, 0.9); ctx.stroke();
          ctx.restore();
        }

        G.drawFighter(ctx, px, py, g.player, g.playerIdx, {
          scale: 0.95, facing, runCycle: now / 55,
          tilt: spinT > 0 ? (now / 28) % 6.28 : 0,
          expression: hurtCd > 0 ? 'dizzy' : 'excited',
          shieldCount: g.getShields(), magnetOn: g.magnetOn, nameTag: 'YOU'
        });

        g.drawHud(score, timeLeft, DURATION, combo >= 2 ? `⚔️ ${combo}× COMBO · FURY ${Math.floor(fury)}%` : `FURY ${Math.floor(fury)}%`);
      }
    };
  }

  // ===========================================================================
  // GAME 9: JETPACK ASTEROID BLITZ (26s Zero-G Thrusters + Space-Cat Cruiser!)
  // ===========================================================================
  function createJetpackAsteroidBlitz(g) {
    const DURATION = 26.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    let timeLeft = DURATION, score = 0, rocksBroken = 0;
    let px = 160, py = g.H / 2, vx = 0, vy = 0;
    let fireCd = 0, dashT = 0, dashCd = 0, tripleT = 0, hurtCd = 0;

    const shots = [];
    const rocks = [];  // { x, y, vx, vy, r, hp, tier }
    const gems = [];   // { x, y, val, kind:'gem'|'triple' }
    const cruiser = { active: false, x: g.W + 120, y: 260, hp: 18, maxHp: 18, shootT: 1.5, dir: 1, kos: 0 };
    const eShots = [];
    let spawnT = 0.4;
    const warpRings = [
      { x: 340, y: 155, cd: 0 },
      { x: 340, y: 385, cd: 0 }
    ];
    const satellites = [
      { x: 520, y: 140, activeT: 0, fireCd: 0 },
      { x: 520, y: 400, activeT: 0, fireCd: 0 }
    ];

    g.btnHost.innerHTML = `
      <button id="jp-dash" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">🚀 DASH (Space)</button>
      <button id="jp-emp" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#a855f7] text-white font-black cursor-pointer">💥 EMP NOVA (E)</button>
    `;
    const dashBtn = document.getElementById('jp-dash');
    function doDash() {
      if (dashCd <= 0) {
        dashT = 0.45; dashCd = 1.6 * g.cdMult;
        A.dash(); g.shake(0.12);
        g.particles.ring(px, py, '#38bdf8', 75, 0.35);
      }
    }
    let empCd = 0;
    const empBtn = document.getElementById('jp-emp');
    function doEmpNova() {
      if (empCd > 0) return;
      empCd = 5.0 * g.cdMult;
      const cleared = rocks.length + eShots.length;
      rocks.forEach(rk => { g.particles.burst(rk.x, rk.y, '#c084fc', 10, 180); gems.push({ x: rk.x, y: rk.y, val: 20, kind: 'gem' }); });
      rocks.length = 0; eShots.length = 0;
      const pts = Math.round((30 + cleared * 10) * g.goldMult); score += pts;
      A.boom(); g.shake(0.32); g.particles.ring(px, py, '#c084fc', 220, 0.5);
      g.particles.text(px, py - 32, `💥 EMP NOVA +${pts}!!`, '#e879f9', 22);
    }
    dashBtn.addEventListener('pointerdown', e => { e.preventDefault(); doDash(); });
    empBtn.addEventListener('pointerdown', e => { e.preventDefault(); doEmpNova(); });

    function spawnRock(tier = 2, x = g.W + 40, y = 95 + Math.random() * (g.H - 150)) {
      rocks.push({
        x, y,
        vx: -(95 + Math.random() * 85 + (2 - tier) * 35),
        vy: (Math.random() - 0.5) * 90,
        r: tier === 2 ? 32 : 18,
        hp: tier === 2 ? 3 : 1,
        tier
      });
    }
    spawnRock(2, 620, 160); spawnRock(2, 760, 350); spawnRock(1, 560, 260);

    return {
      update(dt) {
        timeLeft -= dt;
        if (fireCd > 0) fireCd -= dt;
        if (dashT > 0) dashT -= dt;
        if (dashCd > 0) dashCd -= dt;
        if (tripleT > 0) tripleT -= dt;
        if (hurtCd > 0) hurtCd -= dt;

        dashBtn.style.opacity = dashCd <= 0 ? '1' : '0.45';
        if (empCd > 0) empCd -= dt; empBtn.style.opacity = empCd <= 0 ? '1' : '0.45';
        if (g.keys.Space) doDash();
        if (g.keys.KeyE || g.keys.ShiftLeft || g.keys.ShiftRight) doEmpNova();

        // Zero-G Jetpack Thruster Movement
        let ax = 0, ay = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) ax -= 1; if (g.keys.KeyD || g.keys.ArrowRight) ax += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) ay -= 1; if (g.keys.KeyS || g.keys.ArrowDown) ay += 1;
        if (ax === 0 && ay === 0 && g.pointer.down) {
          const dx = g.pointer.x - px, dy = g.pointer.y - py, d = Math.hypot(dx, dy);
          if (d > 18) { ax = dx / d; ay = dy / d; }
        }
        const accel = (dashT > 0 ? 1850 : 1200) * g.moveMult;
        vx = (vx + ax * accel * dt) * Math.pow(0.06, dt);
        vy = (vy + ay * accel * dt) * Math.pow(0.06, dt);
        px = Math.max(42, Math.min(g.W - 42, px + vx * dt));
        py = Math.max(82, Math.min(g.H - 36, py + vy * dt));

        // Auto-Fire Plasma Lasers!
        if (fireCd <= 0) {
          fireCd = tripleT > 0 ? 0.14 : 0.19;
          const aim = g.pointer.active ? Math.atan2(g.pointer.y - py, g.pointer.x - px) : 0;
          const spread = tripleT > 0 ? [-0.22, 0, 0.22] : [0];
          spread.forEach(off => {
            const a = aim + off;
            shots.push({ x: px + Math.cos(a) * 24, y: py + Math.sin(a) * 24, vx: Math.cos(a) * 760, vy: Math.sin(a) * 760 });
          });
          A.shoot();
        }

        // Space-Cat Cruiser Boss arrives at 16s left!
        if (!cruiser.active && timeLeft < 16.5) {
          cruiser.active = true; A.alert();
          g.particles.text(g.W / 2, 130, '🚀 SPACE-CAT CRUISER WARPED IN!!', '#f43f5e', 23, 1.3);
        }
        if (cruiser.active) {
          if (cruiser.x > g.W - 125) cruiser.x -= 140 * dt;
          cruiser.y += cruiser.dir * 95 * dt;
          if (cruiser.y < 125) cruiser.dir = 1; if (cruiser.y > g.H - 95) cruiser.dir = -1;
          cruiser.shootT -= dt;
          if (cruiser.shootT <= 0) {
            cruiser.shootT = 1.65;
            const ang = Math.atan2(py - cruiser.y, px - cruiser.x);
            [-0.2, 0, 0.2].forEach(off => {
              eShots.push({ x: cruiser.x - 50, y: cruiser.y, vx: Math.cos(ang + off) * 270, vy: Math.sin(ang + off) * 270 });
            });
          }
        }

        spawnT -= dt;
        if (spawnT <= 0 && rocks.length < 9) { spawnRock(Math.random() < 0.6 ? 2 : 1); spawnT = 1.1; }

        // Shots collision
        for (let si = shots.length - 1; si >= 0; si--) {
          const s = shots[si];
          s.x += s.vx * dt; s.y += s.vy * dt;
          if (s.x < -20 || s.x > g.W + 20 || s.y < -20 || s.y > g.H + 20) { shots.splice(si, 1); continue; }

          if (cruiser.active && Math.hypot(s.x - cruiser.x, s.y - cruiser.y) < 54) {
            shots.splice(si, 1); cruiser.hp -= 1; score += 8; A.pop(2);
            g.particles.burst(s.x, s.y, '#f43f5e', 8, 160);
            if (cruiser.hp <= 0) {
              cruiser.kos++;
              const bonus = Math.round(140 * g.goldMult);
              score += bonus; A.boom(); g.shake(0.4); g.hitstop(0.06);
              g.particles.burst(cruiser.x, cruiser.y, '#facc15', 36, 300);
              g.particles.text(cruiser.x - 60, cruiser.y - 20, `CRUISER WRECKED +${bonus}!!`, '#facc15', 22);
              cruiser.hp = 20; cruiser.x = g.W + 180;
            }
            continue;
          }

          for (let ri = rocks.length - 1; ri >= 0; ri--) {
            const rk = rocks[ri];
            if (Math.hypot(s.x - rk.x, s.y - rk.y) < rk.r + 8) {
              shots.splice(si, 1); rk.hp -= 1; A.pop(1);
              if (rk.hp <= 0) {
                rocks.splice(ri, 1); rocksBroken++;
                score += rk.tier === 2 ? 30 : 18;
                g.particles.burst(rk.x, rk.y, '#38bdf8', 16, 200);
                gems.push({ x: rk.x, y: rk.y, val: 20, kind: Math.random() < 0.16 ? 'triple' : 'gem' });
                if (rk.tier === 2) {
                  spawnRock(1, rk.x, rk.y - 14);
                  spawnRock(1, rk.x, rk.y + 14);
                }
              }
              break;
            }
          }
        }

        // Rocks movement + Hyper-Dash smash!
        for (let ri = rocks.length - 1; ri >= 0; ri--) {
          const rk = rocks[ri];
          rk.x += rk.vx * dt; rk.y += rk.vy * dt;
          if (rk.y < 75 || rk.y > g.H - 30) rk.vy *= -1;
          if (rk.x < -60) { rocks.splice(ri, 1); continue; }
          if (Math.hypot(rk.x - px, rk.y - py) < rk.r + 22) {
            if (dashT > 0 || g.isStarActive()) {
              rocks.splice(ri, 1); rocksBroken++; score += 35; A.boom(); g.shake(0.15);
              g.particles.burst(rk.x, rk.y, '#38bdf8', 20, 240);
              g.particles.text(rk.x, rk.y - 18, 'DASH SMASH +35!', '#38bdf8', 17);
            } else if (hurtCd <= 0) {
              rocks.splice(ri, 1); hurtCd = 0.95; g.shake(0.24);
              if (!g.tryShield(px, py)) {
                const pen = Math.round(18 * g.dmgMult); score = Math.max(0, score - pen); A.crash();
                g.particles.text(px, py - 24, `METEOR -${pen}`, '#ef4444', 17);
              }
            }
          }
        }

        // Enemy Cruiser Shots
        for (let ei = eShots.length - 1; ei >= 0; ei--) {
          const es = eShots[ei];
          es.x += es.vx * dt; es.y += es.vy * dt;
          if (es.x < -20 || es.y < -20 || es.y > g.H + 20) { eShots.splice(ei, 1); continue; }
          if (dashT <= 0 && hurtCd <= 0 && Math.hypot(es.x - px, es.y - py) < 24) {
            eShots.splice(ei, 1); hurtCd = 0.95; g.shake(0.2);
            if (!g.tryShield(px, py)) {
              const pen = Math.round(18 * g.dmgMult); score = Math.max(0, score - pen); A.zap();
              g.particles.text(px, py - 24, `LASER -${pen}`, '#ef4444', 17);
            }
          }
        }

        // Star Gems & Triple-Laser Pickups
        for (let gi = gems.length - 1; gi >= 0; gi--) {
          const gm = gems[gi];
          const pullR = g.magnetOn ? 185 : 75;
          const d = Math.hypot(px - gm.x, py - gm.y);
          if (d < pullR) { gm.x += (px - gm.x) * dt * 7; gm.y += (py - gm.y) * dt * 7; }
          if (d < 30) {
            gems.splice(gi, 1);
            if (gm.kind === 'triple') {
              tripleT = 6.5; score += 30; A.perfect();
              g.particles.text(px, py - 28, '⚡ TRIPLE LASER!!', '#4ade80', 18);
            } else {
              const pts = Math.round(gm.val * g.goldMult);
              score += pts; A.coin();
              g.particles.text(gm.x, gm.y - 14, `+${pts}`, '#facc15', 15);
            }
          }
        }

        // Hyper Warp-Ring Accelerator Gates + Hackable Orbiting Defense Satellites!
        warpRings.forEach(wr => {
          if (wr.cd > 0) wr.cd -= dt;
          if (wr.cd <= 0 && Math.hypot(px - wr.x, py - wr.y) < 38) {
            wr.cd = 4.2; dashT = Math.max(dashT, 0.75);
            const pts = Math.round(40 * g.goldMult); score += pts; A.warp();
            g.particles.ring(wr.x, wr.y, '#38bdf8', 90, 0.4);
            g.particles.text(wr.x, wr.y - 26, `🌀 WARP RING +${pts}!`, '#38bdf8', 17);
          }
        });
        satellites.forEach(sat => {
          if (sat.activeT > 0) {
            sat.activeT -= dt; sat.fireCd -= dt;
            if (sat.fireCd <= 0) {
              sat.fireCd = 0.36;
              const tx = cruiser.active ? cruiser.x : (rocks[0]?.x ?? g.W - 60);
              const ty = cruiser.active ? cruiser.y : (rocks[0]?.y ?? sat.y);
              const a = Math.atan2(ty - sat.y, tx - sat.x);
              shots.push({ x: sat.x, y: sat.y, vx: Math.cos(a) * 680, vy: Math.sin(a) * 680 });
              A.turret();
            }
          } else if (Math.hypot(px - sat.x, py - sat.y) < 34) {
            sat.activeT = 7.0; sat.fireCd = 0.1;
            score += Math.round(30 * g.goldMult); A.levelup();
            g.particles.ring(sat.x, sat.y, '#4ade80', 75, 0.4);
            g.particles.text(sat.x, sat.y - 24, '🛰️ SATELLITE HACKED +30!', '#4ade80', 15);
          }
        });
        if (timeLeft <= 0) g.finishGame(score, `${rocksBroken} asteroids · ${cruiser.kos} cruisers`);
      },
      draw(now) {
        const ctx = g.ctx;
        const t = now / 1000;
        const bg = ctx.createRadialGradient(g.W * 0.65, g.H * 0.45, 40, g.W / 2, g.H / 2, 560);
        bg.addColorStop(0, '#1e1b4b'); bg.addColorStop(1, '#020617');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);

        // Warp Starfield
        for (let i = 0; i < 55; i++) {
          const sx = ((i * 97 - t * (90 + (i % 4) * 55)) % g.W + g.W) % g.W;
          const sy = (i * 53) % g.H;
          ctx.fillStyle = i % 3 === 0 ? '#38bdf8' : '#e2e8f0';
          ctx.fillRect(sx, sy, 2 + (i % 3), 2);
        }

        window.HH.DECOR?.draw(ctx, 'jetpack', g.W, g.H, t);
        // Glowing Hyper Warp-Ring Gates & Defense Satellite Turrets!
        warpRings.forEach(wr => {
          ctx.strokeStyle = wr.cd <= 0 ? '#38bdf8' : 'rgba(148,163,184,0.35)'; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.ellipse(wr.x, wr.y, 16, 36, 0, 0, Math.PI * 2); ctx.stroke();
        });
        satellites.forEach(sat => {
          ctx.fillStyle = sat.activeT > 0 ? '#065f46' : '#1e293b';
          ctx.strokeStyle = sat.activeT > 0 ? '#4ade80' : '#facc15'; ctx.lineWidth = 3;
          G.roundRect(ctx, sat.x - 16, sat.y - 16, 32, 32, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#38bdf8'; ctx.fillRect(sat.x - 30, sat.y - 6, 12, 12); ctx.fillRect(sat.x + 18, sat.y - 6, 12, 12);
          ctx.fillStyle = sat.activeT > 0 ? '#4ade80' : '#facc15'; ctx.font = '900 9px monospace'; ctx.textAlign = 'center';
          ctx.fillText(sat.activeT > 0 ? 'ONLINE' : '🛰️HACK', sat.x, sat.y + 28);
        });

        // Gems
        gems.forEach(gm => {
          ctx.fillStyle = gm.kind === 'triple' ? '#4ade80' : '#facc15';
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(gm.x, gm.y, gm.kind === 'triple' ? 13 : 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (gm.kind === 'triple') { ctx.fillStyle = '#052e16'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center'; ctx.fillText('3×', gm.x, gm.y + 3); }
        });

        // Crystal Asteroids
        rocks.forEach(rk => {
          ctx.fillStyle = '#334155'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath();
          for (let k = 0; k < 7; k++) {
            const a = (k / 7) * Math.PI * 2 + t * 0.8;
            const rad = rk.r * (k % 2 === 0 ? 1 : 0.82);
            k === 0 ? ctx.moveTo(rk.x + Math.cos(a) * rad, rk.y + Math.sin(a) * rad) : ctx.lineTo(rk.x + Math.cos(a) * rad, rk.y + Math.sin(a) * rad);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke();
        });

        // Space-Cat Cruiser
        if (cruiser.active) {
          ctx.fillStyle = '#334155'; ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(cruiser.x - 68, cruiser.y); ctx.lineTo(cruiser.x + 42, cruiser.y - 44);
          ctx.lineTo(cruiser.x + 62, cruiser.y); ctx.lineTo(cruiser.x + 42, cruiser.y + 44);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(cruiser.x - 16, cruiser.y, 13, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#18181b'; ctx.fillRect(cruiser.x - 45, cruiser.y - 58, 90, 8);
          ctx.fillStyle = '#f43f5e'; ctx.fillRect(cruiser.x - 45, cruiser.y - 58, 90 * (cruiser.hp / cruiser.maxHp), 8);
        }

        // Lasers
        shots.forEach(s => {
          ctx.fillStyle = tripleT > 0 ? '#4ade80' : '#facc15';
          ctx.beginPath(); ctx.arc(s.x, s.y, 5, 0, Math.PI * 2); ctx.fill();
        });
        eShots.forEach(es => {
          ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(es.x, es.y, 8, 0, Math.PI * 2); ctx.fill();
        });

        // Jetpack Exhaust Flame
        ctx.fillStyle = dashT > 0 ? '#38bdf8' : '#f97316';
        ctx.beginPath(); ctx.moveTo(px - 18, py - 8); ctx.lineTo(px - 38 - Math.random() * 14, py); ctx.lineTo(px - 18, py + 8); ctx.closePath(); ctx.fill();
        if (dashT > 0) {
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(px, py, 34, 0, Math.PI * 2); ctx.stroke();
        }

        G.drawFighter(ctx, px, py, g.player, g.playerIdx, {
          scale: 0.9, facing: 1, tilt: 0.22,
          expression: hurtCd > 0 ? 'dizzy' : 'excited',
          shieldCount: g.getShields(), magnetOn: g.magnetOn, nameTag: 'STAR PILOT'
        });

        g.drawHud(score, timeLeft, DURATION, tripleT > 0 ? `⚡ TRIPLE LASER ${tripleT.toFixed(1)}s` : `ROCKS: ${rocksBroken}`);
      }
    };
  }

  // ===========================================================================
  // GAME 10: LAVA DUNGEON PINBALL BOSS (28s Twin Flippers + 3-Ball Multiball!)
  // ===========================================================================
  function createLavaDungeonPinball(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const LEFT = 185, RIGHT = 715, TOP = 68, BOT = 505;
    let timeLeft = DURATION, score = 0, bossKOs = 0, bumperHits = 0, boostCd = 0;

    // 3 Glowing Drop Targets (hit all 3 => 3-BALL MULTIBALL!!)
    const targets = [
      { x: 270, y: 120, hit: false },
      { x: 450, y: 105, hit: false },
      { x: 630, y: 120, hit: false }
    ];
    // 4 Glowing Magma Bumpers
    const bumpers = [
      { x: 295, y: 215, r: 26, glow: 0, col: '#facc15' },
      { x: 605, y: 215, r: 26, glow: 0, col: '#facc15' },
      { x: 335, y: 310, r: 22, glow: 0, col: '#38bdf8' },
      { x: 565, y: 310, r: 22, glow: 0, col: '#38bdf8' }
    ];
    // Center Dragon-Cat Boss!
    const boss = { x: 450, y: 215, r: 42, hp: 10, maxHp: 10, glow: 0 };

    // Twin Slingshot Kickers + Side Treasure Spinner Gates!
    const kickers = [
      { x: LEFT + 52, y: 382, glow: 0, dirX: 1 },
      { x: RIGHT - 52, y: 382, glow: 0, dirX: -1 }
    ];
    const spinners = [
      { x: LEFT + 38, y: 265, spin: 0, cd: 0 },
      { x: RIGHT - 38, y: 265, spin: 0, cd: 0 }
    ];

    // Twin Flippers
    let leftFlip = 0, rightFlip = 0;
    let leftPressed = false, rightPressed = false;

    // Active Hamster Pinballs (starts with 1, grows to 3 during MULTIBALL!)
    const balls = [{
      x: 450, y: 365, vx: (Math.random() < 0.5 ? -1 : 1) * 210, vy: -460,
      player: g.player, idx: g.playerIdx, main: true
    }];

    g.btnHost.innerHTML = `
      <button id="pb-l" type="button" class="act-btn h-8 px-4 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">◀ LEFT (A)</button>
      <button id="pb-slam" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#f05228] text-white font-black cursor-pointer">⚡ BOOST SLAM (Spc)</button>
      <button id="pb-r" type="button" class="act-btn h-8 px-4 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">RIGHT (D) ▶</button>
    `;
    const lBtn = document.getElementById('pb-l');
    const rBtn = document.getElementById('pb-r');
    const slamBtn = document.getElementById('pb-slam');

    lBtn.addEventListener('pointerdown', e => { e.preventDefault(); leftPressed = true; A.flipper(); });
    lBtn.addEventListener('pointerup', () => { leftPressed = false; });
    lBtn.addEventListener('pointerleave', () => { leftPressed = false; });
    rBtn.addEventListener('pointerdown', e => { e.preventDefault(); rightPressed = true; A.flipper(); });
    rBtn.addEventListener('pointerup', () => { rightPressed = false; });
    rBtn.addEventListener('pointerleave', () => { rightPressed = false; });

    function doBoostSlam() {
      if (boostCd > 0) return;
      boostCd = 1.65 * g.cdMult;
      A.boing(); g.shake(0.18);
      balls.forEach(b => {
        b.vy = Math.min(b.vy - 340, -480);
        b.vx += (Math.random() - 0.5) * 180;
        g.particles.burst(b.x, b.y, '#f97316', 12, 180);
      });
      g.particles.text(450, 395, 'BOOST SLAM!!', '#facc15', 18);
    }
    slamBtn.addEventListener('pointerdown', e => { e.preventDefault(); doBoostSlam(); });

    function triggerMultiball() {
      A.crown(); g.shake(0.32); g.hitstop(0.05);
      g.particles.ring(450, 215, '#facc15', 150, 0.55);
      g.particles.text(450, 155, '🔥 SUPER MULTIBALL CHAOS!! 🔥', '#facc15', 22, 1.3);
      score += 65;
      const cap = balls.length >= 3 ? 5 : 3;
      while (balls.length < cap) {
        const rv = g.rivals.length ? g.rivals[(balls.length - 1) % g.rivals.length] : { player: g.player, idx: g.playerIdx };
        balls.push({
          x: 450 + (balls.length === 1 ? -65 : 65), y: 150,
          vx: (balls.length === 1 ? -240 : 240), vy: -280,
          player: rv.player, idx: rv.idx, main: false
        });
      }
      targets.forEach(t => { t.hit = false; });
    }

    function segHit(ball, x1, y1, x2, y2, extraUp) {
      const dx = x2 - x1, dy = y2 - y1;
      const lenSq = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((ball.x - x1) * dx + (ball.y - y1) * dy) / lenSq));
      const cx = x1 + t * dx, cy = y1 + t * dy;
      const dist = Math.hypot(ball.x - cx, ball.y - cy);
      if (dist < 22) {
        let nx = (ball.x - cx) / (dist || 1), ny = (ball.y - cy) / (dist || 1);
        if (ny > 0) { ny = -Math.abs(ny); }
        ball.x = cx + nx * 23; ball.y = cy + ny * 23;
        const speed = Math.max(480, Math.hypot(ball.vx, ball.vy) * 1.06) + extraUp;
        ball.vx = nx * speed + (cx - 450) * -0.9;
        ball.vy = Math.min(-340, ny * speed - extraUp * 0.8);
        return true;
      }
      return false;
    }

    let prevL = false, prevR = false;
    return {
      update(dt) {
        timeLeft -= dt;
        if (boostCd > 0) boostCd -= dt;
        slamBtn.style.opacity = boostCd <= 0 ? '1' : '0.45';
        if (g.keys.Space) doBoostSlam();

        const lDown = leftPressed || g.keys.KeyA || g.keys.ArrowLeft || (g.pointer.down && g.pointer.x < 450);
        const rDown = rightPressed || g.keys.KeyD || g.keys.ArrowRight || (g.pointer.down && g.pointer.x >= 450);
        if (lDown && !prevL) A.flipper();
        if (rDown && !prevR) A.flipper();
        prevL = lDown; prevR = rDown;

        const targetL = lDown ? 1 : 0, targetR = rDown ? 1 : 0;
        const lKick = targetL > leftFlip ? 260 : 0;
        const rKick = targetR > rightFlip ? 260 : 0;
        leftFlip += (targetL - leftFlip) * Math.min(1, dt * 24);
        rightFlip += (targetR - rightFlip) * Math.min(1, dt * 24);

        bumpers.forEach(bp => { if (bp.glow > 0) bp.glow = Math.max(0, bp.glow - dt * 4); });
        if (boss.glow > 0) boss.glow = Math.max(0, boss.glow - dt * 4);

        // Left & Right flipper segment endpoints
        const lx1 = 290, ly1 = 440, lx2 = 290 + Math.cos(0.45 - leftFlip * 0.95) * 128, ly2 = 440 + Math.sin(0.45 - leftFlip * 0.95) * 128;
        const rx1 = 610, ry1 = 440, rx2 = 610 - Math.cos(0.45 - rightFlip * 0.95) * 128, ry2 = 440 + Math.sin(0.45 - rightFlip * 0.95) * 128;

        for (let bi = balls.length - 1; bi >= 0; bi--) {
          const b = balls[bi];
          b.vy += 650 * dt; // Pinball gravity!
          b.x += b.vx * dt; b.y += b.vy * dt;

          // Clamp max speed for crisp feel
          const spd = Math.hypot(b.vx, b.vy);
          if (spd > 820) { b.vx = (b.vx / spd) * 820; b.vy = (b.vy / spd) * 820; }

          // Table Walls & Angled Side Funnel Rails
          if (b.x < LEFT + 18) { b.x = LEFT + 18; b.vx = Math.abs(b.vx) * 0.92 + 40; }
          if (b.x > RIGHT - 18) { b.x = RIGHT - 18; b.vx = -Math.abs(b.vx) * 0.92 - 40; }
          if (b.y < TOP + 18) { b.y = TOP + 18; b.vy = Math.abs(b.vy) * 0.9 + 50; }

          // Side Guide Rails steering balls cleanly onto the flippers!
          segHit(b, LEFT, 385, lx1, ly1, 0);
          segHit(b, RIGHT, 385, rx1, ry1, 0);

          // Twin Flippers!
          if (segHit(b, lx1, ly1, lx2, ly2, lDown ? 260 + lKick : 40)) {
            if (lDown) { A.boing(); g.particles.burst(b.x, b.y, '#38bdf8', 8, 150); }
          }
          if (segHit(b, rx1, ry1, rx2, ry2, rDown ? 260 + rKick : 40)) {
            if (rDown) { A.boing(); g.particles.burst(b.x, b.y, '#38bdf8', 8, 150); }
          }

          // Magma Bumpers!
          bumpers.forEach((bp, idx) => {
            const d = Math.hypot(b.x - bp.x, b.y - bp.y);
            if (d < bp.r + 18) {
              const nx = (b.x - bp.x) / (d || 1), ny = (b.y - bp.y) / (d || 1);
              b.x = bp.x + nx * (bp.r + 20); b.y = bp.y + ny * (bp.r + 20);
              b.vx = nx * 560; b.vy = ny * 560;
              bp.glow = 1; bumperHits++;
              const pts = Math.round(20 * (balls.length > 1 ? 1.5 : 1) * g.goldMult);
              score += pts; A.bumper(idx); g.shake(0.08);
              g.particles.burst(bp.x, bp.y, bp.col, 12, 180);
              g.particles.text(bp.x, bp.y - 26, `+${pts}!`, bp.col, 16);
            }
          });

          // 3 Drop Targets => Trigger 3-Ball Multiball!
          targets.forEach(tg => {
            if (!tg.hit && Math.hypot(b.x - tg.x, b.y - tg.y) < 30) {
              tg.hit = true; score += 30; A.perfect();
              g.particles.burst(tg.x, tg.y, '#4ade80', 14, 180);
              g.particles.text(tg.x, tg.y - 18, 'TARGET LIT +30!', '#4ade80', 15);
              if (targets.every(t => t.hit)) triggerMultiball();
            }
          });

          // Center Mechanical Dragon-Cat Boss!
          const bd = Math.hypot(b.x - boss.x, b.y - boss.y);
          if (bd < boss.r + 18) {
            const nx = (b.x - boss.x) / (bd || 1), ny = (b.y - boss.y) / (bd || 1);
            b.x = boss.x + nx * (boss.r + 20); b.y = boss.y + ny * (boss.r + 20);
            b.vx = nx * 600; b.vy = ny * 600;
            boss.hp -= 1; boss.glow = 1;
            score += 25; A.boom(); g.shake(0.14);
            g.particles.burst(b.x, b.y, '#f97316', 14, 200);
            g.particles.text(boss.x, boss.y - 46, 'BOSS SMASH +25!', '#f97316', 17);
            if (boss.hp <= 0) {
              bossKOs++;
              const bonus = Math.round(130 * g.goldMult);
              score += bonus; boss.hp = boss.maxHp;
              A.crown(); g.shake(0.38); g.hitstop(0.06);
              g.particles.ring(boss.x, boss.y, '#facc15', 145, 0.5);
              g.particles.burst(boss.x, boss.y, '#facc15', 34, 280);
              g.particles.text(boss.x, boss.y - 54, `🐉 DRAGON-CAT KO +${bonus}!!`, '#facc15', 22);
            }
          }

          // Ball Drained below flippers
          if (b.y > BOT + 12) {
            if (balls.length > 1) {
              balls.splice(bi, 1); // Extra multiball drains harmlessly!
              A.whoosh();
            } else {
              // Auto-relaunch from Lava Cannon so action never stops!
              b.x = 450 + (Math.random() - 0.5) * 90; b.y = 375;
              b.vx = (Math.random() < 0.5 ? -1 : 1) * 220; b.vy = -560;
              if (!g.tryShield(450, 460)) {
                const pen = Math.round(15 * g.dmgMult);
                score = Math.max(0, score - pen); A.bonk(); g.shake(0.18);
                g.particles.text(450, 445, `LAVA RELAUNCH -${pen}`, '#ef4444', 16);
              }
            }
          }
        }

        // Slingshot Kickers & Treasure Spinner Lanes!
        kickers.forEach(k => {
          if (k.glow > 0) k.glow -= dt;
          balls.forEach(b => {
            if (Math.hypot(b.x - k.x, b.y - k.y) < 34) {
              b.vx = k.dirX * 420; b.vy = -440; k.glow = 0.25; bumperHits++;
              const pts = Math.round(18 * g.goldMult); score += pts; A.bumper();
              g.particles.burst(k.x, k.y, '#ec4899', 10, 170);
              g.particles.text(k.x, k.y - 20, `SLING +${pts}!`, '#f472b6', 14);
            }
          });
        });
        spinners.forEach(sp => {
          if (sp.spin > 0) sp.spin = Math.max(0, sp.spin - dt * 6);
          if (sp.cd > 0) sp.cd -= dt;
          balls.forEach(b => {
            if (sp.cd <= 0 && Math.hypot(b.x - sp.x, b.y - sp.y) < 28) {
              sp.cd = 0.55; sp.spin = 10;
              const pts = Math.round(25 * g.goldMult); score += pts; A.coin();
              g.particles.text(sp.x, sp.y - 16, `🌀 SPIN +${pts}!`, '#facc15', 14);
            }
          });
        });
        if (timeLeft <= 0) g.finishGame(score, `${bossKOs} boss KOs · ${bumperHits} bumper hits`);
      },
      draw(now) {
        const ctx = g.ctx;
        const bg = ctx.createLinearGradient(0, 0, 0, g.H);
        bg.addColorStop(0, '#160b24'); bg.addColorStop(1, '#360c14');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);

        window.HH.DECOR?.draw(ctx, 'dungeon', g.W, g.H, now / 1000);
        // Pinball Cabinet Frame
        ctx.fillStyle = '#11131f'; ctx.strokeStyle = '#f97316'; ctx.lineWidth = 6;
        G.roundRect(ctx, LEFT, TOP, RIGHT - LEFT, BOT - TOP, 26); ctx.fill(); ctx.stroke();

        // Lava Pit Glow at Bottom Drain
        const lg = ctx.createLinearGradient(0, BOT - 45, 0, BOT);
        lg.addColorStop(0, 'rgba(239,68,68,0)'); lg.addColorStop(1, 'rgba(239,68,68,0.55)');
        ctx.fillStyle = lg; ctx.fillRect(LEFT + 4, BOT - 45, RIGHT - LEFT - 8, 42);

        // Drop Targets (Multiball Lights!)
        targets.forEach(tg => {
          ctx.fillStyle = tg.hit ? '#22c55e' : '#334155';
          ctx.strokeStyle = tg.hit ? '#bbf7d0' : '#facc15'; ctx.lineWidth = 3;
          G.roundRect(ctx, tg.x - 24, tg.y - 10, 48, 20, 6); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
          ctx.fillText(tg.hit ? 'LIT!' : 'MULTI', tg.x, tg.y + 3);
        });

        // Side Slingshot Kickers & Treasure Spinner Gates!
        kickers.forEach(k => {
          ctx.fillStyle = k.glow > 0 ? '#ffffff' : '#ec4899'; ctx.strokeStyle = '#fbcfe8'; ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(k.x - k.dirX * 18, k.y - 28);
          ctx.lineTo(k.x + k.dirX * 22, k.y + 18);
          ctx.lineTo(k.x - k.dirX * 18, k.y + 22);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        });
        spinners.forEach(sp => {
          ctx.save(); ctx.translate(sp.x, sp.y);
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4;
          const h = 14 * Math.abs(Math.cos(sp.spin * 2 + now / 220)) + 4;
          ctx.fillStyle = '#38bdf8'; ctx.fillRect(-18, -h / 2, 36, h); ctx.strokeRect(-18, -h / 2, 36, h);
          ctx.restore();
        });

        // Glowing Magma Bumpers
        bumpers.forEach(bp => {
          const s = 1 + bp.glow * 0.22;
          ctx.save(); ctx.translate(bp.x, bp.y); ctx.scale(s, s);
          ctx.fillStyle = bp.glow > 0.1 ? '#ffffff' : bp.col;
          ctx.strokeStyle = '#18181b'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(0, 0, bp.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#18181b'; ctx.font = '900 13px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('+20', 0, 1);
          ctx.restore();
        });

        // Center Mechanical Dragon-Cat Boss!
        ctx.save(); ctx.translate(boss.x, boss.y);
        const bs = 1 + boss.glow * 0.14; ctx.scale(bs, bs);
        ctx.fillStyle = boss.glow > 0.1 ? '#facc15' : '#dc2626';
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, 0, boss.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Dragon Horns / Ears
        ctx.beginPath(); ctx.moveTo(-30, -24); ctx.lineTo(-42, -52); ctx.lineTo(-12, -36);
        ctx.moveTo(12, -36); ctx.lineTo(42, -52); ctx.lineTo(30, -24); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(-14, -6, 7, 0, Math.PI * 2); ctx.arc(14, -6, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#18181b'; ctx.fillRect(-30, 16, 60, 8);
        ctx.fillStyle = '#4ade80'; ctx.fillRect(-30, 16, 60 * (boss.hp / boss.maxHp), 8);
        ctx.restore();

        // Side Guide Rails & Twin Flippers!
        const lx1 = 290, ly1 = 440, lx2 = 290 + Math.cos(0.45 - leftFlip * 0.95) * 128, ly2 = 440 + Math.sin(0.45 - leftFlip * 0.95) * 128;
        const rx1 = 610, ry1 = 440, rx2 = 610 - Math.cos(0.45 - rightFlip * 0.95) * 128, ry2 = 440 + Math.sin(0.45 - rightFlip * 0.95) * 128;
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(LEFT + 4, 385); ctx.lineTo(lx1, ly1); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(RIGHT - 4, 385); ctx.lineTo(rx1, ry1); ctx.stroke();

        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 16; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(lx1, ly1); ctx.lineTo(lx2, ly2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(rx1, ry1); ctx.lineTo(rx2, ry2); ctx.stroke();

        // Hamster Pinballs!
        balls.forEach(b => {
          G.drawFighter(ctx, b.x, b.y, b.player, b.idx, {
            scale: 0.72, inBall: true, tilt: (now / 45) % 6.28,
            expression: 'excited', shieldCount: b.main ? g.getShields() : 0
          });
        });

        g.drawHud(score, timeLeft, DURATION, balls.length > 1 ? `🔥 ${balls.length}× MULTIBALL!!` : `BOSS HP ${boss.hp}/${boss.maxHp}`);
      }
    };
  }

  return {
    createPirateCannonClash,
    createGladiatorSwordArena,
    createJetpackAsteroidBlitz,
    createLavaDungeonPinball
  };
})();
