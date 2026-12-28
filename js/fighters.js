// Game Catalog, 6 Hamster Classes + Arcade NPC, Vector Renderer, & Particle System
window.HH = window.HH || {};

window.HH.DATA = (() => {
  const SLOT_COLORS = [
    { id: 'blaze',  hex: '#f05228', soft: 'rgba(240,82,40,0.18)',  border: 'rgba(240,82,40,0.58)',  label: 'Blaze' },
    { id: 'cyber',  hex: '#0fa39f', soft: 'rgba(15,163,159,0.18)', border: 'rgba(15,163,159,0.58)', label: 'Cyber' },
    { id: 'volt',   hex: '#e8a80c', soft: 'rgba(232,168,12,0.18)', border: 'rgba(232,168,12,0.58)', label: 'Volt' },
    { id: 'turbo',  hex: '#2eb85c', soft: 'rgba(46,184,92,0.18)',  border: 'rgba(46,184,92,0.58)',  label: 'Turbo' },
    { id: 'cobalt', hex: '#3b82f6', soft: 'rgba(59,130,246,0.18)', border: 'rgba(59,130,246,0.58)', label: 'Cobalt' }
  ];

  // 6 Distinct Hamster Classes + 1 Arcade NPC (Zero Noobs!)
  const CLASSES = [
    { id: 'street', label: 'Street Hamster', short: 'Street Ham', perk: '+14% speed & acceleration', isNpc: false },
    { id: 'cyber',  label: 'Cyber Hamster',  short: 'Cyber Ham',  perk: '+1 Armor Shield every mini-game', isNpc: false },
    { id: 'ninja',  label: 'Ninja Hamster',  short: 'Ninja Ham',  perk: '35% faster Dash / Roll / Boost cooldown', isNpc: false },
    { id: 'tank',   label: 'Tank Hamster',   short: 'Tank Ham',   perk: 'Heavier knockback & 35% less damage', isNpc: false },
    { id: 'wizard', label: 'Wizard Hamster', short: 'Wizard Ham', perk: '+25% bonus points from Gold & Bosses', isNpc: false },
    { id: 'pirate', label: 'Pirate Hamster', short: 'Pirate Ham', perk: '+30% extra Coins from board & rounds', isNpc: false },
    { id: 'npc',    label: 'Arcade NPC',     short: 'Arcade NPC', perk: 'Starts with 2 free Tactical Items', isNpc: true }
  ];

  const CONTROLLERS = [
    { id: 'human',    label: 'Human',     isBot: false },
    { id: 'bot_rook', label: 'Chill NPC', isBot: true, skill: 0.45 },
    { id: 'bot_pro',  label: 'Pro NPC',   isBot: true, skill: 0.78 }
  ];

  const FUR_COATS = [
    { name: 'Rust',    body: '#df823b', dark: '#8c4412', belly: '#f7d9b0' },
    { name: 'Ash',     body: '#8b95a5', dark: '#465060', belly: '#dde3ec' },
    { name: 'Mocha',   body: '#8d5b3a', dark: '#4d2d18', belly: '#dfbfa3' },
    { name: 'Gold',    body: '#e5b12f', dark: '#8f6709', belly: '#faebba' },
    { name: 'Arctic',  body: '#e4e7ec', dark: '#7c8594', belly: '#ffffff' },
    { name: 'Shadow',  body: '#4b5563', dark: '#1f2937', belly: '#9ca3af' },
    { name: 'Crimson', body: '#c84b31', dark: '#7a2515', belly: '#f5ccb8' },
    { name: 'Slate',   body: '#5c6b7a', dark: '#27313b', belly: '#cbd5e1' }
  ];

  const GEAR = [
    { id: 'bandana', name: 'Ninja Band' },
    { id: 'visor',   name: 'Cyber Visor' },
    { id: 'viking',  name: 'Viking Helm' },
    { id: 'goggles', name: 'Pilot Goggles' },
    { id: 'shades',  name: 'Cool Shades' },
    { id: 'hardhat', name: 'Hard Hat' },
    { id: 'mohawk',  name: 'Spike Mohawk' },
    { id: 'pirate',  name: 'Pirate Patch' }
  ];

  const SHOP_ITEMS = {
    turbo_dice: { id: 'turbo_dice', name: 'Turbo Dice',   cost: 25, color: '#e8a80c', icon: '🎲', scope: 'board', short: 'Roll 2–10 on the Island Board!' },
    shield:     { id: 'shield',     name: 'Mega Shield',  cost: 30, color: '#2563eb', icon: '🛡️', scope: 'mini',  short: 'Blocks 2 hits in your next mini-game!' },
    double:     { id: 'double',     name: '2× Chip',      cost: 40, color: '#d97706', icon: '⚡', scope: 'mini',  short: 'Doubles your next mini-game score!' },
    magnet:     { id: 'magnet',     name: 'Loot Magnet',  cost: 30, color: '#0fa39f', icon: '🧲', scope: 'mini',  short: 'Auto-pulls nearby loot & power cells!' },
    trap:       { id: 'trap',       name: 'Prank Bomb',   cost: 35, color: '#dc2626', icon: '💣', scope: 'board', short: 'Drop a bomb on the leader (-15 Coins)!' }
  };

  const DEFAULT_ROSTER = [
    { name: 'Turbo',    classIdx: 0, ctrlIdx: 0, furIdx: 0, gearIdx: 0 },
    { name: 'MechaHam', classIdx: 1, ctrlIdx: 0, furIdx: 1, gearIdx: 1 },
    { name: 'Shadow',   classIdx: 2, ctrlIdx: 2, furIdx: 5, gearIdx: 6 },
    { name: 'Crusher',  classIdx: 3, ctrlIdx: 1, furIdx: 2, gearIdx: 2 },
    { name: 'NPC_9000', classIdx: 6, ctrlIdx: 2, furIdx: 4, gearIdx: 4 }
  ];

  // 6 Complete, Deep, Full-Viewport 900x520 Real-Time Arcade Mini-Games!
  const GAMES = [
    {
      id: 'smash', name: 'Battle Ball Smash', tagline: 'Sumo Physics + TNT KOs',
      shortRule: 'Roll inside your Battle Hamster Ball! Charge & Ram (Space) to knock rival Hamsters off the shrinking arena and blast TNT barrels!',
      controls: 'WASD / Arrows (or Drag) to Roll · Space / Click to Boost-Ram!',
      award: 'Arena Wrecker', music: 'action',
      story: {
        act1: 'Welcome to the Floating Neon Sumo Deck! Every hamster & NPC locks into a titanium-grade Battle Ball!',
        act2: 'WATCH THE EDGES! The arena shrinks every 6 seconds — and red TNT barrels explode on impact, launching rivals flying!',
        act3: 'RAM RIVALS OFF THE EDGE (+60 KO) · GRAB CROWNS (+25)!',
        say1: 'Locking battle ball!!', say2: 'See ya over the edge!'
      }
    },
    {
      id: 'boss', name: 'Robo-Cat Mech Raid', tagline: 'Move, Shoot & Dodge!',
      shortRule: 'Battle Dr. Whiskers’ 40-ft Robo-Cat Boss! Move (WASD), Aim & Shoot Plasma Seeds (Click / Auto-Fire), Dash (Space) through Twin Lasers, and destroy 3 Boss Phases!',
      controls: 'WASD / Arrows to Move · Aim & Hold Click to Shoot · Space = Dodge Roll',
      award: 'Boss Slayer', music: 'boss',
      story: {
        act1: 'CODE RED! Dr. Whiskers deployed his Giant Robo-Cat Mech and mini drone swarm to guard the Golden Seed Vault!',
        act2: 'Grab green Rapid-Fire crates and unleash Plasma Seed blasters! Smash its armor while dodging twin sweeping lasers!',
        act3: 'SHATTER BOSS PHASES (+100) · DODGE ROLL (SPACE) THROUGH LASERS!',
        say1: 'Plasma blasters hot!', say2: 'Take down that mech!!'
      }
    },
    {
      id: 'obby', name: 'Volcano Obby Run', tagline: 'Parkour + Stomp + Dash',
      shortRule: 'Race live against rival hamsters across a volcanic parkour course! Stomp patrol slimes (+35), hit Spring Pads, Double-Jump (Space) & Air-Dash (E/Shift)!',
      controls: 'Space / Tap = Double-Jump · E / Shift = Air-Dash · Stomp Slimes!',
      award: 'Volcano Legend', music: 'action',
      story: {
        act1: 'The Golden Volcano is erupting! All racers sprint across the high-altitude Magma Obby to reach the summit!',
        act2: 'Stomp green slimes Mario-style for mega bounce combos, leap crumbling lava bridges, and Air-Dash across giant gaps!',
        act3: 'STOMP SLIMES (+35) · GRAB GEMS (+20) · OUTRUN RIVALS!',
        say1: 'First to the top wins!', say2: 'Stomp those slimes!!'
      }
    },
    {
      id: 'wheel', name: 'Turbo Wheel Grand Prix', tagline: '3-Lane Nitro Race!',
      shortRule: 'Race head-to-head against the rival squad on the 3-Lane Mega-Wheel Track! Switch lanes (W/S), hit green Boost Pads, jump tires (Space), and fire FEVER NITRO (E)!',
      controls: 'W / S or ↑ / ↓ = Switch Lanes · Space = Jump · E / Shift = Nitro Slam',
      award: 'Grand Prix Ace', music: 'action',
      story: {
        act1: 'Engines revving inside the Giant 3-Lane Cage Speedway! All rival hamsters line up at the starting lights!',
        act2: 'Hit neon chevron boost pads to charge your FEVER NITRO bar — then slam right through spiky tires and spin out rivals!',
        act3: 'SWITCH LANES (W/S) · HIT BOOST PADS · FIRE NITRO (E)!',
        say1: 'Eat my sawdust!!', say2: 'Nitro charged — MOVE!'
      }
    },
    {
      id: 'heist', name: 'Laser Vault Break-In', tagline: 'Top-Down Stealth Maze',
      shortRule: 'Infiltrate the 2D Cheese Museum! Hide behind pillars from sweeping Robo-Cat spotlights, Dash-Roll (Space) through laser gates, steal Vault Cheddar, and haul it to the Exit!',
      controls: 'WASD / Arrows (or Drag) to Sneak · Space = Laser Roll Dodge',
      award: 'Vault Phantom', music: 'boss',
      story: {
        act1: 'Midnight heist at the High-Security Cheese Museum! The legendary Mega-Cheddar and gold artifacts sit inside the vault!',
        act2: 'Two patrolling Robo-Cats sweep the corridors with red spotlight cones — hide behind marble pillars and ROLL through laser gates!',
        act3: 'STEAL TREASURE → DELIVER TO GREEN EXIT PAD FOR HUGE PAYOUT!',
        say1: 'Stay behind the pillars!', say2: 'Eyes on the Mega-Cheddar!'
      }
    },
    {
      id: 'ufo', name: 'Alien Skatepark Havoc', tagline: 'Ramps, Rails & EMP Zaps',
      shortRule: 'Shred the midnight skatepark! Grind neon rails for trick combos, launch off yellow Kickflip Ramps into high-air Alien Cores, ollie Shockwaves (Space), and hit EMP switches to blast UFOs!',
      controls: 'A / D or ← / → (or Drag) = Skate · Space = Ollie / Kickflip',
      award: 'Skate Legend', music: 'action',
      story: {
        act1: 'Saucer squadrons just invaded the Neon Skatepark — and the hamsters grabbed their rocket skateboards to fight back!',
        act2: 'Launch off Kickflip Ramps, grind neon rails for ×3 trick combos, and smack glowing EMP Cores to blast UFOs out of the sky!',
        act3: 'GRIND RAILS · LAUNCH RAMPS · EMP-BLAST UFOS (+55)!',
        say1: 'Nobody steals our park!!', say2: 'Time for a 360 kickflip!'
      }
    }
  ];

  const GAME_BY_ID = Object.fromEntries(GAMES.map(g => [g.id, g]));

  return { SLOT_COLORS, CLASSES, CONTROLLERS, FUR_COATS, GEAR, SHOP_ITEMS, DEFAULT_ROSTER, GAMES, GAME_BY_ID };
})();

window.HH.GFX = (() => {
  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  // Reusable Particle Emitter for explosions, dust, coins, sparks, & shockwaves
  function createParticles() {
    const list = [];
    return {
      burst(x, y, color, count = 12, speed = 170, size = 4.5, life = 0.5) {
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2;
          const s = speed * (0.35 + Math.random() * 0.85);
          list.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: size * (0.6 + Math.random() * 0.7), color, life, maxLife: life, grav: 220 });
        }
      },
      ring(x, y, color, maxR = 65, life = 0.4) {
        list.push({ kind: 'ring', x, y, r: 10, maxR, color, life, maxLife: life });
      },
      text(x, y, text, color = '#facc15', size = 16, life = 0.8) {
        list.push({ kind: 'text', x, y, text, color, size, life, maxLife: life });
      },
      update(dt) {
        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.life -= dt;
          if (p.life <= 0) { list.splice(i, 1); continue; }
          if (p.kind === 'text') { p.y -= 42 * dt; }
          else if (p.kind !== 'ring') { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.grav * dt; }
        }
      },
      draw(ctx) {
        for (const p of list) {
          const alpha = Math.max(0, p.life / p.maxLife);
          ctx.save();
          ctx.globalAlpha = alpha;
          if (p.kind === 'ring') {
            const rad = p.r + (p.maxR - p.r) * (1 - alpha);
            ctx.strokeStyle = p.color; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, Math.PI * 2); ctx.stroke();
          } else if (p.kind === 'text') {
            ctx.font = `900 ${p.size}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
            ctx.textAlign = 'center';
            ctx.lineWidth = 4; ctx.strokeStyle = '#09090b';
            ctx.strokeText(p.text, p.x, p.y);
            ctx.fillStyle = p.color;
            ctx.fillText(p.text, p.x, p.y);
          } else {
            ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r * alpha + 1, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        }
      }
    };
  }

  function drawFaceEyes(ctx, x1, x2, ey, expression) {
    if (expression === 'dizzy') {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      [x1, x2].forEach(ex => {
        ctx.beginPath(); ctx.moveTo(ex - 3, ey - 2.5); ctx.lineTo(ex + 3, ey + 2.5); ctx.moveTo(ex + 3, ey - 2.5); ctx.lineTo(ex - 3, ey + 2.5); ctx.stroke();
      });
    } else if (expression === 'sneaky') {
      ctx.fillStyle = '#18181b';
      [x1, x2].forEach(ex => { ctx.beginPath(); ctx.ellipse(ex, ey, 3.2, 1.7, 0, 0, Math.PI * 2); ctx.fill(); });
    } else if (expression === 'shocked') {
      [x1, x2].forEach(ex => {
        ctx.fillStyle = '#fff'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(ex, ey, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#18181b'; ctx.beginPath(); ctx.arc(ex + 0.5, ey, 1.7, 0, Math.PI * 2); ctx.fill();
      });
    } else {
      [x1, x2].forEach(ex => {
        ctx.fillStyle = '#18181b'; ctx.beginPath(); ctx.arc(ex, ey, 2.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 0.9, ey - 1, 1, 0, Math.PI * 2); ctx.fill();
      });
    }
  }

  function drawMouth(ctx, mx, my, stroke, expression) {
    ctx.strokeStyle = stroke; ctx.lineWidth = 1.7; ctx.lineCap = 'round';
    if (expression === 'shocked') {
      ctx.fillStyle = '#991b1b'; ctx.beginPath(); ctx.ellipse(mx, my + 0.5, 3, 3.3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (expression === 'excited') {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(mx, my - 1.5, 4.4, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(mx - 3.5, my - 0.5); ctx.quadraticCurveTo(mx, my + 2.2, mx + 3.5, my - 0.5); ctx.stroke();
    }
  }

  function drawGear(ctx, gearId, accent, runCycle, topY) {
    ctx.save(); ctx.translate(0, topY);
    if (gearId === 'bandana') {
      ctx.fillStyle = accent; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.5;
      roundRect(ctx, -15, -2, 30, 5.5, 2.5); ctx.fill(); ctx.stroke();
      const fl = Math.sin(runCycle * 1.3) * 3;
      ctx.beginPath(); ctx.moveTo(-14, 0.5); ctx.lineTo(-25, -2 + fl); ctx.lineTo(-22, 4 + fl); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (gearId === 'visor') {
      ctx.fillStyle = '#06b6d4'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.6;
      roundRect(ctx, -12, 4, 24, 7, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.fillRect(-9, 5.5, 10, 2);
    } else if (gearId === 'viking') {
      ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 1, 13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.moveTo(-11, -3); ctx.quadraticCurveTo(-20, -8, -16, -16); ctx.quadraticCurveTo(-13, -9, -8, -7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(11, -3); ctx.quadraticCurveTo(20, -8, 16, -16); ctx.quadraticCurveTo(13, -9, 8, -7); ctx.fill(); ctx.stroke();
    } else if (gearId === 'goggles') {
      ctx.strokeStyle = '#451a03'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-14, 1); ctx.lineTo(14, 1); ctx.stroke();
      [-5.5, 6.5].forEach(gx => {
        ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(gx, 1, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
    } else if (gearId === 'shades') {
      ctx.fillStyle = '#18181b'; ctx.strokeStyle = accent; ctx.lineWidth = 1.4;
      roundRect(ctx, -12, 6, 10.5, 6.5, 1.8); ctx.fill(); ctx.stroke();
      roundRect(ctx, 2, 6, 10.5, 6.5, 1.8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-1.5, 9); ctx.lineTo(2, 9); ctx.stroke();
    } else if (gearId === 'hardhat') {
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#854d0e'; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.arc(0, 1, 13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      roundRect(ctx, -15, -1, 30, 4, 2); ctx.fill(); ctx.stroke();
    } else if (gearId === 'mohawk') {
      ctx.fillStyle = accent; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-8, 0); ctx.lineTo(-5, -13); ctx.lineTo(-1, -4); ctx.lineTo(2, -15); ctx.lineTo(6, -4); ctx.lineTo(10, -11); ctx.lineTo(9, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (gearId === 'pirate') {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-13, 3); ctx.lineTo(13, 10); ctx.stroke();
      ctx.fillStyle = '#18181b'; ctx.beginPath(); ctx.arc(6.5, 8.5, 4.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawFighter(ctx, x, y, player, slotIdx, opts = {}) {
    const D = window.HH.DATA;
    const {
      scale = 1, facing = 1, runCycle = 0, expression = 'happy',
      inBall = false, onSkateboard = false, shieldCount = 0, magnetOn = false,
      tilt = 0, nameTag = null, alpha = 1
    } = opts;

    const cls = D.CLASSES[player.classIdx].id;
    const col = D.SLOT_COLORS[slotIdx % D.SLOT_COLORS.length].hex;
    const fur = D.FUR_COATS[player.furIdx] || D.FUR_COATS[0];
    const gearId = D.GEAR[player.gearIdx].id;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);

    // Optional crisp floating nameplate above fighter
    if (nameTag) {
      ctx.save();
      ctx.font = '800 11px -apple-system, sans-serif';
      const tw = ctx.measureText(nameTag).width;
      const ny = -34 * scale;
      ctx.fillStyle = 'rgba(10,11,16,0.82)';
      roundRect(ctx, -tw / 2 - 7, ny - 9, tw + 14, 17, 6); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(nameTag, 0, ny);
      ctx.restore();
    }

    if (tilt) ctx.rotate(tilt);
    ctx.scale(scale, scale);

    // Ground shadow
    if (!inBall) {
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath(); ctx.ellipse(0, onSkateboard ? 27 : 20, 17, 5, 0, 0, Math.PI * 2); ctx.fill();
    }

    if (onSkateboard) {
      ctx.save(); ctx.translate(0, 21);
      ctx.fillStyle = col; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      roundRect(ctx, -26, -3, 52, 7, 4); ctx.fill(); ctx.stroke();
      [-15, 15].forEach(wx => {
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(wx, 6, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.restore();
    }

    ctx.save();
    ctx.scale(facing, 1);

    if (cls === 'npc') {
      const step = Math.sin(runCycle) * 4;
      ctx.lineWidth = 2; ctx.strokeStyle = '#18181b';
      ctx.fillStyle = '#334155';
      roundRect(ctx, -10, 10 + step * 0.45, 8.5, 10, 2.5); ctx.fill(); ctx.stroke();
      roundRect(ctx, 1.5, 10 - step * 0.45, 8.5, 10, 2.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#475569'; roundRect(ctx, -13, -3, 26, 15, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = col; roundRect(ctx, -7, 1, 14, 7, 2); ctx.fill();
      ctx.fillStyle = '#64748b';
      roundRect(ctx, -18, -1 - step * 0.3, 5.5, 11, 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, 12.5, -1 + step * 0.3, 5.5, 11, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#cbd5e1'; roundRect(ctx, -12.5, -21, 25, 19, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0f172a'; roundRect(ctx, -9.5, -17, 19, 11, 3); ctx.fill();
      ctx.fillStyle = expression === 'dizzy' ? '#ef4444' : expression === 'shocked' ? '#facc15' : '#38bdf8';
      ctx.beginPath(); ctx.arc(-4.5, -11.5, 2.5, 0, Math.PI * 2); ctx.arc(4.5, -11.5, 2.5, 0, Math.PI * 2); ctx.fill();
      drawGear(ctx, gearId, col, runCycle, -19);
    } else {
      const step = Math.sin(runCycle) * 5;
      const bw = cls === 'tank' ? 22 : cls === 'ninja' ? 17.5 : 19;
      const bh = cls === 'tank' ? 19 : 17.5;
      const bodyCol = cls === 'cyber' ? '#94a3b8' : cls === 'ninja' ? '#374151' : fur.body;
      const darkCol = cls === 'cyber' ? '#334155' : cls === 'ninja' ? '#111827' : fur.dark;
      const bellyCol = cls === 'cyber' ? '#e2e8f0' : cls === 'ninja' ? '#6b7280' : fur.belly;

      ctx.fillStyle = cls === 'street' ? col : cls === 'cyber' ? '#06b6d4' : '#475569';
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(-9 + step, 18, 6.4, 3.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(9 - step, 18, 6.4, 3.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      const ew = Math.sin(runCycle * 0.8) * 1.3;
      [-12, 12].forEach((ex, i) => {
        ctx.fillStyle = bodyCol; ctx.strokeStyle = darkCol; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ex, -15 + (i === 0 ? ew : -ew), 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = cls === 'cyber' ? '#38bdf8' : '#d99b8c';
        ctx.beginPath(); ctx.arc(ex, -15 + (i === 0 ? ew : -ew), 3.3, 0, Math.PI * 2); ctx.fill();
      });
      if (cls === 'cyber') {
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(12, -21); ctx.lineTo(15, -29); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(15, -29, 2.6, 0, Math.PI * 2); ctx.fill();
      }

      ctx.fillStyle = bodyCol; ctx.strokeStyle = darkCol; ctx.lineWidth = 2.1;
      ctx.beginPath(); ctx.ellipse(0, 1, bw, bh, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = bellyCol; ctx.beginPath(); ctx.ellipse(1, 6, bw * 0.56, 10, 0, 0, Math.PI * 2); ctx.fill();

      if (cls === 'tank') {
        ctx.fillStyle = '#475569'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(-18, 2, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(18, 2, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (cls === 'ninja') {
        ctx.fillStyle = col; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.4;
        roundRect(ctx, -14, 1, 28, 8, 3); ctx.fill(); ctx.stroke();
        const fl = Math.sin(runCycle * 1.4) * 3;
        ctx.beginPath(); ctx.moveTo(-14, 4); ctx.lineTo(-26, 2 + fl); ctx.lineTo(-24, 9 + fl); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (cls === 'wizard') {
        ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.5;
        roundRect(ctx, -13, 6, 26, 7, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(23, -6 + Math.sin(runCycle) * 4, 4, 0, Math.PI * 2); ctx.fill();
      } else if (cls === 'pirate') {
        ctx.strokeStyle = '#451a03'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(-14, 12); ctx.lineTo(13, -1); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.fillRect(-2, 4, 5, 5);
      } else if (cls === 'cyber') {
        ctx.fillStyle = '#06b6d4'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(1, 8, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      ctx.fillStyle = cls === 'cyber' ? '#64748b' : '#e6a58e'; ctx.strokeStyle = darkCol; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(-7, 10 - step * 0.35, 3.6, 2.8, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(9, 10 + step * 0.35, 3.6, 2.8, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      if (cls === 'cyber') {
        ctx.fillStyle = '#0f172a'; roundRect(ctx, -11, -7, 23, 7.5, 3); ctx.fill();
        ctx.fillStyle = expression === 'dizzy' ? '#ef4444' : '#38bdf8';
        ctx.fillRect(-8, -4.5, 6, 2.5); ctx.fillRect(3, -4.5, 6, 2.5);
      } else {
        drawFaceEyes(ctx, -6, 8, -3.5, expression);
      }

      if (cls !== 'ninja') {
        ctx.fillStyle = '#3f2a1d'; ctx.beginPath(); ctx.ellipse(1.5, 1.3, 2.5, 1.7, 0, 0, Math.PI * 2); ctx.fill();
        drawMouth(ctx, 1.5, 4.8, darkCol, expression);
      }
      drawGear(ctx, gearId, col, runCycle, cls === 'tank' ? -17 : -15);
    }

    ctx.restore();

    if (inBall) {
      ctx.save();
      ctx.fillStyle = col + '28'; ctx.strokeStyle = col; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, 22, -2.35, -1.55); ctx.stroke();
      ctx.restore();
    }
    if (magnetOn) {
      ctx.save(); ctx.strokeStyle = '#14b8a6'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    if (shieldCount > 0) {
      ctx.save(); ctx.strokeStyle = '#38bdf8'; ctx.fillStyle = 'rgba(56,189,248,0.18)'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(0, 0, 31, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  function drawComicBubble(ctx, x, y, text, maxW = 900) {
    ctx.save();
    ctx.font = '800 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    const tw = ctx.measureText(text).width;
    const bw = tw + 26, bh = 34;
    const bx = Math.max(16, Math.min(maxW - bw - 16, x - bw / 2));
    const by = Math.max(20, y - bh);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
    roundRect(ctx, bx, by, bw, bh, 14); ctx.fill(); ctx.stroke();
    const tx = Math.max(bx + 18, Math.min(bx + bw - 18, x));
    ctx.beginPath(); ctx.moveTo(tx - 6, by + bh - 1); ctx.lineTo(tx, by + bh + 9); ctx.lineTo(tx + 7, by + bh - 1); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(tx - 6, by + bh); ctx.lineTo(tx, by + bh + 9); ctx.lineTo(tx + 7, by + bh); ctx.stroke();
    ctx.fillStyle = '#18181b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + bw / 2, by + bh / 2 + 0.5);
    ctx.restore();
  }

  function drawStarburst(ctx, cx, cy, r, text, fill) {
    ctx.save(); ctx.translate(cx, cy);
    ctx.fillStyle = fill; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const rad = i % 2 === 0 ? r : r * 0.66, a = (i * Math.PI) / 8;
      i === 0 ? ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad) : ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.font = '900 16px -apple-system, sans-serif'; ctx.fillStyle = '#18181b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, 1);
    ctx.restore();
  }

  function drawCrownIcon(ctx, x, y, scale = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, 8); ctx.lineTo(-14, -6); ctx.lineTo(-5, 0); ctx.lineTo(0, -11);
    ctx.lineTo(5, 0); ctx.lineTo(14, -6); ctx.lineTo(12, 8); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function drawAvatarCanvas(canvas, player, slotIdx) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sz = canvas.clientWidth || 36;
    canvas.width = sz * dpr; canvas.height = sz * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, sz, sz);
    ctx.fillStyle = window.HH.DATA.SLOT_COLORS[slotIdx % 5].soft;
    roundRect(ctx, 0, 0, sz, sz, 8); ctx.fill();
    drawFighter(ctx, sz / 2, sz * 0.62, player, slotIdx, { scale: sz / 56 });
  }

  return { roundRect, createParticles, drawFighter, drawComicBubble, drawStarburst, drawCrownIcon, drawAvatarCanvas };
})();
