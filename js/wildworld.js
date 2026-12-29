// Wild World Survival — Giant 4800x3600 Open-World Animal Roaming & Survival RPG Mode!
// Features: Choose any of 8 Animals, Jungle / Arctic / Desert / Meadow biomes,
// 3 Tiny Safe Human Cities with walking cartoon Humans & Home Dens,
// Hostile NPC Wildlife + 3 Alpha Bosses, 5 Unlockable Moves (Scratch, Pounce, Roar, Tail Spin, Wild Surge),
// Foraging, Landmarks, and a live Zoomable World Map!
window.HH = window.HH || {};

window.HH.WILDWORLD = (() => {
  const W = 900, H = 520;
  const WORLD_W = 4800, WORLD_H = 3600;

  // 3 Tiny Human Cities (very small ~320x240 compared to 4800x3600 wilderness!)
  const CITIES = [
    {
      id: 'pawville', name: 'Pawville Town', biome: 'meadow',
      x: 2260, y: 1840, w: 320, h: 240, roof: '#dc2626', road: '#475569',
      denX: 2345, denY: 1825, desc: 'Cozy heartland town with friendly humans & a warm pet den!'
    },
    {
      id: 'frostport', name: 'Frostport Village', biome: 'arctic',
      x: 3650, y: 880, w: 300, h: 220, roof: '#2563eb', road: '#64748b',
      denX: 3730, denY: 870, desc: 'Tiny glowing timber harbor nestled in the Frozen Arctic!'
    },
    {
      id: 'oasistown', name: 'Oasis Outpost', biome: 'desert',
      x: 3320, y: 2860, w: 310, h: 225, roof: '#d97706', road: '#78716c',
      denX: 3405, denY: 2845, desc: 'Small sandstone market town beside a desert palm spring!'
    }
  ];

  // Wild Landmarks for Exploration XP
  const LANDMARKS = [
    { id: 'temple',  name: 'Ancient Jungle Temple', x: 960,  y: 920,  biome: 'jungle', icon: '🏛️' },
    { id: 'icecave', name: 'Aurora Crystal Lake',   x: 4100, y: 520,  biome: 'arctic', icon: '💎' },
    { id: 'pyramid', name: 'Golden Sand Pyramid',   x: 1380, y: 3020, biome: 'desert', icon: '🔺' },
    { id: 'river',   name: 'Emerald River Falls',   x: 1450, y: 1580, biome: 'jungle', icon: '🌊' }
  ];

  // Biome classifier across the giant 4800x3600 map
  function getBiome(x, y) {
    // Central Heartland Meadow around Pawville
    if (Math.hypot(x - 2260, y - 1840) < 620) return 'meadow';
    // Curved natural divider between South Desert and North Jungle/Arctic
    const desertLine = 2240 + Math.sin(x * 0.0018) * 180;
    if (y > desertLine) return 'desert';
    const arcticLine = 2360 + Math.cos(y * 0.0022) * 210;
    if (x < arcticLine) return 'jungle';
    return 'arctic';
  }

  function isInRiver(x, y) {
    // Winding turquoise Jungle-to-Oasis river
    const riverX = 1480 + Math.sin(y * 0.0028) * 240;
    return Math.abs(x - riverX) < 58 && y > 240 && y < 3280;
  }

  function getCityAt(x, y, pad = 0) {
    return CITIES.find(c =>
      x >= c.x - c.w / 2 - pad && x <= c.x + c.w / 2 + pad &&
      y >= c.y - c.h / 2 - pad && y <= c.y + c.h / 2 + pad
    ) || null;
  }

  // Persistent pick preferences
  const pref = { speciesId: 'dog', tintIdx: 0, name: 'Scout', diff: 'wild' };

  function mount(opts) {
    const { container, onExitToTitle, registerCleanup } = opts;
    const AN = window.HH.ANIMALS;
    const G = window.HH.GFX;
    const A = window.HH.Audio;

    let cleanups = [];
    function clearLocal() {
      while (cleanups.length) { try { cleanups.pop()(); } catch (_) {} }
    }
    registerCleanup(clearLocal);

    // =========================================================================
    // 1. ANIMAL CREATOR / SELECTION SCREEN
    // =========================================================================
    function renderPicker() {
      clearLocal();
      A.setMusicMode('lobby');
      const curSp = AN.PLAYABLE.find(a => a.id === pref.speciesId) || AN.PLAYABLE[0];

      container.innerHTML = `
        <div class="space-y-3.5">
          <div class="p-4 rounded-2xl bg-[var(--card)] border-2 border-[#22c55e]/60 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-black uppercase tracking-widest text-emerald-400">🌍 OPEN-WORLD ANIMAL SURVIVAL MODE</div>
              <h2 class="text-xl sm:text-2xl font-black tracking-tight">Choose Your Wild Animal</h2>
              <p class="text-xs font-semibold text-[var(--muted-foreground)] mt-0.5">
                Roam a massive 4800×3600 world (Jungle, Arctic, Desert &amp; 3 Tiny Human Cities), battle NPC predators &amp; unlock 5 survival moves!
              </p>
            </div>
            <div class="flex items-center gap-2">
              <div class="flex items-center gap-1 bg-[var(--muted)] p-1 rounded-xl border border-[var(--border)]">
                <button type="button" data-wdiff="chill" class="h-7 px-2.5 rounded-lg text-xs font-black cursor-pointer ${pref.diff === 'chill' ? 'bg-[#38bdf8] text-[#082f49]' : 'text-[var(--foreground)]'}">Chill</button>
                <button type="button" data-wdiff="wild" class="h-7 px-2.5 rounded-lg text-xs font-black cursor-pointer ${pref.diff === 'wild' ? 'bg-[#f05228] text-white' : 'text-[var(--foreground)]'}">🔥 Wild</button>
              </div>
              <button id="btn-ww-back" type="button" class="act-btn h-9 px-3.5 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-xs font-extrabold cursor-pointer">
                ← All Modes
              </button>
            </div>
          </div>

          <!-- 8 Playable Animal Cards -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            ${AN.PLAYABLE.map(sp => {
              const sel = sp.id === pref.speciesId;
              return `
                <button type="button" data-species="${sp.id}" class="act-btn text-left p-3 rounded-2xl border-2 cursor-pointer transition-all flex flex-col gap-2 ${sel ? 'bg-emerald-500/15 border-[#22c55e] shadow-lg' : 'bg-[var(--card)] border-[var(--border)] hover:border-emerald-400/50'}">
                  <div class="flex items-center gap-2.5">
                    <canvas data-sp-av="${sp.id}" class="w-14 h-14 rounded-xl shrink-0 border border-[var(--border)]"></canvas>
                    <div class="min-w-0">
                      <div class="text-sm font-black text-[var(--foreground)] truncate">${sp.icon} ${sp.name}</div>
                      <div class="text-[10px] font-extrabold text-emerald-400 truncate">${sp.title}</div>
                      <div class="mt-1 flex gap-1.5 text-[10px] font-mono font-black text-amber-300">
                        <span>❤️${sp.stats.hp}</span>
                        <span>⚡${Math.round(sp.stats.speed * 100)}</span>
                        <span>⚔️${Math.round(sp.stats.atk * 100)}</span>
                      </div>
                    </div>
                  </div>
                  <div class="text-[11px] font-semibold text-[var(--muted-foreground)] leading-snug">${sp.desc}</div>
                  <div class="text-[10px] font-black text-[#38bdf8] mt-auto">${sp.perk}</div>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Customization + Unlockable Moves Preview + Launch -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div class="p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-2.5">
              <div class="text-xs font-black uppercase tracking-wider text-[var(--muted-foreground)]">Customize Your ${curSp.name}</div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-extrabold">Name:</span>
                <input id="ww-name" type="text" maxlength="14" value="${pref.name}" class="flex-1 h-8 px-2.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-xs font-extrabold text-[var(--foreground)]" />
              </div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-xs font-extrabold mr-1">Coat:</span>
                ${AN.COAT_TINTS.map((ct, idx) => `
                  <button type="button" data-tint="${idx}" title="${ct.name}" class="h-7 px-2 rounded-lg text-[10px] font-black cursor-pointer border ${pref.tintIdx === idx ? 'bg-[var(--foreground)] text-[var(--background)] border-transparent' : 'bg-[var(--muted)] border-[var(--border)] text-[var(--foreground)]'}">
                    ${ct.name}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-2 lg:col-span-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-black uppercase tracking-wider text-amber-400">5 Unlockable Survival Moves</span>
                <span class="text-[11px] font-bold text-[var(--muted-foreground)]">Level up by battling wild NPCs, exploring &amp; foraging!</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                ${AN.MOVES.map(mv => `
                  <div class="p-2 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-center">
                    <div class="text-base">${mv.icon}</div>
                    <div class="text-[11px] font-black text-[var(--foreground)]">${mv.label}</div>
                    <div class="text-[9px] font-mono font-black text-emerald-400">LV ${mv.unlockLvl} · ${mv.key}</div>
                  </div>
                `).join('')}
              </div>
              <div class="pt-1 flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-bold text-[var(--muted-foreground)]">
                  Biomes: 🌴 Jungle · ❄️ Arctic · 🏜️ Desert · 🏘️ 3 Tiny Safe Human Cities
                </span>
                <button id="btn-enter-world" type="button" class="act-btn h-11 px-7 rounded-xl bg-[#22c55e] text-[#052e16] text-sm sm:text-base font-black tracking-wide shadow-lg cursor-pointer">
                  🌍 ENTER WILD WORLD →
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-sp-av]').forEach(cv => {
        const sid = cv.getAttribute('data-sp-av');
        AN.drawAnimalAvatar(cv, sid, sid === pref.speciesId ? pref.tintIdx : 0);
      });
      container.querySelectorAll('[data-species]').forEach(b => b.addEventListener('click', () => {
        A.squeak(); pref.speciesId = b.getAttribute('data-species'); renderPicker();
      }));
      container.querySelectorAll('[data-tint]').forEach(b => b.addEventListener('click', () => {
        A.click(); pref.tintIdx = Number(b.getAttribute('data-tint')); renderPicker();
      }));
      container.querySelectorAll('[data-wdiff]').forEach(b => b.addEventListener('click', () => {
        A.click(); pref.diff = b.getAttribute('data-wdiff'); renderPicker();
      }));
      const nameIn = document.getElementById('ww-name');
      nameIn?.addEventListener('input', () => { pref.name = nameIn.value.trim() || curSp.name; });
      document.getElementById('btn-ww-back')?.addEventListener('click', () => { A.click(); onExitToTitle(); });
      document.getElementById('btn-enter-world')?.addEventListener('click', () => {
        A.unlock(); A.finish();
        if (nameIn && nameIn.value.trim()) pref.name = nameIn.value.trim();
        startWorld();
      });
    }

    // =========================================================================
    // 2. LIVE 4800x3600 OPEN-WORLD SURVIVAL ENGINE
    // =========================================================================
    function startWorld() {
      clearLocal();
      A.setMusicMode('action');
      const sp = AN.PLAYABLE.find(a => a.id === pref.speciesId) || AN.PLAYABLE[0];
      const diffMult = pref.diff === 'chill' ? 0.72 : 1.05;

      container.innerHTML = `
        <div id="mg-shell" class="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[#090b12] shadow-xl">
          <canvas id="ww-cv" width="${W}" height="${H}" class="w-full h-auto block cursor-crosshair"></canvas>

          <!-- Full World Atlas Overlay (Toggled with M or Map button) -->
          <div id="ww-atlas" class="hidden absolute inset-0 z-20 bg-black/82 backdrop-blur-sm flex items-center justify-center p-4">
            <div class="w-full max-w-2xl rounded-2xl bg-[var(--card)] border-2 border-[#38bdf8] p-4 space-y-3 shadow-2xl">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-[10px] font-black uppercase tracking-widest text-[#38bdf8]">4800×3600 OPEN WORLD ATLAS</div>
                  <h3 class="text-lg font-black">🗺️ Wild World Map</h3>
                </div>
                <button id="btn-atlas-close" type="button" class="act-btn h-8 px-3 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-xs font-black cursor-pointer">✕ Close (M)</button>
              </div>
              <canvas id="ww-atlas-cv" width="600" height="450" class="w-full h-auto rounded-xl border border-[var(--border)]"></canvas>
              <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[var(--muted-foreground)]">
                <span>🌴 Jungle (NW) · ❄️ Arctic (NE) · 🏜️ Desert (S) · 🏘️ Tiny Cyan Squares = Safe Human Cities</span>
                <span id="atlas-stats" class="text-amber-400 font-black"></span>
              </div>
            </div>
          </div>

          <!-- Move Hotbar & World Controls -->
          <div class="px-3 py-2 bg-[var(--card)] border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-1.5 flex-wrap">
              <button id="btn-ww-map" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-[#38bdf8]/20 border border-[#38bdf8]/50 text-[#7dd3fc] text-[11px] font-black cursor-pointer">🗺️ Map (M)</button>
              <button id="btn-ww-home" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[11px] font-black cursor-pointer" title="Fast-travel back to your Home City Den">🏠 Home</button>
              <button id="btn-ww-swap" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-[11px] font-extrabold cursor-pointer">🐾 Animals</button>
              <button id="btn-ww-exit" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-[11px] font-extrabold cursor-pointer">Modes</button>
            </div>
            <div id="ww-moves" class="flex items-center gap-1.5 flex-wrap"></div>
          </div>
        </div>
      `;

      const cv = document.getElementById('ww-cv');
      const ctx = cv.getContext('2d');
      const moveBar = document.getElementById('ww-moves');
      const atlasEl = document.getElementById('ww-atlas');
      const atlasCv = document.getElementById('ww-atlas-cv');
      const wp = G.createParticles();

      // Player state (starts right outside cozy Pawville Town!)
      let px = 2260, py = 2010, facing = 1, runT = 0;
      let hp = sp.stats.hp, maxHp = sp.stats.hp;
      let energy = 100, maxEnergy = 100;
      let level = 1, xp = 0, xpNeed = 55;
      let kills = 0, bossesSlain = 0, snacksEaten = 0;
      let homeCityId = 'pawville';
      let pounceT = 0, pounceVx = 0, pounceVy = 0;
      let spinT = 0, surgeT = 0, slashT = 0, slashAng = 0;
      let invuln = 0, shake = 0;
      let atlasOpen = false;
      const moveCds = { scratch: 0, pounce: 0, roar: 0, spin: 0, surge: 0 };
      const discovered = new Set(['pawville']);
      let bannerText = '🌍 WELCOME TO WILD WORLD! Explore Jungle, Arctic, Desert & 3 Tiny Cities!';
      let bannerT = 4.2;
      let lastBiome = 'meadow';

      let camX = px - W / 2, camY = py - H / 2;

      // Deterministic procedural world props (trees, icebergs, cacti, dunes, flowers, rocks!)
      const props = [];
      let seed = 1337;
      const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      for (let i = 0; i < 420; i++) {
        const x = 90 + rand() * (WORLD_W - 180);
        const y = 90 + rand() * (WORLD_H - 180);
        if (getCityAt(x, y, 45) || isInRiver(x, y)) continue;
        const b = getBiome(x, y);
        const r = rand();
        let kind = 'tree';
        if (b === 'jungle') kind = r < 0.65 ? 'jtree' : r < 0.85 ? 'fern' : 'rock';
        else if (b === 'arctic') kind = r < 0.5 ? 'pine' : r < 0.8 ? 'iceberg' : 'snowman';
        else if (b === 'desert') kind = r < 0.55 ? 'cactus' : r < 0.85 ? 'mesa' : 'palm';
        else kind = r < 0.55 ? 'mtree' : 'flower';
        props.push({ x, y, kind, s: 0.8 + rand() * 0.55 });
      }

      // Wild Collectible Food (Jungle Berries, Arctic Fish, Desert Melons, Meadow Apples)
      const foods = [];
      function spawnFood(x, y, biome) {
        const icon = biome === 'jungle' ? '🫐' : biome === 'arctic' ? '🐟' : biome === 'desert' ? '🍉' : '🍎';
        foods.push({ x, y, icon, heal: 22, energy: 26, xp: 10 });
      }
      for (let i = 0; i < 95; i++) {
        const fx = 120 + rand() * (WORLD_W - 240), fy = 120 + rand() * (WORLD_H - 240);
        if (getCityAt(fx, fy, 15)) continue;
        spawnFood(fx, fy, getBiome(fx, fy));
      }

      // Friendly Walking Cartoon Humans inside the 3 Tiny Human Cities!
      const humans = [];
      const humanLines = [
        'Aww, what a cool animal!', 'Here, catch a tasty snack!', 'Stay safe out in the wild!',
        'Watch out for Alpha Bosses!', 'Rest at the Pet Den anytime!', 'Have you seen the Desert Pyramid?'
      ];
      const shirts = ['#ef4444', '#3b82f6', '#22c55e', '#a855f7', '#f59e0b', '#ec4899'];
      const skins = ['#fed7aa', '#fdba74', '#d97706', '#fde68a', '#92400e'];
      const hairs = ['#18181b', '#78350f', '#ca8a04', '#dc2626', '#475569'];
      CITIES.forEach((city, ci) => {
        for (let i = 0; i < 4; i++) {
          humans.push({
            city, x: city.x + (i - 1.5) * 58, y: city.y + (i % 2 ? 42 : -22),
            tx: city.x, ty: city.y, waitT: 0.8 + i * 0.5,
            shirt: shirts[(ci * 3 + i) % shirts.length],
            skin: skins[(ci + i) % skins.length],
            hair: hairs[(ci * 2 + i) % hairs.length],
            seed: ci * 10 + i, bubbleT: 0, say: '', snackCd: 0
          });
        }
      });

      // Hostile & Neutral Wild NPC Animals across all 4 biomes + 3 Alpha Bosses!
      const npcs = [];
      const biomePools = {
        jungle: ['croc', 'viper', 'boar'],
        arctic: ['icewolf', 'grizzly', 'penguin'],
        desert: ['scorpion', 'coyote', 'komodo'],
        meadow: ['raccoon', 'bunny']
      };
      function spawnNpcInBiome(biome, forcedId = null, fx = null, fy = null) {
        let x = fx, y = fy;
        if (x === null) {
          for (let tries = 0; tries < 25; tries++) {
            const cx = 140 + Math.random() * (WORLD_W - 280);
            const cy = 140 + Math.random() * (WORLD_H - 280);
            if (getBiome(cx, cy) === biome && !getCityAt(cx, cy, 120) && Math.hypot(cx - px, cy - py) > 360) {
              x = cx; y = cy; break;
            }
          }
          if (x === null) { x = 600; y = 600; }
        }
        const pool = biomePools[biome] || biomePools.meadow;
        const sid = forcedId || pool[Math.floor(Math.random() * pool.length)];
        const cfg = AN.WILD_SPECIES[sid];
        npcs.push({
          sid, cfg, x, y, vx: 0, vy: 0,
          hp: cfg.hp, maxHp: cfg.hp, facing: 1,
          stunT: 0, atkCd: 0, wanderT: 1 + Math.random() * 2, wx: 0, wy: 0, flash: 0
        });
      }
      for (let i = 0; i < 20; i++) spawnNpcInBiome('jungle');
      for (let i = 0; i < 20; i++) spawnNpcInBiome('arctic');
      for (let i = 0; i < 20; i++) spawnNpcInBiome('desert');
      for (let i = 0; i < 10; i++) spawnNpcInBiome('meadow');
      // 3 Giant Biome Alpha Bosses!
      spawnNpcInBiome('jungle', 'boss_jungle', 980, 990);
      spawnNpcInBiome('arctic', 'boss_arctic', 4060, 580);
      spawnNpcInBiome('desert', 'boss_desert', 1420, 2960);

      // Build clickable Move Hotbar
      function renderMoveBar() {
        moveBar.innerHTML = AN.MOVES.map(mv => {
          const unlocked = level >= mv.unlockLvl;
          const cd = moveCds[mv.id] || 0;
          return `
            <button type="button" data-mv="${mv.id}" ${unlocked ? '' : 'disabled'}
              class="act-btn h-8 px-2.5 rounded-lg text-[11px] font-black border flex items-center gap-1 ${unlocked ? 'cursor-pointer text-white' : 'opacity-45 cursor-not-allowed bg-[var(--muted)] text-[var(--muted-foreground)] border-[var(--border)]'}"
              style="${unlocked ? `background:${cd > 0 ? '#334155' : mv.color}; border-color:rgba(255,255,255,0.28); color:${mv.id === 'scratch' ? '#18181b' : '#ffffff'}` : ''}"
              title="${mv.desc}">
              <span>${unlocked ? mv.icon : '🔒'}</span>
              <span>${mv.label}</span>
              <span class="text-[9px] font-mono opacity-85">${unlocked ? (cd > 0 ? cd.toFixed(1) + 's' : mv.key) : `LV${mv.unlockLvl}`}</span>
            </button>
          `;
        }).join('');
        moveBar.querySelectorAll('[data-mv]').forEach(btn => {
          btn.addEventListener('pointerdown', e => {
            e.preventDefault();
            triggerMove(btn.getAttribute('data-mv'));
          });
        });
      }
      renderMoveBar();

      function showBanner(text, dur = 3.2) {
        bannerText = text; bannerT = dur;
      }

      function gainXp(amount, tx, ty) {
        const mult = sp.id === 'hamster' ? 1.25 : 1;
        xp += Math.round(amount * mult);
        while (xp >= xpNeed) {
          xp -= xpNeed;
          level++;
          xpNeed = Math.round(xpNeed * 1.45);
          maxHp += 15; hp = maxHp; energy = maxEnergy;
          A.levelup(); shake = Math.max(shake, 0.25);
          wp.ring(px, py, '#facc15', 140, 0.5);
          wp.burst(px, py, '#4ade80', 26, 260, 0.6);
          const newly = AN.MOVES.find(m => m.unlockLvl === level);
          if (newly) {
            showBanner(`🎉 LEVEL ${level}! UNLOCKED NEW MOVE: ${newly.icon} ${newly.label.toUpperCase()} (${newly.key})!`, 4.8);
            wp.text(px, py - 42, `🔓 ${newly.icon} ${newly.label.toUpperCase()} UNLOCKED!`, '#facc15', 22);
          } else {
            showBanner(`⭐ LEVEL ${level} REACHED! Max HP & Attack Power Increased!`, 3.0);
            wp.text(px, py - 38, `⭐ LEVEL ${level}!!`, '#4ade80', 20);
          }
          renderMoveBar();
        }
      }

      function damageNpc(n, idx, dmg, kb = 160, stun = 0) {
        const total = Math.round(dmg * sp.stats.atk * (1 + (level - 1) * 0.12) * (surgeT > 0 ? 1.45 : 1));
        n.hp -= total; n.flash = 0.14;
        if (stun > 0) n.stunT = Math.max(n.stunT, stun);
        const a = Math.atan2(n.y - py, n.x - px);
        n.vx += Math.cos(a) * kb * (sp.id === 'bear' ? 1.4 : 1);
        n.vy += Math.sin(a) * kb * (sp.id === 'bear' ? 1.4 : 1);
        wp.burst(n.x, n.y, '#facc15', 10, 180, 0.35);
        wp.text(n.x, n.y - 24, `-${total}`, '#facc15', 15);
        if (n.hp <= 0) {
          kills++;
          if (n.cfg.boss) bossesSlain++;
          A.ko(); shake = Math.max(shake, n.cfg.boss ? 0.35 : 0.14);
          wp.burst(n.x, n.y, n.cfg.col, n.cfg.boss ? 36 : 18, 280, 0.6);
          wp.ring(n.x, n.y, '#facc15', n.cfg.boss ? 160 : 75, 0.45);
          wp.text(n.x, n.y - 32, `+${n.cfg.xp} XP!`, '#4ade80', n.cfg.boss ? 22 : 16);
          // Drop meat snack on defeat!
          foods.push({ x: n.x, y: n.y, icon: '🍖', heal: 30, energy: 30, xp: 8 });
          gainXp(n.cfg.xp, n.x, n.y);
          const deadBiome = n.cfg.biome, wasBoss = n.cfg.boss, deadSid = n.sid;
          npcs.splice(idx, 1);
          // Respawn wild animal elsewhere so the ecosystem stays vibrant!
          if (!wasBoss) spawnNpcInBiome(deadBiome);
          else {
            showBanner(`👑 ALPHA BOSS DEFEATED: ${n.cfg.name}! (+${n.cfg.xp} XP!)`, 4.5);
            setTimeout(() => spawnNpcInBiome(deadBiome, deadSid), 18000);
          }
          return true;
        }
        return false;
      }

      function getAimAngle() {
        if (pointer.active) {
          return Math.atan2((pointer.y + camY) - py, (pointer.x + camX) - px);
        }
        return facing > 0 ? 0 : Math.PI;
      }

      function triggerMove(id) {
        const mv = AN.MOVES.find(m => m.id === id);
        if (!mv || level < mv.unlockLvl || moveCds[id] > 0) return;
        if (energy < mv.cost * 0.5) {
          wp.text(px, py - 26, 'LOW ENERGY! Eat food or rest at City Den!', '#f97316', 14);
          return;
        }
        const cdScale = sp.id === 'fox' ? 0.75 : 1;
        moveCds[id] = mv.cd * cdScale;
        energy = Math.max(0, energy - mv.cost);

        if (id === 'scratch') {
          slashT = 0.22; slashAng = getAimAngle();
          facing = Math.cos(slashAng) >= 0 ? 1 : -1;
          A.sword();
          for (let i = npcs.length - 1; i >= 0; i--) {
            const n = npcs[i];
            if (Math.hypot(n.x - px, n.y - py) < 88 + n.cfg.r) {
              damageNpc(n, i, sp.id === 'cat' ? 28 : 22, 200, 0.25);
            }
          }
        } else if (id === 'pounce') {
          const a = getAimAngle();
          const distSpd = sp.id === 'jaguar' ? 790 : 650;
          pounceT = 0.28; pounceVx = Math.cos(a) * distSpd; pounceVy = Math.sin(a) * distSpd;
          facing = Math.cos(a) >= 0 ? 1 : -1;
          A.dash(); shake = Math.max(shake, 0.16);
          wp.ring(px, py, '#38bdf8', 75, 0.3);
          wp.text(px, py - 28, '⚡ POUNCE!', '#38bdf8', 17);
        } else if (id === 'roar') {
          A.boom(); shake = Math.max(shake, 0.24);
          const rad = sp.id === 'dog' ? 235 : 195;
          wp.ring(px, py, '#f97316', rad, 0.45);
          wp.text(px, py - 30, sp.id === 'dog' ? '🔊 SUPER BARK!!' : '🔊 WILD ROAR!!', '#f97316', 19);
          for (let i = npcs.length - 1; i >= 0; i--) {
            if (Math.hypot(npcs[i].x - px, npcs[i].y - py) < rad) {
              damageNpc(npcs[i], i, 24, 420, 1.5);
            }
          }
        } else if (id === 'spin') {
          spinT = 0.65; invuln = Math.max(invuln, 0.7);
          A.whoosh(); shake = Math.max(shake, 0.18);
          wp.ring(px, py, '#a855f7', 120, 0.45);
          wp.text(px, py - 30, '🌀 TAIL SPIN!!', '#e879f9', 19);
        } else if (id === 'surge') {
          surgeT = 6.0; invuln = Math.max(invuln, 1.2);
          A.star(); shake = Math.max(shake, 0.34);
          wp.ring(px, py, '#ef4444', 270, 0.55);
          wp.burst(px, py, '#facc15', 34, 320, 0.7);
          wp.text(px, py - 34, '🔥 WILD SURGE NOVA!!', '#facc15', 22);
          for (let i = npcs.length - 1; i >= 0; i--) {
            if (Math.hypot(npcs[i].x - px, npcs[i].y - py) < 275) {
              damageNpc(npcs[i], i, 58, 380, 1.2);
            }
          }
        }
      }

      // Input handling
      const keys = {};
      const pointer = { x: W / 2, y: H / 2, down: false, active: false };
      function updPtr(e) {
        const r = cv.getBoundingClientRect();
        pointer.x = ((e.clientX - r.left) / r.width) * W;
        pointer.y = ((e.clientY - r.top) / r.height) * H;
        pointer.active = true;
      }
      const onKD = e => {
        if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
        keys[e.code] = true;
        if (!e.repeat) {
          if (e.code === 'Space') triggerMove('scratch');
          else if (e.code === 'KeyQ' || e.code === 'Digit1') triggerMove('pounce');
          else if (e.code === 'KeyE' || e.code === 'Digit2') triggerMove('roar');
          else if (e.code === 'KeyR' || e.code === 'Digit3') triggerMove('spin');
          else if (e.code === 'KeyF' || e.code === 'Digit4') triggerMove('surge');
          else if (e.code === 'KeyM') toggleAtlas();
        }
      };
      const onKU = e => { keys[e.code] = false; };
      const onPU = () => { pointer.down = false; };
      window.addEventListener('keydown', onKD);
      window.addEventListener('keyup', onKU);
      window.addEventListener('pointerup', onPU);
      cv.addEventListener('pointerdown', e => { A.unlock(); pointer.down = true; updPtr(e); });
      cv.addEventListener('pointermove', updPtr);

      function toggleAtlas() {
        atlasOpen = !atlasOpen;
        atlasEl.classList.toggle('hidden', !atlasOpen);
        if (atlasOpen) drawFullAtlas();
      }
      document.getElementById('btn-ww-map')?.addEventListener('click', () => { A.click(); toggleAtlas(); });
      document.getElementById('btn-atlas-close')?.addEventListener('click', () => { A.click(); toggleAtlas(); });
      document.getElementById('btn-ww-home')?.addEventListener('click', () => {
        const hc = CITIES.find(c => c.id === homeCityId) || CITIES[0];
        px = hc.denX; py = hc.denY + 34; hp = maxHp; energy = maxEnergy;
        A.warp(); wp.ring(px, py, '#4ade80', 95, 0.45);
        showBanner(`🏠 Returned home to ${hc.name}! HP & Energy restored!`);
      });
      document.getElementById('btn-ww-swap')?.addEventListener('click', () => { A.click(); renderPicker(); });
      document.getElementById('btn-ww-exit')?.addEventListener('click', () => { A.click(); onExitToTitle(); });

      let rafId = null, lastTs = performance.now(), uiTick = 0;
      cleanups.push(() => {
        window.removeEventListener('keydown', onKD);
        window.removeEventListener('keyup', onKU);
        window.removeEventListener('pointerup', onPU);
        cancelAnimationFrame(rafId);
      });

      function drawFullAtlas() {
        const ac = atlasCv.getContext('2d');
        const aw = atlasCv.width, ah = atlasCv.height;
        const sx = aw / WORLD_W, sy = ah / WORLD_H;
        // Paint biome grid cleanly
        const step = 12;
        for (let y = 0; y < ah; y += step) {
          for (let x = 0; x < aw; x += step) {
            const wx = x / sx, wy = y / sy;
            const b = getBiome(wx, wy);
            ac.fillStyle = isInRiver(wx, wy) ? '#0ea5e9'
              : b === 'jungle' ? '#15803d' : b === 'arctic' ? '#cbd5e1' : b === 'desert' ? '#d97706' : '#4d7c0f';
            ac.fillRect(x, y, step, step);
          }
        }
        // Biome labels (spaced cleanly away from cities & landmarks!)
        ac.font = '900 15px -apple-system, sans-serif'; ac.textAlign = 'center';
        ac.fillStyle = 'rgba(0,0,0,0.72)';
        ac.fillText('🌴 JUNGLE', aw * 0.19, ah * 0.14);
        ac.fillText('❄️ ARCTIC', aw * 0.80, ah * 0.44);
        ac.fillText('🏜️ DESERT', aw * 0.48, ah * 0.86);
        ac.fillText('🌿 MEADOW', aw * 0.47, ah * 0.59);
        // 3 Tiny Human Cities
        CITIES.forEach(c => {
          ac.fillStyle = '#38bdf8'; ac.strokeStyle = '#ffffff'; ac.lineWidth = 2;
          ac.fillRect(c.x * sx - 12, c.y * sy - 9, 24, 18); ac.strokeRect(c.x * sx - 12, c.y * sy - 9, 24, 18);
          ac.fillStyle = '#ffffff'; ac.font = '900 10px monospace';
          ac.fillText(`🏘️ ${c.name}`, c.x * sx, c.y * sy - 13);
        });
        // Landmarks & Bosses
        LANDMARKS.forEach(lm => {
          ac.font = '15px sans-serif'; ac.fillText(lm.icon, lm.x * sx, lm.y * sy + 5);
        });
        npcs.filter(n => n.cfg.boss).forEach(b => {
          ac.fillStyle = '#ef4444'; ac.beginPath(); ac.arc(b.x * sx, b.y * sy, 7, 0, Math.PI * 2); ac.fill();
          ac.strokeStyle = '#facc15'; ac.lineWidth = 2; ac.stroke();
        });
        // Player dot
        ac.fillStyle = '#ffffff'; ac.beginPath(); ac.arc(px * sx, py * sy, 7, 0, Math.PI * 2); ac.fill();
        ac.fillStyle = '#22c55e'; ac.beginPath(); ac.arc(px * sx, py * sy, 4.5, 0, Math.PI * 2); ac.fill();
        const st = document.getElementById('atlas-stats');
        if (st) st.textContent = `LV ${level} · Discovered ${discovered.size}/${CITIES.length + LANDMARKS.length} · Bosses: ${bossesSlain}`;
      }

      function update(dt) {
        if (atlasOpen) return;
        for (const k of Object.keys(moveCds)) if (moveCds[k] > 0) moveCds[k] = Math.max(0, moveCds[k] - dt);
        if (invuln > 0) invuln -= dt;
        if (shake > 0) shake = Math.max(0, shake - dt);
        if (slashT > 0) slashT -= dt;
        if (surgeT > 0) surgeT -= dt;
        if (bannerT > 0) bannerT -= dt;

        // Refresh cooldown labels cleanly ~5x/sec
        uiTick += dt;
        if (uiTick > 0.2) { uiTick = 0; renderMoveBar(); }

        // Passive energy regen (faster in cities!)
        const inCity = getCityAt(px, py, 0);
        energy = Math.min(maxEnergy, energy + (inCity ? 18 : 7.5) * dt);
        if (inCity) hp = Math.min(maxHp, hp + 9 * dt);

        // Movement (WASD / Arrows / Drag) + Pounce Lunge
        if (pounceT > 0) {
          pounceT -= dt;
          px += pounceVx * dt; py += pounceVy * dt;
          for (let i = npcs.length - 1; i >= 0; i--) {
            if (Math.hypot(npcs[i].x - px, npcs[i].y - py) < 48 + npcs[i].cfg.r) {
              damageNpc(npcs[i], i, 38, 300, 1.1);
              pounceT = 0; break;
            }
          }
        } else {
          let mx = 0, my = 0;
          if (keys.KeyA || keys.ArrowLeft) mx -= 1;
          if (keys.KeyD || keys.ArrowRight) mx += 1;
          if (keys.KeyW || keys.ArrowUp) my -= 1;
          if (keys.KeyS || keys.ArrowDown) my += 1;
          if (!mx && !my && pointer.down) {
            const wx = pointer.x + camX, wy = pointer.y + camY;
            const d = Math.hypot(wx - px, wy - py);
            if (d > 22) { mx = (wx - px) / d; my = (wy - py) / d; }
          }
          const ml = Math.hypot(mx, my);
          if (ml > 0) {
            const inWater = isInRiver(px, py);
            const waterMult = inWater ? (sp.id === 'otter' ? 1.38 : 0.72) : 1;
            const speed = 250 * sp.stats.speed * waterMult * (surgeT > 0 ? 1.28 : 1);
            px += (mx / ml) * speed * dt;
            py += (my / ml) * speed * dt;
            if (Math.abs(mx) > 0.08) facing = mx > 0 ? 1 : -1;
            runT += dt * 14;
          }
        }
        px = Math.max(55, Math.min(WORLD_W - 55, px));
        py = Math.max(55, Math.min(WORLD_H - 55, py));

        // Active Tail Spin shredder!
        if (spinT > 0) {
          spinT -= dt;
          for (let i = npcs.length - 1; i >= 0; i--) {
            if (Math.hypot(npcs[i].x - px, npcs[i].y - py) < 105 + npcs[i].cfg.r && npcs[i].flash <= 0) {
              damageNpc(npcs[i], i, 26, 260, 0.45);
            }
          }
        }

        // Biome transition & City/Landmark discovery banners!
        const curBiome = getBiome(px, py);
        if (curBiome !== lastBiome) {
          lastBiome = curBiome;
          const bNames = { jungle: '🌴 ENTERED LUSH JUNGLE', arctic: '❄️ ENTERED FROZEN ARCTIC', desert: '🏜️ ENTERED SCORCHING DESERT', meadow: '🌿 ENTERED HEARTLAND MEADOW' };
          showBanner(bNames[curBiome], 2.5);
        }
        CITIES.forEach(c => {
          if (getCityAt(px, py, 10) === c && !discovered.has(c.id)) {
            discovered.add(c.id);
            showBanner(`🏘️ DISCOVERED HUMAN CITY: ${c.name.toUpperCase()}! (+40 XP)`, 3.6);
            gainXp(40, px, py);
          }
          // Step inside cozy Home Den to rest & set as Home!
          if (Math.hypot(px - c.denX, py - c.denY) < 42) {
            if (homeCityId !== c.id || hp < maxHp - 2 || energy < maxEnergy - 5) {
              homeCityId = c.id; hp = maxHp; energy = maxEnergy;
              A.perfect();
              wp.ring(c.denX, c.denY, '#4ade80', 80, 0.4);
              wp.text(c.denX, c.denY - 30, `🏠 HOME DEN RESTED!`, '#4ade80', 16);
            }
          }
        });
        LANDMARKS.forEach(lm => {
          if (!discovered.has(lm.id) && Math.hypot(px - lm.x, py - lm.y) < 120) {
            discovered.add(lm.id);
            showBanner(`${lm.icon} DISCOVERED LANDMARK: ${lm.name.toUpperCase()}! (+55 XP)`, 3.8);
            gainXp(55, px, py);
          }
        });

        // Collect Food Snacks
        for (let i = foods.length - 1; i >= 0; i--) {
          const fd = foods[i];
          if (Math.hypot(fd.x - px, fd.y - py) < 36) {
            const healMult = sp.id === 'otter' ? 1.3 : 1;
            hp = Math.min(maxHp, hp + Math.round(fd.heal * healMult));
            energy = Math.min(maxEnergy, energy + fd.energy);
            snacksEaten++; A.coin();
            wp.text(fd.x, fd.y - 18, `${fd.icon} +HP +XP`, '#4ade80', 14);
            gainXp(fd.xp, fd.x, fd.y);
            foods.splice(i, 1);
          }
        }
        if (foods.length < 75) {
          const fx = 120 + Math.random() * (WORLD_W - 240), fy = 120 + Math.random() * (WORLD_H - 240);
          if (!getCityAt(fx, fy, 15)) spawnFood(fx, fy, getBiome(fx, fy));
        }

        // Update Friendly Walking City Humans!
        for (const h of humans) {
          if (h.bubbleT > 0) h.bubbleT -= dt;
          if (h.snackCd > 0) h.snackCd -= dt;
          const dP = Math.hypot(px - h.x, py - h.y);
          if (dP < 95 && h.bubbleT <= 0 && !humans.some(o => o.bubbleT > 0)) {
            h.say = humanLines[Math.floor(Math.random() * humanLines.length)];
            h.bubbleT = 3.2;
            if (h.snackCd <= 0) {
              h.snackCd = 12;
              foods.push({ x: h.x + (px - h.x) * 0.45, y: h.y + (py - h.y) * 0.45, icon: '🍖', heal: 30, energy: 35, xp: 15 });
              A.pop();
            }
          }
          h.waitT -= dt;
          if (h.waitT <= 0) {
            h.waitT = 2.0 + Math.random() * 2.5;
            h.tx = h.city.x + (Math.random() - 0.5) * (h.city.w - 60);
            h.ty = h.city.y + (Math.random() - 0.5) * (h.city.h - 60);
          }
          const dh = Math.hypot(h.tx - h.x, h.ty - h.y);
          if (dh > 6) {
            h.x += ((h.tx - h.x) / dh) * 44 * dt;
            h.y += ((h.ty - h.y) / dh) * 44 * dt;
          }
        }

        // Update Wild NPC Animals (Hostile Predators & Peaceful Critters!)
        for (const n of npcs) {
          if (n.flash > 0) n.flash -= dt;
          if (n.stunT > 0) n.stunT -= dt;
          if (n.atkCd > 0) n.atkCd -= dt;
          n.vx *= Math.pow(0.02, dt); n.vy *= Math.pow(0.02, dt);

          const dP = Math.hypot(px - n.x, py - n.y);
          const aggroR = n.cfg.boss ? 360 : 250;
          let ax = 0, ay = 0;

          if (n.stunT <= 0) {
            if (n.cfg.hostile && !inCity && dP < aggroR) {
              // Chase player!
              ax = ((px - n.x) / (dP || 1)) * n.cfg.spd * diffMult;
              ay = ((py - n.y) / (dP || 1)) * n.cfg.spd * diffMult;
            } else if (!n.cfg.hostile && dP < 150) {
              // Peaceful bunny hops away!
              ax = -((px - n.x) / (dP || 1)) * n.cfg.spd;
              ay = -((py - n.y) / (dP || 1)) * n.cfg.spd;
            } else {
              n.wanderT -= dt;
              if (n.wanderT <= 0) {
                n.wanderT = 1.6 + Math.random() * 2.4;
                const ang = Math.random() * Math.PI * 2;
                n.wx = Math.cos(ang) * n.cfg.spd * 0.45;
                n.wy = Math.sin(ang) * n.cfg.spd * 0.45;
              }
              ax = n.wx; ay = n.wy;
            }
          }
          const nx = n.x + (ax + n.vx) * dt, ny = n.y + (ay + n.vy) * dt;
          // Keep wild hostile predators OUT of the 3 safe human cities!
          if (!getCityAt(nx, ny, 24)) {
            n.x = Math.max(80, Math.min(WORLD_W - 80, nx));
            n.y = Math.max(80, Math.min(WORLD_H - 80, ny));
          } else {
            n.wx = -n.wx; n.wy = -n.wy;
          }
          if (Math.abs(ax) > 8) n.facing = ax > 0 ? 1 : -1;

          // Hostile NPC Attack on Player!
          if (n.cfg.hostile && !inCity && dP < n.cfg.r + 22 && n.atkCd <= 0 && n.stunT <= 0 && invuln <= 0) {
            n.atkCd = 1.15; invuln = 0.55;
            const dmg = Math.round(n.cfg.dmg * diffMult);
            hp -= dmg; A.bonk(); shake = Math.max(shake, 0.22);
            wp.burst(px, py, '#ef4444', 14, 190, 0.35);
            wp.text(px, py - 26, `-${dmg} ${n.cfg.name}!`, '#ef4444', 16);
            if (hp <= 0) {
              // Respawn safely at your Home City Den!
              const hc = CITIES.find(c => c.id === homeCityId) || CITIES[0];
              px = hc.denX; py = hc.denY + 34; hp = maxHp; energy = maxEnergy; invuln = 2.0;
              A.warp();
              showBanner(`🏠 Rescued back to ${hc.name} Den! Rest up & try again!`, 3.8);
            }
          }
        }

        wp.update(dt);
        const tx = Math.max(0, Math.min(WORLD_W - W, px - W / 2));
        const ty = Math.max(0, Math.min(WORLD_H - H, py - H / 2));
        camX += (tx - camX) * Math.min(1, dt * 8);
        camY += (ty - camY) * Math.min(1, dt * 8);
      }

      function draw(now) {
        const t = now / 1000;
        ctx.save();
        if (shake > 0) ctx.translate((Math.random() - 0.5) * shake * 28, (Math.random() - 0.5) * shake * 22);
        ctx.translate(-camX, -camY);

        // 1. Tile-sampled Seamless Multi-Biome Ground (only draw visible viewport tiles!)
        const TS = 80;
        const x0 = Math.floor(camX / TS) * TS, y0 = Math.floor(camY / TS) * TS;
        for (let y = y0; y <= camY + H + TS; y += TS) {
          for (let x = x0; x <= camX + W + TS; x += TS) {
            const b = getBiome(x + TS / 2, y + TS / 2);
            const checker = ((Math.floor(x / TS) + Math.floor(y / TS)) % 2) === 0;
            ctx.fillStyle = b === 'jungle' ? (checker ? '#166534' : '#14532d')
              : b === 'arctic' ? (checker ? '#e2e8f0' : '#cbd5e1')
              : b === 'desert' ? (checker ? '#eab308' : '#d97706')
              : (checker ? '#4d7c0f' : '#3f6212');
            ctx.fillRect(x, y, TS + 1, TS + 1);
          }
        }

        // 2. Winding Turquoise Jungle-to-Desert River!
        ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 112; ctx.lineCap = 'round';
        ctx.beginPath();
        for (let ry = 240; ry <= 3280; ry += 60) {
          const rx = 1480 + Math.sin(ry * 0.0028) * 240;
          if (ry === 240) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
        }
        ctx.stroke();
        ctx.strokeStyle = 'rgba(186,230,253,0.45)'; ctx.lineWidth = 6; ctx.setLineDash([24, 28]);
        ctx.stroke(); ctx.setLineDash([]);

        // 3. Dirt Roads connecting the 3 Tiny Human Cities
        ctx.strokeStyle = 'rgba(120,113,108,0.45)'; ctx.lineWidth = 34;
        ctx.beginPath();
        ctx.moveTo(CITIES[0].x, CITIES[0].y); ctx.lineTo(CITIES[1].x, CITIES[1].y);
        ctx.moveTo(CITIES[0].x, CITIES[0].y); ctx.lineTo(CITIES[2].x, CITIES[2].y);
        ctx.stroke();

        // 4. Wild Landmarks (Jungle Temple, Aurora Lake, Desert Pyramid, River Falls)
        LANDMARKS.forEach(lm => {
          if (lm.x < camX - 180 || lm.x > camX + W + 180 || lm.y < camY - 180 || lm.y > camY + H + 180) return;
          ctx.save(); ctx.translate(lm.x, lm.y);
          if (lm.id === 'temple') {
            ctx.fillStyle = '#475569'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 4;
            G.roundRect(ctx, -78, -58, 156, 116, 10); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#16a34a'; G.roundRect(ctx, -56, -38, 112, 76, 8); ctx.fill();
            ctx.fillStyle = '#facc15'; ctx.font = '900 13px monospace'; ctx.textAlign = 'center'; ctx.fillText('🏛️ JUNGLE TEMPLE', 0, 5);
          } else if (lm.id === 'pyramid') {
            ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(0, -82); ctx.lineTo(86, 56); ctx.lineTo(-86, 56); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#18181b'; ctx.fillRect(-16, 22, 32, 34);
          } else if (lm.id === 'icecave') {
            ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.ellipse(0, 0, 95, 65, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          } else {
            ctx.fillStyle = 'rgba(56,189,248,0.5)'; ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        });

        // 5. The 3 Tiny Safe Human Cities!
        CITIES.forEach(c => {
          if (c.x < camX - 260 || c.x > camX + W + 260 || c.y < camY - 220 || c.y > camY + H + 220) return;
          // Cobblestone Town Square + Safe Border
          ctx.fillStyle = c.road; ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 4;
          G.roundRect(ctx, c.x - c.w / 2, c.y - c.h / 2, c.w, c.h, 22); ctx.fill(); ctx.stroke();
          // Cute Cartoon Houses inside the tiny city!
          const houses = [[-95, -62], [0, -68], [-98, 48]];
          houses.forEach(([ox, oy]) => {
            ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
            G.roundRect(ctx, c.x + ox - 30, c.y + oy - 18, 60, 42, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = c.roof;
            ctx.beginPath(); ctx.moveTo(c.x + ox - 36, c.y + oy - 16); ctx.lineTo(c.x + ox, c.y + oy - 42); ctx.lineTo(c.x + ox + 36, c.y + oy - 16); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#38bdf8'; ctx.fillRect(c.x + ox - 8, c.y + oy - 4, 16, 14);
          });
          // Cozy Claimable Animal Home Den!
          ctx.fillStyle = homeCityId === c.id ? '#22c55e' : '#eab308';
          ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
          G.roundRect(ctx, c.denX - 24, c.denY - 18, 48, 36, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#18181b'; ctx.beginPath(); ctx.arc(c.denX, c.denY + 12, 11, Math.PI, 0); ctx.fill();
          ctx.fillStyle = '#ffffff'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
          ctx.fillText(homeCityId === c.id ? '🏠 YOUR HOME' : '🏠 REST DEN', c.denX, c.denY - 24);
          // City Sign
          ctx.fillStyle = 'rgba(9,11,18,0.85)'; G.roundRect(ctx, c.x - 86, c.y - c.h / 2 - 22, 172, 22, 7); ctx.fill();
          ctx.fillStyle = '#4ade80'; ctx.font = '900 11px monospace'; ctx.textAlign = 'center';
          ctx.fillText(`🏘️ ${c.name.toUpperCase()} (SAFE)`, c.x, c.y - c.h / 2 - 7);
        });

        // 6. Visible Environmental Props (Jungle Trees, Arctic Pines/Icebergs, Desert Cacti/Mesas)
        for (const pr of props) {
          if (pr.x < camX - 70 || pr.x > camX + W + 70 || pr.y < camY - 70 || pr.y > camY + H + 70) continue;
          ctx.save(); ctx.translate(pr.x, pr.y); ctx.scale(pr.s, pr.s);
          ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.6;
          if (pr.kind === 'jtree' || pr.kind === 'mtree') {
            ctx.fillStyle = '#78350f'; ctx.fillRect(-6, 0, 12, 20);
            ctx.fillStyle = pr.kind === 'jtree' ? '#15803d' : '#22c55e';
            ctx.beginPath(); ctx.arc(0, -8, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          } else if (pr.kind === 'pine') {
            ctx.fillStyle = '#0f766e';
            ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(20, 12); ctx.lineTo(-20, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(9, -12); ctx.lineTo(-9, -12); ctx.closePath(); ctx.fill();
          } else if (pr.kind === 'iceberg') {
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath(); ctx.moveTo(-22, 14); ctx.lineTo(-6, -24); ctx.lineTo(18, -10); ctx.lineTo(24, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
          } else if (pr.kind === 'cactus') {
            ctx.fillStyle = '#15803d';
            G.roundRect(ctx, -6, -24, 12, 36, 5); ctx.fill(); ctx.stroke();
            G.roundRect(ctx, -16, -14, 10, 8, 3); ctx.fill(); ctx.stroke();
            G.roundRect(ctx, 6, -8, 10, 8, 3); ctx.fill(); ctx.stroke();
          } else if (pr.kind === 'mesa') {
            ctx.fillStyle = '#b45309';
            G.roundRect(ctx, -26, -16, 52, 32, 8); ctx.fill(); ctx.stroke();
          } else if (pr.kind === 'snowman') {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(0, 4, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(0, -10, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          } else if (pr.kind === 'flower') {
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          ctx.restore();
        }

        // 7. Collectible Foods
        for (const fd of foods) {
          if (fd.x < camX - 30 || fd.x > camX + W + 30 || fd.y < camY - 30 || fd.y > camY + H + 30) continue;
          const bob = Math.sin(t * 5 + fd.x) * 3;
          ctx.font = '19px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(fd.icon, fd.x, fd.y + bob + 6);
        }

        // 8. Friendly Walking City Humans
        for (const h of humans) {
          if (h.x < camX - 80 || h.x > camX + W + 80 || h.y < camY - 80 || h.y > camY + H + 80) continue;
          AN.drawHuman(ctx, h.x, h.y, h, t);
        }

        // 9. Wild & Hostile NPC Animals (Same Thick-Outline Cartoon Style!)
        for (const n of npcs) {
          if (n.x < camX - 90 || n.x > camX + W + 90 || n.y < camY - 90 || n.y > camY + H + 90) continue;
          AN.drawAnimal(ctx, n.x, n.y, n.cfg.shape, {
            bodyCol: n.flash > 0 ? '#ffffff' : n.cfg.col,
            bellyCol: n.cfg.belly,
            earCol: n.cfg.col,
            scale: n.cfg.boss ? 1.55 : n.cfg.r / 22,
            facing: n.facing,
            runCycle: t * 11,
            angry: n.cfg.hostile,
            boss: n.cfg.boss,
            nameTag: n.cfg.boss ? n.cfg.name : null,
            tagCol: '#ef4444'
          });
          // HP Bar above hostile wildlife
          if (n.cfg.hostile && (n.hp < n.maxHp || n.cfg.boss)) {
            const bw = n.cfg.boss ? 72 : 40;
            ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(n.x - bw / 2, n.y - n.cfg.r - 18, bw, 6);
            ctx.fillStyle = n.cfg.boss ? '#facc15' : '#ef4444';
            ctx.fillRect(n.x - bw / 2, n.y - n.cfg.r - 18, bw * Math.max(0, n.hp / n.maxHp), 6);
          }
          if (n.stunT > 0) {
            ctx.fillStyle = '#facc15'; ctx.font = '900 13px monospace'; ctx.textAlign = 'center';
            ctx.fillText('💫STUN', n.x, n.y - n.cfg.r - 22);
          }
        }

        // 10. Player Attack Visuals (Scratch Claw Arc & Tail Spin Whirlwind!)
        if (slashT > 0) {
          ctx.save(); ctx.translate(px, py); ctx.rotate(slashAng);
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 7; ctx.lineCap = 'round';
          for (const oy of [-12, 0, 12]) {
            ctx.beginPath(); ctx.arc(16, oy, 46, -0.75, 0.75); ctx.stroke();
          }
          ctx.restore();
        }
        if (spinT > 0) {
          ctx.save(); ctx.translate(px, py); ctx.rotate(t * 28);
          ctx.strokeStyle = '#e879f9'; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(0, 0, 68, 0, Math.PI * 1.4); ctx.stroke();
          ctx.beginPath(); ctx.arc(0, 0, 46, Math.PI, Math.PI * 2.4); ctx.stroke();
          ctx.restore();
        }

        // 11. Player Cartoon Animal!
        if (!(invuln > 0 && Math.floor(now / 70) % 2 === 0)) {
          AN.drawAnimal(ctx, px, py, sp.id, {
            tintIdx: pref.tintIdx,
            scale: 1.08,
            facing,
            runCycle: runT,
            surge: surgeT > 0,
            nameTag: `${pref.name} · LV${level}`,
            tagCol: '#22c55e'
          });
        }

        wp.draw(ctx);
        ctx.restore();

        // ==================== HUD OVERLAY ====================
        // Top-Left Survival Bars (HP, Energy, XP & Biome)
        ctx.save();
        ctx.fillStyle = 'rgba(9,12,22,0.86)';
        G.roundRect(ctx, 14, 12, 340, 74, 14); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.5; ctx.stroke();

        const bNow = getBiome(px, py);
        const cityNow = getCityAt(px, py, 0);
        const locLabel = cityNow ? `🏘️ ${cityNow.name.toUpperCase()} (SAFE)` : bNow === 'jungle' ? '🌴 LUSH JUNGLE' : bNow === 'arctic' ? '❄️ FROZEN ARCTIC' : bNow === 'desert' ? '🏜️ SCORCHING DESERT' : '🌿 HEARTLAND MEADOW';
        ctx.fillStyle = '#facc15'; ctx.font = '900 12px ui-monospace, monospace'; ctx.textAlign = 'left';
        ctx.fillText(`${sp.icon} ${pref.name} (LV ${level}) · ${locLabel}`, 26, 30);

        // HP bar
        ctx.fillStyle = 'rgba(255,255,255,0.14)'; G.roundRect(ctx, 26, 39, 145, 11, 5); ctx.fill();
        ctx.fillStyle = '#ef4444'; G.roundRect(ctx, 26, 39, 145 * Math.max(0, hp / maxHp), 11, 5); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '900 9px monospace'; ctx.fillText(`HP ${Math.ceil(hp)}/${maxHp}`, 32, 48);

        // Energy bar
        ctx.fillStyle = 'rgba(255,255,255,0.14)'; G.roundRect(ctx, 182, 39, 158, 11, 5); ctx.fill();
        ctx.fillStyle = '#38bdf8'; G.roundRect(ctx, 182, 39, 158 * Math.max(0, energy / maxEnergy), 11, 5); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillText(`⚡ EN ${Math.ceil(energy)}`, 188, 48);

        // XP bar
        ctx.fillStyle = 'rgba(255,255,255,0.14)'; G.roundRect(ctx, 26, 56, 314, 10, 5); ctx.fill();
        ctx.fillStyle = '#22c55e'; G.roundRect(ctx, 26, 56, 314 * Math.min(1, xp / xpNeed), 10, 5); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillText(`XP ${xp}/${xpNeed} · KOs ${kills} · Bosses ${bossesSlain}/3`, 32, 64);

        // Top-Center Story / Discovery Banner
        if (bannerT > 0) {
          ctx.fillStyle = 'rgba(10,16,28,0.92)';
          G.roundRect(ctx, W / 2 - 245, 94, 490, 30, 10); ctx.fill();
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = '#fef08a'; ctx.font = '900 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(bannerText, W / 2, 113);
        }

        // Bottom-Right Clipped Giant-World Minimap (4800x3600!)
        const mw = 160, mh = 120, mx = W - mw - 14, my = H - mh - 14;
        ctx.fillStyle = 'rgba(9,13,24,0.88)';
        G.roundRect(ctx, mx - 4, my - 18, mw + 8, mh + 22, 10); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#7dd3fc'; ctx.font = '900 9px monospace'; ctx.textAlign = 'left';
        ctx.fillText('WORLD MAP (M)', mx + 3, my - 6);

        ctx.save(); ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip();
        // Biome quadrants
        ctx.fillStyle = '#15803d'; ctx.fillRect(mx, my, mw * 0.5, mh * 0.62); // Jungle
        ctx.fillStyle = '#cbd5e1'; ctx.fillRect(mx + mw * 0.5, my, mw * 0.5, mh * 0.62); // Arctic
        ctx.fillStyle = '#d97706'; ctx.fillRect(mx, my + mh * 0.62, mw, mh * 0.38); // Desert
        ctx.fillStyle = '#4d7c0f'; ctx.beginPath(); ctx.arc(mx + (2260 / WORLD_W) * mw, my + (1840 / WORLD_H) * mh, 18, 0, Math.PI * 2); ctx.fill();
        // 3 Tiny Human Cities
        CITIES.forEach(c => {
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(mx + (c.x / WORLD_W) * mw - 4, my + (c.y / WORLD_H) * mh - 3, 8, 6);
        });
        // Alpha Bosses (red pulsing dots)
        npcs.filter(n => n.cfg.boss).forEach(b => {
          ctx.fillStyle = '#ef4444';
          ctx.beginPath(); ctx.arc(mx + (b.x / WORLD_W) * mw, my + (b.y / WORLD_H) * mh, 4, 0, Math.PI * 2); ctx.fill();
        });
        // Player dot
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(mx + (px / WORLD_W) * mw, my + (py / WORLD_H) * mh, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.arc(mx + (px / WORLD_W) * mw, my + (py / WORLD_H) * mh, 2.8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        ctx.restore();
      }

      function loop(now) {
        const dt = Math.min(0.05, (now - lastTs) / 1000);
        lastTs = now;
        update(dt);
        draw(now);
        rafId = requestAnimationFrame(loop);
      }
      rafId = requestAnimationFrame(loop);
    }

    renderPicker();
  }

  return { mount };
})();
