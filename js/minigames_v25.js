// 5 BRAND-NEW Complex Real-Time Arcade Mini-Games (Games 21–25)
// 21. Tidal Wave Lava-Surfing (surf)
// 22. Sky-Castle Smash Brawler (brawler)
// 23. Deep Sea Submarine Hunt (sub)
// 24. Avalanche Mountain Snowboard (snowboard)
// 25. Zero-G Galaxy Rocket Soccer (spaceball)
window.HH = window.HH || {};

window.HH.MINIGAMES_V25 = (() => {
  // ===========================================================================
  // GAME 21: TIDAL WAVE LAVA-SURFING (28s, Wave Carving + 360 Flips + Sharks!)
  // ===========================================================================
  function createTidalSurf(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, tricks = 0, combo = 1, sharksSmashed = 0;

    const px = 200;
    let py = 310, airH = 0, airVy = 0, flipT = 0, turboT = 0, turboCd = 0, hurtCd = 0, scroll = 0;
    let spWas = false, eWas = false;

    const obstacles = []; // { x, y, kind: 'ring'|'shark'|'mine'|'ramp'|'pearl' }
    let spawnT = 0.45;

    g.btnHost.innerHTML = `
      <button id="sf-air" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">🏄 360 AIR-FLIP (Spc)</button>
      <button id="sf-tub" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#f97316] text-white font-black cursor-pointer">🔥 TURBO CARVE (E)</button>
    `;

    function doAirFlip() {
      if (airH <= 2) {
        airVy = 540; flipT = 0.55; tricks++; combo = Math.min(4, combo + 1);
        score += Math.round(18 * combo * g.goldMult);
        A.boing(); g.particles.burst(px, py + 12, '#7dd3fc', 12, 160);
        g.particles.text(px, py - 32, `🏄 360 FLIP ×${combo}!`, '#facc15', 16);
      }
    }
    function doTurbo() {
      if (turboCd > 0) return;
      turboT = 1.6; turboCd = 3.0 * g.cdMult;
      A.rev(); g.shake(0.16);
      g.particles.ring(px, py, '#f97316', 85, 0.35);
      g.particles.text(px, py - 30, '🔥 TURBO CARVE!!', '#f97316', 18);
    }
    document.getElementById('sf-air')?.addEventListener('pointerdown', e => { e.preventDefault(); doAirFlip(); });
    document.getElementById('sf-tub')?.addEventListener('pointerdown', e => { e.preventDefault(); doTurbo(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { g.finishGame(score, `Tricks: ${tricks} · Sharks Smashed: ${sharksSmashed}`); return; }
        if (flipT > 0) flipT -= dt;
        if (turboT > 0) turboT -= dt;
        if (turboCd > 0) turboCd -= dt;
        if (hurtCd > 0) hurtCd -= dt;

        const sp = !!g.keys.Space, en = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (sp && !spWas) doAirFlip();
        if (en && !eWas) doTurbo();
        spWas = sp; eWas = en;

        let vy = 0;
        if (g.keys.KeyW || g.keys.ArrowUp) vy -= 1;
        if (g.keys.KeyS || g.keys.ArrowDown) vy += 1;
        if (!vy && g.pointer.down) { if (Math.abs(g.pointer.y - py) > 14) vy = Math.sign(g.pointer.y - py); }
        py = Math.max(165, Math.min(445, py + vy * 290 * g.moveMult * dt));

        if (airH > 0 || airVy !== 0) {
          airVy -= 1280 * dt; airH += airVy * dt;
          if (airH <= 0) { airH = 0; airVy = 0; }
        }

        const spd = (turboT > 0 ? 520 : 340) * g.moveMult;
        scroll += spd * dt;
        score += dt * (8 + combo * 2);

        spawnT -= dt;
        if (spawnT <= 0) {
          spawnT = 0.62 / diff;
          const r = Math.random();
          const kind = r < 0.28 ? 'ring' : r < 0.48 ? 'pearl' : r < 0.64 ? 'ramp' : r < 0.84 ? 'shark' : 'mine';
          obstacles.push({ x: g.W + 55, y: 175 + Math.random() * 255, kind });
        }

        for (let i = obstacles.length - 1; i >= 0; i--) {
          const ob = obstacles[i];
          ob.x -= spd * dt;
          if (ob.x < -70) { obstacles.splice(i, 1); continue; }
          if (Math.hypot(ob.x - px, ob.y - (py - airH * 0.55)) < 40) {
            if (ob.kind === 'ring' || ob.kind === 'pearl') {
              const pts = Math.round((ob.kind === 'ring' ? 40 : 22) * g.goldMult);
              score += pts; A.coin();
              g.particles.ring(ob.x, ob.y, '#facc15', 55, 0.3);
              g.particles.text(ob.x, ob.y - 20, `+${pts}`, '#facc15', 15);
              obstacles.splice(i, 1);
            } else if (ob.kind === 'ramp') {
              airVy = 620; flipT = 0.65; tricks++; combo = Math.min(4, combo + 1);
              score += Math.round(35 * g.goldMult); A.perfect();
              g.particles.text(ob.x, ob.y - 24, '🌊 WAVE LAUNCH +35!', '#38bdf8', 17);
              obstacles.splice(i, 1);
            } else if (turboT > 0 || airH > 45 || g.isStarActive()) {
              sharksSmashed++;
              const pts = Math.round(55 * g.goldMult); score += pts; A.ko(); g.shake(0.18);
              g.particles.burst(ob.x, ob.y, '#f97316', 18, 220);
              g.particles.text(ob.x, ob.y - 22, `+${pts} SMASH!`, '#facc15', 17);
              obstacles.splice(i, 1);
            } else if (hurtCd <= 0) {
              hurtCd = 0.9; combo = 1;
              if (!g.tryShield(px, py)) {
                score = Math.max(0, score - Math.round(22 * g.dmgMult)); A.bonk(); g.shake(0.22);
                g.particles.text(px, py - 24, 'WIPEOUT -22!', '#ef4444', 16);
              }
              obstacles.splice(i, 1);
            }
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        const sky = ctx.createLinearGradient(0, 0, 0, g.H);
        sky.addColorStop(0, '#1e1b4b'); sky.addColorStop(0.4, '#ea580c'); sky.addColorStop(1, '#0284c7');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, g.W, g.H);

        window.HH.DECOR?.draw(ctx, 'surf', g.W, g.H, t);

        // Giant Curling 3D Ocean Wave Bands!
        for (let w = 0; w < 4; w++) {
          ctx.fillStyle = ['#0369a1', '#0284c7', '#0ea5e9', '#38bdf8'][w];
          ctx.beginPath(); ctx.moveTo(0, g.H);
          for (let x = 0; x <= g.W; x += 30) {
            ctx.lineTo(x, 155 + w * 78 + Math.sin((x + scroll * (0.4 + w * 0.2)) * 0.015) * 14);
          }
          ctx.lineTo(g.W, g.H); ctx.closePath(); ctx.fill();
        }

        // Obstacles & Collectibles
        for (const ob of obstacles) {
          if (ob.kind === 'ring') {
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.ellipse(ob.x, ob.y, 14, 30, 0, 0, Math.PI * 2); ctx.stroke();
          } else if (ob.kind === 'pearl') {
            ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(ob.x, ob.y, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          } else if (ob.kind === 'ramp') {
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(ob.x - 24, ob.y + 14); ctx.lineTo(ob.x + 24, ob.y + 14); ctx.lineTo(ob.x + 24, ob.y - 16); ctx.closePath(); ctx.fill(); ctx.stroke();
          } else if (ob.kind === 'shark') {
            ctx.fillStyle = '#475569'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(ob.x - 24, ob.y + 14); ctx.lineTo(ob.x - 2, ob.y - 24); ctx.lineTo(ob.x + 22, ob.y + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(ob.x - 4, ob.y + 2, 4, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(ob.x, ob.y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
        }

        // Surfboard + Hamster Fighter
        ctx.save(); ctx.translate(px, py - airH * 0.6);
        if (flipT > 0) ctx.rotate((0.55 - flipT) * 11.4);
        ctx.fillStyle = turboT > 0 ? '#f97316' : '#facc15'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(0, 18, 34, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        G.drawFighter(ctx, 0, -2, g.player, g.playerIdx, { scale: 0.96, facing: 1, expression: 'excited' });
        ctx.restore();

        g.drawHud(score, timeLeft, DURATION, `🏄 ×${combo} · 🔥 ${turboCd <= 0 ? 'READY' : turboCd.toFixed(1) + 's'}`);
      }
    };
  }

  // ===========================================================================
  // GAME 22: SKY-CASTLE SMASH BRAWLER (28s, Smash-Bros Platform Ring-Out KOs!)
  // ===========================================================================
  function createSkyBrawler(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, kos = 0;

    // 4 Floating Castle Platforms (1 Main Deck + 3 High Platforms)
    const plats = [
      { x: 130, y: 405, w: 640 },
      { x: 160, y: 295, w: 190 },
      { x: 550, y: 295, w: 190 },
      { x: 345, y: 200, w: 210 }
    ];

    let px = 450, py = 360, vx = 0, vy = 0, jumps = 2, facing = 1;
    let punchT = 0, punchCd = 0, hammerT = 0, spWas = false, eWas = false;
    let hammer = { x: 450, y: 170, active: true, cd: 0 };

    const rivals = [];
    for (let i = 0; i < 4; i++) {
      const rv = g.rivals.length ? g.rivals[i % g.rivals.length] : { player: g.player, idx: (g.playerIdx + i + 1) % 8 };
      rivals.push({
        x: 240 + i * 140, y: 220, vx: 0, vy: 0, dmgPct: 0, hitStun: 0,
        player: rv.player, idx: rv.idx, col: window.HH.DATA.SLOT_COLORS[rv.idx % 8].hex
      });
    }

    g.btnHost.innerHTML = `
      <button id="br-jmp" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#22c55e] text-[#052e16] font-black cursor-pointer">⬆️ JUMP ×2 (Spc)</button>
      <button id="br-atk" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#ef4444] text-white font-black cursor-pointer">🥊 SMASH PUNCH (E)</button>
    `;

    function doJump() { if (jumps > 0) { vy = jumps === 2 ? -570 : -510; jumps--; A.hop(); } }
    function doPunch() {
      if (punchCd > 0) return;
      punchT = 0.22; punchCd = (hammerT > 0 ? 0.26 : 0.34) * g.cdMult;
      A.sword();
      const range = hammerT > 0 ? 112 : 84;
      rivals.forEach(rv => {
        if (Math.hypot(rv.x - (px + facing * 34), rv.y - py) < range) {
          const add = hammerT > 0 ? 45 : 26;
          rv.dmgPct += add; rv.hitStun = 0.45;
          const kb = (280 + rv.dmgPct * 5.2) * (hammerT > 0 ? 1.35 : 1);
          rv.vx = facing * kb; rv.vy = -260 - rv.dmgPct * 2.8;
          score += Math.round(15 * g.goldMult);
          A.boom(); g.shake(0.18); g.hitstop(0.03);
          g.particles.burst(rv.x, rv.y, '#facc15', 14, 220);
          g.particles.text(rv.x, rv.y - 26, `${rv.dmgPct}% SMASH!`, '#facc15', 16);
        }
      });
    }
    document.getElementById('br-jmp')?.addEventListener('pointerdown', e => { e.preventDefault(); doJump(); });
    document.getElementById('br-atk')?.addEventListener('pointerdown', e => { e.preventDefault(); doPunch(); });
    g.cv.addEventListener('pointerdown', () => doPunch());

    function landOnPlats(ent, prevY, isPlayer) {
      for (const pl of plats) {
        if (ent.vy >= 0 && ent.x + 16 > pl.x && ent.x - 16 < pl.x + pl.w && prevY + 22 <= pl.y + 10 && ent.y + 22 >= pl.y) {
          ent.y = pl.y - 22; ent.vy = 0; if (isPlayer) jumps = 2; return true;
        }
      }
      return false;
    }

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { g.finishGame(score, `Smash Ring-Out KOs: ${kos}`); return; }
        if (punchT > 0) punchT -= dt;
        if (punchCd > 0) punchCd -= dt;
        if (hammerT > 0) hammerT -= dt;

        const sp = !!(g.keys.Space || g.keys.ArrowUp || g.keys.KeyW);
        const en = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (sp && !spWas) doJump();
        if (en && !eWas) doPunch();
        spWas = sp; eWas = en;

        let dir = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) dir -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) dir += 1;
        if (dir !== 0) facing = dir;
        vx = dir * 320 * g.moveMult;
        const prevY = py;
        vy += 1280 * dt; px += vx * dt; py += vy * dt;
        landOnPlats({ x: px, y: py, vy }, prevY, true);
        // Apply landing cleanly
        for (const pl of plats) {
          if (vy >= 0 && px + 16 > pl.x && px - 16 < pl.x + pl.w && prevY + 22 <= pl.y + 10 && py + 22 >= pl.y) {
            py = pl.y - 22; vy = 0; jumps = 2;
          }
        }
        if (py > g.H + 45 || px < -45 || px > g.W + 45) {
          px = 450; py = 120; vy = 0; jumps = 2;
          if (!g.tryShield(450, 180)) { score = Math.max(0, score - 20); A.bonk(); }
        }

        // Golden Mega Hammer pickup!
        if (!hammer.active) { hammer.cd -= dt; if (hammer.cd <= 0) hammer.active = true; }
        else if (Math.hypot(px - hammer.x, py - hammer.y) < 34) {
          hammer.active = false; hammer.cd = 8.0; hammerT = 5.5;
          score += Math.round(35 * g.goldMult); A.star();
          g.particles.ring(hammer.x, hammer.y, '#facc15', 85, 0.4);
          g.particles.text(hammer.x, hammer.y - 24, '🔨 GOLDEN HAMMER +35!!', '#facc15', 18);
        }

        // Rival Brawlers AI & Ring-Out KO!
        for (const rv of rivals) {
          if (rv.hitStun > 0) rv.hitStun -= dt;
          else {
            const dx = px - rv.x;
            rv.vx += Math.sign(dx) * 420 * diff * dt;
            rv.vx = Math.max(-190, Math.min(190, rv.vx));
            if (rv.y > py + 50 && Math.random() < 0.03) rv.vy = -480;
          }
          const rPrev = rv.y;
          rv.vy += 1240 * dt; rv.x += rv.vx * dt; rv.y += rv.vy * dt;
          if (rv.hitStun > 0) rv.vx *= Math.pow(0.2, dt);
          landOnPlats(rv, rPrev, false);

          // RING-OUT KO!!
          if (rv.x < -30 || rv.x > g.W + 30 || rv.y > g.H + 40) {
            kos++;
            const pts = Math.round(85 * g.goldMult); score += pts;
            A.ko(); g.shake(0.24);
            const sx = Math.max(60, Math.min(g.W - 60, rv.x)), sy = Math.max(90, Math.min(g.H - 60, rv.y));
            g.particles.burst(sx, sy, '#facc15', 26, 280);
            g.particles.text(sx, sy - 20, `💥 RING-OUT KO +${pts}!!`, '#facc15', 20);
            rv.x = 260 + Math.random() * 380; rv.y = 95; rv.vx = 0; rv.vy = 0; rv.dmgPct = 0; rv.hitStun = 0;
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        const sky = ctx.createLinearGradient(0, 0, 0, g.H);
        sky.addColorStop(0, '#0f172a'); sky.addColorStop(0.6, '#312e81'); sky.addColorStop(1, '#4c1d95');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, g.W, g.H);
        window.HH.DECOR?.draw(ctx, 'brawler', g.W, g.H, t);

        // 3D Floating Castle Stone Platforms
        plats.forEach((pl, i) => {
          ctx.fillStyle = '#334155'; ctx.fillRect(pl.x, pl.y + 8, pl.w, 16);
          ctx.fillStyle = i === 0 ? '#64748b' : '#475569'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
          G.roundRect(ctx, pl.x, pl.y, pl.w, 16, 6); ctx.fill(); ctx.stroke();
        });

        if (hammer.active) {
          ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
          G.roundRect(ctx, hammer.x - 16, hammer.y - 14 + Math.sin(t * 6) * 4, 32, 24, 6); ctx.fill(); ctx.stroke();
          ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🔨', hammer.x, hammer.y + 5 + Math.sin(t * 6) * 4);
        }

        rivals.forEach(rv => {
          G.drawFighter(ctx, rv.x, rv.y, rv.player, rv.idx, { scale: 0.94, facing: rv.x < px ? 1 : -1, expression: rv.hitStun > 0 ? 'shocked' : 'angry' });
          ctx.fillStyle = rv.dmgPct >= 80 ? '#ef4444' : '#facc15'; ctx.font = '900 13px monospace'; ctx.textAlign = 'center';
          ctx.fillText(`${rv.dmgPct}%`, rv.x, rv.y - 30);
        });

        if (punchT > 0) {
          ctx.fillStyle = hammerT > 0 ? '#facc15' : '#ef4444';
          ctx.beginPath(); ctx.arc(px + facing * 42, py, hammerT > 0 ? 34 : 24, 0, Math.PI * 2); ctx.fill();
        }
        G.drawFighter(ctx, px, py, g.player, g.playerIdx, { scale: 1.02, facing, aura: hammerT > 0 || g.isStarActive() });
        g.drawHud(score, timeLeft, DURATION, `🥊 KOs: ${kos}${hammerT > 0 ? ` · 🔨 ${hammerT.toFixed(1)}s` : ''}`);
      }
    };
  }

  // ===========================================================================
  // GAME 23: DEEP SEA SUBMARINE HUNT (28s, Torpedoes + Sonar + Electric Eel Boss!)
  // ===========================================================================
  function createDeepSeaSub(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, chests = 0, eelKOs = 0;

    let px = 180, py = 260, fireCd = 0, sonarCd = 0, hurtCd = 0;
    const torps = [], mines = [], loot = [];
    const eel = { x: 760, y: 260, hp: 14, maxHp: 14, respawnT: 0, flash: 0 };
    let spawnT = 0.5;

    g.btnHost.innerHTML = `
      <button id="sb-torp" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#facc15] text-[#18181b] font-black cursor-pointer">🚀 TORPEDO (Spc)</button>
      <button id="sb-son" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">📡 SONAR BLAST (E)</button>
    `;

    function fireTorp() {
      if (fireCd > 0) return;
      fireCd = 0.28 * g.cdMult;
      torps.push({ x: px + 34, y: py, vx: 580 });
      A.shoot();
    }
    function doSonar() {
      if (sonarCd > 0) return;
      sonarCd = 3.2 * g.cdMult;
      A.zap(); g.shake(0.2);
      g.particles.ring(px, py, '#38bdf8', 250, 0.45);
      let cleared = 0;
      for (let i = mines.length - 1; i >= 0; i--) {
        if (Math.hypot(mines[i].x - px, mines[i].y - py) < 260) {
          cleared++; g.particles.burst(mines[i].x, mines[i].y, '#38bdf8', 10, 160);
          mines.splice(i, 1);
        }
      }
      const pts = Math.round((25 + cleared * 15) * g.goldMult); score += pts;
      g.particles.text(px, py - 30, `📡 SONAR PULSE +${pts}!`, '#38bdf8', 17);
    }
    document.getElementById('sb-torp')?.addEventListener('pointerdown', e => { e.preventDefault(); fireTorp(); });
    document.getElementById('sb-son')?.addEventListener('pointerdown', e => { e.preventDefault(); doSonar(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { g.finishGame(score, `Eel Boss KOs: ${eelKOs} · Chests: ${chests}`); return; }
        if (fireCd > 0) fireCd -= dt;
        if (sonarCd > 0) sonarCd -= dt;
        if (hurtCd > 0) hurtCd -= dt;

        let mx = 0, my = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) mx -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) mx += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) my -= 1;
        if (g.keys.KeyS || g.keys.ArrowDown) my += 1;
        if (!mx && !my && g.pointer.down) {
          const d = Math.hypot(g.pointer.x - px, g.pointer.y - py);
          if (d > 14) { mx = (g.pointer.x - px) / d; my = (g.pointer.y - py) / d; }
        }
        const ml = Math.hypot(mx, my);
        if (ml > 0) { px = Math.max(55, Math.min(620, px + (mx / ml) * 290 * g.moveMult * dt)); py = Math.max(85, Math.min(460, py + (my / ml) * 290 * g.moveMult * dt)); }
        if (g.keys.Space) fireTorp();
        if (g.keys.KeyE || g.keys.ShiftLeft) doSonar();

        spawnT -= dt;
        if (spawnT <= 0) {
          spawnT = 0.72 / diff;
          if (Math.random() < 0.45) loot.push({ x: g.W + 30, y: 100 + Math.random() * 340 });
          else mines.push({ x: g.W + 30, y: 100 + Math.random() * 340, vx: -(180 + Math.random() * 110) * diff });
        }

        if (eel.respawnT > 0) { eel.respawnT -= dt; if (eel.respawnT <= 0) { eel.hp = eel.maxHp; A.alert(); } }
        else { if (eel.flash > 0) eel.flash -= dt; eel.y = 270 + Math.sin(timeLeft * 2.5) * 145; }

        for (let i = torps.length - 1; i >= 0; i--) {
          const tp = torps[i]; tp.x += tp.vx * dt;
          if (tp.x > g.W + 30) { torps.splice(i, 1); continue; }
          let hit = false;
          for (let j = mines.length - 1; j >= 0; j--) {
            if (Math.hypot(tp.x - mines[j].x, tp.y - mines[j].y) < 28) {
              hit = true; score += Math.round(25 * g.goldMult); A.boom();
              g.particles.burst(mines[j].x, mines[j].y, '#f97316', 12, 180);
              mines.splice(j, 1); break;
            }
          }
          if (!hit && eel.respawnT <= 0 && Math.hypot(tp.x - eel.x, tp.y - eel.y) < 52) {
            hit = true; eel.hp--; eel.flash = 0.12; score += 10; A.bumper();
            if (eel.hp <= 0) {
              eelKOs++; const pts = Math.round(130 * g.goldMult); score += pts; eel.respawnT = 3.2;
              A.ko(); g.shake(0.3); g.particles.burst(eel.x, eel.y, '#38bdf8', 30, 300);
              g.particles.text(eel.x - 40, eel.y - 24, `⚡ EEL BOSS KO +${pts}!!`, '#facc15', 21);
            }
          }
          if (hit) torps.splice(i, 1);
        }

        for (let i = mines.length - 1; i >= 0; i--) {
          mines[i].x += mines[i].vx * dt;
          if (mines[i].x < -40) { mines.splice(i, 1); continue; }
          if (Math.hypot(mines[i].x - px, mines[i].y - py) < 38 && hurtCd <= 0) {
            hurtCd = 0.9;
            if (!g.tryShield(px, py)) { score = Math.max(0, score - Math.round(22 * g.dmgMult)); A.boom(); g.shake(0.22); }
            mines.splice(i, 1);
          }
        }
        for (let i = loot.length - 1; i >= 0; i--) {
          loot[i].x -= 160 * dt;
          if (loot[i].x < -30) { loot.splice(i, 1); continue; }
          if (Math.hypot(loot[i].x - px, loot[i].y - py) < (g.magnetOn ? 85 : 42)) {
            chests++; const pts = Math.round(35 * g.goldMult); score += pts; A.crown();
            g.particles.text(loot[i].x, loot[i].y - 18, `💎 +${pts}!`, '#facc15', 15);
            loot.splice(i, 1);
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        const bg = ctx.createLinearGradient(0, 0, 0, g.H);
        bg.addColorStop(0, '#082f49'); bg.addColorStop(1, '#020617');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, g.W, g.H);
        window.HH.DECOR?.draw(ctx, 'sub', g.W, g.H, t);

        loot.forEach(l => {
          ctx.fillStyle = '#ca8a04'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.5;
          G.roundRect(ctx, l.x - 16, l.y - 12, 32, 24, 5); ctx.fill(); ctx.stroke();
          ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('💎', l.x, l.y + 6);
        });
        mines.forEach(m => {
          ctx.fillStyle = '#a855f7'; ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(m.x, m.y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
        if (eel.respawnT <= 0) {
          ctx.strokeStyle = eel.flash > 0 ? '#ffffff' : '#38bdf8'; ctx.lineWidth = 24; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(eel.x, eel.y);
          ctx.quadraticCurveTo(eel.x + 55, eel.y + Math.sin(t * 7) * 45, eel.x + 110, eel.y - Math.cos(t * 7) * 35); ctx.stroke();
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(eel.x - 6, eel.y - 4, 6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#18181b'; ctx.fillRect(eel.x - 32, eel.y - 36, 64, 7);
          ctx.fillStyle = '#38bdf8'; ctx.fillRect(eel.x - 32, eel.y - 36, 64 * (eel.hp / eel.maxHp), 7);
        }
        torps.forEach(tp => { ctx.fillStyle = '#facc15'; G.roundRect(ctx, tp.x - 10, tp.y - 4, 20, 8, 4); ctx.fill(); });

        // Yellow 3D Hamster Submarine!
        ctx.save(); ctx.translate(px, py);
        ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.ellipse(0, 0, 38, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(8, -2, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        G.drawFighter(ctx, 8, -2, g.player, g.playerIdx, { scale: 0.45, facing: 1 });
        ctx.restore();

        g.drawHud(score, timeLeft, DURATION, `⚡ EELS: ${eelKOs} · 📡 ${sonarCd <= 0 ? 'READY' : sonarCd.toFixed(1) + 's'}`);
      }
    };
  }

  // ===========================================================================
  // GAME 24: AVALANCHE MOUNTAIN SNOWBOARD (28s, Slalom Gates + Air Kickers!)
  // ===========================================================================
  function createAvalancheSnowboard(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, gatesHit = 0, flips = 0;

    let px = g.W / 2, py = 365, airH = 0, airVy = 0, flipT = 0, tuckT = 0, tuckCd = 0, hurtCd = 0;
    let spWas = false, eWas = false, scrollY = 0;
    const objs = []; // { x, y, kind: 'gate'|'kicker'|'pine'|'snowball', got: false }
    let spawnT = 0.35;

    g.btnHost.innerHTML = `
      <button id="sn-jmp" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#38bdf8] text-[#082f49] font-black cursor-pointer">🏂 BACKFLIP (Spc)</button>
      <button id="sn-tuck" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#f05228] text-white font-black cursor-pointer">🔥 NITRO TUCK (E)</button>
    `;
    function doFlip() { if (airH <= 1) { airVy = 520; flipT = 0.5; flips++; score += Math.round(16 * g.goldMult); A.hop(); } }
    function doTuck() { if (tuckCd <= 0) { tuckT = 1.6; tuckCd = 3.0 * g.cdMult; A.rev(); g.particles.text(px, py - 30, '🔥 NITRO TUCK!!', '#f97316', 17); } }
    document.getElementById('sn-jmp')?.addEventListener('pointerdown', e => { e.preventDefault(); doFlip(); });
    document.getElementById('sn-tuck')?.addEventListener('pointerdown', e => { e.preventDefault(); doTuck(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { g.finishGame(score, `Slalom Gates: ${gatesHit} · Air Flips: ${flips}`); return; }
        if (flipT > 0) flipT -= dt;
        if (tuckT > 0) tuckT -= dt;
        if (tuckCd > 0) tuckCd -= dt;
        if (hurtCd > 0) hurtCd -= dt;

        const sp = !!g.keys.Space, en = !!(g.keys.KeyE || g.keys.ShiftLeft);
        if (sp && !spWas) doFlip();
        if (en && !eWas) doTuck();
        spWas = sp; eWas = en;

        let dx = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) dx -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) dx += 1;
        if (!dx && g.pointer.down && Math.abs(g.pointer.x - px) > 14) dx = Math.sign(g.pointer.x - px);
        px = Math.max(70, Math.min(g.W - 70, px + dx * 370 * g.moveMult * dt));

        if (airH > 0 || airVy !== 0) { airVy -= 1250 * dt; airH += airVy * dt; if (airH <= 0) { airH = 0; airVy = 0; } }
        const spd = (tuckT > 0 ? 490 : 320) * g.moveMult;
        scrollY += spd * dt; score += dt * 9;

        spawnT -= dt;
        if (spawnT <= 0) {
          spawnT = 0.52 / diff;
          const r = Math.random();
          const kind = r < 0.36 ? 'gate' : r < 0.56 ? 'kicker' : r < 0.8 ? 'pine' : 'snowball';
          objs.push({ x: 110 + Math.random() * (g.W - 220), y: g.H + 45, kind, got: false });
        }
        for (let i = objs.length - 1; i >= 0; i--) {
          const o = objs[i]; o.y -= spd * dt;
          if (o.y < -50) { objs.splice(i, 1); continue; }
          if (o.kind === 'gate' && !o.got && Math.abs(o.y - py) < 28 && Math.abs(o.x - px) < 58) {
            o.got = true; gatesHit++; const pts = Math.round(35 * g.goldMult); score += pts; A.coin();
            g.particles.text(o.x, o.y - 24, `🚩 GATE +${pts}!`, '#22c55e', 16);
          } else if (o.kind === 'kicker' && !o.got && Math.hypot(o.x - px, o.y - py) < 38) {
            o.got = true; airVy = 620; flipT = 0.6; flips++; const pts = Math.round(40 * g.goldMult); score += pts; A.perfect();
            g.particles.text(o.x, o.y - 26, `❄️ MEGA AIR +${pts}!`, '#38bdf8', 17);
          } else if ((o.kind === 'pine' || o.kind === 'snowball') && Math.hypot(o.x - px, o.y - py) < 32) {
            if (airH > 35 || tuckT > 0 || g.isStarActive()) {
              score += Math.round(25 * g.goldMult); A.crash(); g.particles.burst(o.x, o.y, '#e2e8f0', 14, 190);
              objs.splice(i, 1);
            } else if (hurtCd <= 0) {
              hurtCd = 0.85;
              if (!g.tryShield(px, py)) { score = Math.max(0, score - Math.round(20 * g.dmgMult)); A.bonk(); g.shake(0.2); }
              objs.splice(i, 1);
            }
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(0, 0, g.W, g.H);
        window.HH.DECOR?.draw(ctx, 'snowboard', g.W, g.H, t);

        // Rolling Roaring White Avalanche at top edge!
        ctx.fillStyle = '#ffffff';
        for (let x = 0; x <= g.W; x += 48) {
          ctx.beginPath(); ctx.arc(x, 62 + Math.sin(t * 9 + x) * 7, 36, 0, Math.PI * 2); ctx.fill();
        }

        objs.forEach(o => {
          if (o.kind === 'gate') {
            ctx.fillStyle = o.got ? '#22c55e' : '#ef4444';
            ctx.fillRect(o.x - 52, o.y - 28, 7, 32); ctx.fillRect(o.x + 45, o.y - 28, 7, 32);
            ctx.fillStyle = o.got ? '#4ade80' : '#38bdf8'; ctx.fillRect(o.x - 45, o.y - 28, 90, 8);
          } else if (o.kind === 'kicker') {
            ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 3;
            G.roundRect(ctx, o.x - 32, o.y - 14, 64, 28, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fff'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center'; ctx.fillText('▲JUMP▲', o.x, o.y + 4);
          } else if (o.kind === 'pine') {
            ctx.fillStyle = '#0f766e'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(o.x, o.y - 28); ctx.lineTo(o.x + 20, o.y + 12); ctx.lineTo(o.x - 20, o.y + 12); ctx.closePath(); ctx.fill(); ctx.stroke();
          } else {
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(o.x, o.y, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
        });

        // Snowboard + Hamster
        ctx.save(); ctx.translate(px, py - airH * 0.6);
        if (flipT > 0) ctx.rotate((0.5 - flipT) * 12.5);
        ctx.fillStyle = '#f05228'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
        G.roundRect(ctx, -14, -22, 28, 46, 12); ctx.fill(); ctx.stroke();
        G.drawFighter(ctx, 0, -4, g.player, g.playerIdx, { scale: 0.92, aura: tuckT > 0 || g.isStarActive() });
        ctx.restore();

        g.drawHud(score, timeLeft, DURATION, `🚩 GATES: ${gatesHit} · 🔥 ${tuckCd <= 0 ? 'READY' : tuckCd.toFixed(1) + 's'}`);
      }
    };
  }

  // ===========================================================================
  // GAME 25: ZERO-G GALAXY ROCKET SOCCER (28s, Rocket League Space Arena!)
  // ===========================================================================
  function createSpaceSoccer(g) {
    const DURATION = 28.0;
    const G = window.HH.GFX, A = window.HH.Audio;
    const diff = g.diffMult || 1;
    let timeLeft = DURATION, score = 0, goals = 0;

    let px = 220, py = 280, pvx = 0, pvy = 0, ang = 0, boostT = 0, boostCd = 0, kickCd = 0;
    const ball = { x: 450, y: 280, vx: 60, vy: 20, r: 24 };
    const goalies = [];
    for (let i = 0; i < 3; i++) {
      const rv = g.rivals.length ? g.rivals[i % g.rivals.length] : { player: g.player, idx: (g.playerIdx + i + 1) % 8 };
      goalies.push({
        x: 640 + (i === 0 ? 150 : 0), y: 180 + i * 110,
        player: rv.player, idx: rv.idx, col: window.HH.DATA.SLOT_COLORS[rv.idx % 8].hex
      });
    }

    g.btnHost.innerHTML = `
      <button id="sc-bst" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#22c55e] text-[#052e16] font-black cursor-pointer">🚀 ROCKET BOOST (Spc)</button>
      <button id="sc-kck" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[#facc15] text-[#18181b] font-black cursor-pointer">⚡ SONIC KICK (E)</button>
    `;
    function doBoost() { if (boostCd <= 0) { boostT = 0.8; boostCd = 1.6 * g.cdMult; A.rev(); g.particles.burst(px, py, '#38bdf8', 12, 180); } }
    function doKick() {
      if (kickCd > 0) return;
      kickCd = 1.8 * g.cdMult; A.boom(); g.shake(0.18);
      g.particles.ring(px, py, '#facc15', 135, 0.35);
      if (Math.hypot(ball.x - px, ball.y - py) < 140) {
        const a = Math.atan2(ball.y - py, ball.x - px);
        ball.vx = Math.cos(a) * 690; ball.vy = Math.sin(a) * 690;
        score += 20; g.particles.text(ball.x, ball.y - 26, '⚡ POWER SHOT!!', '#facc15', 18);
      }
    }
    document.getElementById('sc-bst')?.addEventListener('pointerdown', e => { e.preventDefault(); doBoost(); });
    document.getElementById('sc-kck')?.addEventListener('pointerdown', e => { e.preventDefault(); doKick(); });

    return {
      update(dt) {
        timeLeft -= dt;
        if (timeLeft <= 0) { g.finishGame(score, `Galaxy Goals Scored: ${goals}`); return; }
        if (boostT > 0) boostT -= dt;
        if (boostCd > 0) boostCd -= dt;
        if (kickCd > 0) kickCd -= dt;
        if (g.keys.Space) doBoost();
        if (g.keys.KeyE || g.keys.ShiftLeft) doKick();

        let ix = 0, iy = 0;
        if (g.keys.KeyA || g.keys.ArrowLeft) ix -= 1;
        if (g.keys.KeyD || g.keys.ArrowRight) ix += 1;
        if (g.keys.KeyW || g.keys.ArrowUp) iy -= 1;
        if (g.keys.KeyS || g.keys.ArrowDown) iy += 1;
        if (!ix && !iy && g.pointer.down) {
          const d = Math.hypot(g.pointer.x - px, g.pointer.y - py);
          if (d > 16) { ix = (g.pointer.x - px) / d; iy = (g.pointer.y - py) / d; }
        }
        const il = Math.hypot(ix, iy);
        const spd = (boostT > 0 ? 520 : 320) * g.moveMult;
        if (il > 0) { pvx = (ix / il) * spd; pvy = (iy / il) * spd; ang = Math.atan2(iy, ix); }
        else { pvx *= Math.pow(0.08, dt); pvy *= Math.pow(0.08, dt); }
        px = Math.max(55, Math.min(g.W - 55, px + pvx * dt));
        py = Math.max(85, Math.min(g.H - 35, py + pvy * dt));

        // Hit ball with Rocket Kart!
        const db = Math.hypot(ball.x - px, ball.y - py);
        if (db < ball.r + 28) {
          const a = Math.atan2(ball.y - py, ball.x - px);
          const pow = boostT > 0 ? 580 : 410;
          ball.vx = Math.cos(a) * pow; ball.vy = Math.sin(a) * pow;
          ball.x = px + Math.cos(a) * (ball.r + 30); ball.y = py + Math.sin(a) * (ball.r + 30);
          score += 12; A.bumper(); g.particles.burst(ball.x, ball.y, '#38bdf8', 10, 180);
        }

        // Goalie AI
        goalies.forEach((gl, i) => {
          const ty = Math.max(120, Math.min(440, ball.y + (i - 1) * 65));
          gl.y += Math.sign(ty - gl.y) * 145 * diff * dt;
          const dg = Math.hypot(ball.x - gl.x, ball.y - gl.y);
          if (dg < ball.r + 22) {
            ball.vx = -Math.abs(ball.vx) * 0.85 - 180;
            ball.vy += (ball.y - gl.y) * 4;
            A.bumper();
          }
        });

        // Ball Physics & Wall Bounces
        ball.x += ball.vx * dt; ball.y += ball.vy * dt;
        ball.vx *= Math.pow(0.72, dt); ball.vy *= Math.pow(0.72, dt);
        if (ball.y < 88) { ball.y = 88; ball.vy = Math.abs(ball.vy); A.bumper(); }
        if (ball.y > g.H - 34) { ball.y = g.H - 34; ball.vy = -Math.abs(ball.vy); A.bumper(); }
        if (ball.x < 46) { ball.x = 46; ball.vx = Math.abs(ball.vx); A.bumper(); }

        // RIGHT SIDE ENERGY GOAL! (y between 175 and 385)
        if (ball.x > g.W - 38) {
          if (ball.y > 170 && ball.y < 390) {
            goals++;
            const pts = Math.round(100 * g.goldMult); score += pts;
            A.crown(); g.shake(0.32); g.hitstop(0.05);
            g.particles.burst(g.W - 40, ball.y, '#facc15', 34, 340);
            g.particles.ring(g.W - 40, ball.y, '#22c55e', 160, 0.5);
            g.particles.text(g.W / 2, 220, `⚽ GOOOAAL!! +${pts}!!`, '#facc15', 28);
            ball.x = 450; ball.y = 280; ball.vx = -60; ball.vy = (Math.random() - 0.5) * 90;
          } else {
            ball.x = g.W - 38; ball.vx = -Math.abs(ball.vx); A.bumper();
          }
        }
      },
      draw(now) {
        const ctx = g.ctx, t = now / 1000;
        ctx.fillStyle = '#090d1c'; ctx.fillRect(0, 0, g.W, g.H);
        window.HH.DECOR?.draw(ctx, 'spaceball', g.W, g.H, t);

        // Glowing Zero-G Pitch Lines & Right Goal Net!
        ctx.strokeStyle = 'rgba(56,189,248,0.45)'; ctx.lineWidth = 4;
        G.roundRect(ctx, 26, 68, g.W - 52, g.H - 86, 18); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(g.W / 2, 68); ctx.lineTo(g.W / 2, g.H - 18); ctx.stroke();
        ctx.beginPath(); ctx.arc(g.W / 2, 280, 68, 0, Math.PI * 2); ctx.stroke();

        // Neon Energy Goal Box on Right!
        ctx.fillStyle = 'rgba(34,197,94,0.28)'; ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 5;
        ctx.fillRect(g.W - 42, 170, 26, 220); ctx.strokeRect(g.W - 42, 170, 26, 220);
        ctx.fillStyle = '#4ade80'; ctx.font = '900 13px monospace'; ctx.textAlign = 'center';
        ctx.fillText('GOAL', g.W - 58, 285);

        // Rival Goalies
        goalies.forEach(gl => {
          G.drawFighter(ctx, gl.x, gl.y, gl.player, gl.idx, { scale: 0.9, facing: -1 });
        });

        // Giant Glowing Plasma Soccer Ball!
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#18181b';
        ctx.beginPath(); ctx.arc(ball.x, ball.y, 9, 0, Math.PI * 2); ctx.fill();

        // Player Rocket Kart!
        ctx.save(); ctx.translate(px, py); ctx.rotate(ang);
        ctx.fillStyle = g.color; G.roundRect(ctx, -26, -16, 52, 32, 9); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
        ctx.rotate(-ang);
        G.drawFighter(ctx, 0, -2, g.player, g.playerIdx, { scale: 0.72, aura: boostT > 0 || g.isStarActive() });
        ctx.restore();

        g.drawHud(score, timeLeft, DURATION, `⚽ GOALS: ${goals} · ⚡ ${kickCd <= 0 ? 'KICK READY' : kickCd.toFixed(1) + 's'}`);
      }
    };
  }

  return { createTidalSurf, createSkyBrawler, createDeepSeaSub, createAvalancheSnowboard, createSpaceSoccer };
})();
