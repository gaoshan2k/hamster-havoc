// Rich Animated Environmental Decorations Engine for All 20 Hamster Havoc Arenas
// Draws stadium floodlights, cheering crowds, banners, torches, neon signs, palm trees,
// art paintings, gravestones, hot-air balloons, stained glass, and glowing embers —
// preserving existing hamster & structure art styles and keeping gameplay 100% readable!
window.HH = window.HH || {};

window.HH.DECOR = (() => {
  function drawTorch(ctx, x, y, t, scale = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.fillStyle = '#57534e'; ctx.fillRect(-4, 0, 8, 20);
    ctx.fillStyle = '#78350f'; ctx.fillRect(-7, -3, 14, 6);
    const fl = Math.sin(t * 14 + x) * 3;
    const g = ctx.createRadialGradient(0, -10, 2, 0, -10, 34);
    g.addColorStop(0, 'rgba(250,204,21,0.55)'); g.addColorStop(1, 'rgba(249,115,22,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -10, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.moveTo(-7, -3); ctx.quadraticCurveTo(-8, -15, fl * 0.4, -22 + fl * 0.5); ctx.quadraticCurveTo(8, -15, 7, -3); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.moveTo(-4, -3); ctx.quadraticCurveTo(-4, -11, fl * 0.2, -15); ctx.quadraticCurveTo(4, -11, 4, -3); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawPennantString(ctx, x1, y1, x2, y2, count, colors, t) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + 16, x2, y2); ctx.stroke();
    for (let i = 1; i < count; i++) {
      const f = i / count;
      const px = x1 + (x2 - x1) * f;
      const py = y1 + (y2 - y1) * f + Math.sin(f * Math.PI) * 10;
      const sway = Math.sin(t * 5 + i) * 2.5;
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath(); ctx.moveTo(px - 6, py); ctx.lineTo(px + 6, py); ctx.lineTo(px + sway, py + 15); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function drawPalmTree(ctx, x, y, t, scale = 1, neon = false) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.strokeStyle = neon ? '#a855f7' : '#92400e'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(6, -24, 2, -46); ctx.stroke();
    const sway = Math.sin(t * 2.5 + x * 0.05) * 0.08;
    ctx.translate(2, -46); ctx.rotate(sway);
    ctx.fillStyle = neon ? '#22d3ee' : '#16a34a';
    for (const a of [-2.4, -1.7, -0.8, -0.1, 0.5]) {
      ctx.save(); ctx.rotate(a);
      ctx.beginPath(); ctx.ellipse(15, 0, 17, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawCrowdRow(ctx, x, y, w, count, t) {
    const cols = ['#f97316', '#38bdf8', '#facc15', '#ec4899', '#4ade80', '#a855f7'];
    for (let i = 0; i < count; i++) {
      const cx = x + (i + 0.5) * (w / count);
      const bob = Math.abs(Math.sin(t * 5 + i * 1.3)) * 4;
      ctx.fillStyle = cols[i % cols.length];
      ctx.beginPath(); ctx.arc(cx, y - bob, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath(); ctx.arc(cx - 2, y - bob - 2, 1.5, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Screen-space Decorations for the 14 Fixed/Side-Scrolling Arenas
  function draw(ctx, id, W, H, t) {
    const G = window.HH.GFX;
    ctx.save();

    if (id === 'smash') {
      // Sweeping Stadium Spotlights + Sky Bleachers + Waving Pennants + Confetti!
      for (const sx of [95, W - 95]) {
        const ang = (sx < W / 2 ? 0.45 : -0.45) + Math.sin(t * 1.4 + sx) * 0.22;
        ctx.save(); ctx.translate(sx, 75); ctx.rotate(ang);
        ctx.fillStyle = 'rgba(56,189,248,0.08)';
        ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-95, 420); ctx.lineTo(95, 420); ctx.lineTo(12, 0); ctx.closePath(); ctx.fill();
        ctx.restore();
        // Stadium Floodlight Tower
        ctx.fillStyle = '#1e293b'; ctx.fillRect(sx - 18, 66, 36, 18);
        ctx.fillStyle = '#fef08a';
        for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.arc(sx + k * 10, 75, 3.5, 0, Math.PI * 2); ctx.fill(); }
      }
      // Side Sky-Bleachers with cheering hamster fans!
      for (const bx of [18, W - 122]) {
        ctx.fillStyle = 'rgba(15,23,42,0.85)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
        G.roundRect(ctx, bx, 175, 104, 175, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.font = '900 9px monospace'; ctx.textAlign = 'center';
        ctx.fillText('SUMO FANS', bx + 52, 192);
        drawCrowdRow(ctx, bx + 8, 224, 88, 6, t);
        drawCrowdRow(ctx, bx + 8, 266, 88, 6, t + 1.2);
        drawCrowdRow(ctx, bx + 8, 308, 88, 6, t + 2.4);
      }
      drawPennantString(ctx, 18, 128, 170, 82, 7, ['#f05228', '#facc15', '#38bdf8'], t);
      drawPennantString(ctx, W - 170, 82, W - 18, 128, 7, ['#22c55e', '#facc15', '#ec4899'], t);
    }

    else if (id === 'boss') {
      // Golden Seed Vault Tubes along top wall + Hazard Caution Stencils + Red Beacons!
      for (let i = 0; i < 6; i++) {
        const vx = 95 + i * 142;
        ctx.fillStyle = 'rgba(250,204,21,0.12)'; ctx.strokeStyle = 'rgba(250,204,21,0.35)'; ctx.lineWidth = 2;
        G.roundRect(ctx, vx - 22, 66, 44, 48, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.ellipse(vx, 92 + Math.sin(t * 3 + i) * 4, 8, 12, 0.3, 0, Math.PI * 2); ctx.fill();
      }
      // Corner Red Warning Beacons
      const pulse = 0.35 + Math.abs(Math.sin(t * 6)) * 0.55;
      for (const [bx, by] of [[38, 92], [W - 38, 92], [38, H - 30], [W - 38, H - 30]]) {
        ctx.fillStyle = `rgba(239,68,68,${pulse * 0.35})`;
        ctx.beginPath(); ctx.arc(bx, by, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
      }
      // Floor Sector Stencil
      ctx.fillStyle = 'rgba(250,204,21,0.12)'; ctx.font = '900 18px monospace'; ctx.textAlign = 'center';
      ctx.fillText('⚠️ GOLDEN SEED VAULT · SECTOR 7 ⚠️', W / 2, H - 24);
    }

    else if (id === 'obby') {
      // Glowing Lava Waterfalls + Volcano Embers + Tiki Totem Silhouettes!
      for (const lx of [165, 585]) {
        const grad = ctx.createLinearGradient(lx, 175, lx, H - 54);
        grad.addColorStop(0, 'rgba(250,204,21,0.55)'); grad.addColorStop(1, 'rgba(239,68,68,0.35)');
        ctx.fillStyle = grad;
        ctx.fillRect(lx - 12, 185, 24, H - 235);
      }
      // Rising glowing volcano embers
      for (let i = 0; i < 20; i++) {
        const ex = (i * 53 + Math.sin(t * 2 + i) * 24) % W;
        const ey = H - 54 - ((t * (45 + (i % 4) * 18) + i * 37) % (H - 120));
        ctx.fillStyle = i % 2 === 0 ? 'rgba(253,224,71,0.65)' : 'rgba(249,115,22,0.65)';
        ctx.beginPath(); ctx.arc(ex, ey, 2.2 + (i % 2), 0, Math.PI * 2); ctx.fill();
      }
      drawTorch(ctx, 42, H - 72, t, 1.1);
      drawTorch(ctx, W - 42, H - 72, t, 1.1);
    }

    else if (id === 'wheel') {
      // Grandstand Crowd Banner + Checkered Flags + Neon Stadium Signboards!
      ctx.fillStyle = 'rgba(15,23,42,0.9)'; ctx.fillRect(0, 58, W, 38);
      drawCrowdRow(ctx, 18, 86, W - 36, 36, t);
      ctx.fillStyle = 'rgba(240,82,40,0.85)'; G.roundRect(ctx, W / 2 - 110, 62, 220, 18, 5); ctx.fill();
      ctx.fillStyle = '#fef08a'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
      ctx.fillText('🏁 HAMSTER GRAND PRIX STADIUM 🏁', W / 2, 74);
      // Trackside Decorative Tire Stacks along bottom apron
      for (let x = 36; x < W; x += 92) {
        const sx = ((x - (t * 220) % 92) + W) % W;
        ctx.fillStyle = '#09090b'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(sx, H - 16, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }

    else if (id === 'heist') {
      // Framed Golden Museum Art Paintings ("Mona Hamster" & "Starry Cheese") + Potted Ferns + Velvet Ropes!
      const frames = [
        { x: 195, label: '🐹 MONA' }, { x: 365, label: '🧀 GOLD' },
        { x: 535, label: '👑 KING' }, { x: 705, label: '💎 GEM' }
      ];
      frames.forEach(fr => {
        ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5;
        G.roundRect(ctx, fr.x - 32, 62, 64, 28, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1e293b'; ctx.fillRect(fr.x - 27, 67, 54, 18);
        ctx.fillStyle = '#fef08a'; ctx.font = '900 9px monospace'; ctx.textAlign = 'center';
        ctx.fillText(fr.label, fr.x, 79);
      });
      // Velvet Red Museum Rope Barrier along bottom wall
      ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(60, H - 18); ctx.quadraticCurveTo(W / 2, H - 6, W - 60, H - 18); ctx.stroke();
      for (const px of [60, 260, 460, 660, W - 60]) {
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(px, H - 18, 5, 0, Math.PI * 2); ctx.fill();
      }
    }

    else if (id === 'ufo') {
      // Neon Graffiti Murals + Overhead Fairy String Lights + Starry Nebula + Distant Hovering Saucers!
      drawPennantString(ctx, 24, 72, W - 24, 72, 18, ['#38bdf8', '#facc15', '#ec4899', '#4ade80'], t);
      // Neon Street-Art Graffiti Tags on Background Skyline Walls
      ctx.save(); ctx.globalAlpha = 0.25;
      ctx.font = '900 28px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = '#ec4899'; ctx.fillText('RAD SKATE!', 155, 225);
      ctx.fillStyle = '#38bdf8'; ctx.fillText('KICKFLIP!', 745, 225);
      ctx.fillStyle = '#facc15'; ctx.fillText('⚡ NEON PARK ⚡', W / 2, 165);
      ctx.restore();
      // Distant hovering alien saucers in deep sky
      for (let i = 0; i < 3; i++) {
        const ux = ((i * 310 + t * 28) % (W + 120)) - 60;
        const uy = 105 + Math.sin(t * 2 + i * 2) * 12;
        ctx.fillStyle = 'rgba(148,163,184,0.35)';
        ctx.beginPath(); ctx.ellipse(ux, uy, 20, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(56,189,248,0.5)';
        ctx.beginPath(); ctx.arc(ux, uy - 2, 7, Math.PI, 0); ctx.fill();
      }
    }

    else if (id === 'pirate') {
      // Distant Skull Volcano Island + Circling Seagulls + Occasional Lightning + Floating Lantern Buoys!
      ctx.fillStyle = 'rgba(15,23,42,0.68)';
      ctx.beginPath(); ctx.moveTo(W - 230, 225); ctx.lineTo(W - 155, 118); ctx.lineTo(W - 85, 118); ctx.lineTo(W - 18, 225); ctx.closePath(); ctx.fill();
      // Glowing Skull Island Eyes!
      ctx.fillStyle = '#4ade80';
      ctx.beginPath(); ctx.arc(W - 135, 168, 4.5, 0, Math.PI * 2); ctx.arc(W - 108, 168, 4.5, 0, Math.PI * 2); ctx.fill();
      // Circling Seagulls in moonlit sky
      ctx.strokeStyle = 'rgba(226,232,240,0.6)'; ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const bx = ((i * 220 + t * 42) % (W + 80)) - 40;
        const by = 92 + (i % 2) * 26 + Math.sin(t * 5 + i) * 5;
        const fl = Math.sin(t * 9 + i) * 4;
        ctx.beginPath(); ctx.moveTo(bx - 9, by + fl); ctx.quadraticCurveTo(bx - 4, by - 4, bx, by); ctx.quadraticCurveTo(bx + 4, by - 4, bx + 9, by + fl); ctx.stroke();
      }
      drawPalmTree(ctx, W - 200, 225, t, 0.72, false);
    }

    else if (id === 'gladiator') {
      // Roman Colosseum Tiered Crowd Arches + 4 Crackling Bronze Fire Braziers + Royal Banners!
      for (const [bx, by] of [[78, 108], [W - 78, 108], [78, H - 56], [W - 78, H - 56]]) {
        drawTorch(ctx, bx, by, t, 1.25);
      }
      // Top & Bottom Colosseum Banners
      for (let x = 165; x <= W - 165; x += 140) {
        ctx.fillStyle = '#991b1b'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x - 16, 62); ctx.lineTo(x + 16, 62); ctx.lineTo(x + 16, 92); ctx.lineTo(x, 102); ctx.lineTo(x - 16, 92); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.font = '900 10px serif'; ctx.textAlign = 'center'; ctx.fillText('⚔', x, 83);
      }
      drawCrowdRow(ctx, 130, 74, W - 260, 24, t);
    }

    else if (id === 'jetpack') {
      // Ringed Golden Cheese-Saturn Planet + Swirling Cosmic Nebula + Shooting Comets!
      const neb = ctx.createRadialGradient(240, 180, 20, 240, 180, 210);
      neb.addColorStop(0, 'rgba(168,85,247,0.22)'); neb.addColorStop(1, 'rgba(168,85,247,0)');
      ctx.fillStyle = neb; ctx.fillRect(0, 0, W, H);
      // Ringed Planet in deep orbit
      ctx.save(); ctx.translate(720, 155);
      ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(-10, -8, 10, 0, Math.PI * 2); ctx.arc(12, 10, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(56,189,248,0.65)'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.ellipse(0, 0, 62, 15, -0.25, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      // Shooting Comet
      const cx = W - ((t * 165) % (W + 240)) + 120;
      const cy = 95 + ((t * 40) % 160);
      ctx.strokeStyle = 'rgba(125,211,252,0.5)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 42, cy - 12); ctx.stroke();
    }

    else if (id === 'dungeon') {
      // Gothic Dungeon Stone Walls + 4 Flickering Wall Torches + Hanging Chains + Treasure Gold Piles!
      for (const tx of [75, W - 75]) {
        drawTorch(ctx, tx, 150, t, 1.3);
        drawTorch(ctx, tx, 340, t, 1.3);
        // Hanging iron chain
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3; ctx.setLineDash([7, 5]);
        ctx.beginPath(); ctx.moveTo(tx + (tx < W / 2 ? 48 : -48), 65); ctx.lineTo(tx + (tx < W / 2 ? 48 : -48), 220); ctx.stroke();
        ctx.setLineDash([]);
        // Gold Treasure Coin Mound in bottom dungeon corner
        ctx.fillStyle = '#eab308';
        ctx.beginPath(); ctx.ellipse(tx, H - 24, 46, 18, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(tx - 14, H - 30, 5, 0, Math.PI * 2); ctx.arc(tx + 12, H - 32, 5, 0, Math.PI * 2); ctx.fill();
      }
    }

    else if (id === 'ninjadojo') {
      // Glowing Neon Tokyo Signboards + Paper Lantern Strings across rooftops!
      drawPennantString(ctx, 20, 68, 360, 92, 9, ['#ef4444', '#facc15', '#ec4899'], t);
      const signs = [
        { x: 96, y: 155, txt: '忍者', col: '#ec4899' },
        { x: 315, y: 138, txt: 'DOJO', col: '#38bdf8' },
        { x: 520, y: 162, txt: 'CHEESE', col: '#facc15' }
      ];
      signs.forEach(sg => {
        ctx.fillStyle = 'rgba(15,23,42,0.75)'; ctx.strokeStyle = sg.col; ctx.lineWidth = 2;
        G.roundRect(ctx, sg.x - 24, sg.y - 16, 48, 32, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = sg.col; ctx.font = '900 11px monospace'; ctx.textAlign = 'center';
        ctx.fillText(sg.txt, sg.x, sg.y + 4);
      });
    }

    else if (id === 'lavafloor') {
      // Drifting High-Altitude Cumulus Clouds + Aurora Sky Ribbons + Floating Sky Pennants!
      ctx.strokeStyle = 'rgba(56,189,248,0.16)'; ctx.lineWidth = 22;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 40) {
        const y = 95 + Math.sin(x * 0.012 + t * 1.4) * 20;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 190 + t * (16 + (i % 3) * 8)) % (W + 140)) - 70;
        const cy = 95 + (i % 3) * 145;
        ctx.fillStyle = 'rgba(255,255,255,0.09)';
        ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.arc(cx + 28, cy + 6, 26, 0, Math.PI * 2); ctx.fill();
      }
      drawPennantString(ctx, 20, 96, 175, 130, 6, ['#06b6d4', '#facc15', '#ec4899'], t);
      drawPennantString(ctx, W - 175, 130, W - 20, 96, 6, ['#06b6d4', '#facc15', '#ec4899'], t);
    }

    else if (id === 'bomber') {
      // Flickering Dungeon Torches + Medieval Banners + Corner Treasure Piles outside Maze Frame!
      for (const tx of [30, W - 30]) {
        drawTorch(ctx, tx, 145, t, 1.15);
        drawTorch(ctx, tx, 310, t, 1.15);
        drawTorch(ctx, tx, 455, t, 1.15);
      }
    }

    else if (id === 'dragonclimb') {
      // Gothic Stained-Glass Castle Arch Windows + Wall-Mounted Castle Torches + Royal Dragon Tapestries!
      for (const wx of [250, 450, 650]) {
        ctx.fillStyle = 'rgba(56,189,248,0.12)'; ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(wx, 175, 34, Math.PI, 0); ctx.lineTo(wx + 34, 290); ctx.lineTo(wx - 34, 290); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(250,204,21,0.28)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(wx, 141); ctx.lineTo(wx, 290); ctx.moveTo(wx - 34, 215); ctx.lineTo(wx + 34, 215); ctx.stroke();
      }
      for (const ty of [135, 290, 430]) {
        drawTorch(ctx, 42, ty, t, 1.05);
        drawTorch(ctx, W - 42, ty, t, 1.05);
      }
    }

    else if (id === 'surf') {
      // Setting Tropical Volcano Sun + Silhouetted Palm Islands!
      ctx.fillStyle = 'rgba(253,224,71,0.85)'; ctx.beginPath(); ctx.arc(W - 150, 128, 44, 0, Math.PI * 2); ctx.fill();
      drawPalmTree(ctx, 85, 165, t, 0.85, false); drawPalmTree(ctx, W - 85, 165, t, 0.85, false);
    }
    else if (id === 'brawler') {
      // Drifting Sky-Castle Clouds + Fluttering Royal Castle Banners!
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 195 + t * 22) % (W + 140)) - 70;
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.beginPath(); ctx.arc(cx, 120 + (i % 3) * 120, 38, 0, Math.PI * 2); ctx.fill();
      }
      drawPennantString(ctx, 40, 76, W - 40, 76, 16, ['#facc15', '#ef4444', '#38bdf8'], t);
    }
    else if (id === 'sub') {
      // Rising Underwater Bubbles + Glowing Coral Reef Silhouettes!
      for (let i = 0; i < 20; i++) {
        const bx = (i * 53 + Math.sin(t * 2 + i) * 18) % W;
        const by = H - ((t * (40 + (i % 4) * 15) + i * 42) % H);
        ctx.strokeStyle = 'rgba(125,211,252,0.45)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bx, by, 4 + (i % 4), 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = '#0f172a'; ctx.fillRect(0, H - 36, W, 36);
      for (let x = 40; x < W; x += 110) {
        ctx.fillStyle = x % 220 === 0 ? '#ec4899' : '#14b8a6';
        ctx.beginPath(); ctx.arc(x, H - 34, 24, Math.PI, 0); ctx.fill();
      }
    }
    else if (id === 'snowboard') {
      // Falling Snowflakes + Alpine Ski Lodge Banners!
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      for (let i = 0; i < 26; i++) {
        const sx = (i * 47 + Math.sin(t * 3 + i) * 20) % W;
        const sy = (t * 95 + i * 33) % H;
        ctx.beginPath(); ctx.arc(sx, sy, 3, 0, Math.PI * 2); ctx.fill();
      }
    }
    else if (id === 'spaceball') {
      // Twinkling Deep-Space Stars + Ringed Stadium Planet + Hologram Scoreboard!
      for (let i = 0; i < 40; i++) {
        ctx.fillStyle = i % 3 === 0 ? '#38bdf8' : 'rgba(255,255,255,0.5)';
        ctx.fillRect((i * 89) % W, (i * 61) % H, 2, 2);
      }
      ctx.fillStyle = 'rgba(56,189,248,0.12)'; ctx.font = '900 38px monospace'; ctx.textAlign = 'center';
      ctx.fillText('⚽ GALAXY ARENA ⚽', W / 2, 292);
    }
    else if (id === 'hoverboard') {
      // Cyber-City Hologram Moon, Floating Neon Billboards & Laser Searchlights!
      const moonG = ctx.createRadialGradient(W * 0.78, 125, 10, W * 0.78, 125, 75);
      moonG.addColorStop(0, 'rgba(250,204,21,0.75)'); moonG.addColorStop(1, 'rgba(244,63,94,0)');
      ctx.fillStyle = moonG; ctx.beginPath(); ctx.arc(W * 0.78, 125, 75, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 3; i++) {
        const bx = 170 + i * 280;
        const sw = Math.sin(t * 1.6 + i * 2) * 90;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(56,189,248,0.08)' : 'rgba(168,85,247,0.08)';
        ctx.beginPath(); ctx.moveTo(bx, H); ctx.lineTo(bx + sw - 45, 50); ctx.lineTo(bx + sw + 45, 50); ctx.closePath(); ctx.fill();
      }
    }
    else if (id === 'wrestling') {
      // Roaring Stadium Bleacher Crowd + Sweeping Arena Spotlights + Jumbotron Glow!
      drawCrowdRow(ctx, 110, 82, W - 220, 26, t);
      drawCrowdRow(ctx, 110, H - 14, W - 220, 26, t + 1.5);
      for (let i = 0; i < 2; i++) {
        const sx = i === 0 ? 110 : W - 110;
        const tx = W / 2 + Math.sin(t * 2.1 + i * 3) * 210;
        ctx.fillStyle = 'rgba(250,204,21,0.08)';
        ctx.beginPath(); ctx.moveTo(sx, 50); ctx.lineTo(tx - 65, H); ctx.lineTo(tx + 65, H); ctx.closePath(); ctx.fill();
      }
    }
    else if (id === 'glider') {
      // Rising Volcano Embers & Ash Plumes!
      for (let i = 0; i < 24; i++) {
        const ex = (i * 47 + t * 55) % W;
        const ey = H - ((t * 95 + i * 39) % H);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(253,224,71,0.65)' : 'rgba(251,146,60,0.55)';
        ctx.beginPath(); ctx.arc(ex, ey, 2.5 + (i % 3), 0, Math.PI * 2); ctx.fill();
      }
    }
    else if (id === 'paintball') {
      // Neon Stadium Paint Banners & Pulsing Corner Spotlights!
      const cols = ['#38bdf8', '#f43f5e', '#facc15', '#a855f7'];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = cols[i]; ctx.globalAlpha = 0.14 + Math.sin(t * 4 + i) * 0.05;
        ctx.beginPath(); ctx.arc(i % 2 === 0 ? 45 : W - 45, i < 2 ? 95 : H - 45, 78, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    else if (id === 'treasuresub') {
      // Sunbeams piercing Ocean Surface + Rising Bubbles + Swaying Seaweed!
      for (let i = 0; i < 4; i++) {
        const rx = 140 + i * 210 + Math.sin(t + i) * 18;
        ctx.fillStyle = 'rgba(125,211,252,0.06)';
        ctx.beginPath(); ctx.moveTo(rx - 28, 55); ctx.lineTo(rx + 28, 55); ctx.lineTo(rx + 85, H); ctx.lineTo(rx - 85, H); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = 'rgba(186,230,253,0.45)';
      for (let i = 0; i < 18; i++) {
        const bx = (i * 53 + Math.sin(t * 2 + i) * 14) % W;
        const by = H - ((t * 48 + i * 31) % (H - 70));
        ctx.beginPath(); ctx.arc(bx, by, 3 + (i % 3), 0, Math.PI * 2); ctx.fill();
      }
    }
    else if (id === 'laserfloor') {
      // Cyber-Grid Corner Power Coils + Sweeping Stadium Hologram Beams + Tech Bleachers!
      for (let i = 0; i < 4; i++) {
        const cx = i % 2 === 0 ? 48 : W - 48, cy = i < 2 ? 96 : H - 40;
        ctx.fillStyle = 'rgba(56,189,248,0.16)'; ctx.beginPath(); ctx.arc(cx, cy, 38 + Math.sin(t * 6 + i) * 4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2; ctx.stroke();
      }
      drawPennantString(ctx, 20, 74, 210, 68, 6, ['#ef4444', '#38bdf8', '#facc15'], t);
      drawPennantString(ctx, W - 210, 68, W - 20, 74, 6, ['#ef4444', '#38bdf8', '#facc15'], t);
    }
    else if (id === 'hotpotato') {
      // Cyber-Warehouse Caution Stripes, Blinking Hazard Lights & Cheering Balcony Crowd!
      ctx.fillStyle = 'rgba(250,204,21,0.12)';
      for (let x = 20; x < W; x += 64) { ctx.fillRect(x, 76, 30, 8); ctx.fillRect(x, H - 16, 30, 8); }
      drawCrowdRow(ctx, 180, 92, W - 360, 22, t);
    }
    else if (id === 'kinghill') {
      // Glowing Caldera Lava Rim, Flickering Tiki Torches & Rising Volcano Embers!
      drawTorch(ctx, 56, 130, t, 1.1); drawTorch(ctx, W - 56, 130, t, 1.1);
      drawTorch(ctx, 56, H - 46, t, 1.1); drawTorch(ctx, W - 56, H - 46, t, 1.1);
      for (let i = 0; i < 20; i++) {
        const ex = (i * 53 + Math.sin(t * 2 + i) * 20) % W;
        const ey = H - ((t * 70 + i * 37) % H);
        ctx.fillStyle = 'rgba(253,224,71,0.55)'; ctx.beginPath(); ctx.arc(ex, ey, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    else if (id === 'meteors') {
      // Twinkling Deep-Space Stars, Ringed Planet & Space-Station Dome Struts!
      for (let i = 0; i < 42; i++) {
        ctx.fillStyle = i % 3 === 0 ? '#7dd3fc' : 'rgba(255,255,255,0.55)';
        ctx.fillRect((i * 83) % W, (i * 59) % H, 2, 2);
      }
      ctx.fillStyle = 'rgba(168,85,247,0.22)'; ctx.beginPath(); ctx.arc(130, 140, 48, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(250,204,21,0.35)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(130, 140, 74, 16, -0.25, 0, Math.PI * 2); ctx.stroke();
    }
    else if (id === 'goldrush') {
      // Crystal Cavern Giant Glowing Amethyst & Cyan Geode Clusters + Mine Lanterns!
      const crystals = [[44, 120, '#a855f7'], [W - 44, 125, '#38bdf8'], [46, H - 55, '#38bdf8'], [W - 46, H - 55, '#a855f7']];
      crystals.forEach(([cx, cy, col]) => {
        ctx.fillStyle = col; ctx.globalAlpha = 0.35;
        ctx.beginPath(); ctx.moveTo(cx, cy - 34); ctx.lineTo(cx + 18, cy + 12); ctx.lineTo(cx - 18, cy + 12); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1;
      });
      drawTorch(ctx, 88, 108, t, 0.9); drawTorch(ctx, W - 88, 108, t, 0.9);
    }
    else if (id === 'dodgeball') {
      // Cheering Gym Bleacher Fans + Waving School Championship Pennants + Spotlights!
      drawCrowdRow(ctx, 90, 72, W - 180, 26, t);
      drawCrowdRow(ctx, 90, H - 8, W - 180, 26, t + 1.2);
      drawPennantString(ctx, 35, 80, 230, 95, 6, ['#f05228', '#facc15', '#38bdf8', '#22c55e'], t);
      drawPennantString(ctx, W - 230, 95, W - 35, 80, 6, ['#f05228', '#facc15', '#38bdf8', '#22c55e'], t);
    }
    else if (id === 'iceknock') {
      // Northern Lights Aurora Ribbons + Drifting Snowflakes + Floating Mini Icebergs!
      ctx.fillStyle = 'rgba(52,211,153,0.12)';
      ctx.beginPath(); ctx.ellipse(240, 110 + Math.sin(t) * 12, 220, 32, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(56,189,248,0.12)';
      ctx.beginPath(); ctx.ellipse(660, 125 + Math.cos(t) * 12, 210, 28, 0.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      for (let i = 0; i < 24; i++) {
        const sx = (i * 49 + Math.sin(t * 2 + i) * 20) % W, sy = (t * 65 + i * 33) % H;
        ctx.beginPath(); ctx.arc(sx, sy, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    else if (id === 'ghosttag') {
      // Full Moon Glow, Flickering Mansion Candles & Spooky Cobweb Corners!
      const mg = ctx.createRadialGradient(W - 110, 125, 10, W - 110, 125, 70);
      mg.addColorStop(0, 'rgba(254,240,138,0.45)'); mg.addColorStop(1, 'rgba(254,240,138,0)');
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(W - 110, 125, 70, 0, Math.PI * 2); ctx.fill();
      drawTorch(ctx, 52, 130, t, 0.95); drawTorch(ctx, W - 52, 130, t, 0.95);
      drawTorch(ctx, 52, H - 45, t, 0.95); drawTorch(ctx, W - 52, H - 45, t, 0.95);
    }
    else if (id === 'sumotrain') {
      // Neon Mountain Skyline Silhouettes + Passing Tunnel Arch Pillars + Sparks!
      ctx.fillStyle = 'rgba(15,23,42,0.55)';
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 210 - t * 140) % (W + 240) + W + 240) % (W + 240) - 120;
        ctx.beginPath(); ctx.moveTo(mx - 90, 155); ctx.lineTo(mx, 68 + (i % 2) * 22); ctx.lineTo(mx + 90, 155); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = 'rgba(250,204,21,0.55)';
      for (let i = 0; i < 14; i++) {
        const spx = W - ((t * 420 + i * 75) % W);
        ctx.fillRect(spx, 434 + (i % 3) * 8, 12, 2.5);
      }
    }
    else if (id === 'stargrab') {
      // Deep Galaxy Nebula Glow, Twinkling Starfield & Orbiting Ringed Moons!
      for (let i = 0; i < 48; i++) {
        ctx.fillStyle = i % 4 === 0 ? '#c084fc' : i % 3 === 0 ? '#38bdf8' : 'rgba(255,255,255,0.6)';
        ctx.fillRect((i * 79) % W, (i * 53) % H, 2, 2);
      }
      const ox = W / 2 + Math.cos(t * 0.6) * 355, oy = H / 2 + Math.sin(t * 0.6) * 165;
      ctx.fillStyle = 'rgba(56,189,248,0.35)'; ctx.beginPath(); ctx.arc(ox, oy, 18, 0, Math.PI * 2); ctx.fill();
    }

    ctx.restore();
  }

  // Universal Arcade Juice + Stadium Ambiance Overlay for ALL 40 Mini-Games!
  function drawArcadeUpgradeFX(ctx, W, H, t, feverLvl, chaosMode = '') {
    ctx.save();
    // Subtle crisp stadium spotlights + depth vignette on every arena
    for (let i = 0; i < 2; i++) {
      const sx = i === 0 ? 85 : W - 85;
      const tx = W / 2 + Math.sin(t * 1.1 + i * 3.1) * 220;
      ctx.fillStyle = 'rgba(255,255,255,0.025)';
      ctx.beginPath(); ctx.moveTo(sx, 55); ctx.lineTo(tx - 65, H); ctx.lineTo(tx + 65, H); ctx.closePath(); ctx.fill();
    }
    const vig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.38, W / 2, H / 2, Math.max(W, H) * 0.68);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    // Mid-Match CHAOS EVENT Aura Banner across ALL 40 Mini-Games!
    if (chaosMode) {
      const cCol = chaosMode === 'frenzy' ? '#facc15' : chaosMode === 'turbo' ? '#38bdf8' : '#f472b6';
      ctx.strokeStyle = cCol; ctx.globalAlpha = 0.36 + Math.sin(t * 10) * 0.16; ctx.lineWidth = 5;
      ctx.strokeRect(5, 5, W - 10, H - 10);
      ctx.globalAlpha = 1;
    }

    if (feverLvl >= 1) {
      // Dynamic Anime Speed Lines around arena edges during Hype / Fever Streaks!
      const lineCount = feverLvl >= 3 ? 26 : feverLvl === 2 ? 16 : 10;
      ctx.strokeStyle = feverLvl >= 3 ? 'rgba(250,204,21,0.34)' : 'rgba(56,189,248,0.22)';
      ctx.lineWidth = feverLvl >= 3 ? 2.5 : 1.8;
      for (let i = 0; i < lineCount; i++) {
        const a = (i / lineCount) * Math.PI * 2 + Math.sin(t * 6 + i) * 0.04;
        const r1 = 365 + ((t * 320 + i * 47) % 55);
        const r2 = r1 + 95;
        ctx.beginPath();
        ctx.moveTo(W / 2 + Math.cos(a) * r1, H / 2 + Math.sin(a) * r1 * 0.62);
        ctx.lineTo(W / 2 + Math.cos(a) * r2, H / 2 + Math.sin(a) * r2 * 0.62);
        ctx.stroke();
      }
      if (feverLvl >= 2) {
        ctx.strokeStyle = feverLvl >= 3
          ? `rgba(250,204,21,${0.48 + Math.sin(t * 12) * 0.25})`
          : `rgba(56,189,248,${0.32 + Math.sin(t * 8) * 0.15})`;
        ctx.lineWidth = feverLvl >= 3 ? 7 : 4;
        ctx.strokeRect(4, 4, W - 8, H - 8);
      }
      if (feverLvl >= 3) {
        const cols = ['#facc15', '#38bdf8', '#4ade80', '#f472b6', '#fb923c'];
        for (let i = 0; i < 14; i++) {
          const cx = ((i * 73 + t * 80) % W);
          const cy = ((t * 120 + i * 51) % (H - 70)) + 60;
          ctx.fillStyle = cols[i % cols.length];
          ctx.fillRect(cx, cy, 5, 5);
        }
      }
    }
    ctx.restore();
  }

  // World-space Decorations for the 6 Giant Scrolling Worlds (1800x1100 / 2000x1200)
  function drawWorld(ctx, id, MW, MH, t) {
    const G = window.HH.GFX;
    ctx.save();

    if (id === 'tanks') {
      // Desert Canyon Mesas, Prickly Saguaro Cacti, Sandbags & Road Stencils!
      const cacti = [[210, 210], [340, 880], [1520, 220], [1590, 860], [720, 160], [1090, 940], [240, 680], [1560, 390]];
      cacti.forEach(([cx, cy]) => {
        ctx.fillStyle = '#15803d'; ctx.strokeStyle = '#052e16'; ctx.lineWidth = 2.5;
        G.roundRect(ctx, cx - 7, cy - 22, 14, 40, 6); ctx.fill(); ctx.stroke();
        G.roundRect(ctx, cx - 18, cy - 12, 12, 10, 4); ctx.fill(); ctx.stroke();
        G.roundRect(ctx, cx + 6, cy - 6, 12, 10, 4); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = 'rgba(250,204,21,0.16)'; ctx.font = '900 42px monospace'; ctx.textAlign = 'center';
      ctx.fillText('IRON CANYON · SECTOR 01', MW / 2, 130);
      ctx.fillText('IRON CANYON · SOUTH RIDGE', MW / 2, MH - 80);
    }

    else if (id === 'zombies') {
      // Spooky Crooked Gravestones, Bare Trees, Glowing Streetlamps & Radioactive Green Puddles!
      const puddles = [[380, 280], [1420, 280], [420, 820], [1380, 820], [900, 420]];
      puddles.forEach(([px, py]) => {
        ctx.fillStyle = 'rgba(74,222,128,0.18)';
        ctx.beginPath(); ctx.ellipse(px, py, 54 + Math.sin(t * 3 + px) * 5, 28, 0, 0, Math.PI * 2); ctx.fill();
      });
      const graves = [[280, 210], [640, 190], [1180, 200], [1520, 220], [290, 890], [660, 910], [1160, 890], [1510, 880]];
      graves.forEach(([gx, gy]) => {
        ctx.fillStyle = '#475569'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(gx, gy - 10, 16, Math.PI, 0); ctx.lineTo(gx + 16, gy + 14); ctx.lineTo(gx - 16, gy + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#cbd5e1'; ctx.font = '900 9px monospace'; ctx.textAlign = 'center'; ctx.fillText('R.I.P', gx, gy + 3);
      });
      // Flickering Graveyard Streetlamps
      for (const [lx, ly] of [[460, 550], [1340, 550], [900, 160], [900, 940]]) {
        ctx.fillStyle = 'rgba(250,204,21,0.14)'; ctx.beginPath(); ctx.arc(lx, ly, 65, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(lx, ly, 7, 0, Math.PI * 2); ctx.fill();
      }
    }

    else if (id === 'derby') {
      // Midfield "THUNDERBOWL" Painted Logo + Perimeter Tire Stacks + Checkered Flags!
      ctx.save(); ctx.globalAlpha = 0.22;
      ctx.fillStyle = '#facc15'; ctx.font = '900 54px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('⚡ THUNDERBOWL DERBY ⚡', MW / 2, MH / 2 + 18);
      ctx.restore();
      // Perimeter Tire Barrier Stacks
      for (let x = 90; x < MW - 60; x += 130) {
        for (const y of [42, MH - 42]) {
          ctx.fillStyle = '#18181b'; ctx.strokeStyle = '#f97316'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      }
      drawCrowdRow(ctx, 200, 26, MW - 400, 38, t);
      drawCrowdRow(ctx, 200, MH - 14, MW - 400, 38, t + 1);
    }

    else if (id === 'dogfight') {
      // Drifting Colorful Hot-Air Balloons + Sunbeams across the 2000x1200 Sky!
      const balloons = [
        { x: 310, y: 740, col: '#ec4899' }, { x: 840, y: 240, col: '#facc15' },
        { x: 1320, y: 780, col: '#38bdf8' }, { x: 1680, y: 650, col: '#22c55e' }
      ];
      balloons.forEach((b, i) => {
        const by = b.y + Math.sin(t * 1.4 + i * 1.7) * 16;
        ctx.fillStyle = b.col; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(b.x, by, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#78350f'; ctx.fillRect(b.x - 8, by + 30, 16, 12);
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(b.x - 10, by + 22); ctx.lineTo(b.x - 6, by + 30); ctx.moveTo(b.x + 10, by + 22); ctx.lineTo(b.x + 6, by + 30); ctx.stroke();
      });
    }

    else if (id === 'mechbrawl') {
      // Painted City Crosswalks, Mini Green Parks with Trees & Fountains, Neon Street Signs!
      for (let gx = 225; gx < MW; gx += 225) {
        for (let gy = 220; gy < MH; gy += 220) {
          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          for (let k = -18; k <= 18; k += 12) ctx.fillRect(gx + k - 3, gy - 32, 6, 14);
        }
      }
      // Mini City Parks with Glowing Fountains
      for (const [px, py] of [[335, 550], [1465, 550], [900, 220]]) {
        ctx.fillStyle = 'rgba(22,163,74,0.35)'; ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2;
        G.roundRect(ctx, px - 52, py - 38, 104, 76, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(px, py, 14 + Math.sin(t * 5) * 2, 0, Math.PI * 2); ctx.fill();
      }
    }

    else if (id === 'cyberdrift') {
      // Neon Cyber-Palm Trees lining the Stadium Infield + Holographic Scoreboard + Checkered Start Line!
      const palms = [[480, 440], [640, 440], [1160, 440], [1320, 440], [900, 430], [280, 940], [1560, 960]];
      palms.forEach(([px, py]) => drawPalmTree(ctx, px, py, t, 1.1, true));
      // Holographic Center Infield Emblem
      ctx.fillStyle = 'rgba(56,189,248,0.16)'; ctx.font = '900 44px monospace'; ctx.textAlign = 'center';
      ctx.fillText('⚡ CYBER-CIRCUIT GP ⚡', MW / 2, 495);
    }

    ctx.restore();
  }

  return { draw, drawWorld, drawArcadeUpgradeFX };
})();
window.HH.DECORATIONS = window.HH.DECOR;
