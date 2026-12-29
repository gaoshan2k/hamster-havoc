// Wild World Animal Roster, Cartoon Illustration Renderers (Matching Hamster Havoc Style!),
// Human NPCs, Hostile Wildlife Species, Unlockable Survival Moves & Biome Definitions
window.HH = window.HH || {};

window.HH.ANIMALS = (() => {
  // 8 Playable Animals — every one selectable in Wild World Survival Mode!
  const PLAYABLE = [
    {
      id: 'dog', name: 'Dog', icon: '🐶', title: 'Loyal Pack Runner',
      desc: 'Fast runner with a booming stun bark and loyal heart!',
      baseCoat: '#d97706', belly: '#fef3c7', earCol: '#92400e',
      stats: { hp: 115, speed: 1.12, atk: 1.05 }, perk: '+12% Run Speed · Strong Roar'
    },
    {
      id: 'cat', name: 'Cat', icon: '🐱', title: 'Agile Shadow Hunter',
      desc: 'Razor-sharp scratches, quick leaps, and super fast cooldowns!',
      baseCoat: '#f97316', belly: '#ffedd5', earCol: '#ea580c',
      stats: { hp: 95, speed: 1.16, atk: 1.18 }, perk: '+18% Scratch Damage · Quick Pounce'
    },
    {
      id: 'otter', name: 'Otter', icon: '🦦', title: 'River Dasher',
      desc: 'Glides rapidly through rivers and finds extra fish snacks!',
      baseCoat: '#854d0e', belly: '#fde68a', earCol: '#713f12',
      stats: { hp: 110, speed: 1.10, atk: 1.05 }, perk: 'Fast Water Swim · +30% Food Heal'
    },
    {
      id: 'fox', name: 'Fox', icon: '🦊', title: 'Clever Wild Trickster',
      desc: 'Slick desert & meadow sprinter with ultra-fast skill cooldowns!',
      baseCoat: '#ea580c', belly: '#fff7ed', earCol: '#1c1917',
      stats: { hp: 100, speed: 1.18, atk: 1.08 }, perk: '25% Faster Move Cooldowns'
    },
    {
      id: 'wolf', name: 'Wolf', icon: '🐺', title: 'Timber Pack Stalker',
      desc: 'Fierce hunter built for long pounces and battling Alpha Bosses!',
      baseCoat: '#64748b', belly: '#e2e8f0', earCol: '#334155',
      stats: { hp: 125, speed: 1.10, atk: 1.20 }, perk: '+20% Attack Power · Heavy Pounce'
    },
    {
      id: 'bear', name: 'Polar Bear', icon: '🐻‍❄️', title: 'Arctic Ice Titan',
      desc: 'Massive arctic tank with huge HP and bone-rattling stomps!',
      baseCoat: '#e2e8f0', belly: '#ffffff', earCol: '#cbd5e1',
      stats: { hp: 155, speed: 0.96, atk: 1.24 }, perk: '155 Max HP · Huge Knockback'
    },
    {
      id: 'jaguar', name: 'Jungle Jaguar', icon: '🐆', title: 'Spotted Canopy Stalker',
      desc: 'Golden spotted apex cat with giant pounce range in the jungle!',
      baseCoat: '#eab308', belly: '#fef9c3', earCol: '#713f12',
      stats: { hp: 110, speed: 1.18, atk: 1.22 }, perk: 'Mega Pounce Distance · +22% Claw'
    },
    {
      id: 'hamster', name: 'Hamster', icon: '🐹', title: 'Original Island Hero',
      desc: 'The iconic Hamster Havoc fighter — tiny hitbox & huge XP gain!',
      baseCoat: '#e8983b', belly: '#fce5c0', earCol: '#b45309',
      stats: { hp: 105, speed: 1.14, atk: 1.08 }, perk: '+25% Faster XP & Move Unlocks!'
    }
  ];

  // Coat Color Tints players can customize for any animal
  const COAT_TINTS = [
    { name: 'Natural',  body: null,      belly: null },
    { name: 'Golden',   body: '#f59e0b', belly: '#fef3c7' },
    { name: 'Midnight', body: '#334155', belly: '#cbd5e1' },
    { name: 'Snowy',    body: '#e2e8f0', belly: '#ffffff' },
    { name: 'Cinnamon', body: '#c2410c', belly: '#ffedd5' },
    { name: 'Emerald',  body: '#10b981', belly: '#d1fae5' },
    { name: 'Cyber',    body: '#0ea5e9', belly: '#e0f2fe' }
  ];

  // 5 Unlockable Survival Moves (earned automatically as your animal levels up!)
  const MOVES = [
    {
      id: 'scratch', key: 'Space', label: 'Scratch', icon: '🐾', unlockLvl: 1, cd: 0.42, cost: 4,
      color: '#facc15', desc: 'Fast razor claw swipe in front of you!'
    },
    {
      id: 'pounce', key: 'Q', label: 'Pounce', icon: '⚡', unlockLvl: 2, cd: 2.2, cost: 10,
      color: '#38bdf8', desc: 'Leap forward & slam predators with stun!'
    },
    {
      id: 'roar', key: 'E', label: 'Wild Roar', icon: '🔊', unlockLvl: 3, cd: 4.0, cost: 14,
      color: '#f97316', desc: 'Sonic shockwave knocks back & stuns attackers!'
    },
    {
      id: 'spin', key: 'R', label: 'Tail Spin', icon: '🌀', unlockLvl: 4, cd: 5.0, cost: 16,
      color: '#a855f7', desc: '360° invincible claw whirlwind shredder!'
    },
    {
      id: 'surge', key: 'F', label: 'Wild Surge', icon: '🔥', unlockLvl: 5, cd: 9.0, cost: 22,
      color: '#ef4444', desc: 'Apex beast aura + massive elemental nova!'
    }
  ];

  // Hostile & Wild NPC Animal Species per Biome
  const WILD_SPECIES = {
    // Jungle
    croc:     { name: 'Swamp Croc',     biome: 'jungle', col: '#15803d', belly: '#bbf7d0', hp: 55,  dmg: 14, spd: 118, xp: 30, r: 24, hostile: true,  shape: 'croc' },
    viper:    { name: 'Jungle Viper',   biome: 'jungle', col: '#84cc16', belly: '#ecfccb', hp: 38,  dmg: 12, spd: 148, xp: 24, r: 19, hostile: true,  shape: 'viper' },
    boar:     { name: 'Wild Boar',      biome: 'jungle', col: '#78350f', belly: '#d6d3d1', hp: 62,  dmg: 16, spd: 132, xp: 34, r: 24, hostile: true,  shape: 'boar' },
    // Arctic
    icewolf:  { name: 'Snow Wolf',      biome: 'arctic', col: '#cbd5e1', belly: '#ffffff', hp: 52,  dmg: 14, spd: 156, xp: 32, r: 22, hostile: true,  shape: 'wolf' },
    grizzly:  { name: 'Frost Grizzly',  biome: 'arctic', col: '#475569', belly: '#cbd5e1', hp: 82,  dmg: 19, spd: 114, xp: 45, r: 28, hostile: true,  shape: 'bear' },
    penguin:  { name: 'Rogue Penguin',  biome: 'arctic', col: '#0f172a', belly: '#f8fafc', hp: 36,  dmg: 10, spd: 142, xp: 22, r: 19, hostile: true,  shape: 'penguin' },
    // Desert
    scorpion: { name: 'Giant Scorpion', biome: 'desert', col: '#b91c1c', belly: '#fca5a5', hp: 58,  dmg: 16, spd: 134, xp: 34, r: 23, hostile: true,  shape: 'scorpion' },
    coyote:   { name: 'Desert Coyote',  biome: 'desert', col: '#d97706', belly: '#fef3c7', hp: 46,  dmg: 13, spd: 160, xp: 28, r: 21, hostile: true,  shape: 'fox' },
    komodo:   { name: 'Sand Komodo',    biome: 'desert', col: '#a16207', belly: '#fde047', hp: 72,  dmg: 17, spd: 118, xp: 40, r: 26, hostile: true,  shape: 'croc' },
    // Meadow
    raccoon:  { name: 'Bandit Raccoon', biome: 'meadow', col: '#52525b', belly: '#e4e4e7', hp: 40,  dmg: 10, spd: 136, xp: 22, r: 20, hostile: true,  shape: 'fox' },
    bunny:    { name: 'Meadow Bunny',   biome: 'meadow', col: '#f5f5f4', belly: '#ffffff', hp: 20,  dmg: 0,  spd: 120, xp: 12, r: 15, hostile: false, shape: 'bunny' },
    // 3 Biome Alpha Bosses!
    boss_jungle: { name: '👑 KING JUNGLE TIGER', biome: 'jungle', col: '#f97316', belly: '#fef3c7', hp: 220, dmg: 24, spd: 152, xp: 140, r: 38, hostile: true, boss: true, shape: 'cat' },
    boss_arctic: { name: '👑 ARCTIC YETI BEAR',  biome: 'arctic', col: '#e0f2fe', belly: '#ffffff', hp: 260, dmg: 26, spd: 135, xp: 150, r: 42, hostile: true, boss: true, shape: 'bear' },
    boss_desert: { name: '👑 SCORPION EMPEROR',  biome: 'desert', col: '#dc2626', belly: '#fde047', hp: 240, dmg: 25, spd: 146, xp: 145, r: 40, hostile: true, boss: true, shape: 'scorpion' }
  };

  // =========================================================================
  // CARTOON ANIMAL ILLUSTRATION RENDERER (Exact Same Style as Hamster Havoc!)
  // Thick #18181b outlines, glossy eyes, bouncy paws, cute snouts & species traits!
  // =========================================================================
  function drawAnimal(ctx, x, y, speciesId, opts = {}) {
    const sp = PLAYABLE.find(a => a.id === speciesId) || PLAYABLE[0];
    const tint = opts.tintIdx ? COAT_TINTS[opts.tintIdx] : null;
    const body = opts.bodyCol || (tint && tint.body) || sp.baseCoat;
    const belly = opts.bellyCol || (tint && tint.belly) || sp.belly;
    const earCol = opts.earCol || sp.earCol;
    const scale = opts.scale ?? 1;
    const facing = opts.facing ?? 1;
    const run = opts.runCycle ?? 0;
    const angry = !!opts.angry;
    const surge = !!opts.surge;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath(); ctx.ellipse(0, 22, 22, 8, 0, 0, Math.PI * 2); ctx.fill();

    // Wild Surge golden/flame aura!
    if (surge) {
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4;
      ctx.fillStyle = 'rgba(250,204,21,0.22)';
      ctx.beginPath(); ctx.arc(0, 0, 32 + Math.sin(performance.now() / 80) * 3, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }

    ctx.save();
    ctx.scale(facing, 1);

    // Animated Tail behind body
    const wag = Math.sin(run * 0.9 + performance.now() * 0.008) * 6;
    ctx.lineWidth = 3; ctx.strokeStyle = '#18181b';
    if (speciesId === 'dog' || speciesId === 'wolf' || speciesId === 'fox') {
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.moveTo(-16, 8); ctx.quadraticCurveTo(-34, -4 + wag, -28, -14 + wag); ctx.quadraticCurveTo(-20, -4 + wag, -14, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (speciesId === 'fox') {
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-28, -12 + wag, 5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (speciesId === 'cat' || speciesId === 'jaguar') {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-16, 10); ctx.quadraticCurveTo(-34, 2 + wag, -26, -16 + wag); ctx.stroke();
      ctx.strokeStyle = body; ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.moveTo(-16, 10); ctx.quadraticCurveTo(-34, 2 + wag, -26, -16 + wag); ctx.stroke();
    } else if (speciesId === 'otter') {
      ctx.fillStyle = earCol;
      ctx.beginPath(); ctx.moveTo(-14, 10); ctx.quadraticCurveTo(-36, 14 + wag * 0.5, -34, 22 + wag * 0.5); ctx.quadraticCurveTo(-22, 22, -12, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'scorpion') {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-16, 8); ctx.quadraticCurveTo(-34, -14, -14, -28 + wag * 0.4); ctx.stroke();
      ctx.strokeStyle = body; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(-16, 8); ctx.quadraticCurveTo(-34, -14, -14, -28 + wag * 0.4); ctx.stroke();
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(-12, -28 + wag * 0.4, 5, 0, Math.PI * 2); ctx.fill();
    }

    // Bouncy Paws / Feet
    const step = Math.sin(run) * 4.5;
    ctx.fillStyle = earCol; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(-10 + step, 19, 8, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(10 - step, 19, 8, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Main Chubby Cartoon Body (exact same iconic silhouette!)
    ctx.fillStyle = body; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3.2;
    if (speciesId === 'croc' || speciesId === 'viper') {
      ctx.beginPath(); ctx.ellipse(0, 2, 26, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'bear') {
      ctx.beginPath(); ctx.ellipse(0, 1, 24, 23, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.ellipse(0, 2, 21, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Belly Patch
    ctx.fillStyle = belly;
    ctx.beginPath(); ctx.ellipse(2, 7, 13, 11, 0, 0, Math.PI * 2); ctx.fill();

    // Species Spots / Stripes
    if (speciesId === 'jaguar') {
      ctx.fillStyle = '#713f12';
      for (const [sx, sy] of [[-11, -4], [-8, 8], [12, -5], [-2, -13]]) {
        ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, Math.PI * 2); ctx.fill();
      }
    } else if (speciesId === 'cat' && opts.boss) {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(-7, -2); ctx.moveTo(-14, 4); ctx.lineTo(-7, 5); ctx.stroke();
    }

    // Species Ears!
    ctx.fillStyle = earCol; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.8;
    if (speciesId === 'dog') {
      // Cute floppy dog ears!
      ctx.beginPath(); ctx.ellipse(-17, -4, 7, 13, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(15, -4, 6, 12, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'cat' || speciesId === 'fox' || speciesId === 'wolf' || speciesId === 'jaguar') {
      // Pointy triangle ears!
      const h = speciesId === 'fox' ? 16 : 13;
      ctx.beginPath(); ctx.moveTo(-15, -12); ctx.lineTo(-17, -15 - h); ctx.lineTo(-4, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(4, -16); ctx.lineTo(17, -15 - h); ctx.lineTo(15, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Pink/light inner ear
      ctx.fillStyle = '#fda4af';
      ctx.beginPath(); ctx.moveTo(-13, -14); ctx.lineTo(-14, -12 - h * 0.65); ctx.lineTo(-7, -15); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(7, -15); ctx.lineTo(14, -12 - h * 0.65); ctx.lineTo(13, -14); ctx.closePath(); ctx.fill();
    } else if (speciesId === 'bunny') {
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.ellipse(-7, -26, 5, 13, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(7, -26, 5, 13, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'hamster' || speciesId === 'otter' || speciesId === 'bear' || speciesId === 'boar') {
      // Cute round cartoon ears!
      const er = speciesId === 'bear' ? 8 : 6.5;
      ctx.beginPath(); ctx.arc(-14, -14, er, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(14, -14, er, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fda4af';
      ctx.beginPath(); ctx.arc(-14, -14, er * 0.5, 0, Math.PI * 2); ctx.arc(14, -14, er * 0.5, 0, Math.PI * 2); ctx.fill();
    }

    // Boar Tusks / Scorpion Claws
    if (speciesId === 'boar') {
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(14, 4); ctx.lineTo(24, -4); ctx.lineTo(18, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'scorpion') {
      ctx.fillStyle = body; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(22, -6, 7, 0.4, Math.PI * 1.7); ctx.lineTo(22, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(22, 10, 7, 0.4, Math.PI * 1.7); ctx.lineTo(22, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Glossy Cartoon Eyes (same signature look!)
    ctx.fillStyle = angry ? '#ef4444' : '#18181b';
    ctx.beginPath(); ctx.arc(-4, -5, 3.8, 0, Math.PI * 2); ctx.arc(10, -5, 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-5, -6.5, 1.4, 0, Math.PI * 2); ctx.arc(9, -6.5, 1.4, 0, Math.PI * 2); ctx.fill();

    if (angry) {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-9, -11); ctx.lineTo(-1, -8); ctx.moveTo(15, -11); ctx.lineTo(7, -8); ctx.stroke();
    }

    // Cute Snout, Nose & Whiskers
    if (speciesId === 'penguin') {
      ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(2, -1); ctx.lineTo(13, 3); ctx.lineTo(2, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'croc') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(10, 4, 4, 5); ctx.fillRect(16, 4, 4, 5);
    } else {
      ctx.fillStyle = speciesId === 'hamster' ? '#f472b6' : '#18181b';
      ctx.beginPath(); ctx.ellipse(4, 1, 4.2, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(1.5, 4, 3, 0, Math.PI * 0.85); ctx.stroke();
      ctx.beginPath(); ctx.arc(6.5, 4, 3, Math.PI * 0.15, Math.PI); ctx.stroke();
      if (speciesId === 'cat' || speciesId === 'otter' || speciesId === 'hamster' || speciesId === 'jaguar') {
        ctx.strokeStyle = 'rgba(24,24,27,0.6)'; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-10, 1); ctx.lineTo(-19, -1); ctx.moveTo(-10, 4); ctx.lineTo(-19, 5);
        ctx.moveTo(15, 1); ctx.lineTo(24, -1); ctx.moveTo(15, 4); ctx.lineTo(24, 5);
        ctx.stroke();
      }
    }

    // Boss Crown!
    if (opts.boss) {
      window.HH.GFX.drawCrownIcon(ctx, 0, -28, 0.9);
    }

    ctx.restore();

    // Optional Nameplate
    if (opts.nameTag) {
      ctx.font = '800 11px -apple-system, sans-serif';
      const tw = ctx.measureText(opts.nameTag).width + 14;
      ctx.fillStyle = 'rgba(9,11,18,0.82)';
      window.HH.GFX.roundRect(ctx, -tw / 2, -44, tw, 18, 6); ctx.fill();
      ctx.strokeStyle = opts.tagCol || '#facc15'; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(opts.nameTag, 0, -35);
    }

    ctx.restore();
  }

  // Friendly Cartoon City Human NPC Renderer (Exact Same Thick-Outline Style!)
  function drawHuman(ctx, x, y, h, t) {
    ctx.save(); ctx.translate(x, y);
    const bob = Math.abs(Math.sin(t * 7 + h.seed)) * 2.5;
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath(); ctx.ellipse(0, 18, 12, 5, 0, 0, Math.PI * 2); ctx.fill();
    // Legs
    ctx.strokeStyle = '#18181b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-4, 6); ctx.lineTo(-5, 16); ctx.moveTo(4, 6); ctx.lineTo(5, 16); ctx.stroke();
    // Shirt / Torso
    ctx.fillStyle = h.shirt; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.6;
    window.HH.GFX.roundRect(ctx, -10, -8 - bob, 20, 17, 6); ctx.fill(); ctx.stroke();
    // Round Cartoon Head
    ctx.fillStyle = h.skin;
    ctx.beginPath(); ctx.arc(0, -16 - bob, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Hair cap
    ctx.fillStyle = h.hair;
    ctx.beginPath(); ctx.arc(0, -19 - bob, 10.2, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Smile & Eyes
    ctx.fillStyle = '#18181b';
    ctx.beginPath(); ctx.arc(-3.5, -15 - bob, 1.6, 0, Math.PI * 2); ctx.arc(3.5, -15 - bob, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, -13 - bob, 3.2, 0.15, Math.PI - 0.15); ctx.stroke();

    // Friendly speech bubble when player approaches!
    if (h.bubbleT > 0 && h.say) {
      window.HH.GFX.drawComicBubble(ctx, 0, -34 - bob, h.say, 9999);
    }
    ctx.restore();
  }

  function drawAnimalAvatar(canvas, speciesId, tintIdx = 0) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sz = canvas.clientWidth || 56;
    canvas.width = sz * dpr; canvas.height = sz * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, sz, sz);
    ctx.fillStyle = 'rgba(56,189,248,0.12)';
    window.HH.GFX.roundRect(ctx, 0, 0, sz, sz, 10); ctx.fill();
    drawAnimal(ctx, sz / 2, sz * 0.58, speciesId, { scale: sz / 66, tintIdx });
  }

  return { PLAYABLE, COAT_TINTS, MOVES, WILD_SPECIES, drawAnimal, drawHuman, drawAnimalAvatar };
})();
