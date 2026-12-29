// 3D Cel-Shaded Wild World Survival — MASSIVE 7200x5400 Depth-Sorted 3D Open World!
// Features: 12 Playable 3D Cartoon Animals (EACH with 5 Unique Unlockable Moves!),
// True 3D Extruded Houses/Trees/Icebergs/Mesas/Pyramids with Y-Depth Sorting & Cast Shadows,
// Jungle / Arctic / Desert / Meadow biomes, 3 Tiny Human Cities with Guard & Citizen Humans who can hit you,
// Health Bar survival loop (Kill Wild Animals -> Drop Meat 🍖 -> Eat to Heal!), & Zoomable World Atlas!
window.HH = window.HH || {};

window.HH.WILDWORLD = (() => {
  const W = 900, H = 520;
  const WORLD_W = 7200, WORLD_H = 5400;

  // 3 Tiny 3D Human Cities (< 0.7% of the massive 7200x5400 world!)
  const CITIES = [
    {
      id: 'pawville', name: 'Pawville Town', biome: 'meadow',
      x: 3400, y: 2740, w: 340, h: 250, roof: '#dc2626', sideRoof: '#991b1b', wall: '#fef3c7', sideWall: '#d6c79c',
      denX: 3495, denY: 2730
    },
    {
      id: 'frostport', name: 'Frostport Village', biome: 'arctic',
      x: 5480, y: 1280, w: 320, h: 230, roof: '#2563eb', sideRoof: '#1e3a8a', wall: '#e2e8f0', sideWall: '#94a3b8',
      denX: 5565, denY: 1270
    },
    {
      id: 'oasistown', name: 'Oasis Outpost', biome: 'desert',
      x: 5050, y: 4260, w: 325, h: 235, roof: '#d97706', sideRoof: '#92400e', wall: '#fde68a', sideWall: '#d97706',
      denX: 5135, denY: 4245
    }
  ];

  // 4 Giant 3D Wild Landmarks
  const LANDMARKS = [
    { id: 'temple',  name: 'Ancient 3D Jungle Temple', x: 1380, y: 1320, biome: 'jungle', icon: '🏛️' },
    { id: 'icecave', name: 'Aurora 3D Crystal Spire',  x: 6150, y: 780,  biome: 'arctic', icon: '💎' },
    { id: 'pyramid', name: 'Great 3D Sand Pyramid',    x: 2020, y: 4520, biome: 'desert', icon: '🔺' },
    { id: 'river',   name: 'Emerald River Falls',      x: 2220, y: 2380, biome: 'jungle', icon: '🌊' }
  ];

  function getBiome(x, y) {
    if (Math.hypot(x - 3400, y - 2740) < 860) return 'meadow';
    const desertLine = 3360 + Math.sin(x * 0.0012) * 260;
    if (y > desertLine) return 'desert';
    const arcticLine = 3520 + Math.cos(y * 0.0015) * 300;
    if (x < arcticLine) return 'jungle';
    return 'arctic';
  }

  function isInRiver(x, y) {
    const riverX = 2220 + Math.sin(y * 0.0019) * 340;
    return Math.abs(x - riverX) < 66 && y > 320 && y < 4980;
  }

  function getCityAt(x, y, pad = 0) {
    return CITIES.find(c =>
      x >= c.x - c.w / 2 - pad && x <= c.x + c.w / 2 + pad &&
      y >= c.y - c.h / 2 - pad && y <= c.y + c.h / 2 + pad
    ) || null;
  }

  // Helper: Draw a 3D Cel-Shaded Extruded Cartoon House (Front Face + 3D Side Depth + Pitched 3D Roof + Shadow!)
  function draw3DHouse(ctx, x, y, city) {
    ctx.save(); ctx.translate(x, y);
    // Directional 3D Ground Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath(); ctx.moveTo(-30, 18); ctx.lineTo(44, 18); ctx.lineTo(58, 4); ctx.lineTo(-16, 4); ctx.closePath(); ctx.fill();
    // 3D Right Shaded Side Wall
    ctx.fillStyle = city.sideWall; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(26, -24); ctx.lineTo(44, -36); ctx.lineTo(44, 6); ctx.lineTo(26, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 3D Front Wall
    ctx.fillStyle = city.wall;
    ctx.fillRect(-30, -24, 56, 42); ctx.strokeRect(-30, -24, 56, 42);
    // Glowing 3D Door & Window
    ctx.fillStyle = '#78350f'; ctx.fillRect(-20, -4, 14, 22); ctx.strokeRect(-20, -4, 14, 22);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(2, -14, 16, 14); ctx.strokeRect(2, -14, 16, 14);
    // 3D Pitched Roof (Side Slope)
    ctx.fillStyle = city.sideRoof;
    ctx.beginPath(); ctx.moveTo(-2, -52); ctx.lineTo(18, -62); ctx.lineTo(48, -34); ctx.lineTo(30, -22); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 3D Pitched Roof (Front Gable)
    ctx.fillStyle = city.roof;
    ctx.beginPath(); ctx.moveTo(-36, -22); ctx.lineTo(-2, -52); ctx.lineTo(30, -22); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 3D Chimney
    ctx.fillStyle = '#57534e'; ctx.fillRect(10, -56, 10, 16); ctx.strokeRect(10, -56, 10, 16);
    ctx.restore();
  }

  // Helper: Draw 3D Cel-Shaded Trees, Icebergs, Mesas, Cacti, Pyramids & Temples!
  function draw3DProp(ctx, pr) {
    const G = window.HH.GFX;
    ctx.save(); ctx.translate(pr.x, pr.y); ctx.scale(pr.s, pr.s);
    ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.6;

    // 3D Cast Ground Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath(); ctx.ellipse(8, 12, 22, 8, 0, 0, Math.PI * 2); ctx.fill();

    if (pr.kind === 'jtree' || pr.kind === 'mtree') {
      // 3D Cylinder Trunk
      ctx.fillStyle = '#78350f'; G.roundRect(ctx, -7, -14, 14, 28, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#451a03'; ctx.fillRect(1, -13, 5, 25);
      // 3D Layered Volumetric Leaf Canopy (3 stacked cel-shaded puffs!)
      const dark = pr.kind === 'jtree' ? '#14532d' : '#15803d';
      const bright = pr.kind === 'jtree' ? '#16a34a' : '#22c55e';
      ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(0, -18, 25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = bright; ctx.beginPath(); ctx.arc(-4, -27, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.arc(-10, -34, 9, 0, Math.PI * 2); ctx.fill();
    } else if (pr.kind === 'pine') {
      ctx.fillStyle = '#78350f'; ctx.fillRect(-5, -2, 10, 16); ctx.strokeRect(-5, -2, 10, 16);
      // 3D 3-Tier Stacked Snowy Pine Cone!
      for (let tier = 0; tier < 3; tier++) {
        const ty = -8 - tier * 16, tw = 24 - tier * 5;
        ctx.fillStyle = '#0f766e';
        ctx.beginPath(); ctx.moveTo(0, ty - 24); ctx.lineTo(tw, ty + 8); ctx.lineTo(-tw, ty + 8); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#115e59'; // 3D Right Shaded Face
        ctx.beginPath(); ctx.moveTo(0, ty - 24); ctx.lineTo(tw, ty + 8); ctx.lineTo(0, ty + 8); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffffff'; // Snow Cap
        ctx.beginPath(); ctx.moveTo(0, ty - 24); ctx.lineTo(tw * 0.45, ty - 9); ctx.lineTo(-tw * 0.45, ty - 9); ctx.closePath(); ctx.fill();
      }
    } else if (pr.kind === 'iceberg') {
      // 3D Faceted Crystal Iceberg (Light left facet + Deep cyan right facet!)
      ctx.fillStyle = '#7dd3fc';
      ctx.beginPath(); ctx.moveTo(-28, 12); ctx.lineTo(-6, -42); ctx.lineTo(4, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0284c7';
      ctx.beginPath(); ctx.moveTo(-6, -42); ctx.lineTo(26, -12); ctx.lineTo(30, 12); ctx.lineTo(4, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (pr.kind === 'cactus') {
      // 3D Shaded Saguaro Cactus
      ctx.fillStyle = '#16a34a'; G.roundRect(ctx, -7, -38, 14, 52, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#14532d'; ctx.fillRect(1, -36, 5, 48);
      ctx.fillStyle = '#16a34a'; G.roundRect(ctx, -19, -24, 13, 9, 4); ctx.fill(); ctx.stroke();
      G.roundRect(ctx, 6, -18, 13, 9, 4); ctx.fill(); ctx.stroke();
    } else if (pr.kind === 'mesa') {
      // 3D Extruded Red-Rock Desert Cliff Mesa!
      ctx.fillStyle = '#9a3412';
      ctx.beginPath(); ctx.moveTo(-34, 12); ctx.lineTo(-24, -26); ctx.lineTo(24, -26); ctx.lineTo(36, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ea580c'; // Lit 3D Top Plateau
      ctx.beginPath(); ctx.ellipse(0, -26, 25, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (pr.kind === 'snowman') {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.arc(0, 2, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -14, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.moveTo(2, -14); ctx.lineTo(12, -12); ctx.lineTo(2, -10); ctx.closePath(); ctx.fill();
    } else {
      ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.ellipse(0, 0, 16, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.ellipse(-4, -4, 7, 4, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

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
    // 1. 12-ANIMAL CREATOR SCREEN (Shows Each Animal's Unique 5-Move Kit!)
    // =========================================================================
    function renderPicker() {
      clearLocal();
      A.setMusicMode('lobby');
      const curSp = AN.PLAYABLE.find(a => a.id === pref.speciesId) || AN.PLAYABLE[0];

      container.innerHTML = `
        <div class="space-y-3">
          <div class="p-3.5 sm:p-4 rounded-2xl bg-[var(--card)] border-2 border-[#22c55e]/60 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-black uppercase tracking-widest text-emerald-400">🌍 3D CEL-SHADED WILD WORLD · 7200×5400 MAP</div>
              <h2 class="text-xl sm:text-2xl font-black tracking-tight">Choose Any of 12 Wild Animals</h2>
              <p class="text-xs font-semibold text-[var(--muted-foreground)] mt-0.5">
                Every animal unlocks its OWN 5 unique moves! Survive wild NPCs &amp; city humans — hunt wild animals for Meat 🍖 to heal your Health Bar!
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

          <!-- 12 Playable 3D Cartoon Animals Grid -->
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            ${AN.PLAYABLE.map(sp => {
              const sel = sp.id === pref.speciesId;
              return `
                <button type="button" data-species="${sp.id}" class="act-btn text-left p-2.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col gap-1.5 ${sel ? 'bg-emerald-500/15 border-[#22c55e] shadow-lg' : 'bg-[var(--card)] border-[var(--border)] hover:border-emerald-400/50'}">
                  <div class="flex items-center gap-2">
                    <canvas data-sp-av="${sp.id}" class="w-12 h-12 rounded-xl shrink-0 border border-[var(--border)]"></canvas>
                    <div class="min-w-0">
                      <div class="text-xs sm:text-sm font-black text-[var(--foreground)] truncate">${sp.icon} ${sp.name}</div>
                      <div class="text-[10px] font-extrabold text-emerald-400 truncate">${sp.title}</div>
                      <div class="mt-0.5 flex gap-1.5 text-[10px] font-mono font-black text-amber-300">
                        <span>❤️${sp.stats.hp}</span>
                        <span>⚡${Math.round(sp.stats.speed * 100)}</span>
                        <span>⚔️${Math.round(sp.stats.atk * 100)}</span>
                      </div>
                    </div>
                  </div>
                  <div class="text-[10px] font-black text-[#38bdf8] truncate">${sp.perk}</div>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Selected Animal's UNIQUE 5-Move Kit + Customization + Launch -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div class="p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-2.5">
              <div class="text-xs font-black uppercase tracking-wider text-[var(--muted-foreground)]">Customize Your ${curSp.name}</div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-extrabold">Name:</span>
                <input id="ww-name" type="text" maxlength="14" value="${pref.name}" class="flex-1 h-8 px-2.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-xs font-extrabold text-[var(--foreground)]" />
              </div>
              <div class="flex items-center gap-1 flex-wrap">
                <span class="text-xs font-extrabold mr-1">Coat:</span>
                ${AN.COAT_TINTS.map((ct, idx) => `
                  <button type="button" data-tint="${idx}" class="h-6 px-2 rounded-lg text-[10px] font-black cursor-pointer border ${pref.tintIdx === idx ? 'bg-[var(--foreground)] text-[var(--background)] border-transparent' : 'bg-[var(--muted)] border-[var(--border)] text-[var(--foreground)]'}">
                    ${ct.name}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-2 lg:col-span-2">
              <div class="flex flex-wrap items-center justify-between gap-1">
                <span class="text-xs font-black uppercase tracking-wider text-amber-400">${curSp.icon} ${curSp.name.toUpperCase()}'S UNIQUE 5 UNLOCKABLE MOVES</span>
                <span class="text-[11px] font-bold text-rose-300">🍖 Kill wild animals for Meat to heal your Health Bar!</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                ${curSp.moves.map(mv => `
                  <div class="p-2 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-center">
                    <div class="text-base">${mv.icon}</div>
                    <div class="text-[11px] font-black text-[var(--foreground)] truncate">${mv.label}</div>
                    <div class="text-[9px] font-mono font-black text-emerald-400">LV ${mv.unlockLvl} · ${mv.key}</div>
                  </div>
                `).join('')}
              </div>
              <div class="pt-1 flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-bold text-[var(--muted-foreground)]">
                  3D Biomes: 🌴 Jungle · ❄️ Arctic · 🏜️ Desert · 🏘️ 3 Tiny Human Cities
                </span>
                <button id="btn-enter-world" type="button" class="act-btn h-11 px-7 rounded-xl bg-[#22c55e] text-[#052e16] text-sm sm:text-base font-black tracking-wide shadow-lg cursor-pointer">
                  🌍 ENTER 3D WILD WORLD →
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
    // 2. LIVE 7200x5400 DEPTH-SORTED 3D OPEN WORLD ENGINE
    // =========================================================================
    function startWorld() {
      clearLocal();
      A.setMusicMode('action');
      const sp = AN.PLAYABLE.find(a => a.id === pref.speciesId) || AN.PLAYABLE[0];
      const moves = sp.moves;
      const diffMult = pref.diff === 'chill' ? 0.72 : 1.05;

      container.innerHTML = `
        <div id="mg-shell" class="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[#090b12] shadow-xl">
          <canvas id="ww-cv" width="${W}" height="${H}" class="w-full h-auto block cursor-crosshair"></canvas>

          <!-- Full 7200x5400 3D World Atlas Overlay -->
          <div id="ww-atlas" class="hidden absolute inset-0 z-20 bg-black/82 backdrop-blur-sm flex items-center justify-center p-4">
            <div class="w-full max-w-2xl rounded-2xl bg-[var(--card)] border-2 border-[#38bdf8] p-4 space-y-3 shadow-2xl">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-[10px] font-black uppercase tracking-widest text-[#38bdf8]">7200×5400 GIANT 3D OPEN WORLD ATLAS</div>
                  <h3 class="text-lg font-black">🗺️ 3D Wild World Map</h3>
                </div>
                <button id="btn-atlas-close" type="button" class="act-btn h-8 px-3 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-xs font-black cursor-pointer">✕ Close (M)</button>
              </div>
              <canvas id="ww-atlas-cv" width="600" height="450" class="w-full h-auto rounded-xl border border-[var(--border)]"></canvas>
              <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[var(--muted-foreground)]">
                <span>🌴 Jungle · ❄️ Arctic · 🏜️ Desert · 🏘️ 3 Tiny Human Cities · 🍖 Kill Wild Animals for Meat!</span>
                <span id="atlas-stats" class="text-amber-400 font-black"></span>
              </div>
            </div>
          </div>

          <!-- Controls & Unique Animal Move Hotbar -->
          <div class="px-3 py-2 bg-[var(--card)] border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-1.5 flex-wrap">
              <button id="btn-ww-map" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-[#38bdf8]/20 border border-[#38bdf8]/50 text-[#7dd3fc] text-[11px] font-black cursor-pointer">🗺️ Map (M)</button>
              <button id="btn-ww-jump" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-300 text-[11px] font-black cursor-pointer">⬆️ Jump (Shift)</button>
              <button id="btn-ww-home" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[11px] font-black cursor-pointer">🏠 Home</button>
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

      // Player 3D position (px, py, pz vertical jump height!)
      let px = 3400, py = 2945, pz = 0, vz = 0, facing = 1, runT = 0;
      let hp = sp.stats.hp, maxHp = sp.stats.hp;
      let energy = 100, maxEnergy = 100;
      let level = 1, xp = 0, xpNeed = 55;
      let kills = 0, bossesSlain = 0, meatEaten = 0;
      let homeCityId = 'pawville';
      let lungeT = 0, lungeVx = 0, lungeVy = 0;
      let spinT = 0, surgeT = 0, slashT = 0, slashAng = 0;
      let invuln = 0, shake = 0, atlasOpen = false;
      const moveCds = { m1: 0, m2: 0, m3: 0, m4: 0, m5: 0 };
      const discovered = new Set(['pawville']);
      let bannerText = `🌍 3D WILD WORLD (${WORLD_W}×${WORLD_H})! Hunt wild animals for 🍖 Meat to heal your Health Bar!`;
      let bannerT = 4.4;
      let lastBiome = 'meadow';
      let camX = px - W / 2, camY = py - H / 2;

      // Procedural 3D Props across the huge 7200x5400 world
      const props = [];
      let seed = 4242;
      const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      for (let i = 0; i < 620; i++) {
        const x = 110 + rand() * (WORLD_W - 220);
        const y = 110 + rand() * (WORLD_H - 220);
        if (getCityAt(x, y, 55) || isInRiver(x, y)) continue;
        const b = getBiome(x, y);
        const r = rand();
        let kind = 'mtree';
        if (b === 'jungle') kind = r < 0.72 ? 'jtree' : 'rock';
        else if (b === 'arctic') kind = r < 0.5 ? 'pine' : r < 0.84 ? 'iceberg' : 'snowman';
        else if (b === 'desert') kind = r < 0.58 ? 'cactus' : 'mesa';
        else kind = r < 0.75 ? 'mtree' : 'rock';
        props.push({ x, y, kind, s: 0.85 + rand() * 0.55 });
      }

      // Collectible Meat (heals Health Bar!) & Wild Berries (restores Energy!)
      const meats = [];   // Dropped when you defeat wild animals!
      const berries = []; // Wild energy snacks scattered around biomes
      for (let i = 0; i < 75; i++) {
        const bx = 140 + rand() * (WORLD_W - 280), by = 140 + rand() * (WORLD_H - 280);
        if (getCityAt(bx, by, 20)) continue;
        const b = getBiome(bx, by);
        berries.push({ x: bx, y: by, icon: b === 'jungle' ? '🫐' : b === 'arctic' ? '🐟' : b === 'desert' ? '🍉' : '🍎' });
      }

      // City Humans: 3 Citizens + 1 City Guard per tiny city (Humans CAN hit your Health Bar!)
      const humans = [];
      const citizenLines = ['Watch out for the City Guard!', 'Hunt wild animals for 🍖 Meat!', 'Don’t scratch us humans!', 'Stay sharp in the Desert!'];
      const guardLines = ['HEY! Stay back, wild beast!', 'No wild animals in my town!', 'Get out of here!!'];
      const shirts = ['#ef4444', '#3b82f6', '#22c55e', '#a855f7', '#f59e0b'];
      const skins = ['#fed7aa', '#fdba74', '#d97706', '#fde68a'];
      const hairs = ['#18181b', '#78350f', '#ca8a04', '#dc2626'];
      CITIES.forEach((city, ci) => {
        for (let i = 0; i < 4; i++) {
          const isGuard = i === 0;
          humans.push({
            city, guard: isGuard,
            x: city.x + (i - 1.5) * 62, y: city.y + (i % 2 ? 46 : -14),
            tx: city.x, ty: city.y, waitT: 0.8 + i * 0.6,
            shirt: shirts[(ci * 2 + i) % shirts.length],
            skin: skins[(ci + i) % skins.length],
            hair: hairs[(ci * 2 + i) % hairs.length],
            seed: ci * 10 + i, bubbleT: 0, say: '',
            angryT: 0, atkCd: 0, hp: 55
          });
        }
      });

      // Balanced Wild NPC Animal Population ("don't put too much animals" — 42 total across 7200x5400!)
      const npcs = [];
      const biomePools = {
        jungle: ['croc', 'viper', 'boar'],
        arctic: ['icewolf', 'grizzly', 'penguin'],
        desert: ['scorpion', 'coyote', 'komodo'],
        meadow: ['raccoon', 'bunny']
      };
      function spawnNpc(biome, forcedId = null, fx = null, fy = null) {
        let x = fx, y = fy;
        if (x === null) {
          for (let tries = 0; tries < 30; tries++) {
            const cx = 180 + Math.random() * (WORLD_W - 360);
            const cy = 180 + Math.random() * (WORLD_H - 360);
            if (getBiome(cx, cy) === biome && !getCityAt(cx, cy, 180) && Math.hypot(cx - px, cy - py) > 420) {
              x = cx; y = cy; break;
            }
          }
          if (x === null) { x = 800; y = 800; }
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
      for (let i = 0; i < 12; i++) spawnNpc('jungle');
      for (let i = 0; i < 12; i++) spawnNpc('arctic');
      for (let i = 0; i < 12; i++) spawnNpc('desert');
      for (let i = 0; i < 6; i++)  spawnNpc('meadow');
      // 3 Giant Alpha Bosses
      spawnNpc('jungle', 'boss_jungle', 1420, 1410);
      spawnNpc('arctic', 'boss_arctic', 6100, 860);
      spawnNpc('desert', 'boss_desert', 2080, 4440);

      function renderMoveBar() {
        moveBar.innerHTML = moves.map(mv => {
          const unlocked = level >= mv.unlockLvl;
          const cd = moveCds[mv.id] || 0;
          return `
            <button type="button" data-mv="${mv.id}" ${unlocked ? '' : 'disabled'}
              class="act-btn h-8 px-2.5 rounded-lg text-[11px] font-black border flex items-center gap-1 ${unlocked ? 'cursor-pointer' : 'opacity-45 cursor-not-allowed bg-[var(--muted)] text-[var(--muted-foreground)] border-[var(--border)]'}"
              style="${unlocked ? `background:${cd > 0 ? '#334155' : mv.color}; border-color:rgba(255,255,255,0.28); color:${mv.color === '#facc15' || mv.color === '#4ade80' ? '#18181b' : '#ffffff'}` : ''}"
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

      function showBanner(text, dur = 3.2) { bannerText = text; bannerT = dur; }

      function takeDamage(amount, sourceName) {
        if (invuln > 0) return;
        invuln = 0.6;
        hp = Math.max(0, hp - amount);
        A.bonk(); shake = Math.max(shake, 0.24);
        wp.burst(px, py, '#ef4444', 15, 200, 0.35);
        wp.text(px, py - 30, `-${amount} HP (${sourceName})`, '#ef4444', 16);
        if (hp <= 0) {
          const hc = CITIES.find(c => c.id === homeCityId) || CITIES[0];
          px = hc.denX; py = hc.denY + 42; hp = Math.round(maxHp * 0.65); energy = maxEnergy; invuln = 2.0;
          A.warp();
          showBanner(`❤️ Knocked out! Woke up at ${hc.name} Den — hunt wild animals for 🍖 Meat to heal!`, 4.2);
        }
      }

      function gainXp(amount) {
        const mult = sp.id === 'hamster' ? 1.25 : 1;
        xp += Math.round(amount * mult);
        while (xp >= xpNeed) {
          xp -= xpNeed;
          level++;
          xpNeed = Math.round(xpNeed * 1.45);
          maxHp += 15; hp = Math.min(maxHp, hp + 25); energy = maxEnergy;
          A.levelup(); shake = Math.max(shake, 0.25);
          wp.ring(px, py, '#facc15', 145, 0.5);
          wp.burst(px, py, '#4ade80', 26, 260, 0.6);
          const newly = moves.find(m => m.unlockLvl === level);
          if (newly) {
            showBanner(`🎉 LEVEL ${level}! UNLOCKED ${sp.name.toUpperCase()} MOVE: ${newly.icon} ${newly.label.toUpperCase()} (${newly.key})!`, 4.8);
            wp.text(px, py - 44, `🔓 ${newly.icon} ${newly.label.toUpperCase()}!`, '#facc15', 22);
          } else {
            showBanner(`⭐ LEVEL ${level}! Max Health & Attack Power Up!`, 3.0);
          }
          renderMoveBar();
        }
      }

      function damageNpc(n, idx, dmg, kb = 165, stun = 0) {
        const total = Math.round(dmg * sp.stats.atk * (1 + (level - 1) * 0.12) * (surgeT > 0 ? 1.45 : 1));
        n.hp -= total; n.flash = 0.14;
        if (stun > 0) n.stunT = Math.max(n.stunT, stun);
        const a = Math.atan2(n.y - py, n.x - px);
        n.vx += Math.cos(a) * kb * (sp.id === 'bear' ? 1.4 : 1);
        n.vy += Math.sin(a) * kb * (sp.id === 'bear' ? 1.4 : 1);
        wp.burst(n.x, n.y, '#facc15', 10, 180, 0.35);
        wp.text(n.x, n.y - 26, `-${total}`, '#facc15', 15);
        if (n.hp <= 0) {
          kills++;
          if (n.cfg.boss) bossesSlain++;
          A.ko(); shake = Math.max(shake, n.cfg.boss ? 0.35 : 0.14);
          wp.burst(n.x, n.y, n.cfg.col, n.cfg.boss ? 36 : 18, 280, 0.6);
          wp.ring(n.x, n.y, '#facc15', n.cfg.boss ? 160 : 75, 0.45);
          wp.text(n.x, n.y - 34, `🍖 MEAT DROPPED · +${n.cfg.xp} XP!`, '#4ade80', n.cfg.boss ? 21 : 15);
          // Drop fresh Healing Meat! (Boss drops 3 giant meats!)
          const count = n.cfg.boss ? 3 : 1;
          for (let m = 0; m < count; m++) {
            meats.push({ x: n.x + (m - (count - 1) / 2) * 28, y: n.y, heal: n.cfg.boss ? 55 : 35 });
          }
          gainXp(n.cfg.xp);
          const deadBiome = n.cfg.biome, wasBoss = n.cfg.boss, deadSid = n.sid;
          npcs.splice(idx, 1);
          if (!wasBoss) spawnNpc(deadBiome);
          else {
            showBanner(`👑 ALPHA BOSS SLAIN: ${n.cfg.name}! Grab the 🍖 Meat & +${n.cfg.xp} XP!`, 4.6);
            setTimeout(() => spawnNpc(deadBiome, deadSid), 20000);
          }
          return true;
        }
        return false;
      }

      // Provoking a human by hitting them makes them chase & hit you!
      function checkHumanHit(rad) {
        humans.forEach(h => {
          if (Math.hypot(h.x - px, h.y - py) < rad) {
            h.angryT = 10.0;
            h.say = 'Hey!! Back off, critter!!';
            h.bubbleT = 3.0;
            wp.burst(h.x, h.y, '#f97316', 8, 140, 0.25);
          }
        });
      }

      function getAimAngle() {
        if (pointer.active) return Math.atan2((pointer.y + camY) - py, (pointer.x + camX) - px);
        return facing > 0 ? 0 : Math.PI;
      }

      function doJump() {
        if (pz <= 1) { vz = 380; A.hop(); wp.burst(px, py + 12, '#e2e8f0', 6, 90, 0.2); }
      }

      function triggerMove(id) {
        const mv = moves.find(m => m.id === id);
        if (!mv || level < mv.unlockLvl || moveCds[id] > 0) return;
        if (energy < mv.cost * 0.5) {
          wp.text(px, py - 28, 'LOW ENERGY! Grab berries or rest at Den!', '#f97316', 14);
          return;
        }
        const cdScale = sp.id === 'fox' ? 0.75 : 1;
        moveCds[id] = mv.cd * cdScale;
        energy = Math.max(0, energy - mv.cost);

        if (mv.kind === 'melee') {
          slashT = 0.22; slashAng = getAimAngle();
          facing = Math.cos(slashAng) >= 0 ? 1 : -1;
          A.sword();
          checkHumanHit(85);
          for (let i = npcs.length - 1; i >= 0; i--) {
            if (Math.hypot(npcs[i].x - px, npcs[i].y - py) < 88 + npcs[i].cfg.r) {
              damageNpc(npcs[i], i, mv.dmg, 200, 0.25);
            }
          }
        } else if (mv.kind === 'lunge') {
          const a = getAimAngle();
          const distSpd = sp.id === 'jaguar' ? 810 : 660;
          lungeT = 0.3; lungeVx = Math.cos(a) * distSpd; lungeVy = Math.sin(a) * distSpd;
          vz = 320; // True 3D airborne pounce arc!
          facing = Math.cos(a) >= 0 ? 1 : -1;
          A.dash(); shake = Math.max(shake, 0.16);
          wp.ring(px, py, mv.color, 75, 0.3);
          wp.text(px, py - 30, `${mv.icon} ${mv.label.toUpperCase()}!`, mv.color, 17);
        } else if (mv.kind === 'nova') {
          A.boom(); shake = Math.max(shake, 0.24);
          const rad = mv.rad || 215;
          wp.ring(px, py, mv.color, rad, 0.45);
          wp.text(px, py - 32, `${mv.icon} ${mv.label.toUpperCase()}!!`, mv.color, 19);
          checkHumanHit(rad * 0.7);
          for (let i = npcs.length - 1; i >= 0; i--) {
            if (Math.hypot(npcs[i].x - px, npcs[i].y - py) < rad) {
              damageNpc(npcs[i], i, mv.dmg, 420, 1.5);
            }
          }
        } else if (mv.kind === 'spin') {
          spinT = 0.65; invuln = Math.max(invuln, 0.7);
          A.whoosh(); shake = Math.max(shake, 0.18);
          wp.ring(px, py, mv.color, 120, 0.45);
          wp.text(px, py - 32, `${mv.icon} ${mv.label.toUpperCase()}!!`, mv.color, 19);
        } else if (mv.kind === 'surge') {
          surgeT = 6.0; invuln = Math.max(invuln, 1.2);
          A.star(); shake = Math.max(shake, 0.34);
          wp.ring(px, py, mv.color, 275, 0.55);
          wp.burst(px, py, '#facc15', 34, 320, 0.7);
          wp.text(px, py - 36, `${mv.icon} ${mv.label.toUpperCase()}!!`, '#facc15', 22);
          for (let i = npcs.length - 1; i >= 0; i--) {
            if (Math.hypot(npcs[i].x - px, npcs[i].y - py) < 280) {
              damageNpc(npcs[i], i, mv.dmg, 380, 1.2);
            }
          }
        }
      }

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
          if (e.code === 'Space') triggerMove('m1');
          else if (e.code === 'KeyQ' || e.code === 'Digit1') triggerMove('m2');
          else if (e.code === 'KeyE' || e.code === 'Digit2') triggerMove('m3');
          else if (e.code === 'KeyR' || e.code === 'Digit3') triggerMove('m4');
          else if (e.code === 'KeyF' || e.code === 'Digit4') triggerMove('m5');
          else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') doJump();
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
      document.getElementById('btn-ww-jump')?.addEventListener('pointerdown', e => { e.preventDefault(); doJump(); });
      document.getElementById('btn-ww-home')?.addEventListener('click', () => {
        const hc = CITIES.find(c => c.id === homeCityId) || CITIES[0];
        px = hc.denX; py = hc.denY + 42; energy = maxEnergy;
        A.warp(); wp.ring(px, py, '#4ade80', 95, 0.45);
        showBanner(`🏠 Returned to ${hc.name} Den! Energy refilled — hunt for 🍖 Meat to heal HP!`);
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
        ac.font = '900 15px -apple-system, sans-serif'; ac.textAlign = 'center';
        ac.fillStyle = 'rgba(0,0,0,0.72)';
        ac.fillText('🌴 JUNGLE', aw * 0.19, ah * 0.14);
        ac.fillText('❄️ ARCTIC', aw * 0.80, ah * 0.44);
        ac.fillText('🏜️ DESERT', aw * 0.48, ah * 0.86);
        ac.fillText('🌿 MEADOW', aw * 0.47, ah * 0.59);
        CITIES.forEach(c => {
          ac.fillStyle = '#38bdf8'; ac.strokeStyle = '#ffffff'; ac.lineWidth = 2;
          ac.fillRect(c.x * sx - 10, c.y * sy - 7, 20, 14); ac.strokeRect(c.x * sx - 10, c.y * sy - 7, 20, 14);
          ac.fillStyle = '#ffffff'; ac.font = '900 10px monospace';
          ac.fillText(`🏘️ ${c.name}`, c.x * sx, c.y * sy - 11);
        });
        LANDMARKS.forEach(lm => { ac.font = '15px sans-serif'; ac.fillText(lm.icon, lm.x * sx, lm.y * sy + 5); });
        npcs.filter(n => n.cfg.boss).forEach(b => {
          ac.fillStyle = '#ef4444'; ac.beginPath(); ac.arc(b.x * sx, b.y * sy, 7, 0, Math.PI * 2); ac.fill();
          ac.strokeStyle = '#facc15'; ac.lineWidth = 2; ac.stroke();
        });
        ac.fillStyle = '#ffffff'; ac.beginPath(); ac.arc(px * sx, py * sy, 7, 0, Math.PI * 2); ac.fill();
        ac.fillStyle = '#22c55e'; ac.beginPath(); ac.arc(px * sx, py * sy, 4.5, 0, Math.PI * 2); ac.fill();
        const st = document.getElementById('atlas-stats');
        if (st) st.textContent = `LV ${level} · Meat Eaten: ${meatEaten} · KOs: ${kills} · Bosses: ${bossesSlain}/3`;
      }

      function update(dt) {
        if (atlasOpen) return;
        for (const k of Object.keys(moveCds)) if (moveCds[k] > 0) moveCds[k] = Math.max(0, moveCds[k] - dt);
        if (invuln > 0) invuln -= dt;
        if (shake > 0) shake = Math.max(0, shake - dt);
        if (slashT > 0) slashT -= dt;
        if (surgeT > 0) surgeT -= dt;
        if (bannerT > 0) bannerT -= dt;

        // 3D Vertical Jump / Pounce Gravity!
        if (pz > 0 || vz !== 0) {
          vz -= 1150 * dt;
          pz += vz * dt;
          if (pz <= 0) { pz = 0; vz = 0; }
        }

        uiTick += dt;
        if (uiTick > 0.2) { uiTick = 0; renderMoveBar(); }

        const inCity = getCityAt(px, py, 0);
        energy = Math.min(maxEnergy, energy + (inCity ? 16 : 8) * dt);

        if (lungeT > 0) {
          lungeT -= dt;
          px += lungeVx * dt; py += lungeVy * dt;
          const mv2 = moves[1];
          for (let i = npcs.length - 1; i >= 0; i--) {
            if (Math.hypot(npcs[i].x - px, npcs[i].y - py) < 50 + npcs[i].cfg.r) {
              damageNpc(npcs[i], i, mv2.dmg, 310, 1.1);
              lungeT = 0; break;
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
            const waterMult = inWater ? ((sp.id === 'otter' || sp.id === 'croc' || sp.id === 'eagle') ? 1.35 : 0.72) : 1;
            const speed = 265 * sp.stats.speed * waterMult * (surgeT > 0 ? 1.28 : 1);
            px += (mx / ml) * speed * dt;
            py += (my / ml) * speed * dt;
            if (Math.abs(mx) > 0.08) facing = mx > 0 ? 1 : -1;
            runT += dt * 14;
          }
        }
        px = Math.max(60, Math.min(WORLD_W - 60, px));
        py = Math.max(60, Math.min(WORLD_H - 60, py));

        if (spinT > 0) {
          spinT -= dt;
          const mv4 = moves[3];
          for (let i = npcs.length - 1; i >= 0; i--) {
            if (Math.hypot(npcs[i].x - px, npcs[i].y - py) < 108 + npcs[i].cfg.r && npcs[i].flash <= 0) {
              damageNpc(npcs[i], i, mv4.dmg, 270, 0.45);
            }
          }
        }

        // Biome transition & Discovery banners
        const curBiome = getBiome(px, py);
        if (curBiome !== lastBiome) {
          lastBiome = curBiome;
          const bNames = { jungle: '🌴 ENTERED 3D LUSH JUNGLE', arctic: '❄️ ENTERED 3D FROZEN ARCTIC', desert: '🏜️ ENTERED 3D SCORCHING DESERT', meadow: '🌿 ENTERED HEARTLAND MEADOW' };
          showBanner(bNames[curBiome], 2.5);
        }
        CITIES.forEach(c => {
          if (getCityAt(px, py, 10) === c && !discovered.has(c.id)) {
            discovered.add(c.id);
            showBanner(`🏘️ DISCOVERED HUMAN CITY: ${c.name.toUpperCase()}! Watch out for City Guards! (+40 XP)`, 3.8);
            gainXp(40);
          }
          if (Math.hypot(px - c.denX, py - c.denY) < 42 && (homeCityId !== c.id || energy < maxEnergy - 10)) {
            homeCityId = c.id; energy = maxEnergy; A.perfect();
            wp.ring(c.denX, c.denY, '#4ade80', 80, 0.4);
            wp.text(c.denX, c.denY - 30, '🏠 HOME SET · ENERGY FULL!', '#4ade80', 15);
          }
        });
        LANDMARKS.forEach(lm => {
          if (!discovered.has(lm.id) && Math.hypot(px - lm.x, py - lm.y) < 140) {
            discovered.add(lm.id);
            showBanner(`${lm.icon} DISCOVERED 3D LANDMARK: ${lm.name.toUpperCase()}! (+55 XP)`, 3.8);
            gainXp(55);
          }
        });

        // Eat Dropped Meat (PRIMARY HEALTH BAR HEALER!)
        for (let i = meats.length - 1; i >= 0; i--) {
          const mt = meats[i];
          if (Math.hypot(mt.x - px, mt.y - py) < 38) {
            const healAmt = Math.round(mt.heal * (sp.id === 'otter' ? 1.3 : 1));
            hp = Math.min(maxHp, hp + healAmt);
            energy = Math.min(maxEnergy, energy + 25);
            meatEaten++; A.perfect();
            wp.burst(mt.x, mt.y, '#4ade80', 12, 140, 0.35);
            wp.text(mt.x, mt.y - 22, `🍖 +${healAmt} HEALTH!`, '#4ade80', 17);
            meats.splice(i, 1);
          }
        }

        // Collect Wild Berries/Fish (Energy & small XP — Meat is for big Health heals!)
        for (let i = berries.length - 1; i >= 0; i--) {
          const br = berries[i];
          if (Math.hypot(br.x - px, br.y - py) < 34) {
            energy = Math.min(maxEnergy, energy + 28);
            A.coin();
            wp.text(br.x, br.y - 18, `${br.icon} +ENERGY +8 XP`, '#38bdf8', 13);
            gainXp(8);
            berries.splice(i, 1);
          }
        }

        // Update City Humans (Guards & Provoked Citizens chase & hit your Health Bar!)
        for (const h of humans) {
          if (h.bubbleT > 0) h.bubbleT -= dt;
          if (h.angryT > 0) h.angryT -= dt;
          if (h.atkCd > 0) h.atkCd -= dt;
          const dP = Math.hypot(px - h.x, py - h.y);
          const isHostile = (h.guard && dP < 165) || h.angryT > 0;

          if (isHostile && dP < 240) {
            if (h.bubbleT <= 0 && !humans.some(o => o.bubbleT > 0)) {
              h.say = guardLines[Math.floor(Math.random() * guardLines.length)];
              h.bubbleT = 2.6;
            }
            // Chase player inside/near city & hit Health Bar!
            const spd = h.guard ? 128 : 112;
            h.x += ((px - h.x) / (dP || 1)) * spd * dt;
            h.y += ((py - h.y) / (dP || 1)) * spd * dt;
            if (dP < 34 && h.atkCd <= 0) {
              h.atkCd = 1.2;
              takeDamage(Math.round((h.guard ? 14 : 10) * diffMult), h.guard ? 'City Guard' : 'Angry Human');
            }
          } else {
            if (dP < 95 && h.bubbleT <= 0 && !humans.some(o => o.bubbleT > 0)) {
              h.say = citizenLines[Math.floor(Math.random() * citizenLines.length)];
              h.bubbleT = 3.0;
            }
            h.waitT -= dt;
            if (h.waitT <= 0) {
              h.waitT = 2.0 + Math.random() * 2.5;
              h.tx = h.city.x + (Math.random() - 0.5) * (h.city.w - 64);
              h.ty = h.city.y + (Math.random() - 0.5) * (h.city.h - 64);
            }
            const dh = Math.hypot(h.tx - h.x, h.ty - h.y);
            if (dh > 6) {
              h.x += ((h.tx - h.x) / dh) * 44 * dt;
              h.y += ((h.ty - h.y) / dh) * 44 * dt;
            }
          }
          // Keep humans near their own city
          h.x = Math.max(h.city.x - h.city.w * 0.75, Math.min(h.city.x + h.city.w * 0.75, h.x));
          h.y = Math.max(h.city.y - h.city.h * 0.75, Math.min(h.city.y + h.city.h * 0.75, h.y));
        }

        // Update Wild NPC Animals
        for (const n of npcs) {
          if (n.flash > 0) n.flash -= dt;
          if (n.stunT > 0) n.stunT -= dt;
          if (n.atkCd > 0) n.atkCd -= dt;
          n.vx *= Math.pow(0.02, dt); n.vy *= Math.pow(0.02, dt);

          const dP = Math.hypot(px - n.x, py - n.y);
          const aggroR = n.cfg.boss ? 380 : 265;
          let ax = 0, ay = 0;

          if (n.stunT <= 0) {
            if (n.cfg.hostile && !inCity && dP < aggroR) {
              ax = ((px - n.x) / (dP || 1)) * n.cfg.spd * diffMult;
              ay = ((py - n.y) / (dP || 1)) * n.cfg.spd * diffMult;
            } else if (!n.cfg.hostile && dP < 155) {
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
          if (!getCityAt(nx, ny, 28)) {
            n.x = Math.max(85, Math.min(WORLD_W - 85, nx));
            n.y = Math.max(85, Math.min(WORLD_H - 85, ny));
          } else {
            n.wx = -n.wx; n.wy = -n.wy;
          }
          if (Math.abs(ax) > 8) n.facing = ax > 0 ? 1 : -1;

          if (n.cfg.hostile && !inCity && dP < n.cfg.r + 22 && n.atkCd <= 0 && n.stunT <= 0) {
            n.atkCd = 1.15;
            takeDamage(Math.round(n.cfg.dmg * diffMult), n.cfg.name);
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

        // 1. 3D Shaded Biome Ground Tiles (with subtle sunlit depth bevels!)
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

        // 2. Winding 3D Recessed River (dark bank rim + shimmering turquoise water!)
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(15,23,42,0.45)'; ctx.lineWidth = 134;
        ctx.beginPath();
        for (let ry = 320; ry <= 4980; ry += 70) {
          const rx = 2220 + Math.sin(ry * 0.0019) * 340;
          if (ry === 320) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
        }
        ctx.stroke();
        ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 116; ctx.stroke();
        ctx.strokeStyle = 'rgba(186,230,253,0.48)'; ctx.lineWidth = 6; ctx.setLineDash([24, 28]); ctx.stroke(); ctx.setLineDash([]);

        // 3. Dirt Trails linking the 3 Tiny Cities
        ctx.strokeStyle = 'rgba(120,113,108,0.45)'; ctx.lineWidth = 34;
        ctx.beginPath();
        ctx.moveTo(CITIES[0].x, CITIES[0].y); ctx.lineTo(CITIES[1].x, CITIES[1].y);
        ctx.moveTo(CITIES[0].x, CITIES[0].y); ctx.lineTo(CITIES[2].x, CITIES[2].y);
        ctx.stroke();

        // 4. City Ground Plazas (underneath depth-sorted 3D buildings & humans!)
        CITIES.forEach(c => {
          if (c.x < camX - 280 || c.x > camX + W + 280 || c.y < camY - 240 || c.y > camY + H + 240) return;
          ctx.fillStyle = '#334155'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 5;
          G.roundRect(ctx, c.x - c.w / 2, c.y - c.h / 2 + 8, c.w, c.h, 22); ctx.fill();
          ctx.fillStyle = '#475569'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3.5;
          G.roundRect(ctx, c.x - c.w / 2, c.y - c.h / 2, c.w, c.h, 22); ctx.fill(); ctx.stroke();
          // 3D Pet Home Den
          ctx.fillStyle = homeCityId === c.id ? '#22c55e' : '#eab308'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
          G.roundRect(ctx, c.denX - 24, c.denY - 18, 48, 36, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#18181b'; ctx.beginPath(); ctx.arc(c.denX, c.denY + 12, 11, Math.PI, 0); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
          ctx.fillText(homeCityId === c.id ? '🏠 YOUR DEN' : '🏠 SET DEN', c.denX, c.denY - 24);
          ctx.fillStyle = 'rgba(9,11,18,0.86)'; G.roundRect(ctx, c.x - 90, c.y - c.h / 2 - 24, 180, 22, 7); ctx.fill();
          ctx.fillStyle = '#7dd3fc'; ctx.font = '900 11px monospace';
          ctx.fillText(`🏘️ ${c.name.toUpperCase()}`, c.x, c.y - c.h / 2 - 9);
        });

        // 5. Collectible Meats & Wild Berries on Ground
        for (const mt of meats) {
          if (mt.x < camX - 40 || mt.x > camX + W + 40 || mt.y < camY - 40 || mt.y > camY + H + 40) continue;
          const bob = Math.sin(t * 6 + mt.x) * 4;
          ctx.fillStyle = 'rgba(74,222,128,0.28)'; ctx.beginPath(); ctx.arc(mt.x, mt.y + 4, 18, 0, Math.PI * 2); ctx.fill();
          ctx.font = '22px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🍖', mt.x, mt.y + bob + 7);
        }
        for (const br of berries) {
          if (br.x < camX - 30 || br.x > camX + W + 30 || br.y < camY - 30 || br.y > camY + H + 30) continue;
          ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(br.icon, br.x, br.y + 6);
        }

        // 6. TRUE 3D Y-DEPTH SORTED RENDER QUEUE (Walk IN FRONT OF and BEHIND 3D Houses, Trees, Landmarks & Animals!)
        const queue = [];

        // 3D Houses in visible cities
        CITIES.forEach(c => {
          if (c.x < camX - 280 || c.x > camX + W + 280 || c.y < camY - 240 || c.y > camY + H + 240) return;
          [[-98, -54], [0, -64], [-100, 56]].forEach(([ox, oy]) => {
            queue.push({ sortY: c.y + oy + 18, draw: () => draw3DHouse(ctx, c.x + ox, c.y + oy, c) });
          });
        });

        // 3D Landmarks
        LANDMARKS.forEach(lm => {
          if (lm.x < camX - 180 || lm.x > camX + W + 180 || lm.y < camY - 180 || lm.y > camY + H + 180) return;
          queue.push({
            sortY: lm.y + 48,
            draw: () => {
              ctx.save(); ctx.translate(lm.x, lm.y); ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3.5;
              if (lm.id === 'pyramid') {
                // 3D Two-Face Golden Sand Pyramid!
                ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(0, -96); ctx.lineTo(-92, 56); ctx.lineTo(14, 68); ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.moveTo(0, -96); ctx.lineTo(14, 68); ctx.lineTo(94, 42); ctx.closePath(); ctx.fill(); ctx.stroke();
              } else if (lm.id === 'temple') {
                // 3D Stepped Mayan Jungle Temple!
                for (let step = 0; step < 3; step++) {
                  const sw = 150 - step * 34, sh = 32, sy = 36 - step * 28;
                  ctx.fillStyle = step === 2 ? '#16a34a' : '#475569';
                  G.roundRect(ctx, -sw / 2, sy - sh, sw, sh, 6); ctx.fill(); ctx.stroke();
                }
                ctx.fillStyle = '#facc15'; ctx.font = '900 12px monospace'; ctx.textAlign = 'center'; ctx.fillText('🏛️ TEMPLE', 0, -56);
              } else if (lm.id === 'icecave') {
                ctx.fillStyle = '#7dd3fc'; ctx.beginPath(); ctx.moveTo(0, -98); ctx.lineTo(-48, 36); ctx.lineTo(0, 48); ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.moveTo(0, -98); ctx.lineTo(0, 48); ctx.lineTo(52, 28); ctx.closePath(); ctx.fill(); ctx.stroke();
              } else {
                ctx.fillStyle = 'rgba(56,189,248,0.55)'; ctx.beginPath(); ctx.ellipse(0, 0, 74, 48, 0, 0, Math.PI * 2); ctx.fill();
              }
              ctx.restore();
            }
          });
        });

        // 3D Props
        for (const pr of props) {
          if (pr.x < camX - 80 || pr.x > camX + W + 80 || pr.y < camY - 80 || pr.y > camY + H + 80) continue;
          queue.push({ sortY: pr.y + 12, draw: () => draw3DProp(ctx, pr) });
        }

        // 3D City Humans
        for (const h of humans) {
          if (h.x < camX - 90 || h.x > camX + W + 90 || h.y < camY - 90 || h.y > camY + H + 90) continue;
          queue.push({ sortY: h.y + 16, draw: () => AN.drawHuman(ctx, h.x, h.y, h, t) });
        }

        // 3D Wild NPC Animals
        for (const n of npcs) {
          if (n.x < camX - 95 || n.x > camX + W + 95 || n.y < camY - 95 || n.y > camY + H + 95) continue;
          queue.push({
            sortY: n.y + 20,
            draw: () => {
              AN.drawAnimal(ctx, n.x, n.y, n.cfg.shape, {
                bodyCol: n.flash > 0 ? '#ffffff' : n.cfg.col,
                bellyCol: n.cfg.belly, earCol: n.cfg.col,
                scale: n.cfg.boss ? 1.55 : n.cfg.r / 22,
                facing: n.facing, runCycle: t * 11, angry: n.cfg.hostile, boss: n.cfg.boss,
                nameTag: n.cfg.boss ? n.cfg.name : null, tagCol: '#ef4444'
              });
              if (n.cfg.hostile && (n.hp < n.maxHp || n.cfg.boss)) {
                const bw = n.cfg.boss ? 72 : 42;
                ctx.fillStyle = 'rgba(0,0,0,0.72)'; ctx.fillRect(n.x - bw / 2, n.y - n.cfg.r - 18, bw, 6);
                ctx.fillStyle = n.cfg.boss ? '#facc15' : '#ef4444';
                ctx.fillRect(n.x - bw / 2, n.y - n.cfg.r - 18, bw * Math.max(0, n.hp / n.maxHp), 6);
              }
            }
          });
        }

        // Player 3D Animal + Slash/Spin FX
        queue.push({
          sortY: py + 20,
          draw: () => {
            if (slashT > 0) {
              ctx.save(); ctx.translate(px, py - pz); ctx.rotate(slashAng);
              ctx.strokeStyle = moves[0].color; ctx.lineWidth = 7; ctx.lineCap = 'round';
              for (const oy of [-12, 0, 12]) { ctx.beginPath(); ctx.arc(16, oy, 46, -0.75, 0.75); ctx.stroke(); }
              ctx.restore();
            }
            if (spinT > 0) {
              ctx.save(); ctx.translate(px, py - pz); ctx.rotate(t * 28);
              ctx.strokeStyle = moves[3].color; ctx.lineWidth = 6;
              ctx.beginPath(); ctx.arc(0, 0, 68, 0, Math.PI * 1.4); ctx.stroke();
              ctx.restore();
            }
            if (!(invuln > 0 && Math.floor(now / 70) % 2 === 0)) {
              AN.drawAnimal(ctx, px, py, sp.id, {
                tintIdx: pref.tintIdx, scale: 1.08, facing, runCycle: runT, z: pz,
                surge: surgeT > 0, nameTag: `${pref.name} · LV${level}`, tagCol: '#22c55e'
              });
            }
          }
        });

        queue.sort((a, b) => a.sortY - b.sortY);
        for (const item of queue) item.draw();

        wp.draw(ctx);
        ctx.restore();

        // ==================== 3D SURVIVAL HUD ====================
        ctx.save();
        ctx.fillStyle = 'rgba(9,12,22,0.88)';
        G.roundRect(ctx, 14, 12, 365, 76, 14); ctx.fill();
        ctx.strokeStyle = hp < maxHp * 0.35 ? '#ef4444' : 'rgba(255,255,255,0.18)'; ctx.lineWidth = hp < maxHp * 0.35 ? 2.5 : 1.5; ctx.stroke();

        const bNow = getBiome(px, py), cityNow = getCityAt(px, py, 0);
        const locLabel = cityNow ? `🏘️ ${cityNow.name.toUpperCase()}` : bNow === 'jungle' ? '🌴 3D JUNGLE' : bNow === 'arctic' ? '❄️ 3D ARCTIC' : bNow === 'desert' ? '🏜️ 3D DESERT' : '🌿 3D MEADOW';
        ctx.fillStyle = '#facc15'; ctx.font = '900 12px ui-monospace, monospace'; ctx.textAlign = 'left';
        ctx.fillText(`${sp.icon} ${pref.name} (LV ${level}) · ${locLabel}`, 26, 30);

        // Prominent Red HEALTH BAR
        ctx.fillStyle = 'rgba(255,255,255,0.14)'; G.roundRect(ctx, 26, 39, 170, 12, 5); ctx.fill();
        ctx.fillStyle = '#ef4444'; G.roundRect(ctx, 26, 39, 170 * Math.max(0, hp / maxHp), 12, 5); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '900 9px monospace'; ctx.fillText(`❤️ HEALTH ${Math.ceil(hp)}/${maxHp}`, 32, 48.5);

        // Energy Bar
        ctx.fillStyle = 'rgba(255,255,255,0.14)'; G.roundRect(ctx, 206, 39, 160, 12, 5); ctx.fill();
        ctx.fillStyle = '#38bdf8'; G.roundRect(ctx, 206, 39, 160 * Math.max(0, energy / maxEnergy), 12, 5); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillText(`⚡ EN ${Math.ceil(energy)} · 🍖${meatEaten}`, 212, 48.5);

        // XP Bar
        ctx.fillStyle = 'rgba(255,255,255,0.14)'; G.roundRect(ctx, 26, 58, 340, 10, 5); ctx.fill();
        ctx.fillStyle = '#22c55e'; G.roundRect(ctx, 26, 58, 340 * Math.min(1, xp / xpNeed), 10, 5); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillText(`XP ${xp}/${xpNeed} · KOs ${kills} · Bosses ${bossesSlain}/3`, 32, 66);

        if (bannerT > 0) {
          ctx.fillStyle = 'rgba(10,16,28,0.92)';
          G.roundRect(ctx, W / 2 - 265, 96, 530, 30, 10); ctx.fill();
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = '#fef08a'; ctx.font = '900 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(bannerText, W / 2, 115);
        }

        // Bottom-Right Clipped 7200x5400 World Minimap
        const mw = 160, mh = 120, mx = W - mw - 14, my = H - mh - 14;
        ctx.fillStyle = 'rgba(9,13,24,0.88)';
        G.roundRect(ctx, mx - 4, my - 18, mw + 8, mh + 22, 10); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#7dd3fc'; ctx.font = '900 9px monospace'; ctx.textAlign = 'left';
        ctx.fillText('3D WORLD MAP (M)', mx + 3, my - 6);

        ctx.save(); ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip();
        ctx.fillStyle = '#15803d'; ctx.fillRect(mx, my, mw * 0.5, mh * 0.62);
        ctx.fillStyle = '#cbd5e1'; ctx.fillRect(mx + mw * 0.5, my, mw * 0.5, mh * 0.62);
        ctx.fillStyle = '#d97706'; ctx.fillRect(mx, my + mh * 0.62, mw, mh * 0.38);
        ctx.fillStyle = '#4d7c0f'; ctx.beginPath(); ctx.arc(mx + (3400 / WORLD_W) * mw, my + (2740 / WORLD_H) * mh, 16, 0, Math.PI * 2); ctx.fill();
        CITIES.forEach(c => {
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(mx + (c.x / WORLD_W) * mw - 3.5, my + (c.y / WORLD_H) * mh - 2.5, 7, 5);
        });
        npcs.filter(n => n.cfg.boss).forEach(b => {
          ctx.fillStyle = '#ef4444';
          ctx.beginPath(); ctx.arc(mx + (b.x / WORLD_W) * mw, my + (b.y / WORLD_H) * mh, 4, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(mx + (px / WORLD_W) * mw, my + (py / WORLD_H) * mh, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(mx + (px / WORLD_W) * mw, my + (py / WORLD_H) * mh, 2.8, 0, Math.PI * 2); ctx.fill();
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
