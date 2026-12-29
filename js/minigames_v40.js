// 10 BRAND-NEW SIMULTANEOUS 2–8 PLAYER REAL-TIME MINI-GAMES (Games 31–40)
// All 2–8 Players (Humans + Chill/Pro AI NPCs) battle LIVE on screen at the EXACT same time!
// 31. Laser-Grid Bumper Arena (laserfloor)
// 32. Mega Bomb Tag Royale (hotpotato)
// 33. Crown-Hill Volcano King (kinghill)
// 34. Meteor Shower Survival Dome (meteors)
// 35. Diamond Minecart Gold Rush (goldrush)
// 36. Super-Charged Dodgeball Stadium (dodgeball)
// 37. Slippery Iceberg Knockout (iceknock)
// 38. Haunted Mansion Lantern Hunt (ghosttag)
// 39. Bullet-Train Rooftop Brawl (sumotrain)
// 40. Galactic Gravity Star-Grab (stargrab)
window.HH = window.HH || {};

window.HH.MINIGAMES_V40 = (() => {
  // Helper: spawn 2–8 live simultaneous actors positioned cleanly in a ring or row
  function makeActors(g, mode = 'ring', cx = 450, cy = 285, rx = 210, ry = 135) {
    const D = window.HH.DATA;
    const count = g.state.playerCount;
    const actors = [];
    for (let i = 0; i < count; i++) {
      const p = g.state.players[i];
      const ctrl = D.CONTROLLERS[p.ctrlIdx];
      const cls = D.CLASSES[p.classIdx];
      const a = (i / count) * Math.PI * 2 - Math.PI / 2;
      const x = mode === 'row' ? (160 + (i / Math.max(1, count - 1)) * 580) : (cx + Math.cos(a) * rx);
      const y = mode === 'row' ? cy : (cy + Math.sin(a) * ry);
      actors.push({
        idx: i,
        player: p,
        color: D.SLOT_COLORS[i].hex,
        isBot: ctrl.isBot,
        skill: ctrl.skill || 0.7,
        speedMult: cls.id === 'rocket' ? 1.13 : cls.id === 'street' ? 1.11 : 1.0,
        cdMult: cls.id === 'ninja' ? 0.72 : 1.0,
        x, y, vx: 0, vy: 0,
        facing: x > 450 ? -1 : 1,
        score: 0, kos: 0,
        actCd: 0, spCd: 0, stunT: 0, invulnT: 0, dashT: 0,
        badge: '',
        extra: 0,
        lastHitBy: -1,
        prevAct: false, prevSp: false
      });
    }
    return actors;
  }

  function finishAll(g, actors, labelFn) {
    g.finishSimultaneous(
      actors.map(a => Math.max(0, Math.floor(a.score))),
      actors.map(a => labelFn(a))
    );
  }

  function clampArena(a, minX, maxX, minY, maxY, bounce = 0.35) {
    if (a.x < minX) { a.x = minX; a.vx = Math.abs(a.vx) * bounce; }
    if (a.x > maxX) { a.x = maxX; a.vx = -Math.abs(a.vx) * bounce; }
    if (a.y < minY) { a.y = minY; a.vy = Math.abs(a.vy) * bounce; }
    if (a.y > maxY) { a.y = maxY; a.vy = -Math.abs(a.vy) * bounce; }
  }

  function stepActorsPhysics(g, actors, dt, opts) {
    const {
      baseSpd = 265, drag = 7.5,
      minX = 48, maxX = 852, minY = 82, maxY = 486, bounce = 0.4,
      aiGoalFn, onAction, onSpecial
    } = opts;
    for (const a of actors) {
      if (a.actCd > 0) a.actCd -= dt;
      if (a.spCd > 0) a.spCd -= dt;
      if (a.stunT > 0) a.stunT -= dt;
      if (a.invulnT > 0) a.invulnT -= dt;
      if (a.dashT > 0) a.dashT -= dt;

      const inp = g.getMultiInput(a, dt, aiGoalFn);
      const actPressed = inp.act && !a.prevAct;
      const spPressed = inp.sp && !a.prevSp;
      a.prevAct = inp.act;
      a.prevSp = inp.sp;

      if (a.stunT <= 0) {
        const spd = baseSpd * a.speedMult * (g.getChaosMode() === 'turbo' ? 1.22 : 1.0) * (a.dashT > 0 ? 1.75 : 1.0);
        const blend = 1 - Math.exp(-drag * dt);
        a.vx += (inp.ix * spd - a.vx) * blend;
        a.vy += (inp.iy * spd - a.vy) * blend;
        if (Math.abs(inp.ix) > 0.1) a.facing = inp.ix >= 0 ? 1 : -1;
        if (actPressed && a.actCd <= 0 && onAction) onAction(a, inp);
        if (spPressed && a.spCd <= 0 && onSpecial) onSpecial(a, inp);
      } else {
        a.vx *= Math.exp(-4.5 * dt);
        a.vy *= Math.exp(-4.5 * dt);
      }

      a.x += a.vx * dt;
      a.y += a.vy * dt;
      clampArena(a, minX, maxX, minY, maxY, bounce);
    }
  }

  function drawActors(g, actors, now, extraFn) {
    const G = window.HH.GFX;
    const sorted = [...actors].sort((a, b) => a.y - b.y);
    for (const a of sorted) {
      const ex = extraFn ? extraFn(a) : {};
      // Color ring under each player so 2–8 players are instantly readable!
      g.ctx.save();
      g.ctx.fillStyle = 'rgba(0,0,0,0.34)';
      g.ctx.beginPath(); g.ctx.ellipse(a.x, a.y + 18, 20, 8, 0, 0, Math.PI * 2); g.ctx.fill();
      g.ctx.strokeStyle = a.color; g.ctx.lineWidth = a.isBot ? 2 : 3.2;
      g.ctx.beginPath(); g.ctx.ellipse(a.x, a.y + 16, 21, 9, 0, 0, Math.PI * 2); g.ctx.stroke();
      g.ctx.restore();
      G.drawFighter(g.ctx, a.x, a.y - (ex.lift || 0), a.player, a.idx, {
        scale: ex.scale || 0.78,
        facing: a.facing,
        squash: a.stunT > 0 ? 0.78 : 1,
        inBall: !!ex.inBall,
        nameTag: `P${a.idx + 1} ${a.player.name}`,
        badge: ex.badge !== undefined ? ex.badge : a.badge
      });
    }
  }

  // ===========================================================================
  // GAME 31: LASER-GRID BUMPER ARENA (2–8P Simultaneous!)
  // ===========================================================================
  function createLaserGridArena(g) {
    const DURATION = 28.0;
    const A = window.HH.Audio;
    const cx = 450, cy = 290;
    let timeLeft = DURATION, laserAng = 0, laserDir = 1, beamCount = 2;
    const actors = makeActors(g, 'ring', cx, cy, 225, 130);
    const bumpers = [
      { x: 255, y: 195, r: 26, hit: 0 }, { x: 645, y: 195, r: 26, hit: 0 },
      { x: 255, y: 385, r: 26, hit: 0 }, { x: 645, y: 385, r: 26, hit: 0 }
    ];
    const gems = [];
    for (let i = 0; i < 6; i++) gems.push({ x: 140 + Math.random() * 620, y: 120 + Math.random() * 320, val: 25 });
    g.setupMultiControls(actors, '⚡ DASH-RAM', '🌀 FLIP LASERS');

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { finishAll(g, actors, a => `KOs:${a.kos} · Gems:${a.extra}`); return; }
        beamCount = timeLeft < 13 ? 3 : 2;
        laserAng += dt * (1.05 + (DURATION - timeLeft) * 0.025) * laserDir;

        stepActorsPhysics(g, actors, dt, {
          baseSpd: 268, drag: 6.5,
          aiGoalFn: (a) => {
            let best = gems[0], bd = 1e9;
            for (const gm of gems) { const d = Math.hypot(gm.x - a.x, gm.y - a.y); if (d < bd) { bd = d; best = gm; } }
            let tx = best ? best.x : cx, ty = best ? best.y : cy;
            // Dodge nearest beam
            for (let b = 0; b < beamCount; b++) {
              const ba = laserAng + (b / beamCount) * Math.PI * 2;
              const bx = Math.cos(ba), by = Math.sin(ba);
              const rx = a.x - cx, ry = a.y - cy;
              const proj = rx * bx + ry * by;
              if (proj > 25 && proj < 390) {
                const perp = Math.abs(rx * (-by) + ry * bx);
                if (perp < 55) return { tx: a.x - by * 120 * laserDir, ty: a.y + bx * 120 * laserDir, wantAct: perp < 32 };
              }
            }
            return { tx, ty, wantAct: bd < 60 && Math.random() < 0.08, wantSp: Math.random() < 0.008 };
          },
          onAction: (a, inp) => {
            a.actCd = 1.05 * a.cdMult; a.dashT = 0.25;
            const d = Math.hypot(inp.ix, inp.iy) || 1;
            a.vx += (inp.ix / d || a.facing) * 380; a.vy += (inp.iy / d) * 380;
            A.dash(); g.particles.ring(a.x, a.y, a.color, 44, 0.22);
          },
          onSpecial: (a) => {
            a.spCd = 4.2 * a.cdMult;
            laserDir *= -1;
            A.warp(); g.shake(0.14);
            g.particles.ring(a.x, a.y, '#38bdf8', 110, 0.34);
            g.particles.text(a.x, a.y - 26, '🌀 LASER FLIP!', '#38bdf8', 15);
            for (const o of actors) {
              if (o !== a && Math.hypot(o.x - a.x, o.y - a.y) < 115) {
                const ang = Math.atan2(o.y - a.y, o.x - a.x);
                o.vx += Math.cos(ang) * 420; o.vy += Math.sin(ang) * 420;
                o.lastHitBy = a.idx;
              }
            }
          }
        });

        // Player-player ramming collisions
        for (let i = 0; i < actors.length; i++) {
          for (let j = i + 1; j < actors.length; j++) {
            const a = actors[i], b = actors[j];
            const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
            if (d < 36 && d > 0.1) {
              const nx = dx / d, ny = dy / d;
              const fA = a.dashT > 0 ? 440 : 180, fB = b.dashT > 0 ? 440 : 180;
              b.vx += nx * fA; b.vy += ny * fA; a.vx -= nx * fB; a.vy -= ny * fB;
              if (a.dashT > 0) { b.lastHitBy = a.idx; A.bonk(); }
              if (b.dashT > 0) { a.lastHitBy = b.idx; A.bonk(); }
            }
          }
        }

        // Power Bumpers
        for (const bp of bumpers) {
          if (bp.hit > 0) bp.hit -= dt;
          for (const a of actors) {
            const dx = a.x - bp.x, dy = a.y - bp.y, d = Math.hypot(dx, dy);
            if (d < bp.r + 18 && d > 0.1) {
              a.vx = (dx / d) * 480; a.vy = (dy / d) * 480;
              bp.hit = 0.28; a.score += 8; A.boing();
              g.particles.ring(bp.x, bp.y, '#facc15', 55, 0.22);
            }
          }
        }

        // Collect Plasma Gems
        for (let i = gems.length - 1; i >= 0; i--) {
          const gm = gems[i];
          for (const a of actors) {
            if (Math.hypot(a.x - gm.x, a.y - gm.y) < 30) {
              a.score += gm.val * g.getChaosMult(); a.extra++;
              A.coin(); g.particles.burst(gm.x, gm.y, '#facc15', 8, 130);
              gems[i] = { x: 110 + Math.random() * 680, y: 110 + Math.random() * 340, val: 25 };
              break;
            }
          }
        }

        // Rotating Laser Beams check
        for (const a of actors) {
          a.score += dt * 4.5;
          if (a.invulnT > 0) continue;
          for (let b = 0; b < beamCount; b++) {
            const ba = laserAng + (b / beamCount) * Math.PI * 2;
            const bx = Math.cos(ba), by = Math.sin(ba);
            const rx = a.x - cx, ry = a.y - cy;
            const proj = rx * bx + ry * by;
            if (proj > 22 && proj < 395) {
              const perp = Math.abs(rx * (-by) + ry * bx);
              if (perp < 19) {
                a.invulnT = 1.1; a.stunT = 0.55;
                a.score = Math.max(0, a.score - 22);
                A.boom(); g.shake(0.16);
                g.particles.burst(a.x, a.y, '#ef4444', 14, 190);
                if (a.lastHitBy >= 0 && a.lastHitBy !== a.idx) {
                  const killer = actors[a.lastHitBy];
                  if (killer) {
                    killer.kos++; killer.score += 45 * g.getChaosMult();
                    g.particles.text(killer.x, killer.y - 26, `⚡ +45 KO!`, '#4ade80', 15);
                  }
                }
                break;
              }
            }
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        ctx.fillStyle = '#090d1c'; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECOR) window.HH.DECOR.draw(ctx, 'laserfloor', g.W, g.H, t);

        // Glowing Cyber Grid Floor
        ctx.strokeStyle = 'rgba(56,189,248,0.14)'; ctx.lineWidth = 1.5;
        for (let x = 60; x < g.W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 76); ctx.lineTo(x, g.H); ctx.stroke(); }
        for (let y = 90; y < g.H; y += 54) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(g.W, y); ctx.stroke(); }

        // Rotating Laser Beams from Center Emitter
        for (let b = 0; b < beamCount; b++) {
          const ba = laserAng + (b / beamCount) * Math.PI * 2;
          const ex = cx + Math.cos(ba) * 395, ey = cy + Math.sin(ba) * 395;
          ctx.strokeStyle = 'rgba(239,68,68,0.34)'; ctx.lineWidth = 18;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
          ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 7;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
          ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
        }
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Power Bumpers
        for (const bp of bumpers) {
          ctx.fillStyle = bp.hit > 0 ? '#facc15' : '#0284c7';
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.arc(bp.x, bp.y, bp.r + (bp.hit > 0 ? 4 : 0), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        // Gems
        for (const gm of gems) {
          ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(gm.x, gm.y + Math.sin(t * 5 + gm.x) * 3, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        drawActors(g, actors, now);
        g.drawMultiHud(actors, timeLeft, DURATION, `⚡ LASER GRID · ${actors.length}P LIVE`);
      }
    };
  }

  // ===========================================================================
  // GAME 32: MEGA BOMB TAG ROYALE (2–8P Simultaneous!)
  // ===========================================================================
  function createBombTagRoyale(g) {
    const DURATION = 28.0;
    const A = window.HH.Audio;
    const actors = makeActors(g, 'ring', 450, 290, 250, 130);
    let timeLeft = DURATION, bombHolder = Math.floor(Math.random() * actors.length), bombTimer = 5.5, tagCd = 0;
    const pads = [{ x: 145, y: 165, to: 1 }, { x: 755, y: 415, to: 0 }];
    const coins = [];
    for (let i = 0; i < 6; i++) coins.push({ x: 130 + Math.random() * 640, y: 120 + Math.random() * 320 });
    g.setupMultiControls(actors, '💨 SPEED DASH', '🌀 WARP SWAP');

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { finishAll(g, actors, a => `Tags:${a.kos} · Coins:${a.extra}`); return; }
        if (tagCd > 0) tagCd -= dt;
        bombTimer -= dt;

        // Bomb Explosion!
        if (bombTimer <= 0) {
          const victim = actors[bombHolder];
          victim.score = Math.max(0, victim.score - 35);
          victim.stunT = 1.0;
          A.boom(); g.shake(0.28);
          g.particles.ring(victim.x, victim.y, '#ef4444', 150, 0.4);
          g.particles.burst(victim.x, victim.y, '#f97316', 24, 240);
          g.particles.text(victim.x, victim.y - 30, '💥 KABOOM -35!', '#ef4444', 18);
          for (const a of actors) {
            if (a !== victim) a.score += 48 * g.getChaosMult();
          }
          bombHolder = (bombHolder + 1 + Math.floor(Math.random() * Math.max(1, actors.length - 1))) % actors.length;
          bombTimer = 5.2;
          tagCd = 0.6;
        }

        stepActorsPhysics(g, actors, dt, {
          baseSpd: 270, drag: 7.5,
          aiGoalFn: (a) => {
            const holder = actors[bombHolder];
            if (a.idx === bombHolder) {
              let best = null, bd = 1e9;
              for (const o of actors) if (o !== a) { const d = Math.hypot(o.x - a.x, o.y - a.y); if (d < bd) { bd = d; best = o; } }
              return { tx: best ? best.x : 450, ty: best ? best.y : 290, wantAct: bd < 120, wantSp: false };
            }
            const dH = Math.hypot(holder.x - a.x, holder.y - a.y);
            if (dH < 185) {
              return { tx: a.x + (a.x - holder.x) * 2, ty: a.y + (a.y - holder.y) * 2, wantAct: dH < 95, wantSp: false };
            }
            let bc = coins[0], bd = 1e9;
            for (const c of coins) { const d = Math.hypot(c.x - a.x, c.y - a.y); if (d < bd) { bd = d; bc = c; } }
            return { tx: bc ? bc.x : 450, ty: bc ? bc.y : 290, wantAct: false, wantSp: false };
          },
          onAction: (a, inp) => {
            a.actCd = 1.1 * a.cdMult; a.dashT = 0.28;
            const d = Math.hypot(inp.ix, inp.iy) || 1;
            a.vx += (inp.ix / d || a.facing) * 390; a.vy += (inp.iy / d) * 390;
            A.dash(); g.particles.ring(a.x, a.y, a.color, 44, 0.22);
          },
          onSpecial: (a) => {
            a.spCd = 4.5 * a.cdMult;
            a.x = 120 + Math.random() * 660; a.y = 120 + Math.random() * 320;
            A.warp(); g.particles.ring(a.x, a.y, '#a855f7', 65, 0.3);
          }
        });

        // Bomb holder moves 14% faster so chases are thrilling!
        const bh = actors[bombHolder];
        bh.x = Math.max(48, Math.min(852, bh.x + bh.vx * 0.14 * dt));
        bh.y = Math.max(82, Math.min(486, bh.y + bh.vy * 0.14 * dt));

        // Tag transfer!
        if (tagCd <= 0) {
          for (const o of actors) {
            if (o.idx !== bombHolder && Math.hypot(o.x - bh.x, o.y - bh.y) < 36) {
              bh.score += 24 * g.getChaosMult(); bh.kos++;
              bombHolder = o.idx; tagCd = 0.55;
              A.squeak(); g.particles.ring(o.x, o.y, '#ef4444', 58, 0.28);
              g.particles.text(o.x, o.y - 26, '💣 YOU ARE IT!', '#facc15', 15);
              break;
            }
          }
        }

        // Teleport Pads & Gold Coins
        for (const a of actors) {
          if (a.idx !== bombHolder) a.score += dt * 7;
          for (const pd of pads) {
            if (Math.hypot(a.x - pd.x, a.y - pd.y) < 28 && a.invulnT <= 0) {
              const dst = pads[pd.to];
              a.x = dst.x; a.y = dst.y; a.invulnT = 1.4; A.warp();
              g.particles.ring(dst.x, dst.y, '#38bdf8', 52, 0.25);
            }
          }
          for (let i = 0; i < coins.length; i++) {
            if (Math.hypot(a.x - coins[i].x, a.y - coins[i].y) < 28) {
              a.score += 20 * g.getChaosMult(); a.extra++; A.coin();
              coins[i] = { x: 110 + Math.random() * 680, y: 115 + Math.random() * 330 };
            }
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        ctx.fillStyle = '#141122'; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECOR) window.HH.DECOR.draw(ctx, 'hotpotato', g.W, g.H, t);

        // Conveyor Speed Strip across center
        ctx.fillStyle = 'rgba(250,204,21,0.12)';
        ctx.fillRect(140, 268, 620, 44);
        ctx.strokeStyle = 'rgba(250,204,21,0.35)'; ctx.lineWidth = 2; ctx.strokeRect(140, 268, 620, 44);

        // Paired Teleport Pads
        for (const pd of pads) {
          ctx.fillStyle = 'rgba(56,189,248,0.28)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(pd.x, pd.y, 26 + Math.sin(t * 6) * 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🌀', pd.x, pd.y);
        }

        // Coins
        for (const c of coins) {
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(c.x, c.y, 10, 0, Math.PI * 2); ctx.fill();
        }

        // Danger Ring around Bomb Holder!
        const bh = actors[bombHolder];
        ctx.strokeStyle = bombTimer < 2 ? '#ef4444' : '#f97316'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(bh.x, bh.y, 34 + Math.sin(t * 18) * 5, 0, Math.PI * 2); ctx.stroke();

        drawActors(g, actors, now, a => ({
          badge: a.idx === bombHolder ? `💣 ${bombTimer.toFixed(1)}s` : ''
        }));
        g.drawMultiHud(actors, timeLeft, DURATION, `💣 BOMB: ${bombTimer.toFixed(1)}s`);
      }
    };
  }

  // ===========================================================================
  // GAME 33: CROWN-HILL VOLCANO KING (2–8P Simultaneous!)
  // ===========================================================================
  function createCrownHillKing(g) {
    const DURATION = 28.0;
    const A = window.HH.Audio;
    const actors = makeActors(g, 'ring', 450, 290, 255, 130);
    const hills = [
      { x: 450, y: 285, r: 92 }, { x: 225, y: 205, r: 84 },
      { x: 675, y: 205, r: 84 }, { x: 450, y: 395, r: 86 }
    ];
    let timeLeft = DURATION, activeHill = 0, shiftT = 7.0;
    g.setupMultiControls(actors, '💪 BODY SLAM', '🌋 QUAKE PUSH');

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { finishAll(g, actors, a => `Hill:${Math.round(a.extra)}s · KOs:${a.kos}`); return; }
        shiftT -= dt;
        if (shiftT <= 0) {
          shiftT = 6.8;
          activeHill = (activeHill + 1) % hills.length;
          A.crown();
          const h = hills[activeHill];
          g.particles.ring(h.x, h.y, '#facc15', h.r + 30, 0.45);
          g.particles.text(h.x, h.y - 20, '👑 NEW CROWN HILL!', '#facc15', 18);
        }
        const h = hills[activeHill];

        stepActorsPhysics(g, actors, dt, {
          baseSpd: 262, drag: 6.2,
          aiGoalFn: (a) => {
            const d = Math.hypot(h.x - a.x, h.y - a.y);
            let nearRival = false;
            for (const o of actors) if (o !== a && Math.hypot(o.x - a.x, o.y - a.y) < 75) nearRival = true;
            return { tx: h.x, ty: h.y, wantAct: nearRival && d < h.r + 40, wantSp: nearRival && d < h.r };
          },
          onAction: (a, inp) => {
            a.actCd = 0.85 * a.cdMult; a.dashT = 0.25;
            const d = Math.hypot(inp.ix, inp.iy) || 1;
            a.vx += (inp.ix / d || a.facing) * 380; a.vy += (inp.iy / d) * 380;
            A.sword(); g.particles.ring(a.x, a.y, a.color, 55, 0.24);
            for (const o of actors) {
              if (o !== a && Math.hypot(o.x - a.x, o.y - a.y) < 62) {
                const ang = Math.atan2(o.y - a.y, o.x - a.x);
                o.vx += Math.cos(ang) * 460; o.vy += Math.sin(ang) * 460;
                o.stunT = 0.35; a.kos++; a.score += 18 * g.getChaosMult(); A.bonk();
              }
            }
          },
          onSpecial: (a) => {
            a.spCd = 4.0 * a.cdMult;
            A.boom(); g.shake(0.18);
            g.particles.ring(a.x, a.y, '#f97316', 135, 0.35);
            for (const o of actors) {
              if (o !== a && Math.hypot(o.x - a.x, o.y - a.y) < 135) {
                const ang = Math.atan2(o.y - a.y, o.x - a.x);
                o.vx += Math.cos(ang) * 540; o.vy += Math.sin(ang) * 540;
                o.stunT = 0.55; a.kos++; a.score += 24 * g.getChaosMult();
              }
            }
          }
        });

        // Award Crown-Hill points!
        for (const a of actors) {
          const inHill = Math.hypot(a.x - h.x, a.y - h.y) < h.r;
          a.badge = inHill ? '👑' : '';
          if (inHill) {
            a.extra += dt;
            a.score += dt * 34 * g.getChaosMult();
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        const bg = ctx.createLinearGradient(0, 0, 0, g.H);
        bg.addColorStop(0, '#2c0b0e'); bg.addColorStop(1, '#581c1c');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECOR) window.HH.DECOR.draw(ctx, 'kinghill', g.W, g.H, t);

        // Draw 4 Stone Mesas + Glowing Active Golden Hill
        hills.forEach((h, i) => {
          const act = i === activeHill;
          ctx.fillStyle = act ? 'rgba(250,204,21,0.28)' : 'rgba(51,65,85,0.45)';
          ctx.strokeStyle = act ? '#facc15' : 'rgba(148,163,184,0.35)';
          ctx.lineWidth = act ? 5 : 2;
          ctx.beginPath(); ctx.arc(h.x, h.y, h.r + (act ? Math.sin(t * 8) * 3 : 0), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (act) {
            ctx.font = '32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('👑', h.x, h.y);
          }
        });

        drawActors(g, actors, now);
        g.drawMultiHud(actors, timeLeft, DURATION, `👑 HILL SHIFT: ${shiftT.toFixed(1)}s`);
      }
    };
  }

  // ===========================================================================
  // GAME 34: METEOR SHOWER SURVIVAL DOME (2–8P Simultaneous!)
  // ===========================================================================
  function createMeteorDome(g) {
    const DURATION = 28.0;
    const A = window.HH.Audio;
    const actors = makeActors(g, 'ring', 450, 290, 220, 120);
    let timeLeft = DURATION, spawnT = 0.55;
    const meteors = []; // { x, y, r, t, maxT }
    const pods = [];
    for (let i = 0; i < 5; i++) pods.push({ x: 120 + Math.random() * 660, y: 120 + Math.random() * 320 });
    g.setupMultiControls(actors, '🚀 DODGE DASH', '🛡️ SHOCK SHOVE');

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { finishAll(g, actors, a => `Pods:${a.extra} · Hits:${a.kos}`); return; }

        spawnT -= dt;
        if (spawnT <= 0) {
          spawnT = Math.max(0.28, 0.62 - (DURATION - timeLeft) * 0.012);
          meteors.push({ x: 95 + Math.random() * 710, y: 115 + Math.random() * 330, r: 44 + Math.random() * 24, t: 1.15, maxT: 1.15 });
        }

        stepActorsPhysics(g, actors, dt, {
          baseSpd: 275, drag: 7.2,
          aiGoalFn: (a) => {
            for (const m of meteors) {
              const d = Math.hypot(m.x - a.x, m.y - a.y);
              if (d < m.r + 36) return { tx: a.x + (a.x - m.x) * 3, ty: a.y + (a.y - m.y) * 3, wantAct: d < m.r + 12, wantSp: false };
            }
            let bp = pods[0], bd = 1e9;
            for (const p of pods) { const d = Math.hypot(p.x - a.x, p.y - a.y); if (d < bd) { bd = d; bp = p; } }
            return { tx: bp ? bp.x : 450, ty: bp ? bp.y : 290, wantAct: false, wantSp: false };
          },
          onAction: (a, inp) => {
            a.actCd = 1.0 * a.cdMult; a.dashT = 0.25; a.invulnT = Math.max(a.invulnT, 0.25);
            const d = Math.hypot(inp.ix, inp.iy) || 1;
            a.vx += (inp.ix / d || a.facing) * 410; a.vy += (inp.iy / d) * 410;
            A.dash(); g.particles.ring(a.x, a.y, '#38bdf8', 46, 0.22);
          },
          onSpecial: (a) => {
            a.spCd = 3.8 * a.cdMult;
            A.warp(); g.particles.ring(a.x, a.y, '#a855f7', 120, 0.3);
            for (const o of actors) {
              if (o !== a && Math.hypot(o.x - a.x, o.y - a.y) < 120) {
                const ang = Math.atan2(o.y - a.y, o.x - a.x);
                o.vx += Math.cos(ang) * 490; o.vy += Math.sin(ang) * 490;
              }
            }
          }
        });

        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.t -= dt;
          if (m.t <= 0) {
            A.boom(); g.shake(0.12);
            g.particles.ring(m.x, m.y, '#f97316', m.r * 1.4, 0.32);
            g.particles.burst(m.x, m.y, '#facc15', 14, 190);
            for (const a of actors) {
              if (a.invulnT <= 0 && Math.hypot(a.x - m.x, a.y - m.y) < m.r + 14) {
                a.score = Math.max(0, a.score - 25); a.stunT = 0.65; a.invulnT = 1.0; a.kos++;
                g.particles.text(a.x, a.y - 24, '☄️ HIT -25!', '#ef4444', 14);
              }
            }
            meteors.splice(i, 1);
          }
        }

        for (const a of actors) {
          a.score += dt * 7;
          for (let i = 0; i < pods.length; i++) {
            if (Math.hypot(a.x - pods[i].x, a.y - pods[i].y) < 30) {
              a.score += 38 * g.getChaosMult(); a.extra++; A.coin();
              g.particles.ring(pods[i].x, pods[i].y, '#facc15', 45, 0.25);
              pods[i] = { x: 100 + Math.random() * 700, y: 110 + Math.random() * 340 };
            }
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        ctx.fillStyle = '#070b18'; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECOR) window.HH.DECOR.draw(ctx, 'meteors', g.W, g.H, t);

        // Space Dome Floor Ring
        ctx.strokeStyle = 'rgba(56,189,248,0.28)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(450, 290, 390, 195, 0, 0, Math.PI * 2); ctx.stroke();

        // Meteor Target Shadows & Falling Meteors
        for (const m of meteors) {
          const p = 1 - (m.t / m.maxT);
          ctx.fillStyle = `rgba(239,68,68,${0.18 + p * 0.32})`;
          ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(m.x, m.y, m.r * p, 0, Math.PI * 2); ctx.stroke();
          // Meteor rock falling from top
          const ry = m.y - (1 - p) * 280;
          ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(m.x, ry, 16, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(m.x - 3, ry - 3, 7, 0, Math.PI * 2); ctx.fill();
        }

        // Golden Star Pods
        for (const p of pods) {
          ctx.font = '24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('⭐', p.x, p.y + Math.sin(t * 5 + p.x) * 4);
        }

        drawActors(g, actors, now);
        g.drawMultiHud(actors, timeLeft, DURATION, `☄️ METEOR DOME · ${actors.length}P LIVE`);
      }
    };
  }

  // ===========================================================================
  // GAME 35: DIAMOND MINECART GOLD RUSH (2–8P Simultaneous!)
  // ===========================================================================
  function createMinecartGoldRush(g) {
    const DURATION = 28.0;
    const A = window.HH.Audio;
    const actors = makeActors(g, 'ring', 450, 290, 230, 125);
    let timeLeft = DURATION;
    const tracks = [165, 295, 425];
    const carts = tracks.map((y, i) => ({ x: i % 2 === 0 ? -60 : 960, y, vx: (i % 2 === 0 ? 1 : -1) * (250 + i * 35) }));
    const gems = [];
    function spawnGem() {
      const r = Math.random();
      return {
        x: 90 + Math.random() * 720, y: 110 + Math.random() * 345,
        kind: r < 0.25 ? 'diamond' : r < 0.6 ? 'ruby' : 'gold',
        icon: r < 0.25 ? '💎' : r < 0.6 ? '❤️' : '🪙',
        pts: r < 0.25 ? 48 : r < 0.6 ? 30 : 20
      };
    }
    for (let i = 0; i < 9; i++) gems.push(spawnGem());
    g.setupMultiControls(actors, '⛏️ PICK DASH', '🧨 TNT BLAST');

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { finishAll(g, actors, a => `Gems:${a.extra} · Blasts:${a.kos}`); return; }

        for (const c of carts) {
          c.x += c.vx * dt;
          if (c.vx > 0 && c.x > g.W + 70) c.x = -70;
          if (c.vx < 0 && c.x < -70) c.x = g.W + 70;
        }

        stepActorsPhysics(g, actors, dt, {
          baseSpd: 266, drag: 7.5,
          aiGoalFn: (a) => {
            for (const c of carts) {
              if (Math.abs(a.y - c.y) < 34 && Math.abs(a.x - c.x) < 130) {
                return { tx: a.x, ty: a.y + (a.y < c.y ? -90 : 90), wantAct: true, wantSp: false };
              }
            }
            let best = gems[0], bv = -1;
            for (const gm of gems) {
              const v = gm.pts / (Math.hypot(gm.x - a.x, gm.y - a.y) + 40);
              if (v > bv) { bv = v; best = gm; }
            }
            return { tx: best ? best.x : 450, ty: best ? best.y : 290, wantAct: false, wantSp: Math.random() < 0.01 };
          },
          onAction: (a, inp) => {
            a.actCd = 0.9 * a.cdMult; a.dashT = 0.25;
            const d = Math.hypot(inp.ix, inp.iy) || 1;
            a.vx += (inp.ix / d || a.facing) * 380; a.vy += (inp.iy / d) * 380;
            A.dash();
          },
          onSpecial: (a) => {
            a.spCd = 4.0 * a.cdMult;
            A.boom(); g.shake(0.16);
            g.particles.ring(a.x, a.y, '#f97316', 120, 0.35);
            for (const o of actors) {
              if (o !== a && Math.hypot(o.x - a.x, o.y - a.y) < 120) {
                const ang = Math.atan2(o.y - a.y, o.x - a.x);
                o.vx += Math.cos(ang) * 440; o.vy += Math.sin(ang) * 440;
                o.stunT = 0.5;
                const steal = Math.min(25, Math.floor(o.score * 0.15));
                o.score -= steal; a.score += steal + 15; a.kos++;
              }
            }
          }
        });

        for (const a of actors) {
          for (let i = 0; i < gems.length; i++) {
            if (Math.hypot(a.x - gems[i].x, a.y - gems[i].y) < 30) {
              a.score += gems[i].pts * g.getChaosMult(); a.extra++; A.coin();
              g.particles.burst(gems[i].x, gems[i].y, '#38bdf8', 9, 140);
              gems[i] = spawnGem();
            }
          }
          if (a.invulnT <= 0) {
            for (const c of carts) {
              if (Math.abs(a.x - c.x) < 42 && Math.abs(a.y - c.y) < 26) {
                a.invulnT = 1.1; a.stunT = 0.6; a.score = Math.max(0, a.score - 22);
                a.vx = c.vx * 1.1; A.bonk(); g.shake(0.14);
                g.particles.text(a.x, a.y - 24, '🚃 CART BONK -22!', '#ef4444', 14);
              }
            }
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        ctx.fillStyle = '#181024'; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECOR) window.HH.DECOR.draw(ctx, 'goldrush', g.W, g.H, t);

        // 3 Iron Minecart Tracks
        for (const ty of tracks) {
          ctx.fillStyle = '#334155'; ctx.fillRect(0, ty - 14, g.W, 4); ctx.fillRect(0, ty + 10, g.W, 4);
          ctx.fillStyle = '#78350f';
          for (let x = 15; x < g.W; x += 34) ctx.fillRect(x, ty - 18, 6, 36);
        }

        // Rolling Minecarts
        for (const c of carts) {
          ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
          window.HH.GFX.roundRect(ctx, c.x - 32, c.y - 18, 64, 34, 6); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(c.x, c.y - 12, 12, Math.PI, 0); ctx.fill();
        }

        // Glittering Gems
        for (const gm of gems) {
          ctx.font = '24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(gm.icon, gm.x, gm.y + Math.sin(t * 5 + gm.x) * 3);
        }

        drawActors(g, actors, now);
        g.drawMultiHud(actors, timeLeft, DURATION, `💎 GOLD RUSH · ${actors.length}P LIVE`);
      }
    };
  }

  // ===========================================================================
  // GAME 36: SUPER-CHARGED DODGEBALL STADIUM (2–8P Simultaneous!)
  // ===========================================================================
  function createDodgeballStadium(g) {
    const DURATION = 28.0;
    const A = window.HH.Audio;
    const actors = makeActors(g, 'ring', 450, 290, 250, 130);
    let timeLeft = DURATION;
    const balls = [0, 1, 2, 3, 4].map(i => ({
      x: 210 + i * 120, y: 290, vx: 0, vy: 0,
      owner: -1, live: false, superBall: i === 2, life: 0
    }));
    g.setupMultiControls(actors, '🏐 THROW BALL', '🛡️ CATCH / DEFLECT');

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { finishAll(g, actors, a => `Dodge KOs:${a.kos}`); return; }

        stepActorsPhysics(g, actors, dt, {
          baseSpd: 268, drag: 7.2,
          aiGoalFn: (a) => {
            const held = balls.find(b => b.owner === a.idx);
            if (held) {
              let best = null, bd = 1e9;
              for (const o of actors) if (o !== a) { const d = Math.hypot(o.x - a.x, o.y - a.y); if (d < bd) { bd = d; best = o; } }
              return { tx: best ? best.x : 450, ty: best ? best.y : 290, wantAct: bd < 320, wantSp: false };
            }
            // Dodge live ball
            for (const b of balls) {
              if (b.live && b.owner !== a.idx && Math.hypot(b.x - a.x, b.y - a.y) < 110) {
                return { tx: a.x - b.vy, ty: a.y + b.vx, wantAct: false, wantSp: true };
              }
            }
            let loose = balls.find(b => b.owner < 0 && !b.live) || balls[0];
            return { tx: loose.x, ty: loose.y, wantAct: false, wantSp: false };
          },
          onAction: (a) => {
            const held = balls.find(b => b.owner === a.idx);
            if (!held) return;
            // Aim at nearest rival
            let target = null, bd = 1e9;
            for (const o of actors) if (o !== a) { const d = Math.hypot(o.x - a.x, o.y - a.y); if (d < bd) { bd = d; target = o; } }
            const ang = target ? Math.atan2(target.y - a.y, target.x - a.x) : (a.facing >= 0 ? 0 : Math.PI);
            const spd = held.superBall ? 660 : 540;
            held.owner = a.idx; held.live = true; held.life = 1.65;
            held.vx = Math.cos(ang) * spd; held.vy = Math.sin(ang) * spd;
            a.actCd = 0.45 * a.cdMult;
            A.whoosh(); g.particles.burst(a.x, a.y, '#facc15', 6, 130);
          },
          onSpecial: (a) => {
            a.spCd = 2.4 * a.cdMult; a.dashT = 0.35;
            A.shield(); g.particles.ring(a.x, a.y, '#38bdf8', 58, 0.25);
          }
        });

        // Update Dodgeballs
        for (const b of balls) {
          if (b.live) {
            b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
            if (b.x < 46 || b.x > 854) { b.vx *= -0.9; b.x = Math.max(46, Math.min(854, b.x)); A.boing(); }
            if (b.y < 82 || b.y > 488) { b.vy *= -0.9; b.y = Math.max(82, Math.min(488, b.y)); A.boing(); }
            for (const a of actors) {
              if (a.idx === b.owner) continue;
              if (Math.hypot(a.x - b.x, a.y - b.y) < 30) {
                if (a.dashT > 0) {
                  // Perfect Catch / Deflect!
                  b.owner = a.idx; b.vx *= -1.1; b.vy *= -1.1; b.life = 1.4;
                  a.score += 35 * g.getChaosMult(); A.perfect();
                  g.particles.text(a.x, a.y - 26, '🛡️ DEFLECT +35!', '#38bdf8', 15);
                } else {
                  const thrower = actors[b.owner];
                  const pts = (b.superBall ? 75 : 52) * g.getChaosMult();
                  if (thrower) { thrower.kos++; thrower.score += pts; }
                  a.stunT = 0.65; a.score = Math.max(0, a.score - 15);
                  a.vx += b.vx * 0.55; a.vy += b.vy * 0.55;
                  b.live = false; b.owner = -1; b.vx *= 0.2; b.vy *= 0.2;
                  A.ko(); g.shake(0.18);
                  g.particles.burst(a.x, a.y, '#ef4444', 16, 200);
                  g.particles.text(a.x, a.y - 28, `💥 SMACKED! +${Math.round(pts)}`, '#facc15', 16);
                }
                break;
              }
            }
            if (b.life <= 0) { b.live = false; b.owner = -1; b.vx = 0; b.vy = 0; }
          } else if (b.owner >= 0) {
            const o = actors[b.owner];
            b.x = o.x + o.facing * 20; b.y = o.y - 2;
          } else {
            // Loose ball pickup
            for (const a of actors) {
              if (!balls.some(x => x.owner === a.idx && !x.live) && Math.hypot(a.x - b.x, a.y - b.y) < 30) {
                b.owner = a.idx; A.coin(); break;
              }
            }
          }
        }
        for (const a of actors) a.score += dt * 3;
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        ctx.fillStyle = '#1e1b2e'; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECOR) window.HH.DECOR.draw(ctx, 'dodgeball', g.W, g.H, t);

        // Polished Gym Court Lines
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 3;
        ctx.strokeRect(42, 78, g.W - 84, g.H - 94);
        ctx.beginPath(); ctx.moveTo(450, 78); ctx.lineTo(450, g.H - 16); ctx.stroke();
        ctx.beginPath(); ctx.arc(450, 290, 74, 0, Math.PI * 2); ctx.stroke();

        // Balls
        for (const b of balls) {
          ctx.fillStyle = b.superBall ? '#facc15' : b.live ? '#ef4444' : '#fb923c';
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(b.x, b.y, b.superBall ? 15 : 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        drawActors(g, actors, now, a => ({
          badge: balls.some(b => b.owner === a.idx && !b.live) ? '🏐' : ''
        }));
        g.drawMultiHud(actors, timeLeft, DURATION, `🏐 DODGEBALL · ${actors.length}P LIVE`);
      }
    };
  }

  // ===========================================================================
  // GAME 37: SLIPPERY ICEBERG KNOCKOUT (2–8P Simultaneous!)
  // ===========================================================================
  function createIcebergKnockout(g) {
    const DURATION = 28.0;
    const A = window.HH.Audio;
    const cx = 450, cy = 290;
    let timeLeft = DURATION, iceR = 205;
    const actors = makeActors(g, 'ring', cx, cy, 130, 95);
    const fish = [];
    for (let i = 0; i < 4; i++) fish.push({ x: cx + (Math.random() - 0.5) * 200, y: cy + (Math.random() - 0.5) * 140 });
    g.setupMultiControls(actors, '🧊 SLIDE TACKLE', '❄️ BLIZZARD PUSH');

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { finishAll(g, actors, a => `Ring-Outs:${a.kos} · Fish:${a.extra}`); return; }
        iceR = Math.max(115, 205 - (DURATION - timeLeft) * 3.1);

        // Low drag = genuine fun slippery ice physics!
        stepActorsPhysics(g, actors, dt, {
          baseSpd: 260, drag: 2.3, minX: 25, maxX: 875, minY: 65, maxY: 505, bounce: 0.2,
          aiGoalFn: (a) => {
            const distC = Math.hypot(a.x - cx, a.y - cy);
            if (distC > iceR * 0.72) return { tx: cx, ty: cy, wantAct: distC > iceR * 0.85, wantSp: false };
            let target = null, bd = 1e9;
            for (const o of actors) if (o !== a) { const d = Math.hypot(o.x - a.x, o.y - a.y); if (d < bd) { bd = d; target = o; } }
            return { tx: target ? target.x : cx, ty: target ? target.y : cy, wantAct: bd < 85, wantSp: bd < 95 };
          },
          onAction: (a, inp) => {
            a.actCd = 0.9 * a.cdMult; a.dashT = 0.3;
            const d = Math.hypot(inp.ix, inp.iy) || 1;
            a.vx += (inp.ix / d || a.facing) * 370; a.vy += (inp.iy / d) * 370;
            A.dash(); g.particles.burst(a.x, a.y, '#bae6fd', 8, 130);
          },
          onSpecial: (a) => {
            a.spCd = 3.8 * a.cdMult;
            A.whoosh(); g.shake(0.15);
            g.particles.ring(a.x, a.y, '#7dd3fc', 130, 0.35);
            for (const o of actors) {
              if (o !== a && Math.hypot(o.x - a.x, o.y - a.y) < 130) {
                const ang = Math.atan2(o.y - a.y, o.x - a.x);
                o.vx += Math.cos(ang) * 460; o.vy += Math.sin(ang) * 460;
                o.lastHitBy = a.idx;
              }
            }
          }
        });

        // Slippery Ice Collisions!
        for (let i = 0; i < actors.length; i++) {
          for (let j = i + 1; j < actors.length; j++) {
            const a = actors[i], b = actors[j];
            const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
            if (d < 36 && d > 0.1) {
              const nx = dx / d, ny = dy / d;
              const pA = a.dashT > 0 ? 450 : 210, pB = b.dashT > 0 ? 450 : 210;
              b.vx += nx * pA; b.vy += ny * pA; a.vx -= nx * pB; a.vy -= ny * pB;
              if (a.dashT > 0) b.lastHitBy = a.idx;
              if (b.dashT > 0) a.lastHitBy = b.idx;
              A.bonk();
            }
          }
        }

        // Splash Ring-Out Check + Golden Fish
        for (const a of actors) {
          a.score += dt * 7;
          for (let i = 0; i < fish.length; i++) {
            if (Math.hypot(a.x - fish[i].x, a.y - fish[i].y) < 28) {
              a.score += 32 * g.getChaosMult(); a.extra++; A.coin();
              const ang = Math.random() * Math.PI * 2, r = Math.random() * (iceR - 35);
              fish[i] = { x: cx + Math.cos(ang) * r, y: cy + Math.sin(ang) * r };
            }
          }
          if (Math.hypot(a.x - cx, a.y - cy) > iceR + 12) {
            A.ko(); g.shake(0.18);
            g.particles.ring(a.x, a.y, '#38bdf8', 75, 0.35);
            g.particles.text(a.x, a.y - 24, '💦 SPLASHED!', '#38bdf8', 16);
            a.score = Math.max(0, a.score - 25);
            if (a.lastHitBy >= 0 && a.lastHitBy !== a.idx) {
              const k = actors[a.lastHitBy];
              if (k) { k.kos++; k.score += 62 * g.getChaosMult(); g.particles.text(k.x, k.y - 26, '+62 RING-OUT!', '#facc15', 16); }
            }
            const ang = Math.random() * Math.PI * 2;
            a.x = cx + Math.cos(ang) * 45; a.y = cy + Math.sin(ang) * 45;
            a.vx = 0; a.vy = 0; a.lastHitBy = -1;
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        const sea = ctx.createRadialGradient(cx, cy, iceR * 0.6, cx, cy, 520);
        sea.addColorStop(0, '#0369a1'); sea.addColorStop(1, '#082f49');
        ctx.fillStyle = sea; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECOR) window.HH.DECOR.draw(ctx, 'iceknock', g.W, g.H, t);

        // Floating Iceberg Slab
        ctx.fillStyle = '#0284c7';
        ctx.beginPath(); ctx.arc(cx, cy + 12, iceR + 4, 0, Math.PI * 2); ctx.fill();
        const iceG = ctx.createRadialGradient(cx - 40, cy - 40, 20, cx, cy, iceR);
        iceG.addColorStop(0, '#f0f9ff'); iceG.addColorStop(1, '#bae6fd');
        ctx.fillStyle = iceG; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(cx, cy, iceR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Golden Fish Pickups
        for (const f of fish) {
          ctx.font = '22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('🐟', f.x, f.y + Math.sin(t * 5 + f.x) * 3);
        }

        drawActors(g, actors, now);
        g.drawMultiHud(actors, timeLeft, DURATION, `🧊 ICEBERG R:${Math.round(iceR)}m`);
      }
    };
  }

  // ===========================================================================
  // GAME 38: HAUNTED MANSION LANTERN HUNT (2–8P Simultaneous!)
  // ===========================================================================
  function createHauntedLantern(g) {
    const DURATION = 28.0;
    const A = window.HH.Audio;
    const actors = makeActors(g, 'ring', 450, 290, 240, 125);
    let timeLeft = DURATION;
    const ghosts = [0, 1, 2, 3].map(i => ({ x: 180 + i * 175, y: 170 + (i % 2) * 210, vx: 95, vy: 80 }));
    const orbs = [];
    for (let i = 0; i < 8; i++) orbs.push({ x: 100 + Math.random() * 700, y: 110 + Math.random() * 340, lantern: i === 0 });
    g.setupMultiControls(actors, '🔦 FLASH ZAP', '👻 SCARE PULSE');

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { finishAll(g, actors, a => `Orbs:${a.extra} · Ghosts:${a.kos}`); return; }

        for (const gh of ghosts) {
          gh.x += gh.vx * dt; gh.y += gh.vy * dt;
          if (gh.x < 70 || gh.x > 830) gh.vx *= -1;
          if (gh.y < 100 || gh.y > 465) gh.vy *= -1;
        }

        stepActorsPhysics(g, actors, dt, {
          baseSpd: 268, drag: 7.4,
          aiGoalFn: (a) => {
            if (a.dashT > 0) {
              const g0 = ghosts[0];
              return { tx: g0.x, ty: g0.y, wantAct: true, wantSp: false };
            }
            let best = orbs[0], bd = 1e9;
            for (const o of orbs) {
              const d = Math.hypot(o.x - a.x, o.y - a.y) * (o.lantern ? 0.5 : 1);
              if (d < bd) { bd = d; best = o; }
            }
            return { tx: best.x, ty: best.y, wantAct: false, wantSp: Math.random() < 0.01 };
          },
          onAction: (a) => {
            a.actCd = 0.85 * a.cdMult;
            A.star(); g.particles.ring(a.x, a.y, '#facc15', 95, 0.28);
            for (const gh of ghosts) {
              if (Math.hypot(gh.x - a.x, gh.y - a.y) < 105) {
                a.kos++; a.score += 50 * g.getChaosMult(); A.ko();
                g.particles.burst(gh.x, gh.y, '#c084fc', 14, 190);
                g.particles.text(gh.x, gh.y - 20, '👻 BUSTED +50!', '#4ade80', 15);
                gh.x = 100 + Math.random() * 700; gh.y = 110 + Math.random() * 340;
              }
            }
          },
          onSpecial: (a) => {
            a.spCd = 4.0 * a.cdMult;
            A.warp(); g.particles.ring(a.x, a.y, '#a855f7', 130, 0.35);
            for (const o of actors) {
              if (o !== a && Math.hypot(o.x - a.x, o.y - a.y) < 130) {
                const ang = Math.atan2(o.y - a.y, o.x - a.x);
                o.vx += Math.cos(ang) * 440; o.vy += Math.sin(ang) * 440;
                o.stunT = 0.45; a.score += 18;
              }
            }
          }
        });

        for (const a of actors) {
          for (let i = 0; i < orbs.length; i++) {
            const ob = orbs[i];
            if (Math.hypot(a.x - ob.x, a.y - ob.y) < 30) {
              if (ob.lantern) {
                a.dashT = 4.0; a.score += 55 * g.getChaosMult(); A.crown();
                g.particles.text(a.x, a.y - 26, '🏮 SUPER LANTERN!', '#facc15', 16);
              } else {
                a.score += 28 * g.getChaosMult(); A.coin();
              }
              a.extra++;
              orbs[i] = { x: 95 + Math.random() * 710, y: 110 + Math.random() * 340, lantern: ob.lantern };
            }
          }
          for (const gh of ghosts) {
            if (Math.hypot(a.x - gh.x, a.y - gh.y) < 32) {
              if (a.dashT > 0) {
                a.kos++; a.score += 55 * g.getChaosMult(); A.ko();
                gh.x = 100 + Math.random() * 700; gh.y = 110 + Math.random() * 340;
              } else if (a.invulnT <= 0) {
                a.invulnT = 1.1; a.score = Math.max(0, a.score - 18); A.bonk();
              }
            }
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        ctx.fillStyle = '#0d091a'; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECOR) window.HH.DECOR.draw(ctx, 'ghosttag', g.W, g.H, t);

        // Glowing Orbs & Power Lanterns
        for (const ob of orbs) {
          ctx.fillStyle = ob.lantern ? 'rgba(250,204,21,0.32)' : 'rgba(56,189,248,0.22)';
          ctx.beginPath(); ctx.arc(ob.x, ob.y, ob.lantern ? 26 : 16, 0, Math.PI * 2); ctx.fill();
          ctx.font = ob.lantern ? '24px sans-serif' : '18px sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(ob.lantern ? '🏮' : '🔮', ob.x, ob.y + Math.sin(t * 5 + ob.x) * 3);
        }

        // Roaming Neon Ghosts
        for (const gh of ghosts) {
          ctx.font = '30px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('👻', gh.x, gh.y + Math.sin(t * 6 + gh.x) * 4);
        }

        drawActors(g, actors, now, a => ({ badge: a.dashT > 0 ? '🏮' : '' }));
        g.drawMultiHud(actors, timeLeft, DURATION, `👻 HAUNTED HUNT · ${actors.length}P LIVE`);
      }
    };
  }

  // ===========================================================================
  // GAME 39: BULLET-TRAIN ROOFTOP BRAWL (2–8P Simultaneous!)
  // ===========================================================================
  function createBulletTrainBrawl(g) {
    const DURATION = 28.0;
    const A = window.HH.Audio;
    const actors = makeActors(g, 'row', 450, 290);
    let timeLeft = DURATION, scroll = 0, signX = 1100, signLaneY = 230;
    const cases = [0, 1, 2, 3].map(i => ({ x: 180 + i * 180, y: 240 + (i % 2) * 90 }));
    g.setupMultiControls(actors, '👊 UPPERCUT', '⚡ AIR VAULT');

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { finishAll(g, actors, a => `KOs:${a.kos} · Loot:${a.extra}`); return; }
        scroll += 480 * dt;
        signX -= 430 * dt;
        if (signX < -120) {
          signX = 1040;
          signLaneY = [215, 290, 365][Math.floor(Math.random() * 3)];
        }

        stepActorsPhysics(g, actors, dt, {
          baseSpd: 268, drag: 6.8, minX: 72, maxX: 828, minY: 165, maxY: 415, bounce: 0.25,
          aiGoalFn: (a) => {
            if (signX > a.x - 40 && signX < a.x + 170 && Math.abs(a.y - signLaneY) < 42) {
              return { tx: a.x, ty: signLaneY < 290 ? 360 : 210, wantAct: false, wantSp: true };
            }
            let bc = cases[0], bd = 1e9;
            for (const c of cases) { const d = Math.hypot(c.x - a.x, c.y - a.y); if (d < bd) { bd = d; bc = c; } }
            return { tx: bc.x, ty: bc.y, wantAct: Math.random() < 0.04, wantSp: false };
          },
          onAction: (a) => {
            a.actCd = 0.78 * a.cdMult;
            A.sword(); g.particles.ring(a.x, a.y, a.color, 64, 0.24);
            for (const o of actors) {
              if (o !== a && Math.hypot(o.x - a.x, o.y - a.y) < 70) {
                const ang = Math.atan2(o.y - a.y, o.x - a.x);
                o.vx += Math.cos(ang) * 480; o.vy += Math.sin(ang) * 480;
                o.stunT = 0.45; a.kos++; a.score += 36 * g.getChaosMult(); A.ko();
                g.particles.text(o.x, o.y - 24, '👊 +36 SMASH!', '#facc15', 15);
              }
            }
          },
          onSpecial: (a) => {
            a.spCd = 2.6 * a.cdMult; a.dashT = 0.55; a.invulnT = 0.55;
            A.boing(); g.particles.ring(a.x, a.y, '#38bdf8', 52, 0.25);
          }
        });

        for (const a of actors) {
          a.score += dt * 7;
          if (a.invulnT <= 0 && Math.abs(a.x - signX) < 38 && Math.abs(a.y - signLaneY) < 36) {
            a.invulnT = 1.0; a.stunT = 0.55; a.score = Math.max(0, a.score - 22);
            a.vx -= 280; A.bonk(); g.shake(0.14);
            g.particles.text(a.x, a.y - 24, '🚧 SIGNAL HIT -22!', '#ef4444', 14);
          }
          for (let i = 0; i < cases.length; i++) {
            if (Math.hypot(a.x - cases[i].x, a.y - cases[i].y) < 30) {
              a.score += 38 * g.getChaosMult(); a.extra++; A.coin();
              cases[i] = { x: 110 + Math.random() * 680, y: 185 + Math.random() * 205 };
            }
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        const sky = ctx.createLinearGradient(0, 0, 0, g.H);
        sky.addColorStop(0, '#0f172a'); sky.addColorStop(1, '#312e81');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECOR) window.HH.DECOR.draw(ctx, 'sumotrain', g.W, g.H, t);

        // Speeding Tracks blur
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        for (let x = -(scroll % 90); x < g.W; x += 90) {
          ctx.fillRect(x, 120, 48, 4); ctx.fillRect(x, 455, 48, 4);
        }

        // 3 Linked Bullet-Train Cars!
        for (const cx of [70, 335, 600]) {
          ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
          window.HH.GFX.roundRect(ctx, cx, 152, 248, 276, 16); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#0284c7'; ctx.fillRect(cx + 12, 162, 224, 14); ctx.fillRect(cx + 12, 404, 224, 14);
        }

        // Turbo Briefcases
        for (const c of cases) {
          ctx.font = '24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('💼', c.x, c.y + Math.sin(t * 6 + c.x) * 3);
        }

        drawActors(g, actors, now, a => ({ lift: a.dashT > 0 ? 28 : 0 }));

        // Overhead Warning Tunnel Signal sweeping across train!
        ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
        window.HH.GFX.roundRect(ctx, signX - 24, signLaneY - 26, 48, 52, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 18px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('⚠️', signX, signLaneY);

        g.drawMultiHud(actors, timeLeft, DURATION, `🚄 BULLET TRAIN · ${actors.length}P LIVE`);
      }
    };
  }

  // ===========================================================================
  // GAME 40: GALACTIC GRAVITY STAR-GRAB (2–8P Simultaneous!)
  // ===========================================================================
  function createGalacticStarGrab(g) {
    const DURATION = 28.0;
    const A = window.HH.Audio;
    const cx = 450, cy = 290;
    const actors = makeActors(g, 'ring', cx, cy, 245, 130);
    let timeLeft = DURATION;
    const stars = [];
    for (let i = 0; i < 8; i++) {
      stars.push({
        x: 100 + Math.random() * 700, y: 110 + Math.random() * 340,
        superStar: i < 2
      });
    }
    g.setupMultiControls(actors, '🚀 JET BOOST', '🌌 TRACTOR PULSE');

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { finishAll(g, actors, a => `Stars:${a.extra} · Pulses:${a.kos}`); return; }

        stepActorsPhysics(g, actors, dt, {
          baseSpd: 280, drag: 3.6,
          aiGoalFn: (a) => {
            if (Math.hypot(a.x - cx, a.y - cy) < 88) {
              return { tx: a.x + (a.x - cx) * 3, ty: a.y + (a.y - cy) * 3, wantAct: true, wantSp: false };
            }
            let best = stars[0], bd = 1e9;
            for (const s of stars) {
              const d = Math.hypot(s.x - a.x, s.y - a.y) * (s.superStar ? 0.55 : 1);
              if (d < bd) { bd = d; best = s; }
            }
            return { tx: best.x, ty: best.y, wantAct: false, wantSp: bd < 130 && Math.random() < 0.04 };
          },
          onAction: (a, inp) => {
            a.actCd = 0.85 * a.cdMult; a.dashT = 0.25;
            const d = Math.hypot(inp.ix, inp.iy) || 1;
            a.vx += (inp.ix / d || a.facing) * 390; a.vy += (inp.iy / d) * 390;
            A.dash(); g.particles.burst(a.x, a.y, '#38bdf8', 8, 150);
          },
          onSpecial: (a) => {
            a.spCd = 3.5 * a.cdMult; a.kos++;
            A.warp(); g.particles.ring(a.x, a.y, '#c084fc', 155, 0.35);
            // Pull nearby stars IN & push rivals OUT!
            for (const s of stars) {
              if (Math.hypot(s.x - a.x, s.y - a.y) < 165) {
                s.x += (a.x - s.x) * 0.65; s.y += (a.y - s.y) * 0.65;
              }
            }
            for (const o of actors) {
              if (o !== a && Math.hypot(o.x - a.x, o.y - a.y) < 145) {
                const ang = Math.atan2(o.y - a.y, o.x - a.x);
                o.vx += Math.cos(ang) * 440; o.vy += Math.sin(ang) * 440;
              }
            }
          }
        });

        // Gentle center Black-Hole Vortex pull + Star collection
        for (const a of actors) {
          const dx = cx - a.x, dy = cy - a.y, d = Math.hypot(dx, dy) || 1;
          if (d < 210) {
            a.vx += (dx / d) * 145 * dt;
            a.vy += (dy / d) * 145 * dt;
          }
          if (d < 36 && a.invulnT <= 0) {
            // Black hole warps you out and drops points!
            a.invulnT = 1.2; a.score = Math.max(0, a.score - 22); A.warp();
            const ang = Math.random() * Math.PI * 2;
            a.x = cx + Math.cos(ang) * 230; a.y = cy + Math.sin(ang) * 140;
            g.particles.text(a.x, a.y - 24, '🕳️ WARPED -22!', '#c084fc', 15);
          }
          for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            if (Math.hypot(a.x - s.x, a.y - s.y) < 30) {
              const pts = (s.superStar ? 52 : 26) * g.getChaosMult();
              a.score += pts; a.extra++;
              if (s.superStar) A.perfect(); else A.coin();
              g.particles.ring(s.x, s.y, '#facc15', 46, 0.25);
              stars[i] = { x: 95 + Math.random() * 710, y: 110 + Math.random() * 340, superStar: s.superStar };
            }
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, 520);
        bg.addColorStop(0, '#3b0764'); bg.addColorStop(0.55, '#1e1b4b'); bg.addColorStop(1, '#020617');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);
        if (window.HH.DECOR) window.HH.DECOR.draw(ctx, 'stargrab', g.W, g.H, t);

        // Swirling Center Black-Hole Vortex
        for (let r = 85; r >= 25; r -= 20) {
          ctx.strokeStyle = 'rgba(192,132,252,0.35)'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(cx, cy, r, t * 3 + r, t * 3 + r + Math.PI * 1.2); ctx.stroke();
        }
        ctx.fillStyle = '#09090b'; ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, 30, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Supernova Stars & Gems
        for (const s of stars) {
          ctx.font = s.superStar ? '26px sans-serif' : '20px sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(s.superStar ? '🌟' : '✨', s.x, s.y + Math.sin(t * 6 + s.x) * 3);
        }

        drawActors(g, actors, now);
        g.drawMultiHud(actors, timeLeft, DURATION, `🌌 GRAVITY STAR-GRAB · ${actors.length}P LIVE`);
      }
    };
  }

  return {
    createLaserGridArena,
    createBombTagRoyale,
    createCrownHillKing,
    createMeteorDome,
    createMinecartGoldRush,
    createDodgeballStadium,
    createIcebergKnockout,
    createHauntedLantern,
    createBulletTrainBrawl,
    createGalacticStarGrab
  };
})();
