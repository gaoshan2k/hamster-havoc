// 10× MASSIVE REAL-WORLD 3D SURVIVAL (2400m × 1800m · Three.js WebGL!)
// 40 Playable Articulated 3D Animals (15 Pouncers + 8 Sky Fliers + 10 Underwater Divers + 7 Land Titans · 200 Unique Moves!),
// 9 Ground Biomes (+ Giant Mushroom Forest & Bamboo Valley!) + Deep Coral Ocean (-20m) + Floating 3D Sky Kingdom,
// Full 3D Underwater Diving & Oxygen/Drowning System (Otter & Water Animals NEVER Drown!),
// Underwater Creatures + 5 Alpha Bosses, Multi-Touch Joystick/Dive/Fly Controls & 3D Meat Healing!
window.HH = window.HH || {};

window.HH.WILDWORLD = (() => {
  const A = window.HH.Audio;
  const AN = window.HH.ANIMALS;

  function mount({ container, registerCleanup, onExitToTitle }) {
    let localCleanups = [];
    function addCleanup(fn) {
      localCleanups.push(fn);
      registerCleanup(fn);
    }
    function runLocalCleanups() {
      while (localCleanups.length) {
        try { localCleanups.pop()(); } catch (_) {}
      }
    }

    const pref = {
      speciesId: 'jaguar',
      tintIdx: 0,
      name: 'Scout',
      diff: 'wild',
      filter: 'all'
    };

    // =========================================================================
    // 1. 40-ANIMAL 3D SURVIVAL PICKER (15 Pouncers + 8 Fliers + 10 Aquatics + 7 Titans!)
    // =========================================================================
    function renderPicker() {
      runLocalCleanups();
      A.setMusicMode('lobby');
      const curSp = AN.PLAYABLE.find(s => s.id === pref.speciesId) || AN.PLAYABLE[0];
      const allCount = AN.PLAYABLE.length;
      const pounceCount = AN.PLAYABLE.filter(s => s.canPounce).length;
      const birdCount = AN.PLAYABLE.filter(s => s.isBird).length;
      const waterCount = AN.PLAYABLE.filter(s => s.isAquatic).length;
      const titanCount = AN.PLAYABLE.filter(s => !s.canPounce && !s.isBird && !s.isAquatic).length;

      const filtered = AN.PLAYABLE.filter(sp => {
        if (pref.filter === 'pounce') return !!sp.canPounce;
        if (pref.filter === 'bird') return !!sp.isBird;
        if (pref.filter === 'water') return !!sp.isAquatic;
        if (pref.filter === 'titan') return !sp.canPounce && !sp.isBird && !sp.isAquatic;
        return true;
      });

      const filters = [
        { id: 'all', label: `🌍 All (${allCount})`, activeCls: 'bg-[#22c55e] text-[#052e16] border-[#4ade80]' },
        { id: 'pounce', label: `⚡ Pouncers (${pounceCount})`, activeCls: 'bg-amber-400 text-slate-950 border-amber-300' },
        { id: 'bird', label: `🪽 Fliers (${birdCount})`, activeCls: 'bg-sky-400 text-slate-950 border-sky-300' },
        { id: 'water', label: `🌊 Water (${waterCount})`, activeCls: 'bg-cyan-400 text-slate-950 border-cyan-300' },
        { id: 'titan', label: `🐘 Titans & More (${titanCount})`, activeCls: 'bg-emerald-400 text-slate-950 border-emerald-300' }
      ];

      container.innerHTML = `
        <div class="space-y-3">
          <div class="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-[#14532d]/85 via-[#0f766e]/80 to-[#0369a1]/85 border border-emerald-400/40 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-black uppercase tracking-widest text-sky-300">🌍 10× REAL 3D WORLD · 40 PLAYABLE ANIMALS · 200 UNIQUE MOVES · HIGH SKY KINGDOM</div>
              <h2 class="text-xl sm:text-2xl font-black tracking-tight text-white">Choose Any of ${allCount} Realistic 3D Animals</h2>
              <p class="text-xs font-semibold text-slate-200 mt-0.5">
                Pick from <strong class="text-amber-300">${pounceCount} ⚡ Pouncers</strong>, <strong class="text-sky-300">${birdCount} 🪽 Sky Fliers</strong> (including Sky Drake!), <strong class="text-cyan-300">${waterCount} 🌊 Water Shooters</strong> (Orca, Manta, Hippo, Penguin &amp; more), or <strong class="text-emerald-300">${titanCount} 🐘 Colossal Titans</strong>!
              </p>
            </div>
            <div class="flex items-center gap-2">
              <div class="flex items-center gap-1 bg-black/35 p-1 rounded-xl border border-white/15">
                <button type="button" data-wdiff="chill" class="h-7 px-2.5 rounded-lg text-xs font-black cursor-pointer ${pref.diff === 'chill' ? 'bg-[#38bdf8] text-[#082f49]' : 'text-white'}">Chill</button>
                <button type="button" data-wdiff="wild" class="h-7 px-2.5 rounded-lg text-xs font-black cursor-pointer ${pref.diff === 'wild' ? 'bg-[#f05228] text-white' : 'text-white'}">🔥 Wild</button>
              </div>
              <button id="btn-ww-back" type="button" class="act-btn h-9 px-3.5 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-xs font-extrabold cursor-pointer">
                ← All Modes
              </button>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              ${filters.map(f => `
                <button type="button" data-filter="${f.id}" class="act-btn h-8 px-3 rounded-xl text-[11px] font-black cursor-pointer border transition-all ${pref.filter === f.id ? f.activeCls + ' shadow' : 'bg-[var(--card)] border-[var(--border)] text-[var(--foreground)] hover:border-emerald-400/50'}">
                  ${f.label}
                </button>
              `).join('')}
            </div>
            <button id="btn-ww-rand" type="button" class="act-btn h-8 px-3 rounded-xl bg-purple-600/30 border border-purple-400/50 text-purple-200 text-[11px] font-black cursor-pointer hover:bg-purple-600/45">
              🎲 Random Animal
            </button>
          </div>

          <div class="max-h-[42vh] overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
            ${filtered.map(sp => {
              const sel = sp.id === pref.speciesId;
              const styleCls = sel
                ? 'bg-emerald-500/20 border-[#22c55e] shadow-lg ring-1 ring-[#22c55e]/60'
                : sp.isBird
                ? 'bg-sky-950/35 border-sky-400/35 hover:border-sky-300'
                : sp.isAquatic
                ? 'bg-cyan-950/40 border-cyan-400/40 hover:border-cyan-300'
                : sp.canPounce
                ? 'bg-amber-950/30 border-amber-400/35 hover:border-amber-300'
                : 'bg-[var(--card)] border-[var(--border)] hover:border-emerald-400/50';
              return `
                <button type="button" data-species="${sp.id}" class="act-btn text-left p-2 rounded-2xl border-2 cursor-pointer transition-all flex flex-col gap-1 ${styleCls}">
                  <div class="flex items-center gap-2">
                    <canvas data-sp-av="${sp.id}" class="w-10 h-10 rounded-xl shrink-0 border border-[var(--border)]"></canvas>
                    <div class="min-w-0">
                      <div class="text-xs font-black text-[var(--foreground)] truncate">${sp.icon} ${sp.name}</div>
                      ${sp.isBird
                        ? `<div class="text-[9px] font-black text-sky-300 truncate">🪽 FLY · HIGH SKY</div>`
                        : sp.isOceanOnly
                        ? `<div class="text-[9px] font-black text-cyan-300 truncate">🌊 OCEAN · 💦 SHOOT</div>`
                        : sp.isAquatic
                        ? `<div class="text-[9px] font-black text-teal-300 truncate">🫧 DIVE · 💦 SHOOT</div>`
                        : sp.canPounce
                        ? `<div class="text-[9px] font-black text-amber-300 truncate">⚡ POUNCE ${sp.pounceMax}m</div>`
                        : `<div class="text-[9px] font-extrabold text-emerald-400 truncate">${sp.title}</div>`}
                      <div class="text-[9px] font-mono font-bold text-[var(--muted-foreground)]">
                        ❤️${sp.stats.hp} ⚡${Math.round(sp.stats.speed * 100)}
                      </div>
                    </div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div class="p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-2.5">
              <div class="flex items-center justify-between gap-1">
                <span class="text-xs font-black uppercase tracking-wider text-[var(--muted-foreground)]">Customize ${curSp.name}</span>
                ${curSp.isBird ? `<span class="px-2 py-0.5 rounded-md bg-sky-500/20 border border-sky-400/50 text-sky-300 text-[10px] font-black">🪽 TRUE 3D FLIGHT</span>`
                  : curSp.isOceanOnly ? `<span class="px-2 py-0.5 rounded-md bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 text-[10px] font-black">🌊 OCEAN ONLY · 💦 WATER SHOT</span>`
                  : curSp.isAquatic ? `<span class="px-2 py-0.5 rounded-md bg-teal-500/20 border border-teal-400/50 text-teal-300 text-[10px] font-black">🫧 AMPHIBIOUS · 💦 WATER SHOT</span>`
                  : curSp.canPounce ? `<span class="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/50 text-amber-300 text-[10px] font-black">⚡ POUNCE UP TO ${curSp.pounceMax}m</span>` : ''}
              </div>
              <div class="flex items-center gap-2">
                <label class="text-xs font-extrabold text-[var(--muted-foreground)]">Name:</label>
                <input id="ww-name" type="text" maxlength="14" value="${pref.name}" class="flex-1 h-8 px-2.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-xs font-extrabold text-[var(--foreground)]" />
              </div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-xs font-extrabold text-[var(--muted-foreground)] mr-1">Coat:</span>
                ${AN.COAT_TINTS.map((t, idx) => `
                  <button type="button" data-tint="${idx}" class="h-6 px-2 rounded-lg text-[10px] font-black cursor-pointer border ${pref.tintIdx === idx ? 'bg-[var(--foreground)] text-[var(--background)] border-transparent' : 'bg-[var(--muted)] border-[var(--border)] text-[var(--foreground)]'}">
                    ${t.name}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="lg:col-span-2 p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col justify-between gap-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="text-xs font-black uppercase tracking-wider text-amber-400">${curSp.icon} ${curSp.name.toUpperCase()}'S UNIQUE 5 UNLOCKABLE MOVES</div>
                <span class="text-[11px] font-extrabold text-rose-400">🍖 Hunt wild &amp; ocean creatures for 3D Meat to heal!</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                ${curSp.moves.map(mv => `
                  <div class="p-2 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-center">
                    <div class="text-base">${mv.icon}</div>
                    <div class="text-[11px] font-black text-[var(--foreground)] truncate">${mv.label}</div>
                    <div class="text-[9px] font-mono font-bold text-emerald-400">LV ${mv.unlockLvl} · ${mv.key}</div>
                  </div>
                `).join('')}
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span class="text-[11px] font-bold text-[var(--muted-foreground)]">
                  📱 <strong class="text-white">Touch Stick</strong> + <strong class="text-white">WASD</strong> · ${curSp.canPounce ? '<strong class="text-amber-300">Hold P / 🐾 POUNCE</strong> Aim Distance · ' : ''}${curSp.isAquatic ? '<strong class="text-cyan-300">P / B / 💦 WATER</strong> Shoot Water Jet · ' : ''}<strong class="text-cyan-300">X / 🤿 DIVE</strong> · ${curSp.isBird ? '<strong class="text-sky-300">Shift / 🪽</strong> Fly to High ☁️ Sky Kingdom' : '<strong class="text-white">Shift / ⬆️</strong> Jump'}
                </span>
                <button id="btn-enter-world" type="button" class="act-btn h-11 px-7 rounded-xl bg-[#22c55e] text-[#052e16] text-sm sm:text-base font-black tracking-wide shadow-lg cursor-pointer">
                  ${curSp.isBird ? '🪽 FLY INTO 10× WORLD →' : curSp.isAquatic ? '🌊 DIVE INTO 10× WORLD →' : curSp.canPounce ? '🐾 POUNCE INTO 3D WORLD →' : '🌍 ENTER 10× 3D WORLD →'}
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
      container.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
        A.click(); pref.filter = b.getAttribute('data-filter'); renderPicker();
      }));
      document.getElementById('btn-ww-rand')?.addEventListener('click', () => {
        A.squeak();
        const pool = filtered.length ? filtered : AN.PLAYABLE;
        const pick = pool[Math.floor(Math.random() * pool.length)];
        pref.speciesId = pick.id;
        renderPicker();
      });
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
        A.unlock(); A.finish(); launchWorld3D();
      });
    }

    // =========================================================================
    // 2. LIVE 10× REAL-TIME THREE.JS 3D WORLD + CHARGE POUNCE + HIGH SKY + DIVING
    // =========================================================================
    function launchWorld3D() {
      runLocalCleanups();
      A.setMusicMode('board');

      const GEO = window.HH.WORLD3D_GEO;
      const M3 = window.HH.MODELS3D;
      const sp = AN.PLAYABLE.find(s => s.id === pref.speciesId) || AN.PLAYABLE[0];
      const tint = AN.COAT_TINTS[pref.tintIdx] || AN.COAT_TINTS[0];
      const playerName = pref.name || sp.name;
      const playerMoves = sp.moves;
      const isBird = !!sp.isBird;
      const isAquatic = !!sp.isAquatic;
      const isOceanOnly = !!sp.isOceanOnly;
      const canPounce = !!sp.canPounce;
      const pounceMaxDist = sp.pounceMax || 32;
      const isWildDiff = pref.diff === 'wild';

      container.innerHTML = `
        <div id="mg-shell" class="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0b1220] shadow-2xl">
          <!-- True WebGL 3D Viewport -->
          <div id="ww3d-viewport" class="relative w-full aspect-[16/9.6] max-h-[68vh] min-h-[340px] bg-[#0b1220] select-none overflow-hidden cursor-grab active:cursor-grabbing" style="touch-action:none;">
            <canvas id="ww-cv" class="w-full h-full block"></canvas>

            <!-- Underwater Turquoise Screen Tint -->
            <div id="ww-water-tint" class="pointer-events-none absolute inset-0 bg-cyan-600/0 transition-colors duration-200"></div>

            <!-- Red Damage Vignette Flash -->
            <div id="ww-dmg-flash" class="pointer-events-none absolute inset-0 bg-red-600/0 transition-colors duration-150"></div>

            <!-- Top-Left Real-Time Survival HUD (HP, Energy, Oxygen/Gills, Pounce Distance Meter, XP!) -->
            <div class="pointer-events-none absolute top-2.5 left-2.5 z-10 w-[250px] sm:w-[315px] rounded-2xl bg-slate-950/75 backdrop-blur-md border border-white/15 p-2.5 shadow-xl space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <div class="text-xs font-black text-amber-300 truncate">${sp.icon} ${playerName} <span id="hud-lvl" class="text-white">(LV 1)</span></div>
                <span id="hud-biome" class="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">🌿 MEADOW</span>
              </div>
              <div class="grid grid-cols-2 gap-1.5">
                <div class="h-4 rounded-full bg-slate-800/90 overflow-hidden relative border border-white/10">
                  <div id="hud-hp-bar" class="h-full bg-emerald-500 transition-all duration-150" style="width:100%"></div>
                  <span id="hud-hp-txt" class="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white drop-shadow">❤️ ${sp.stats.hp}/${sp.stats.hp}</span>
                </div>
                <div class="h-4 rounded-full bg-slate-800/90 overflow-hidden relative border border-white/10">
                  <div id="hud-en-bar" class="h-full bg-sky-400 transition-all duration-100" style="width:100%"></div>
                  <span id="hud-en-txt" class="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white drop-shadow">⚡ EN 100</span>
                </div>
              </div>
              <!-- Underwater Breath / Oxygen Bar -->
              <div id="hud-o2-wrap" class="hidden h-3.5 rounded-full bg-slate-800/90 overflow-hidden relative border border-cyan-400/40">
                <div id="hud-o2-bar" class="h-full bg-cyan-400 transition-all duration-100" style="width:100%"></div>
                <span id="hud-o2-txt" class="absolute inset-0 flex items-center justify-center text-[9px] font-black text-white drop-shadow">🫧 O2 100%</span>
              </div>
              <!-- Live Chargeable Pounce Distance Meter (Shown while holding P or 🐾 POUNCE!) -->
              <div id="hud-pounce-wrap" class="hidden h-4 rounded-full bg-slate-900/95 overflow-hidden relative border border-amber-400/80 shadow">
                <div id="hud-pounce-bar" class="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 transition-all duration-75" style="width:0%"></div>
                <span id="hud-pounce-txt" class="absolute inset-0 flex items-center justify-center text-[9px] font-black text-white drop-shadow">🐾 POUNCE: 6m</span>
              </div>
              <div class="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div id="hud-xp-bar" class="h-full bg-purple-400 transition-all duration-150" style="width:0%"></div>
              </div>
              <div id="hud-stats" class="flex items-center justify-between text-[10px] font-mono font-bold text-slate-300">
                <span>XP 0/55</span>
                <span class="text-rose-300">🍖 0</span>
                <span>KOs 0</span>
                <span class="text-amber-300">👑 0/5</span>
              </div>
            </div>

            <!-- Top-Right Time-of-Day, Touch Pad Toggle & Camera Orbit -->
            <div class="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
              <button id="btn-ww-touch-toggle" type="button" title="Show/Hide On-Screen Touch Controls" class="act-btn h-8 px-2.5 rounded-xl bg-emerald-500/25 backdrop-blur-md border border-emerald-400/50 text-[11px] font-black text-emerald-200 cursor-pointer shadow">
                🕹️ Touch: ON
              </button>
              <button id="btn-ww-time" type="button" class="act-btn h-8 px-2.5 rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/20 text-[11px] font-black text-amber-300 cursor-pointer shadow">
                ☀️ Day
              </button>
              <button id="btn-cam-l" type="button" title="Rotate Camera Left (Z)" class="act-btn h-8 w-8 rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/20 text-xs font-black text-white cursor-pointer shadow">⟲</button>
              <button id="btn-cam-r" type="button" title="Rotate Camera Right (C)" class="act-btn h-8 w-8 rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/20 text-xs font-black text-white cursor-pointer shadow">⟳</button>
            </div>

            <!-- Center Floating Event Banner -->
            <div id="ww-banner" class="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 z-10 px-3.5 py-1 rounded-xl bg-slate-950/85 border border-amber-400/70 text-amber-300 text-[11px] sm:text-xs font-black shadow-2xl text-center max-w-[42%] transition-opacity duration-300">
              ${canPounce ? `🐾 HOLD P or 🐾 POUNCE to aim your 3D leap arc (6m–${pounceMaxDist}m) — release to SLAM!` : isOceanOnly ? '🌊 OCEAN ANIMAL! Tap 💦 WATER (P/B) to blast foes — stay in water or you will suffocate on land!' : isAquatic ? '🫧 AMPHIBIOUS WATER ANIMAL! Tap 💦 WATER (P/B) to blast land animals — breathe in water AND on land!' : isBird ? '🪽 HIGH SKY KINGDOM! Hold 🪽 FLY UP (Shift) or tap ☁️ Sky Kingdom to soar at 120m+!' : '🌍 Explore Towering Forests, 4 Deep Lakes & Real Pawville City!'}
            </div>

            <!-- LEFT-SIDE MULTI-TOUCH VIRTUAL ANALOG JOYSTICK -->
            <div id="ww-touch-joy-wrap" class="absolute bottom-4 left-4 z-20 flex flex-col items-center gap-1 select-none" style="touch-action:none;">
              <div id="ww-touch-joy" class="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-slate-950/55 backdrop-blur-sm border-2 border-white/30 shadow-2xl flex items-center justify-center">
                <div class="w-10 h-10 rounded-full border border-white/15"></div>
                <div id="ww-joy-knob" class="absolute w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-sky-500 border-2 border-white shadow-xl flex items-center justify-center text-base font-black text-slate-950 pointer-events-none" style="transform:translate(0px,0px);">
                  ${sp.icon}
                </div>
              </div>
              <span class="text-[9px] font-black uppercase tracking-wider text-white/75 bg-black/45 px-2 py-0.5 rounded-full pointer-events-none">MOVE STICK</span>
            </div>

            <!-- RIGHT-SIDE MULTI-TOUCH POUNCE / WATER SHOT / FLIGHT / DIVE / JUMP / ATTACK PAD -->
            <div id="ww-touch-acts" class="absolute bottom-4 right-[168px] z-20 flex flex-col items-end gap-2 select-none" style="touch-action:none;">
              <div class="flex items-center gap-1.5">
                ${canPounce ? `
                  <button id="touch-pounce" type="button" title="Hold to charge Pounce distance (P), release to leap!" class="act-btn w-16 h-14 px-2 rounded-2xl bg-gradient-to-b from-amber-400 to-orange-500 active:from-amber-300 active:to-orange-400 border-2 border-white/80 text-slate-950 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">🐾</span>
                    <span class="text-[9px] font-black mt-0.5">POUNCE</span>
                  </button>
                ` : ''}
                ${isAquatic ? `
                  <button id="touch-water" type="button" title="Shoot high-pressure Water Jet at land animals (P or B)!" class="act-btn w-16 h-14 px-2 rounded-2xl bg-gradient-to-b from-cyan-300 to-sky-500 active:from-cyan-200 active:to-sky-400 border-2 border-white/85 text-slate-950 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">💦</span>
                    <span class="text-[9px] font-black mt-0.5">WATER</span>
                  </button>
                ` : ''}
                ${isBird ? `
                  <button id="touch-up" type="button" class="act-btn w-15 h-14 px-2 rounded-2xl bg-sky-500/80 active:bg-sky-400 border-2 border-white/60 text-white shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">🪽</span>
                    <span class="text-[9px] font-black mt-0.5">FLY UP</span>
                  </button>
                  <button id="touch-down" type="button" class="act-btn w-14 h-14 rounded-2xl bg-indigo-600/80 active:bg-indigo-500 border-2 border-white/50 text-white shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">⬇️</span>
                    <span class="text-[9px] font-black mt-0.5">DIVE</span>
                  </button>
                ` : `
                  <button id="touch-up" type="button" class="act-btn w-14 h-14 px-1.5 rounded-2xl ${isAquatic ? 'bg-cyan-500/85 text-slate-950' : 'bg-emerald-500/85 text-slate-950'} border-2 border-white/60 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">⬆️</span>
                    <span class="text-[9px] font-black mt-0.5">${isAquatic ? 'UP' : 'JUMP'}</span>
                  </button>
                  <button id="touch-down" type="button" class="act-btn w-14 h-14 rounded-2xl bg-blue-600/85 active:bg-blue-500 border-2 border-white/50 text-white shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">🤿</span>
                    <span class="text-[9px] font-black mt-0.5">DIVE</span>
                  </button>
                `}
                <button id="touch-atk" type="button" class="act-btn w-15 h-14 px-2 rounded-2xl bg-rose-500/85 active:bg-rose-400 border-2 border-white/60 text-white shadow-xl flex flex-col items-center justify-center cursor-pointer">
                  <span class="text-lg leading-none">${playerMoves[0].icon}</span>
                  <span class="text-[9px] font-black mt-0.5">ATTACK</span>
                </button>
              </div>
            </div>

            <!-- Bottom-Right Live 10× Satellite Mini-Radar -->
            <div class="absolute bottom-2.5 right-2.5 z-10 rounded-xl overflow-hidden border-2 border-white/25 bg-slate-950/85 shadow-2xl cursor-pointer" id="ww-radar-box" title="Click or press M for Full 10× Satellite Map">
              <div class="px-2 py-0.5 bg-slate-900/95 text-[9px] font-black tracking-wider text-sky-300 flex items-center justify-between">
                <span>10× WORLD MAP</span><span>(M)</span>
              </div>
              <canvas id="ww-radar" width="148" height="110" class="block"></canvas>
            </div>

            <!-- Full 10× World Satellite Atlas Modal (M) -->
            <div id="ww-atlas" class="hidden absolute inset-0 z-30 bg-black/82 backdrop-blur-sm flex items-center justify-center p-3">
              <div class="w-full max-w-[650px] rounded-2xl bg-[var(--card)] border-2 border-[#38bdf8] p-3.5 shadow-2xl space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <div class="text-[10px] font-black uppercase tracking-widest text-[#38bdf8]">2400m × 1800m · 9 BIOMES + 4 DEEP LAKES + REAL CITY + HIGH SKY KINGDOM</div>
                    <h3 class="text-base sm:text-lg font-black">🗺️ 3D Wild World Satellite Atlas</h3>
                  </div>
                  <button id="btn-atlas-close" type="button" class="act-btn h-8 px-3 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-xs font-black cursor-pointer">✕ Close (M)</button>
                </div>
                <canvas id="ww-atlas-cv" width="600" height="450" class="w-full h-auto rounded-xl border border-[var(--border)]"></canvas>
                <div class="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-bold text-[var(--muted-foreground)]">
                  <span>🏙️ Pawville City · 💧 4 Lakes &amp; Rivers · 🌴 Jungle · 🍄 Mushroom · ❄️ Arctic · 🌸 Sakura · 🌋 Volcano · 🎋 Bamboo · 🌊 Ocean</span>
                  <span id="atlas-stats" class="text-amber-400 font-black"></span>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Action Bar & Species Unique 5-Move Hotbar -->
          <div class="px-3 py-2 bg-[#0d1220] border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5 flex-wrap">
              <button id="btn-ww-map" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-[#38bdf8]/20 border border-[#38bdf8]/50 text-[#7dd3fc] text-[11px] font-black cursor-pointer">🗺️ Map (M)</button>
              <button id="btn-ww-city" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-200 text-[11px] font-black cursor-pointer">🏙️ City</button>
              ${isBird ? `<button id="btn-ww-sky" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-sky-500/25 border border-sky-400/60 text-sky-200 text-[11px] font-black cursor-pointer">☁️ Sky Kingdom</button>` : ''}
              <button id="btn-ww-ocean" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-cyan-500/25 border border-cyan-400/60 text-cyan-200 text-[11px] font-black cursor-pointer">🌊 Ocean</button>
              <button id="btn-ww-home" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[11px] font-black cursor-pointer">🏠 Den</button>
              <button id="btn-ww-swap" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-[11px] font-extrabold cursor-pointer">🐾 Animals (${AN.PLAYABLE.length})</button>
              <button id="btn-ww-exit" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-[11px] font-extrabold cursor-pointer">Modes</button>
            </div>
            <div id="ww-moves" class="flex items-center gap-1.5 flex-wrap"></div>
          </div>
        </div>
      `;

      const vpEl = document.getElementById('ww3d-viewport');
      const canvas = document.getElementById('ww-cv');
      const radarCv = document.getElementById('ww-radar');
      const radarCtx = radarCv.getContext('2d');
      const atlasEl = document.getElementById('ww-atlas');
      const atlasCv = document.getElementById('ww-atlas-cv');
      const atlasCtx = atlasCv.getContext('2d');
      const moveBar = document.getElementById('ww-moves');
      const bannerEl = document.getElementById('ww-banner');
      const dmgFlashEl = document.getElementById('ww-dmg-flash');
      const waterTintEl = document.getElementById('ww-water-tint');

      // --- INITIALIZE THREE.JS RENDERER, SCENE, LIGHTING & FOG ---
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;

      const scene = new THREE.Scene();
      const fog = new THREE.FogExp2('#9ecdf2', 0.0023);
      scene.fog = fog;

      const camera = new THREE.PerspectiveCamera(58, 16 / 9.6, 0.4, 1280);

      const hemiLight = new THREE.HemisphereLight('#93c5fd', '#4b5e3c', 0.72);
      scene.add(hemiLight);

      const sunLight = new THREE.DirectionalLight('#fff7e0', 1.35);
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.width = 1024;
      sunLight.shadow.mapSize.height = 1024;
      sunLight.shadow.camera.near = 5;
      sunLight.shadow.camera.far = 260;
      const shSpan = 72;
      sunLight.shadow.camera.left = -shSpan;
      sunLight.shadow.camera.right = shSpan;
      sunLight.shadow.camera.top = shSpan;
      sunLight.shadow.camera.bottom = -shSpan;
      sunLight.shadow.bias = -0.0005;
      scene.add(sunLight);
      scene.add(sunLight.target);

      function resizeRenderer() {
        const w = Math.max(320, vpEl.clientWidth || 960);
        const h = Math.max(240, vpEl.clientHeight || 540);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      resizeRenderer();
      window.addEventListener('resize', resizeRenderer);
      addCleanup(() => window.removeEventListener('resize', resizeRenderer));

      // Build 10× World (2400×1800, Towering Forests, 4 Deep Lakes, Real Pawville City, High 11-Island Sky Kingdom!)
      const world = GEO.buildWorld(scene);

      // Ambient 3D Particles (Snowflakes, Sakura Petals, Mushroom Spores, Volcanic Embers, Underwater Bubbles!)
      const ambCount = 240;
      const ambPos = new Float32Array(ambCount * 3);
      for (let i = 0; i < ambCount; i++) {
        ambPos[i * 3] = (Math.random() - 0.5) * 80;
        ambPos[i * 3 + 1] = (Math.random() - 0.3) * 26;
        ambPos[i * 3 + 2] = (Math.random() - 0.5) * 80;
      }
      const ambGeo = new THREE.BufferGeometry();
      ambGeo.setAttribute('position', new THREE.BufferAttribute(ambPos, 3));
      const ambMat = new THREE.PointsMaterial({ color: '#ffffff', size: 0.24, transparent: true, opacity: 0.58 });
      const ambPoints = new THREE.Points(ambGeo, ambMat);
      scene.add(ambPoints);

      // --- PLAYER 3D RIG & STATE ---
      // Pure sea animals spawn right inside the Pawville Dive Lagoon; land/pounce/birds spawn on the scenic lush meadow ridge overlooking Pawville City skyline!
      const spawnInWater = isOceanOnly;
      const startX = spawnInWater ? GEO.OCEAN_SITES.lagoon.x : (GEO.DEN_POS.x - 10);
      const startZ = spawnInWater ? GEO.OCEAN_SITES.lagoon.z : (GEO.DEN_POS.z - 8);
      const startY = spawnInWater ? -5.0 : (GEO.getHeight(startX, startZ) + (isBird ? 1.2 : 0));
      const startYaw = spawnInWater ? Math.PI * 0.85 : Math.atan2(GEO.CITIES[0].x - startX, GEO.CITIES[0].z - startZ);

      const scaleMap = {
        elephant: 1.54, orca: 1.52, rhino: 1.40, hippo: 1.38, dragon: 1.36,
        bear: 1.32, shark: 1.32, giraffe: 1.30, gorilla: 1.30, panda: 1.26, tiger: 1.26,
        lion: 1.20, mantaray: 1.22, zebra: 1.18, kangaroo: 1.16, snowleopard: 1.16, cheetah: 1.14,
        hamster: 0.92, rabbit: 0.94, penguin: 0.96
      };
      const playerRig = M3.createAnimalRig(sp.id, {
        bodyCol: (tint && tint.body) || sp.baseCoat,
        bellyCol: (tint && tint.belly) || sp.belly,
        earCol: sp.earCol,
        scale: scaleMap[sp.id] || 1.08
      });
      scene.add(playerRig.root);

      const surgeAura = new THREE.Mesh(
        new THREE.RingGeometry(1.4, 1.85, 24),
        new THREE.MeshBasicMaterial({ color: '#facc15', side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
      );
      surgeAura.rotation.x = -Math.PI / 2;
      surgeAura.position.y = 0.12;
      surgeAura.visible = false;
      playerRig.root.add(surgeAura);

      // --- LIVE 3D CHARGEABLE POUNCE TRAJECTORY ARC & GLOWING TARGET LANDING RING! ---
      const pounceGuideGroup = new THREE.Group();
      pounceGuideGroup.visible = false;
      const pounceDots = [];
      const pDotGeo = new THREE.SphereGeometry(0.32, 8, 8);
      const pDotMat = new THREE.MeshBasicMaterial({ color: '#fbbf24', transparent: true, opacity: 0.92 });
      for (let i = 0; i < 12; i++) {
        const dot = new THREE.Mesh(pDotGeo, pDotMat);
        pounceGuideGroup.add(dot);
        pounceDots.push(dot);
      }
      const pounceRing = new THREE.Mesh(
        new THREE.RingGeometry(1.45, 2.25, 28),
        new THREE.MeshBasicMaterial({ color: '#f97316', side: THREE.DoubleSide, transparent: true, opacity: 0.92 })
      );
      pounceRing.rotation.x = -Math.PI / 2;
      pounceGuideGroup.add(pounceRing);
      const pounceDisc = new THREE.Mesh(
        new THREE.CircleGeometry(1.45, 24),
        new THREE.MeshBasicMaterial({ color: '#facc15', side: THREE.DoubleSide, transparent: true, opacity: 0.34 })
      );
      pounceDisc.rotation.x = -Math.PI / 2;
      pounceGuideGroup.add(pounceDisc);
      scene.add(pounceGuideGroup);

      const player = {
        x: startX,
        y: startY,
        z: startZ,
        vy: 0,
        zHeight: isBird ? 1.2 : 0,
        yaw: startYaw,
        speed: 0,
        hp: sp.stats.hp,
        maxHp: sp.stats.hp,
        energy: 100,
        maxEnergy: 100,
        oxygen: 100,
        drownTick: 0,
        xp: 0,
        nextXp: 55,
        lvl: 1,
        kos: 0,
        meatEaten: 0,
        bossesDefeated: new Set(),
        invuln: 0,
        lungeTimer: 0,
        lungeVx: 0,
        lungeVz: 0,
        spinTimer: 0,
        surgeTimer: 0,
        atkAnim: 0,
        pounceCharging: false,
        pounceCharge: 0,
        pounceCd: 0,
        pounceFlight: null,
        waterCd: 0,
        wasInWater: spawnInWater,
        swimRippleT: 0,
        inSkyBannerShown: false,
        inOceanBannerShown: false,
        cds: { m1: 0, m2: 0, m3: 0, m4: 0, m5: 0 }
      };

      let camYaw = player.yaw;
      let camPitch = spawnInWater ? 0.18 : 0.28;
      let camDist = 15.0;
      let camTarget = new THREE.Vector3(player.x, player.y + 1.8, player.z);
      let dayPhase = 0;
      const timeLabels = ['☀️ Day', '🌇 Sunset', '🌙 Night'];

      let bannerTimer = 4.8;
      function showBanner(msg, dur = 3.2) {
        bannerEl.textContent = msg;
        bannerEl.style.opacity = '1';
        bannerTimer = dur;
      }

      // --- 3D VISUAL EFFECTS ---
      const vfxList = [];
      function spawnRingVfx(x, y, z, color, startR, endR, dur = 0.45) {
        const mesh = new THREE.Mesh(
          new THREE.RingGeometry(0.65, 1.0, 28),
          new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
        );
        mesh.rotation.x = -Math.PI / 2;
        mesh.position.set(x, y + 0.25, z);
        scene.add(mesh);
        vfxList.push({ mesh, t: 0, dur, startR, endR, kind: 'ring' });
      }

      function spawnBurstVfx(x, y, z, color, count = 10) {
        const geo = new THREE.SphereGeometry(0.22, 6, 6);
        const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 });
        for (let i = 0; i < count; i++) {
          const m = new THREE.Mesh(geo, mat.clone());
          m.position.set(x, y + 0.8, z);
          const a = Math.random() * Math.PI * 2;
          const spV = 3 + Math.random() * 8;
          scene.add(m);
          vfxList.push({
            mesh: m, t: 0, dur: 0.45 + Math.random() * 0.25, kind: 'spark',
            vx: Math.cos(a) * spV, vy: 3 + Math.random() * 5, vz: Math.sin(a) * spV
          });
        }
      }

      // --- 3D MEAT PICKUPS (Land, Sky Islands & Floating Underwater!) ---
      const meats = [];
      function spawnMeat(x, y, z, healAmt) {
        const mesh = M3.createMeatMesh();
        mesh.position.set(x, y, z);
        scene.add(mesh);
        meats.push({ x, y, z, heal: healAmt, life: 55, mesh });
      }

      // --- BALANCED WILDLIFE ACROSS ALL 9 GROUND BIOMES + 4 LAKES + CORAL OCEAN + HIGH SKY KINGDOM + 5 ALPHA BOSSES ---
      const wilds = [];
      const biomePools = {
        meadow:   ['bunny', 'bunny', 'raccoon'],
        jungle:   ['croc', 'viper', 'boar'],
        arctic:   ['icewolf', 'grizzly', 'penguin'],
        desert:   ['scorpion', 'coyote', 'komodo'],
        sakura:   ['sakura_fox', 'sakura_stag'],
        volcano:  ['lava_drake', 'ember_lion'],
        swamp:    ['swamp_gator', 'viper'],
        mushroom: ['spore_boar', 'glow_fox'],
        bamboo:   ['bamboo_panda', 'bamboo_tiger']
      };

      function spawnWild(specKey, x, z, isBoss = false, customY = null) {
        const spec = AN.WILD_SPECIES[specKey];
        if (!spec) return;
        const y = customY !== null ? customY : Math.max(GEO.WATER_Y, GEO.getHeight(x, z));
        const rig = M3.createAnimalRig(spec.shape, {
          bodyCol: spec.col,
          bellyCol: spec.belly,
          earCol: spec.col,
          scale: isBoss ? 2.25 : (spec.r / 20),
          boss: isBoss,
          angry: spec.hostile
        });
        rig.root.position.set(x, y, z);
        scene.add(rig.root);

        const bar = M3.createHealthBarSprite(spec.name, isBoss);
        bar.sprite.position.set(0, isBoss ? 5.0 : 2.6, 0);
        bar.sprite.visible = isBoss;
        rig.root.add(bar.sprite);

        const maxHp = Math.round(spec.hp * (isWildDiff ? 1.0 : 0.78));
        wilds.push({
          key: specKey, spec, isBoss, flying: !!spec.flying, aquatic: !!spec.aquatic, rig, bar,
          x, y, z, homeX: x, homeY: y, homeZ: z,
          yaw: Math.random() * Math.PI * 2,
          hp: maxHp, maxHp,
          dmg: Math.round(spec.dmg * (isWildDiff ? 1.0 : 0.72)),
          spd: (spec.spd / 15) * (isWildDiff ? 1.0 : 0.88),
          hitCd: 0, stun: 0, atkAnim: 0,
          wanderA: Math.random() * Math.PI * 2,
          wanderT: 1 + Math.random() * 3,
          alive: true, respawnT: 0
        });
      }

      // 5 Alpha Bosses (Jungle, Arctic, Desert, Elevated Sky Kingdom, Underwater Atlantis!)
      spawnWild('boss_jungle', GEO.LANDMARKS[0].x + 28, GEO.LANDMARKS[0].z + 26, true);
      spawnWild('boss_arctic', GEO.LANDMARKS[1].x + 24, GEO.LANDMARKS[1].z - 20, true);
      spawnWild('boss_desert', GEO.LANDMARKS[2].x + 30, GEO.LANDMARKS[2].z - 24, true);
      spawnWild('boss_sky',    GEO.SKY_ISLANDS[0].x, GEO.SKY_ISLANDS[0].z - 34, true, GEO.SKY_ISLANDS[0].y + 14);
      spawnWild('boss_ocean',  GEO.OCEAN_SITES.atlantis.x + 14, GEO.OCEAN_SITES.atlantis.z + 10, true, -11.5);

      // 10 Soaring Sky Kingdom Birds patrolling all 10 floating satellite islands!
      GEO.SKY_ISLANDS.slice(1).forEach((isl, idx) => {
        spawnWild(idx % 2 === 0 ? 'sky_hawk' : 'sky_owl', isl.x, isl.z, false, isl.y + 6.5);
      });

      // 30 Underwater 3D Creatures (Swimming in Deep Coral Ocean, Atlantis, Shipwreck, Pawville Dive Lagoon & 4 Scenic Lakes!)
      const oceanPool = ['reef_fish', 'reef_fish', 'jellyfish', 'manta', 'wild_shark', 'sea_octopus'];
      for (let i = 0; i < 30; i++) {
        let ox, oz;
        if (i < 6) {
          // Right inside Pawville Dive Lagoon & nearby River!
          oz = -70 + Math.random() * 140;
          ox = GEO.riverX(oz) + (Math.random() - 0.5) * 24;
        } else if (i < 14) {
          // Swimming inside Crystal Emerald Lake, Frozen Glacial Lake & Bamboo Koi Lake!
          const lk = GEO.LAKES[i % 3];
          const a = Math.random() * Math.PI * 2, rad = Math.random() * lk.r * 0.65;
          ox = lk.x + Math.cos(a) * rad;
          oz = lk.z + Math.sin(a) * rad;
        } else if (i < 22) {
          // Around Underwater Atlantis & Sunken Shipwreck!
          const site = i % 2 === 0 ? GEO.OCEAN_SITES.atlantis : GEO.OCEAN_SITES.shipwreck;
          ox = site.x + (Math.random() - 0.5) * 90;
          oz = site.z + (Math.random() - 0.5) * 90;
        } else {
          // Across the vast Southern Deep Coral Ocean!
          ox = (Math.random() - 0.5) * 1900;
          oz = 560 + Math.random() * 290;
        }
        const floorY = GEO.getHeight(ox, oz);
        const swimY = Math.min(GEO.WATER_Y - 2.2, floorY + 2.5 + Math.random() * Math.max(2, (GEO.WATER_Y - floorY) - 5));
        spawnWild(oceanPool[i % oceanPool.length], ox, oz, false, swimY);
      }

      // 60 Well-Spaced Land NPCs across all 9 Ground Biomes
      for (let i = 0; i < 60; i++) {
        let wx = 0, wz = 0, ok = false;
        for (let tries = 0; tries < 25; tries++) {
          wx = (Math.random() - 0.5) * (GEO.HALF_W * 2 - 140);
          wz = (Math.random() - 0.5) * (GEO.HALF_D * 2 - 140);
          if (GEO.isWaterAt(wx, wz)) continue;
          if (Math.hypot(wx - startX, wz - startZ) < 28) continue;
          let inCity = false;
          for (const c of GEO.CITIES) { if (Math.abs(wx - c.x) < c.rx + 12 && Math.abs(wz - c.z) < c.rz + 12) inCity = true; }
          if (!inCity) { ok = true; break; }
        }
        if (!ok) continue;
        const b = GEO.getBiome(wx, wz);
        const pool = biomePools[b] || biomePools.meadow;
        spawnWild(pool[i % pool.length], wx, wz, false);
      }

      // 2 nearby Meadow prey near Den for quick Pounce & Meat testing!
      spawnWild('raccoon', GEO.DEN_POS.x + 12, GEO.DEN_POS.z + 10, false);
      spawnWild('bunny', GEO.DEN_POS.x - 24, GEO.DEN_POS.z + 14, false);

      // --- 3D CITY HUMANS (Bustling Citizens & Guards across Real Pawville City, Frostport & Oasis!) ---
      const humans = [];
      const shirtCols = ['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#ea580c', '#0891b2'];
      GEO.CITIES.forEach((c, ci) => {
        const count = c.id === 'pawville' ? 14 : 6;
        for (let i = 0; i < count; i++) {
          const isGuard = c.id === 'pawville' ? i >= 10 : i >= 4;
          const hx = c.x + (Math.random() - 0.5) * (c.rx * 1.3);
          const hz = c.z + (Math.random() - 0.5) * (c.rz * 1.3);
          const hy = GEO.getHeight(hx, hz);
          const rig = M3.createHumanRig(isGuard, shirtCols[(ci * 3 + i) % shirtCols.length]);
          rig.root.position.set(hx, hy, hz);
          scene.add(rig.root);
          const bar = M3.createHealthBarSprite(isGuard ? '🛡️ City Guard' : '🧑 Citizen', false);
          bar.sprite.position.set(0, 2.9, 0); bar.sprite.visible = false; rig.root.add(bar.sprite);
          humans.push({
            city: c, isGuard, rig, bar,
            x: hx, y: hy, z: hz, yaw: Math.random() * Math.PI * 2,
            tx: c.x + (Math.random() - 0.5) * 30, tz: c.z + (Math.random() - 0.5) * 30, waitT: 1 + Math.random() * 2,
            angryTimer: 0, hitCd: 0, atkAnim: 0, stun: 0,
            hp: isGuard ? 90 : 50, maxHp: isGuard ? 90 : 50
          });
        }
      });

      // =====================================================================
      // MULTI-TOUCH JOYSTICK, POUNCE / DIVE / SWIM / FLY / ATTACK & KEYBOARD!
      // =====================================================================
      const keys = {};
      const touchState = {
        joyPtrId: null, joyX: 0, joyY: 0,
        holdUp: false, holdDown: false, holdPounce: false,
        camPtrId: null, lastCamX: 0, lastCamY: 0,
        visible: true
      };

      const joyWrap = document.getElementById('ww-touch-joy-wrap');
      const joyEl = document.getElementById('ww-touch-joy');
      const joyKnob = document.getElementById('ww-joy-knob');
      const touchActs = document.getElementById('ww-touch-acts');
      const touchToggleBtn = document.getElementById('btn-ww-touch-toggle');

      function updateJoyFromPointer(e) {
        const rect = joyEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
        const maxR = rect.width * 0.36;
        let dx = e.clientX - cx, dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
        joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
        touchState.joyX = dx / maxR;
        touchState.joyY = -dy / maxR;
      }

      joyEl.addEventListener('pointerdown', e => {
        e.stopPropagation(); e.preventDefault(); A.unlock();
        touchState.joyPtrId = e.pointerId;
        joyEl.setPointerCapture?.(e.pointerId);
        updateJoyFromPointer(e);
      });
      joyEl.addEventListener('pointermove', e => {
        if (e.pointerId !== touchState.joyPtrId) return;
        e.stopPropagation(); updateJoyFromPointer(e);
      });
      const resetJoy = e => {
        if (touchState.joyPtrId !== null && e.pointerId !== undefined && e.pointerId !== touchState.joyPtrId) return;
        touchState.joyPtrId = null; touchState.joyX = 0; touchState.joyY = 0;
        joyKnob.style.transform = 'translate(0px, 0px)';
      };
      joyEl.addEventListener('pointerup', resetJoy);
      joyEl.addEventListener('pointercancel', resetJoy);

      function wireHoldBtn(id, onSet, onTap = null) {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('pointerdown', e => {
          e.stopPropagation(); e.preventDefault(); A.unlock();
          onSet(true);
          if (onTap) onTap();
        });
        const stop = e => { e.stopPropagation(); onSet(false); };
        el.addEventListener('pointerup', stop);
        el.addEventListener('pointerleave', stop);
        el.addEventListener('pointercancel', stop);
      }
      wireHoldBtn('touch-up', v => { touchState.holdUp = v; }, () => { if (!isBird && player.y >= GEO.WATER_Y - 0.2) doJump(); });
      wireHoldBtn('touch-down', v => { touchState.holdDown = v; });
      wireHoldBtn('touch-pounce', v => {
        touchState.holdPounce = v;
        if (v) startPounceCharge();
        else releasePounce();
      });
      document.getElementById('touch-water')?.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); A.unlock(); shootWater(); });
      document.getElementById('touch-atk')?.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); A.unlock(); triggerMove('m1'); });

      touchToggleBtn?.addEventListener('click', () => {
        A.click();
        touchState.visible = !touchState.visible;
        joyWrap.classList.toggle('hidden', !touchState.visible);
        touchActs.classList.toggle('hidden', !touchState.visible);
        touchToggleBtn.textContent = touchState.visible ? '🕹️ Touch: ON' : '🕹️ Touch: OFF';
      });

      canvas.addEventListener('pointerdown', e => {
        A.unlock();
        if (e.pointerId === touchState.joyPtrId) return;
        touchState.camPtrId = e.pointerId;
        touchState.lastCamX = e.clientX; touchState.lastCamY = e.clientY;
      });
      const onPM = e => {
        if (e.pointerId !== touchState.camPtrId) return;
        const dx = e.clientX - touchState.lastCamX, dy = e.clientY - touchState.lastCamY;
        touchState.lastCamX = e.clientX; touchState.lastCamY = e.clientY;
        camYaw -= dx * 0.0075;
        camPitch = Math.max(-0.35, Math.min(1.08, camPitch + dy * 0.0055));
      };
      const onPU = e => { if (e.pointerId === touchState.camPtrId) touchState.camPtrId = null; };
      window.addEventListener('pointermove', onPM);
      window.addEventListener('pointerup', onPU);
      window.addEventListener('pointercancel', onPU);
      addCleanup(() => {
        window.removeEventListener('pointermove', onPM);
        window.removeEventListener('pointerup', onPU);
        window.removeEventListener('pointercancel', onPU);
      });

      canvas.addEventListener('wheel', e => {
        e.preventDefault();
        camDist = Math.max(8, Math.min(34, camDist + e.deltaY * 0.01));
      }, { passive: false });

      let atlasOpen = false;
      function doJump() {
        if (isBird) {
          player.vy = 16.5; A.whoosh();
        } else if (player.zHeight <= 0.15 && !player.pounceFlight) {
          player.vy = ['cat', 'redpanda', 'stag', 'kangaroo', 'rabbit', 'cheetah', 'snowleopard'].includes(sp.id) ? 14.2 : 11.6;
          A.hop();
        }
      }

      // --- CHARGEABLE DISTANCE-CONTROLLED POUNCE (6m to pounceMaxDist!) ---
      function startPounceCharge() {
        if (!canPounce || player.pounceFlight || player.pounceCd > 0) return;
        if (player.y < GEO.WATER_Y - 0.5) return; // Can't crouch-pounce underwater
        if (!player.pounceCharging) {
          player.pounceCharging = true;
          player.pounceCharge = 0;
          A.click();
          hudTick = 0.2;
        }
      }

      function releasePounce() {
        if (!player.pounceCharging) return;
        const charge = Math.max(0.05, Math.min(1, player.pounceCharge));
        player.pounceCharging = false;
        player.pounceCharge = 0;
        pounceGuideGroup.visible = false;
        if (player.pounceFlight) return;

        const dist = 6 + charge * (pounceMaxDist - 6);
        const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);
        const ex = Math.max(-GEO.HALF_W + 26, Math.min(GEO.HALF_W - 26, player.x + fx * dist));
        const ez = Math.max(-GEO.HALF_D + 26, Math.min(GEO.HALF_D - 26, player.z + fz * dist));
        const rawEndH = GEO.getHeight(ex, ez);
        const ey = rawEndH < GEO.WATER_Y - 0.2 ? Math.max(rawEndH + 0.55, GEO.WATER_Y - 1.65) : rawEndH;
        const peakH = 3.2 + dist * 0.22;
        const dur = 0.34 + dist * 0.016;

        player.pounceFlight = {
          sx: player.x, sy: player.y, sz: player.z,
          ex, ey, ez, peakH, t: 0, dur, charge, dist
        };
        player.pounceCd = 0.75;
        player.atkAnim = 0.4;
        A.dash();
        spawnBurstVfx(player.x, player.y + 0.5, player.z, '#fbbf24', 10);
        showBanner(`🐾 POUNCE LEAP! (${Math.round(dist)}m)`, 1.6);
        hudTick = 0.2;
      }

      // --- HIGH-PRESSURE 3D WATER JET SHOOT FOR ALL 6 WATER ANIMALS! ---
      const waterShots = [];
      const wBoltGeo = new THREE.CylinderGeometry(0.24, 0.42, 3.0, 8);
      wBoltGeo.rotateX(Math.PI / 2);
      const wBoltMat = new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.92 });
      const wCoreGeo = new THREE.SphereGeometry(0.46, 8, 8);
      const wCoreMat = new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.95 });

      function shootWater() {
        if (!isAquatic || player.waterCd > 0 || player.energy < 5) return;
        player.waterCd = 0.48;
        player.energy = Math.max(0, player.energy - 5);
        player.atkAnim = 0.28;

        const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);
        // Gentle smart vertical aim toward any land animal directly in front!
        let vyAim = 0;
        let bestD = 46;
        for (let i = 0; i < wilds.length; i++) {
          const w = wilds[i];
          if (!w.alive) continue;
          const dx = w.x - player.x, dz = w.z - player.z;
          const d = Math.hypot(dx, dz);
          if (d < 2 || d > bestD) continue;
          const align = (dx * fx + dz * fz) / d;
          if (align > 0.86) {
            bestD = d;
            vyAim = ((w.y + 1.0) - (player.y + 1.15)) / (d / 58);
          }
        }
        vyAim = Math.max(-14, Math.min(18, vyAim));

        const grp = new THREE.Group();
        const bolt = new THREE.Mesh(wBoltGeo, wBoltMat);
        const head = new THREE.Mesh(wCoreGeo, wCoreMat);
        head.position.z = 1.2;
        grp.add(bolt, head);
        const sx = player.x + fx * 1.9, sy = player.y + 1.15, sz = player.z + fz * 1.9;
        grp.position.set(sx, sy, sz);
        grp.rotation.y = player.yaw;
        scene.add(grp);

        waterShots.push({
          mesh: grp, x: sx, y: sy, z: sz,
          vx: fx * 58, vy: vyAim, vz: fz * 58,
          life: 0.85, trailT: 0,
          dmg: Math.round(25 * sp.stats.atk * (player.surgeTimer > 0 ? 1.45 : 1.0))
        });
        A.whoosh();
        spawnRingVfx(sx, sy - 0.4, sz, '#38bdf8', 0.4, 2.2, 0.22);
        spawnBurstVfx(sx, sy, sz, '#7dd3fc', 6);
        showBanner('💦 WATER BLAST! Soak land animals from afar!', 1.5);
        hudTick = 0.2;
      }

      function gainXp(amt) {
        const mult = sp.id === 'hamster' ? 1.25 : 1.0;
        player.xp += Math.round(amt * mult);
        while (player.xp >= player.nextXp && player.lvl < 5) {
          player.xp -= player.nextXp; player.lvl++;
          player.nextXp = Math.round(player.nextXp * 1.55);
          player.maxHp += 15; player.hp = Math.min(player.maxHp, player.hp + 30);
          A.levelup();
          const unlocked = playerMoves.find(m => m.unlockLvl === player.lvl);
          spawnRingVfx(player.x, player.y, player.z, '#facc15', 1.2, 7.5, 0.7);
          showBanner(`⭐ LEVEL ${player.lvl}! UNLOCKED ${unlocked ? unlocked.icon + ' ' + unlocked.label.toUpperCase() : 'POWER UP'}!`, 4.0);
          renderMoveButtons();
        }
      }

      function damagePlayer(dmg, attackerName, skipInvuln = false) {
        if (!skipInvuln && (player.invuln > 0 || player.spinTimer > 0)) return;
        const dmgMult = player.surgeTimer > 0 ? 0.55 : 1.0;
        const taken = Math.max(3, Math.round(dmg * dmgMult));
        player.hp = Math.max(0, player.hp - taken);
        if (!skipInvuln) player.invuln = 0.65;
        A.bonk();
        dmgFlashEl.style.backgroundColor = 'rgba(220, 38, 38, 0.32)';
        setTimeout(() => { if (dmgFlashEl) dmgFlashEl.style.backgroundColor = 'rgba(220, 38, 38, 0)'; }, 180);
        showBanner(attackerName === 'Drowning'
          ? `🫧 OUT OF AIR (-${taken} HP)! Swim UP to the surface to breathe!`
          : attackerName === 'Suffocating'
          ? `🌊 SUFFOCATING ON LAND (-${taken} HP)! Get back into a Lake, River or Ocean!`
          : `💥 ${attackerName} hit you (-${taken} HP)! Hunt creatures for 🍖 Meat to heal!`, 2.6);

        if (player.hp <= 0) {
          A.ko();
          player.hp = player.maxHp; player.energy = player.maxEnergy; player.oxygen = 100;
          player.x = startX; player.y = startY; player.z = startZ;
          player.zHeight = isBird ? 1.2 : 0; player.vy = 0;
          player.pounceCharging = false; player.pounceFlight = null; pounceGuideGroup.visible = false;
          camTarget.set(player.x, player.y + 1.8, player.z);
          humans.forEach(h => { h.angryTimer = 0; });
          showBanner('🏠 Knocked out! Woke up fully healed at your Home!', 3.8);
        }
      }

      function hitWild(w, dmg, knock) {
        if (!w.alive) return;
        w.hp -= dmg; w.stun = Math.max(w.stun, 0.25);
        w.bar.sprite.visible = true;
        w.bar.update(w.hp, w.maxHp, w.isBoss ? '#facc15' : '#ef4444');
        const dx = w.x - player.x, dz = w.z - player.z, d = Math.hypot(dx, dz) || 1;
        w.x += (dx / d) * knock; w.z += (dz / d) * knock;
        spawnBurstVfx(w.x, w.y + 0.6, w.z, '#facc15', 7);
        A.pop(2);

        if (w.hp <= 0) {
          w.alive = false; w.rig.root.visible = false;
          w.respawnT = w.isBoss ? 75 : 28;
          player.kos++; A.boom();
          spawnBurstVfx(w.x, w.y + 1, w.z, '#4ade80', 14);
          const dropY = w.aquatic ? w.y : w.flying ? Math.max(GEO.getSkyFloorAt(w.x, w.y, w.z) || w.y, w.y - 1.5) : Math.max(GEO.WATER_Y, GEO.getHeight(w.x, w.z));
          spawnMeat(w.x, dropY, w.z, w.isBoss ? 55 : 35);
          gainXp(w.spec.xp);
          if (w.isBoss) {
            player.bossesDefeated.add(w.key); A.crown();
            showBanner(`👑 DEFEATED ${w.spec.name}! Eat the 🍖 Boss Meat for +55 HP!`, 4.4);
          } else {
            showBanner(`🍖 Defeated ${w.spec.name}! Collect the 3D Meat to heal!`, 2.4);
          }
        }
      }

      function hitHuman(h, dmg) {
        h.angryTimer = 14; h.stun = 0.35;
        h.hp = Math.max(10, h.hp - dmg);
        h.bar.sprite.visible = true; h.bar.update(h.hp, h.maxHp, '#f97316');
        spawnBurstVfx(h.x, h.y + 1, h.z, '#fb923c', 6);
        humans.forEach(other => {
          if (other.city === h.city && other.isGuard) {
            other.angryTimer = 16; other.bar.sprite.visible = true; other.bar.update(other.hp, other.maxHp, '#ef4444');
          }
        });
        showBanner('🚨 You provoked a City Human! City Guards are chasing you!', 3.0);
      }

      function dist3D(ax, ay, az, bx, by, bz) {
        return Math.hypot(ax - bx, (ay - by) * 0.85, az - bz);
      }

      function triggerMove(mvId) {
        const mv = playerMoves.find(m => m.id === mvId);
        if (!mv || player.lvl < mv.unlockLvl) return;
        if (player.cds[mvId] > 0 || player.energy < mv.cost) return;

        const cdMult = sp.id === 'fox' ? 0.75 : 1.0;
        const atkMult = sp.stats.atk * (player.surgeTimer > 0 ? 1.45 : 1.0);
        const dmg = Math.round(mv.dmg * atkMult);
        player.cds[mvId] = mv.cd * cdMult;
        player.energy = Math.max(0, player.energy - mv.cost);
        player.atkAnim = 0.32;

        const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);

        if (mv.kind === 'melee') {
          A.sword();
          spawnRingVfx(player.x + fx * 2.4, player.y, player.z + fz * 2.4, mv.color, 0.8, 3.8, 0.25);
          wilds.forEach(w => {
            if (w.alive && dist3D(w.x, w.y, w.z, player.x + fx * 2.2, player.y, player.z + fz * 2.2) < 5.4 + (w.isBoss ? 2.0 : 0)) hitWild(w, dmg, 1.8);
          });
          humans.forEach(h => {
            if (dist3D(h.x, h.y, h.z, player.x + fx * 2.2, player.y, player.z + fz * 2.2) < 4.5) hitHuman(h, dmg);
          });
        } else if (mv.kind === 'lunge') {
          A.dash();
          const spd = (isBird || isAquatic || sp.id === 'jaguar') ? 38 : 30;
          player.lungeTimer = 0.36; player.lungeVx = fx * spd; player.lungeVz = fz * spd;
          if (!isBird && player.y >= GEO.WATER_Y) player.vy = Math.max(player.vy, 9.2);
          spawnBurstVfx(player.x, player.y, player.z, mv.color, 10);
          wilds.forEach(w => {
            if (w.alive && dist3D(w.x, w.y, w.z, player.x + fx * 4.5, player.y, player.z + fz * 4.5) < 7.2) hitWild(w, dmg, 3.0);
          });
        } else if (mv.kind === 'nova') {
          A.boom();
          const rad = (mv.rad || 225) / 14;
          spawnRingVfx(player.x, player.y, player.z, mv.color, 1.2, rad, 0.55);
          wilds.forEach(w => {
            if (w.alive && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < rad) { w.stun = 1.6; hitWild(w, dmg, 4.2); }
          });
          humans.forEach(h => {
            if (dist3D(h.x, h.y, h.z, player.x, player.y, player.z) < rad * 0.85) hitHuman(h, dmg);
          });
        } else if (mv.kind === 'spin') {
          A.whoosh(); player.spinTimer = 1.1;
          spawnRingVfx(player.x, player.y + 0.5, player.z, mv.color, 1.0, 6.4, 0.9);
          wilds.forEach(w => {
            if (w.alive && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < 7.0) hitWild(w, dmg, 2.5);
          });
        } else if (mv.kind === 'surge') {
          A.star(); player.surgeTimer = 7.0; surgeAura.visible = true;
          spawnRingVfx(player.x, player.y, player.z, mv.color, 1.5, 18, 0.75);
          spawnBurstVfx(player.x, player.y + 1.2, player.z, '#facc15', 18);
          wilds.forEach(w => {
            if (w.alive && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < 18) hitWild(w, dmg, 5.5);
          });
        }
        renderMoveButtons();
      }

      function renderMoveButtons() {
        moveBar.innerHTML = playerMoves.map(mv => {
          const unlocked = player.lvl >= mv.unlockLvl;
          const cd = player.cds[mv.id] || 0;
          return `
            <button type="button" data-mv="${mv.id}" ${unlocked ? '' : 'disabled'}
              class="act-btn h-8 px-2.5 rounded-lg text-[11px] font-black border flex items-center gap-1 transition-all ${!unlocked ? 'bg-slate-900/70 border-slate-700 text-slate-500 cursor-not-allowed' : cd > 0 ? 'bg-slate-800 border-slate-600 text-slate-400 cursor-pointer' : 'bg-slate-900 border-white/25 text-white hover:border-amber-400 cursor-pointer'}">
              <span>${unlocked ? mv.icon : '🔒'}</span>
              <span>${mv.label}</span>
              <span class="text-[9px] font-mono opacity-80">${!unlocked ? `LV${mv.unlockLvl}` : cd > 0 ? cd.toFixed(1) + 's' : mv.key}</span>
            </button>
          `;
        }).join('');
        moveBar.querySelectorAll('[data-mv]').forEach(b => {
          b.addEventListener('pointerdown', e => {
            e.preventDefault(); A.unlock(); triggerMove(b.getAttribute('data-mv'));
          });
        });
      }
      renderMoveButtons();

      // --- 10× 9-BIOME + 4 LAKES + REAL CITY + HIGH SKY KINGDOM SATELLITE MAP & LIVE RADAR ---
      function renderSatelliteMap(ctx, w, h, full) {
        const step = full ? 5 : 4;
        for (let py = 0; py < h; py += step) {
          for (let px = 0; px < w; px += step) {
            const wx = (px / w - 0.5) * GEO.HALF_W * 2;
            const wz = (py / h - 0.5) * GEO.HALF_D * 2;
            if (GEO.isInOcean(wx, wz)) {
              ctx.fillStyle = wz > 650 ? '#0369a1' : '#0284c7';
            } else if (GEO.isInLake(wx, wz)) {
              ctx.fillStyle = '#06b6d4';
            } else if (GEO.isInRiver(wx, wz)) {
              ctx.fillStyle = '#0ea5e9';
            } else {
              const b = GEO.getBiome(wx, wz);
              const elev = GEO.getHeight(wx, wz);
              if (b === 'jungle') ctx.fillStyle = elev > 11 ? '#166534' : '#1e7a3d';
              else if (b === 'arctic') ctx.fillStyle = elev > 18 ? '#f1f5f9' : '#cbd5e1';
              else if (b === 'desert') ctx.fillStyle = elev > 7 ? '#c27a38' : '#dca252';
              else if (b === 'sakura') ctx.fillStyle = '#ec90b6';
              else if (b === 'volcano') ctx.fillStyle = elev > 11 ? '#b91c1c' : '#3f3b45';
              else if (b === 'swamp') ctx.fillStyle = '#2d4f33';
              else if (b === 'mushroom') ctx.fillStyle = '#7e5bef';
              else if (b === 'bamboo') ctx.fillStyle = '#22c55e';
              else ctx.fillStyle = '#4d8b35';
            }
            ctx.fillRect(px, py, step, step);
          }
        }
        const toX = x => ((x + GEO.HALF_W) / (GEO.HALF_W * 2)) * w;
        const toY = z => ((z + GEO.HALF_D) / (GEO.HALF_D * 2)) * h;

        // Bigger Floating Sky Kingdom ring (11 islands!)
        ctx.save();
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.92)';
        ctx.lineWidth = full ? 2.4 : 1.6;
        ctx.setLineDash(full ? [6, 4] : [2, 2]);
        ctx.beginPath(); ctx.arc(toX(10), toY(-30), full ? 42 : 14, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();

        // Scale City blocks accurately on the map!
        GEO.CITIES.forEach(c => {
          const cx = toX(c.x), cy = toY(c.z);
          const rw = Math.max(full ? 12 : 4, (c.rx * 2 / (GEO.HALF_W * 2)) * w);
          const rh = Math.max(full ? 9 : 3.5, (c.rz * 2 / (GEO.HALF_D * 2)) * h);
          ctx.fillStyle = c.id === 'pawville' ? '#64748b' : '#38bdf8';
          ctx.fillRect(cx - rw / 2, cy - rh / 2, rw, rh);
          if (full) {
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);
            ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText('🏙️ ' + c.name, cx, cy - rh / 2 - 5);
          }
        });

        if (full) {
          // Label the 3 major new Scenic Lakes!
          ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#e0f2fe';
          GEO.LAKES.slice(0, 3).forEach(lk => {
            ctx.fillText('💧 ' + lk.name.replace(' Lake', ''), toX(lk.x), toY(lk.z) + 3);
          });

          ctx.font = '900 11px sans-serif'; ctx.textAlign = 'center';
          ctx.fillStyle = '#bbf7d0'; ctx.fillText('🌴 JUNGLE', w * 0.22, h * 0.16);
          ctx.fillStyle = '#f5d0fe'; ctx.fillText('🍄 MUSHROOM', w * 0.50, h * 0.14);
          ctx.fillStyle = '#1e293b'; ctx.fillText('❄️ ARCTIC', w * 0.80, h * 0.20);
          ctx.fillStyle = '#831843'; ctx.fillText('🌸 SAKURA', w * 0.13, h * 0.51);
          ctx.fillStyle = '#fed7aa'; ctx.fillText('🌋 VOLCANO', w * 0.87, h * 0.52);
          ctx.fillStyle = '#a7f3d0'; ctx.fillText('🌿 SWAMP', w * 0.14, h * 0.72);
          ctx.fillStyle = '#052e16'; ctx.fillText('🎋 BAMBOO', w * 0.68, h * 0.74);
          ctx.fillStyle = '#451a03'; ctx.fillText('🏜️ DESERT', w * 0.42, h * 0.72);
          ctx.fillStyle = '#e0f2fe'; ctx.fillText('🌊 DEEP CORAL OCEAN · ⚓ SHIPWRECK · 🏛️ ATLANTIS', w * 0.50, h * 0.92);
          ctx.fillStyle = '#fef08a'; ctx.fillText('☁️ HIGH SKY KINGDOM', toX(10), toY(-30) - 46);
        }

        wilds.forEach(wk => {
          if (!wk.alive || !wk.isBoss) return;
          ctx.fillStyle = wk.flying ? '#38bdf8' : wk.aquatic ? '#a855f7' : '#ef4444';
          ctx.beginPath(); ctx.arc(toX(wk.x), toY(wk.z), full ? 5.8 : 2.8, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.6; ctx.stroke();
        });

        const px = toX(player.x), py = toY(player.z);
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.arc(px, py, full ? 6.2 : 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
      }

      const radarBase = document.createElement('canvas');
      radarBase.width = 148; radarBase.height = 110;
      renderSatelliteMap(radarBase.getContext('2d'), 148, 110, false);

      function drawLiveRadar() {
        radarCtx.drawImage(radarBase, 0, 0);
        const w = 148, h = 110;
        const toX = x => ((x + GEO.HALF_W) / (GEO.HALF_W * 2)) * w;
        const toY = z => ((z + GEO.HALF_D) / (GEO.HALF_D * 2)) * h;
        wilds.forEach(wk => {
          if (!wk.alive) return;
          radarCtx.fillStyle = wk.isBoss ? (wk.flying ? '#38bdf8' : wk.aquatic ? '#c084fc' : '#ef4444') : (wk.aquatic ? '#22d3ee' : '#fb923c');
          radarCtx.beginPath(); radarCtx.arc(toX(wk.x), toY(wk.z), wk.isBoss ? 2.8 : 1.2, 0, Math.PI * 2); radarCtx.fill();
        });
        meats.forEach(m => {
          radarCtx.fillStyle = '#4ade80';
          radarCtx.beginPath(); radarCtx.arc(toX(m.x), toY(m.z), 2.3, 0, Math.PI * 2); radarCtx.fill();
        });
        const px = toX(player.x), py = toY(player.z);
        radarCtx.save();
        radarCtx.translate(px, py);
        radarCtx.rotate(Math.atan2(Math.sin(player.yaw), Math.cos(player.yaw)));
        radarCtx.fillStyle = player.y < GEO.WATER_Y ? '#22d3ee' : (isBird && player.y > 90 ? '#38bdf8' : '#22c55e');
        radarCtx.strokeStyle = '#ffffff'; radarCtx.lineWidth = 1.5;
        radarCtx.beginPath(); radarCtx.moveTo(0, 5.5); radarCtx.lineTo(-3.8, -3.5); radarCtx.lineTo(3.8, -3.5); radarCtx.closePath();
        radarCtx.fill(); radarCtx.stroke();
        radarCtx.restore();
      }

      function toggleAtlas() {
        atlasOpen = !atlasOpen;
        atlasEl.classList.toggle('hidden', !atlasOpen);
        if (atlasOpen) {
          renderSatelliteMap(atlasCtx, 600, 450, true);
          const st = document.getElementById('atlas-stats');
          if (st) st.textContent = `LV ${player.lvl} · Meat: ${player.meatEaten} · KOs: ${player.kos} · Bosses: ${player.bossesDefeated.size}/5`;
        }
      }

      // Keyboard Events (Hold P for Pounce on predators, P or B for Water Jet on water animals!)
      const onKD = e => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
        keys[e.code] = true;
        if (e.repeat) return;
        if (e.code === 'KeyM') toggleAtlas();
        else if (e.code === 'KeyP') { if (isAquatic) shootWater(); else startPounceCharge(); }
        else if (e.code === 'KeyB' && isAquatic) shootWater();
        else if (!isBird && player.y >= GEO.WATER_Y - 0.2 && (e.code === 'ShiftLeft' || e.code === 'ShiftRight')) doJump();
        else if (e.code === 'Space' || e.code === 'Digit1') triggerMove('m1');
        else if (e.code === 'KeyQ' || e.code === 'Digit2') triggerMove('m2');
        else if (e.code === 'KeyE' || e.code === 'Digit3') triggerMove('m3');
        else if (e.code === 'KeyR' || e.code === 'Digit4') triggerMove('m4');
        else if (e.code === 'KeyF' || e.code === 'Digit5') triggerMove('m5');
      };
      const onKU = e => {
        keys[e.code] = false;
        if (e.code === 'KeyP') releasePounce();
      };
      window.addEventListener('keydown', onKD);
      window.addEventListener('keyup', onKU);
      addCleanup(() => { window.removeEventListener('keydown', onKD); window.removeEventListener('keyup', onKU); });

      // Bottom Dock & Header Buttons
      document.getElementById('btn-ww-map')?.addEventListener('click', () => { A.click(); toggleAtlas(); });
      document.getElementById('ww-radar-box')?.addEventListener('click', () => { A.click(); toggleAtlas(); });
      document.getElementById('btn-atlas-close')?.addEventListener('click', () => { A.click(); toggleAtlas(); });
      document.getElementById('btn-cam-l')?.addEventListener('click', () => { camYaw += 0.55; });
      document.getElementById('btn-cam-r')?.addEventListener('click', () => { camYaw -= 0.55; });
      document.getElementById('btn-ww-time')?.addEventListener('click', () => {
        A.click(); dayPhase = (dayPhase + 1) % 3;
        document.getElementById('btn-ww-time').textContent = timeLabels[dayPhase];
      });
      let hudTick = 0.2;
      document.getElementById('btn-ww-city')?.addEventListener('click', () => {
        A.warp();
        const c = GEO.CITIES[0];
        player.x = c.x + 22; player.z = c.z + 24; player.y = c.baseH + 0.35 + (isBird ? 1.2 : 0);
        player.zHeight = isBird ? 1.2 : 0; player.vy = 0; player.oxygen = 100;
        player.pounceCharging = false; player.pounceFlight = null; pounceGuideGroup.visible = false;
        player.yaw = Math.atan2(-22, -32); camYaw = player.yaw; camPitch = 0.24; camDist = 16.0;
        camTarget.set(player.x, player.y + 1.8, player.z);
        hudTick = 0.2;
        showBanner('🏙️ WELCOME TO PAWVILLE CITY! Explore Skyscrapers, Streets, Traffic Lights, Cars & Central Park!', 4.2);
      });
      document.getElementById('btn-ww-sky')?.addEventListener('click', () => {
        if (!isBird) return;
        A.warp();
        const pal = GEO.SKY_ISLANDS[0];
        player.x = pal.x; player.z = pal.z + 46; player.y = pal.y + 12.5;
        player.zHeight = 12.5; player.vy = 0; player.yaw = Math.PI;
        camYaw = Math.PI; camPitch = 0.16; camDist = 18.5;
        camTarget.set(player.x, player.y + 2.0, player.z);
        hudTick = 0.2;
        showBanner('☁️ HIGH FLOATING SKY KINGDOM (118m–142m)! Soar over 11 Islands & the Grand Sky Palace above the Clouds!', 4.5);
      });
      document.getElementById('btn-ww-ocean')?.addEventListener('click', () => {
        A.warp();
        const at = GEO.OCEAN_SITES.atlantis;
        player.x = at.x; player.z = at.z + 32; player.y = -9.5;
        player.zHeight = 0; player.vy = 0; player.yaw = Math.PI;
        player.pounceCharging = false; player.pounceFlight = null; pounceGuideGroup.visible = false;
        camYaw = Math.PI; camPitch = 0.14; camDist = 15.0;
        camTarget.set(player.x, player.y + 1.6, player.z);
        hudTick = 0.2;
        showBanner(isAquatic
          ? '🌊 DEEP CORAL OCEAN & ATLANTIS! Explore corals, kelp, shipwreck & ocean creatures — you NEVER drown!'
          : '🌊 DEEP CORAL OCEAN! Watch your 🫧 Oxygen Bar — swim UP (Shift / ⬆️) before running out of air!', 4.4);
      });
      document.getElementById('btn-ww-home')?.addEventListener('click', () => {
        A.warp();
        player.x = startX; player.y = startY; player.z = startZ;
        player.zHeight = isBird ? 1.2 : 0; player.vy = 0; player.oxygen = 100;
        player.pounceCharging = false; player.pounceFlight = null; pounceGuideGroup.visible = false;
        player.yaw = startYaw; camYaw = startYaw; camPitch = 0.28; camDist = 15.0;
        camTarget.set(player.x, player.y + 1.8, player.z);
        hudTick = 0.2;
        showBanner('🏠 Fast-traveled back Home!', 2.2);
      });
      document.getElementById('btn-ww-swap')?.addEventListener('click', () => { A.click(); renderPicker(); });
      document.getElementById('btn-ww-exit')?.addEventListener('click', () => { A.click(); onExitToTitle(); });

      // HUD DOM References
      const elLvl = document.getElementById('hud-lvl');
      const elBiome = document.getElementById('hud-biome');
      const elHpBar = document.getElementById('hud-hp-bar');
      const elHpTxt = document.getElementById('hud-hp-txt');
      const elEnBar = document.getElementById('hud-en-bar');
      const elEnTxt = document.getElementById('hud-en-txt');
      const elO2Wrap = document.getElementById('hud-o2-wrap');
      const elO2Bar = document.getElementById('hud-o2-bar');
      const elO2Txt = document.getElementById('hud-o2-txt');
      const elPounceWrap = document.getElementById('hud-pounce-wrap');
      const elPounceBar = document.getElementById('hud-pounce-bar');
      const elPounceTxt = document.getElementById('hud-pounce-txt');
      const elXpBar = document.getElementById('hud-xp-bar');
      const elStats = document.getElementById('hud-stats');

      const biomeNames = {
        meadow: '🌿 MEADOW', jungle: '🌴 JUNGLE', arctic: '❄️ ARCTIC', desert: '🏜️ DESERT',
        sakura: '🌸 SAKURA', volcano: '🌋 VOLCANO', swamp: '🌿 SWAMP',
        mushroom: '🍄 MUSHROOM', bamboo: '🎋 BAMBOO', ocean: '🌊 CORAL OCEAN',
        underwater: '🤿 UNDERWATER', sky: '☁️ SKY KINGDOM'
      };

      // =====================================================================
      // MAIN 60FPS REAL-TIME 3D GAME LOOP (Charge Pounce + High Flight + Diving!)
      // =====================================================================
      const baseRigScale = playerRig.root.scale.x || 1;
      let rafId = null;
      let lastTs = performance.now();
      let stopped = false;

      function tick(now) {
        if (stopped) return;
        const dt = Math.min(0.05, (now - lastTs) / 1000);
        lastTs = now;
        const t = now / 1000;

        if (keys['KeyZ']) camYaw += 2.0 * dt;
        if (keys['KeyC']) camYaw -= 2.0 * dt;

        if (player.invuln > 0) player.invuln -= dt;
        if (player.atkAnim > 0) player.atkAnim -= dt;
        if (player.spinTimer > 0) player.spinTimer -= dt;
        if (player.pounceCd > 0) player.pounceCd -= dt;
        if (player.waterCd > 0) player.waterCd -= dt;
        if (player.surgeTimer > 0) {
          player.surgeTimer -= dt; surgeAura.rotation.z = t * 4;
          if (player.surgeTimer <= 0) surgeAura.visible = false;
        }
        let cdChanged = false;
        for (const k of Object.keys(player.cds)) {
          if (player.cds[k] > 0) { player.cds[k] = Math.max(0, player.cds[k] - dt); cdChanged = true; }
        }
        player.energy = Math.min(player.maxEnergy, player.energy + dt * (sp.id === 'toucan' ? 12.5 : 9.5));

        if (bannerTimer > 0) {
          bannerTimer -= dt;
          if (bannerTimer <= 0) bannerEl.style.opacity = '0';
        }

        // Combined Keyboard + Touch Analog Joystick Movement
        let inFwd = touchState.joyY, inRight = touchState.joyX;
        if (keys['KeyW'] || keys['ArrowUp']) inFwd += 1;
        if (keys['KeyS'] || keys['ArrowDown']) inFwd -= 1;
        if (keys['KeyD'] || keys['ArrowRight']) inRight += 1;
        if (keys['KeyA'] || keys['ArrowLeft']) inRight -= 1;

        const inputMag = Math.min(1, Math.hypot(inFwd, inRight));
        const seaFloorY = GEO.getHeight(player.x, player.z);
        const inWaterZone = seaFloorY < GEO.WATER_Y - 0.15 && player.y <= GEO.WATER_Y + 0.55;
        const submerged = player.y < GEO.WATER_Y - 0.65;

        const swimMult = inWaterZone ? (isAquatic ? 1.55 : isBird ? 1.1 : 0.85) : 1.0;
        const airBoost = (isBird && player.zHeight > 1.5) ? 1.82 : 1.0;
        const baseMoveSpd = 21.5 * sp.stats.speed * airBoost * swimMult * (player.surgeTimer > 0 ? 1.28 : 1.0);

        let yawRate = 0;
        let animPitch = 0, climbing = false;

        if (player.pounceFlight) {
          // --- PARABOLIC 3D POUNCE FLIGHT! ---
          const pf = player.pounceFlight;
          pf.t += dt;
          const p = Math.min(1, pf.t / pf.dur);
          const nx = pf.sx + (pf.ex - pf.sx) * p;
          const nz = pf.sz + (pf.ez - pf.sz) * p;
          const arcY = pf.sy + (pf.ey - pf.sy) * p + 4 * pf.peakH * p * (1 - p);
          player.x = nx; player.z = nz;
          world.resolveCollisions(player, 1.05);
          const rawG = GEO.getHeight(player.x, player.z);
          const minFloor = rawG < GEO.WATER_Y - 0.2 ? Math.max(rawG + 0.5, GEO.WATER_Y - 1.65) : rawG;
          player.y = Math.max(minFloor, arcY);
          player.zHeight = Math.max(0, player.y - minFloor);
          player.speed = (pf.dist / pf.dur) * 0.9;
          animPitch = (p - 0.45) * 0.95;

          if (p >= 1) {
            // POUNCE IMPACT SLAM (or Water Splash if landing in Lake/River/Ocean!)
            player.pounceFlight = null;
            player.zHeight = 0;
            player.vy = 0;
            const landedInWater = rawG < GEO.WATER_Y - 0.2;
            const slamRad = 5.5 + pf.charge * 3.4;
            const slamDmg = Math.round((24 + pf.charge * 38) * sp.stats.atk * (player.surgeTimer > 0 ? 1.45 : 1.0));
            A.boom();
            if (landedInWater) {
              player.y = Math.min(player.y, GEO.WATER_Y - 1.35);
              spawnRingVfx(player.x, GEO.WATER_Y + 0.05, player.z, '#38bdf8', 1.2, slamRad + 1.5, 0.55);
              spawnBurstVfx(player.x, GEO.WATER_Y + 0.3, player.z, '#bae6fd', 16);
              showBanner('💦 SPLASH! Plunged straight into the water!', 1.8);
            } else {
              spawnRingVfx(player.x, player.y, player.z, '#f97316', 1.0, slamRad, 0.48);
              spawnBurstVfx(player.x, player.y + 0.5, player.z, '#facc15', 14);
            }
            let hits = 0;
            wilds.forEach(w => {
              if (w.alive && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < slamRad + (w.isBoss ? 2.0 : 0)) {
                w.stun = Math.max(w.stun, 1.1);
                hitWild(w, slamDmg, 3.6);
                hits++;
              }
            });
            humans.forEach(h => {
              if (dist3D(h.x, h.y, h.z, player.x, player.y, player.z) < 4.5) hitHuman(h, Math.round(slamDmg * 0.7));
            });
            if (hits > 0) showBanner(`💥 POUNCE SLAM! Hit ${hits} target${hits > 1 ? 's' : ''} for ${slamDmg} DMG!`, 2.4);
          }
        } else if (player.pounceCharging) {
          // --- CROUCHING & AIMING CHARGEABLE 3D POUNCE TRAJECTORY! ---
          player.pounceCharge = Math.min(1, player.pounceCharge + dt / 1.15);
          player.speed = 0;
          // Allow steering aim direction smoothly while crouched!
          if (inputMag > 0.08) {
            const normFwd = inFwd / Math.hypot(inFwd, inRight);
            const normRight = inRight / Math.hypot(inFwd, inRight);
            const cfX = Math.sin(camYaw), cfZ = Math.cos(camYaw);
            const crX = -Math.cos(camYaw), crZ = Math.sin(camYaw);
            const targetYaw = Math.atan2(cfX * normFwd + crX * normRight, cfZ * normFwd + crZ * normRight);
            let diff = targetYaw - player.yaw;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            player.yaw += diff * Math.min(1, dt * 10);
          }
          const dist = 6 + player.pounceCharge * (pounceMaxDist - 6);
          const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);
          const ex = Math.max(-GEO.HALF_W + 26, Math.min(GEO.HALF_W - 26, player.x + fx * dist));
          const ez = Math.max(-GEO.HALF_D + 26, Math.min(GEO.HALF_D - 26, player.z + fz * dist));
          const ey = Math.max(GEO.WATER_Y - 0.1, GEO.getHeight(ex, ez));
          const peakH = 3.2 + dist * 0.22;

          pounceGuideGroup.visible = true;
          for (let i = 0; i < pounceDots.length; i++) {
            const u = (i + 1) / (pounceDots.length + 1);
            const dx = player.x + (ex - player.x) * u;
            const dz = player.z + (ez - player.z) * u;
            const dy = player.y + 0.8 + (ey - player.y) * u + 4 * peakH * u * (1 - u);
            pounceDots[i].position.set(dx, dy, dz);
            const pulse = 0.85 + Math.sin(t * 10 - i * 0.5) * 0.22;
            pounceDots[i].scale.setScalar(pulse);
          }
          const ringPulse = 0.92 + Math.sin(t * 9) * 0.12;
          pounceRing.position.set(ex, ey + 0.24, ez);
          pounceRing.scale.setScalar(ringPulse);
          pounceDisc.position.set(ex, ey + 0.22, ez);
          pounceDisc.scale.setScalar(ringPulse);

          // Update live Pounce Distance Meter smoothly every frame!
          elPounceWrap.classList.remove('hidden');
          const pct = Math.round(player.pounceCharge * 100);
          elPounceBar.style.width = Math.max(8, pct) + '%';
          elPounceTxt.textContent = `🐾 POUNCE: ${Math.round(dist)}m (${pct}%)`;
        } else {
          pounceGuideGroup.visible = false;
          elPounceWrap.classList.add('hidden');
          if (player.lungeTimer > 0) {
            player.lungeTimer -= dt;
            player.x += player.lungeVx * dt;
            player.z += player.lungeVz * dt;
            player.speed = 34;
          } else if (inputMag > 0.08) {
            const normFwd = inFwd / Math.hypot(inFwd, inRight);
            const normRight = inRight / Math.hypot(inFwd, inRight);
            const cfX = Math.sin(camYaw), cfZ = Math.cos(camYaw);
            const crX = -Math.cos(camYaw), crZ = Math.sin(camYaw);
            const spdNow = baseMoveSpd * inputMag;
            const vx = (cfX * normFwd + crX * normRight) * spdNow;
            const vz = (cfZ * normFwd + crZ * normRight) * spdNow;
            player.x += vx * dt; player.z += vz * dt; player.speed = spdNow;
            const targetYaw = Math.atan2(vx, vz);
            let diff = targetYaw - player.yaw;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            yawRate = diff;
            player.yaw += diff * Math.min(1, dt * 11);
          } else {
            player.speed = 0;
          }
        }

        // Fast O(1) Spatial Hash Collision Resolution & Vertical Physics (NO WALKING ON WATER!)
        const terrainY = GEO.getHeight(player.x, player.z);
        const skyFloor = isBird ? GEO.getSkyFloorAt(player.x, player.y, player.z) : null;
        const flyingHigh = isBird && player.y > terrainY + 7.5;
        let inWaterBody = false;
        if (!player.pounceFlight) {
          if (!flyingHigh && !submerged) {
            world.resolveCollisions(player, 1.05);
          } else {
            player.x = Math.max(-GEO.HALF_W + 24, Math.min(GEO.HALF_W - 24, player.x));
            player.z = Math.max(-GEO.HALF_D + 24, Math.min(GEO.HALF_D - 24, player.z));
          }

          const wantUp = !!(keys['ShiftLeft'] || keys['ShiftRight'] || keys['KeyV'] || touchState.holdUp);
          const wantDown = !!(keys['ControlLeft'] || keys['ControlRight'] || keys['KeyX'] || touchState.holdDown);

          const newTerrainY = GEO.getHeight(player.x, player.z);
          const overWater = newTerrainY < GEO.WATER_Y - 0.15;
          const birdFlyingAboveWater = isBird && player.y > GEO.WATER_Y + 0.45 && !wantDown;

          if (overWater && !birdFlyingAboveWater) {
            // --- REALISTIC WATER SUBMERSION & 3D SWIMMING (CANNOT WALK ON WATER!) ---
            inWaterBody = true;
            const minSeaY = newTerrainY + (newTerrainY < GEO.WATER_Y - 1.2 ? 0.55 : 0.0);
            const swimTopY = Math.max(minSeaY, GEO.WATER_Y - 0.88);

            if (!player.wasInWater) {
              // Splash entry VFX & sound!
              player.wasInWater = true;
              A.whoosh();
              spawnRingVfx(player.x, GEO.WATER_Y + 0.05, player.z, '#38bdf8', 0.8, 3.8, 0.45);
              spawnBurstVfx(player.x, GEO.WATER_Y + 0.25, player.z, '#bae6fd', 10);
            }

            if (wantDown) {
              player.vy = -14.5;
              animPitch = 0.38;
            } else if (wantUp) {
              player.vy = isBird ? 24.0 : 13.5;
              animPitch = -0.32;
              if (isBird) climbing = true;
            } else if (!isAquatic) {
              // Land animals naturally sink in water unless swimming up — CANNOT stand on water!
              player.vy = Math.max(-3.6, player.vy - 6.5 * dt);
              animPitch = 0.12;
            } else {
              // Water animals glide smoothly in water with neutral buoyancy
              player.vy *= Math.max(0, 1 - dt * 6);
            }

            // If still above the water surface (e.g. stepping/falling off a riverbank), plunge INTO the water!
            if (player.y > swimTopY && !(isBird && wantUp)) {
              player.vy = Math.min(player.vy, -12.0);
            }
            player.y += player.vy * dt;
            if (player.y < minSeaY) { player.y = minSeaY; player.vy = 0; }
            if (!(isBird && wantUp) && player.y > swimTopY) {
              player.y = swimTopY;
              if (player.vy > 0) player.vy = 0;
            }
            player.zHeight = Math.max(0, player.y - minSeaY);

            // Surface swimming ripples while kicking near the top!
            player.swimRippleT += dt;
            if (player.swimRippleT >= 0.48 && player.y > GEO.WATER_Y - 1.7) {
              player.swimRippleT = 0;
              spawnRingVfx(player.x, GEO.WATER_Y + 0.04, player.z, '#bae6fd', 0.6, 2.4, 0.45);
            }
          } else if (isBird) {
            // --- HIGH-ALTITUDE 3D BIRD FLIGHT & ELEVATED SKY KINGDOM (Y = 112–188m!) ---
            player.wasInWater = false;
            const floorY = skyFloor !== null ? Math.max(newTerrainY, skyFloor) : newTerrainY;
            let inUpdraft = false;
            for (let i = 0; i < GEO.UPDRAFTS.length; i++) {
              const u = GEO.UPDRAFTS[i];
              if (Math.hypot(player.x - u.x, player.z - u.z) < u.r && player.y < u.topY) { inUpdraft = true; break; }
            }
            if (inUpdraft) { player.vy = Math.max(player.vy, 44); climbing = true; animPitch = -0.40; }
            else if (wantUp) { player.vy = 32.0; climbing = true; animPitch = -0.34; }
            else if (wantDown) { player.vy = -28.0; animPitch = 0.40; }
            else if (player.y > floorY + 0.4) {
              player.vy += ((player.speed > 2 ? -0.45 : -0.15) - player.vy) * Math.min(1, dt * 6);
              animPitch = 0.04;
            } else { player.vy = 0; }

            player.y = Math.min(188, player.y + player.vy * dt);
            if (player.y <= floorY && !wantDown) { player.y = floorY; if (player.vy < 0) player.vy = 0; }
            player.zHeight = Math.max(0, player.y - floorY);

            if (GEO.isInSkyKingdom(player.x, player.y, player.z) && !player.inSkyBannerShown) {
              player.inSkyBannerShown = true; A.crown();
              showBanner('☁️ ENTERED THE HIGH FLOATING SKY KINGDOM (118m+)! Explore 11 Islands & the Grand Sky Palace!', 4.4);
            } else if (!GEO.isInSkyKingdom(player.x, player.y, player.z)) {
              player.inSkyBannerShown = false;
            }
          } else {
            // --- STANDARD DRY LAND JUMP & GRAVITY ---
            player.wasInWater = false;
            const landFloor = newTerrainY;
            if (player.zHeight > 0 || player.vy > 0) {
              player.zHeight += player.vy * dt;
              player.vy -= 28.0 * dt;
              if (player.zHeight <= 0) { player.zHeight = 0; player.vy = 0; }
            }
            player.y = landFloor + player.zHeight;
          }
        }

        // =====================================================================
        // BREATHING / DROWNING & OCEAN-ANIMAL LAND SUFFOCATION SYSTEM!
        // =====================================================================
        const isSubmergedNow = player.y < GEO.WATER_Y - 1.12;
        const isOutOfWaterForOcean = isOceanOnly && !inWaterBody && player.y >= GEO.WATER_Y - 0.55;

        if (isOceanOnly) {
          // Pure Ocean Animals (Dolphin, Shark, Sea Turtle, Deep Octopus) breathe infinitely IN water,
          // but SUFFOCATE if they go onto dry land!
          if (isOutOfWaterForOcean) {
            player.oxygen = Math.max(0, player.oxygen - dt * 7.5); // ~13.3s before suffocating on land!
            if (player.oxygen <= 0) {
              player.drownTick += dt;
              if (player.drownTick >= 1.0) {
                player.drownTick = 0;
                damagePlayer(10, 'Suffocating', true);
              }
            }
          } else {
            player.oxygen = Math.min(100, player.oxygen + dt * 45);
            player.drownTick = 0;
          }
        } else if (isSubmergedNow) {
          if (!isAquatic) {
            // Land Animals & Birds lose air underwater (drown if they don't swim up!)
            player.oxygen = Math.max(0, player.oxygen - dt * 6.2);
            if (player.oxygen <= 0) {
              player.drownTick += dt;
              if (player.drownTick >= 1.0) {
                player.drownTick = 0;
                damagePlayer(10, 'Drowning', true);
              }
            }
          } else {
            // Amphibious Water Animals (Otter & River Croc) breathe in BOTH water & land!
            player.oxygen = 100;
          }
        } else {
          player.oxygen = Math.min(100, player.oxygen + dt * 36);
          player.drownTick = 0;
        }

        const flyBank = (isBird || inWaterBody) && (player.zHeight > 0.4 || inWaterBody)
          ? Math.max(-0.55, Math.min(0.55, -yawRate * 0.7)) : 0;
        playerRig.root.position.set(player.x, player.y, player.z);
        playerRig.root.rotation.y = player.spinTimer > 0 ? player.yaw + t * 22 : player.yaw;
        if (player.pounceCharging) {
          // Dramatic predator crouch compression while charging Pounce!
          const c = 0.25 + player.pounceCharge * 0.75;
          playerRig.root.scale.set(baseRigScale * (1 + c * 0.14), baseRigScale * (1 - c * 0.30), baseRigScale * (1 + c * 0.18));
        } else {
          playerRig.root.scale.setScalar(baseRigScale);
        }
        M3.animateRig(playerRig, dt, player.speed, inWaterBody ? 2 : player.zHeight, player.atkAnim, t, animPitch, flyBank, climbing);

        // Wild Berry Bushes
        for (let i = 0; i < world.berries.length; i++) {
          const b = world.berries[i];
          if (b.cooldown > 0) {
            b.cooldown -= dt;
            if (b.cooldown <= 0) b.berryMeshes.forEach(m => { m.visible = true; });
          } else if (dist3D(player.x, player.y, player.z, b.x, b.y, b.z) < 2.8) {
            b.cooldown = 24; b.berryMeshes.forEach(m => { m.visible = false; });
            player.energy = Math.min(player.maxEnergy, player.energy + 28);
            A.coin(); spawnBurstVfx(b.x, b.y + 0.6, b.z, '#38bdf8', 7);
          }
        }

        // 3D Meat Pickups
        for (let i = meats.length - 1; i >= 0; i--) {
          const m = meats[i];
          m.life -= dt; m.mesh.rotation.y = t * 2.2; m.mesh.position.y = m.y + Math.sin(t * 4 + i) * 0.14;
          if (dist3D(player.x, player.y, player.z, m.x, m.y, m.z) < 3.2) {
            const heal = Math.round(m.heal * (sp.id === 'otter' ? 1.3 : 1.0));
            player.hp = Math.min(player.maxHp, player.hp + heal);
            player.meatEaten++; A.perfect();
            spawnBurstVfx(m.x, m.y + 0.8, m.z, '#4ade80', 12);
            showBanner(`🍖 Ate Fresh 3D Meat! +${heal} Health Restored!`, 2.2);
            scene.remove(m.mesh); meats.splice(i, 1); continue;
          }
          if (m.life <= 0) { scene.remove(m.mesh); meats.splice(i, 1); }
        }

        // Wild Land Animals, Sky Kingdom Birds & 3D Underwater Creatures!
        for (let i = 0; i < wilds.length; i++) {
          const w = wilds[i];
          if (!w.alive) {
            w.respawnT -= dt;
            if (w.respawnT <= 0) {
              w.alive = true; w.hp = w.maxHp; w.x = w.homeX; w.y = w.homeY; w.z = w.homeZ;
              w.rig.root.visible = true; w.bar.sprite.visible = w.isBoss;
              w.bar.update(w.hp, w.maxHp, w.isBoss ? '#facc15' : '#ef4444');
            }
            continue;
          }
          if (w.hitCd > 0) w.hitCd -= dt;
          if (w.atkAnim > 0) w.atkAnim -= dt;
          if (w.stun > 0) { w.stun -= dt; continue; }

          const dx = player.x - w.x, dy = player.y - w.y, dz = player.z - w.z;
          const dist = Math.hypot(dx, dy, dz);
          if (dist > 260 && !w.isBoss) continue;

          const aggroRange = w.isBoss ? 44 : 28;
          let spdNow = 0;

          const prevWx = w.x, prevWz = w.z;
          if (w.spec.hostile && dist < aggroRange && dist > 2.2 && (w.flying || w.aquatic || Math.abs(dy) < 9)) {
            const mx = (dx / dist) * w.spd * dt, mz = (dz / dist) * w.spd * dt;
            w.x += mx; w.z += mz;
            if (w.flying || w.aquatic) w.y += (dy / dist) * w.spd * 0.78 * dt;
            w.yaw = Math.atan2(mx, mz); spdNow = w.spd;
          } else if (!w.spec.hostile && dist < 15 && (w.flying || w.aquatic || Math.abs(dy) < 6)) {
            const mx = -(dx / (dist || 1)) * w.spd * 1.15 * dt, mz = -(dz / (dist || 1)) * w.spd * 1.15 * dt;
            w.x += mx; w.z += mz; w.yaw = Math.atan2(mx, mz); spdNow = w.spd;
          } else {
            w.wanderT -= dt;
            if (w.wanderT <= 0) {
              w.wanderT = 2 + Math.random() * 3.5;
              const hd = Math.hypot(w.homeX - w.x, w.homeZ - w.z);
              w.wanderA = hd > 34 ? Math.atan2(w.homeX - w.x, w.homeZ - w.z) : Math.random() * Math.PI * 2;
            }
            const factor = (w.flying || w.aquatic) ? 0.65 : 0.35;
            w.x += Math.sin(w.wanderA) * w.spd * factor * dt;
            w.z += Math.cos(w.wanderA) * w.spd * factor * dt;
            if (w.flying || w.aquatic) w.y += (w.homeY + Math.sin(t * 2 + i) * 2.0 - w.y) * Math.min(1, dt * 2.5);
            w.yaw = w.wanderA; spdNow = w.spd * factor;
          }

          if (w.aquatic) {
            const sf = GEO.getHeight(w.x, w.z);
            if (sf > GEO.WATER_Y - 1.5) {
              w.x = prevWx; w.z = prevWz; w.wanderA += Math.PI * 0.85;
            } else {
              w.y = Math.max(sf + 1.2, Math.min(GEO.WATER_Y - 1.6, w.y));
            }
          } else if (!w.flying) {
            if (GEO.getHeight(w.x, w.z) < GEO.WATER_Y + 0.15) {
              w.x = prevWx; w.z = prevWz; w.wanderA += Math.PI * 0.85;
            }
            world.resolveCollisions(w, w.isBoss ? 1.8 : 0.9);
            w.y = GEO.getHeight(w.x, w.z);
          }

          if (w.spec.hostile && dist < (w.isBoss ? 4.2 : 2.7) && w.hitCd <= 0) {
            w.hitCd = w.isBoss ? 1.05 : 1.25; w.atkAnim = 0.35;
            damagePlayer(w.dmg, w.spec.name);
          }

          w.rig.root.position.set(w.x, w.y, w.z);
          w.rig.root.rotation.y = w.yaw;
          M3.animateRig(w.rig, dt, spdNow, (w.flying || w.aquatic) ? 4 : 0, w.atkAnim, t);
        }

        // 3D City Citizens & Guards patrolling the Real Expanded Cities!
        for (let i = 0; i < humans.length; i++) {
          const h = humans[i];
          if (h.hitCd > 0) h.hitCd -= dt;
          if (h.atkAnim > 0) h.atkAnim -= dt;
          if (h.stun > 0) { h.stun -= dt; continue; }
          if (h.angryTimer > 0) { h.angryTimer -= dt; if (h.angryTimer <= 0) h.bar.sprite.visible = false; }

          const dx = player.x - h.x, dz = player.z - h.z, dist = Math.hypot(dx, dz);
          if (dist > 175) continue;
          const lowEnough = Math.abs(player.y - h.y) < 5;
          const townRad = Math.max(h.city.rx, h.city.rz) * 0.95;
          const inTown = Math.hypot(player.x - h.city.x, player.z - h.city.z) < townRad && lowEnough;

          if (h.isGuard && inTown && dist < 14 && h.angryTimer <= 0) {
            h.angryTimer = 6; h.bar.sprite.visible = true; h.bar.update(h.hp, h.maxHp, '#ef4444');
          }
          let spdNow = 0;
          if (h.angryTimer > 0 && dist < 30 && dist > 1.8 && lowEnough) {
            const chaseSpd = h.isGuard ? 11.2 : 8.4;
            h.x += (dx / dist) * chaseSpd * dt; h.z += (dz / dist) * chaseSpd * dt;
            h.yaw = Math.atan2(dx, dz); spdNow = chaseSpd;
          } else {
            const tdx = h.tx - h.x, tdz = h.tz - h.z, td = Math.hypot(tdx, tdz);
            if (td < 1.5) {
              h.waitT -= dt;
              if (h.waitT <= 0) {
                h.waitT = 1.5 + Math.random() * 2.5;
                h.tx = h.city.x + (Math.random() - 0.5) * (h.city.rx * 1.45);
                h.tz = h.city.z + (Math.random() - 0.5) * (h.city.rz * 1.45);
              }
            } else {
              h.x += (tdx / td) * 3.8 * dt; h.z += (tdz / td) * 3.8 * dt; h.yaw = Math.atan2(tdx, tdz); spdNow = 3.8;
            }
          }
          if (h.angryTimer > 0 && dist < 2.4 && lowEnough && h.hitCd <= 0) {
            h.hitCd = 1.15; h.atkAnim = 0.4;
            damagePlayer(h.isGuard ? 15 : 9, h.isGuard ? 'City Guard' : 'Angry Human');
          }
          world.resolveCollisions(h, 0.7);
          h.y = GEO.getHeight(h.x, h.z);
          h.rig.root.position.set(h.x, h.y, h.z);
          h.rig.root.rotation.y = h.yaw;
          M3.animateRig(h.rig, dt, spdNow, 0, h.atkAnim, t);
        }

        // Update 3D Water Jet Projectiles (Water Animals shooting pressurized water at land animals & foes!)
        for (let i = waterShots.length - 1; i >= 0; i--) {
          const ws = waterShots[i];
          ws.life -= dt;
          ws.trailT += dt;
          ws.x += ws.vx * dt;
          ws.y += ws.vy * dt;
          ws.z += ws.vz * dt;
          ws.vy -= 5.2 * dt; // Gentle water jet gravity arc
          ws.mesh.position.set(ws.x, ws.y, ws.z);
          ws.mesh.rotation.z = t * 14;

          if (ws.trailT >= 0.045) {
            ws.trailT = 0;
            spawnBurstVfx(ws.x, ws.y - 0.5, ws.z, '#bae6fd', 2);
          }

          let hitSomething = false;
          // Hit Wild Land Animals, Sky Birds & Aquatic Creatures (extra +30% soaking damage to Land Animals!)
          for (let j = 0; j < wilds.length; j++) {
            const w = wilds[j];
            if (!w.alive) continue;
            if (dist3D(ws.x, ws.y, ws.z, w.x, w.y + 1.0, w.z) < (w.isBoss ? 4.4 : 2.8)) {
              const isLandTarget = !w.aquatic;
              const hitDmg = isLandTarget ? Math.round(ws.dmg * 1.3) : ws.dmg;
              w.stun = Math.max(w.stun, 0.75);
              hitWild(w, hitDmg, 4.2);
              spawnRingVfx(w.x, w.y + 0.3, w.z, '#38bdf8', 0.8, 5.2, 0.42);
              spawnBurstVfx(w.x, w.y + 0.9, w.z, '#bae6fd', 14);
              A.boom();
              if (w.alive) showBanner(`💦 SOAKED ${w.spec.name} (-${hitDmg} HP)!`, 2.0);
              hitSomething = true;
              break;
            }
          }
          // Hit City Humans / Guards with a drenching splash!
          if (!hitSomething) {
            for (let j = 0; j < humans.length; j++) {
              const h = humans[j];
              if (dist3D(ws.x, ws.y, ws.z, h.x, h.y + 1.0, h.z) < 2.6) {
                hitHuman(h, ws.dmg);
                spawnRingVfx(h.x, h.y + 0.3, h.z, '#38bdf8', 0.8, 4.5, 0.38);
                spawnBurstVfx(h.x, h.y + 0.9, h.z, '#bae6fd', 12);
                hitSomething = true;
                break;
              }
            }
          }
          // Terrain splash impact
          if (!hitSomething && ws.y <= GEO.getHeight(ws.x, ws.z) + 0.2) {
            spawnRingVfx(ws.x, ws.y, ws.z, '#38bdf8', 0.5, 3.2, 0.35);
            spawnBurstVfx(ws.x, ws.y, ws.z, '#7dd3fc', 8);
            hitSomething = true;
          }
          if (hitSomething || ws.life <= 0) {
            scene.remove(ws.mesh);
            waterShots.splice(i, 1);
          }
        }

        // Update 3D VFX
        for (let i = vfxList.length - 1; i >= 0; i--) {
          const v = vfxList[i]; v.t += dt; const p = v.t / v.dur;
          if (p >= 1) {
            scene.remove(v.mesh); v.mesh.geometry?.dispose?.(); v.mesh.material?.dispose?.();
            vfxList.splice(i, 1); continue;
          }
          if (v.kind === 'ring') {
            v.mesh.scale.setScalar(v.startR + (v.endR - v.startR) * p);
            v.mesh.material.opacity = (1 - p) * 0.9;
          } else if (v.kind === 'spark') {
            v.mesh.position.x += v.vx * dt; v.mesh.position.y += v.vy * dt; v.mesh.position.z += v.vz * dt;
            v.vy -= 14 * dt; v.mesh.material.opacity = 1 - p;
          }
        }

        // Smooth Third-Person 3D Camera (Follows smoothly on Land, in the High Sky & Underwater!)
        const desiredTarget = new THREE.Vector3(player.x, player.y + 1.6, player.z);
        camTarget.lerp(desiredTarget, Math.min(1, dt * 10));
        const horizDist = Math.cos(camPitch) * camDist;
        const camX = camTarget.x - Math.sin(camYaw) * horizDist;
        const camZ = camTarget.z - Math.cos(camYaw) * horizDist;
        const camTerrainY = GEO.getHeight(camX, camZ) + 0.9;
        const camY = Math.max(camTerrainY, camTarget.y + Math.sin(camPitch) * camDist);
        camera.position.set(camX, camY, camZ);
        camera.lookAt(camTarget);

        // Camera Underwater Check
        const camUnderwater = camera.position.y < GEO.WATER_Y;
        waterTintEl.style.backgroundColor = camUnderwater ? 'rgba(6, 130, 180, 0.24)' : 'rgba(6, 130, 180, 0)';

        const curBiome = isSubmergedNow ? 'underwater' : GEO.isInSkyKingdom(player.x, player.y, player.z) ? 'sky' : GEO.getBiome(player.x, player.z);
        world.updateEnvironment(t, dt, dayPhase, curBiome, player, sunLight, hemiLight, fog, camUnderwater);

        // Ambient Particles
        ambPoints.position.set(player.x, player.y, player.z);
        ambMat.color.set(
          camUnderwater ? '#bae6fd'
          : curBiome === 'sky' ? '#fef08a'
          : curBiome === 'sakura' ? '#fbcfe8'
          : curBiome === 'mushroom' ? '#2dd4bf'
          : curBiome === 'volcano' ? '#fb923c'
          : curBiome === 'arctic' ? '#ffffff'
          : curBiome === 'desert' ? '#fde68a'
          : '#86efac'
        );
        const ap = ambGeo.attributes.position;
        const riseMode = camUnderwater || curBiome === 'volcano';
        for (let i = 0; i < ambCount; i++) {
          let py = ap.getY(i) + (riseMode ? 3.2 : -(curBiome === 'arctic' ? 3.6 : 1.1)) * dt;
          if (py < -8) py = 18;
          if (py > 18) py = -8;
          ap.setY(i, py);
        }
        ap.needsUpdate = true;

        renderer.render(scene, camera);

        // Throttled HUD & Radar Refresh (~10Hz)
        hudTick += dt;
        if (hudTick >= 0.1) {
          hudTick = 0;
          elLvl.textContent = `(LV ${player.lvl})`;
          elBiome.textContent = biomeNames[curBiome] || '🌿 MEADOW';
          const hpPct = Math.max(0, Math.min(100, (player.hp / player.maxHp) * 100));
          elHpBar.style.width = hpPct + '%';
          elHpBar.className = `h-full transition-all duration-150 ${hpPct > 50 ? 'bg-emerald-500' : hpPct > 25 ? 'bg-amber-500' : 'bg-rose-600'}`;
          elHpTxt.textContent = `❤️ ${Math.ceil(player.hp)}/${player.maxHp}`;
          elEnBar.style.width = Math.max(0, Math.min(100, (player.energy / player.maxEnergy) * 100)) + '%';
          elEnTxt.textContent = `⚡ EN ${Math.floor(player.energy)}`;

          // Oxygen / Water-Gills Bar HUD
          if (isOceanOnly) {
            if (isOutOfWaterForOcean || player.oxygen < 99.5) {
              elO2Wrap.classList.remove('hidden');
              elO2Bar.style.width = Math.max(0, player.oxygen) + '%';
              elO2Bar.className = `h-full transition-all duration-100 ${player.oxygen > 40 ? 'bg-amber-400' : 'bg-rose-600'}`;
              elO2Txt.textContent = `🌊 WATER/GILLS ${Math.ceil(player.oxygen)}% (GET TO WATER!)`;
            } else if (isSubmergedNow) {
              elO2Wrap.classList.remove('hidden');
              elO2Bar.style.width = '100%';
              elO2Bar.className = 'h-full bg-cyan-400';
              elO2Txt.textContent = '🌊 ∞ OCEAN BREATHER (SAFE IN WATER)';
            } else {
              elO2Wrap.classList.add('hidden');
            }
          } else if (isSubmergedNow || player.oxygen < 99.5) {
            elO2Wrap.classList.remove('hidden');
            if (isAquatic) {
              elO2Bar.style.width = '100%';
              elO2Bar.className = 'h-full bg-cyan-400';
              elO2Txt.textContent = '🫧 ∞ AMPHIBIOUS (WATER & LAND)';
            } else {
              elO2Bar.style.width = Math.max(0, player.oxygen) + '%';
              elO2Bar.className = `h-full transition-all duration-100 ${player.oxygen > 35 ? 'bg-cyan-400' : 'bg-rose-500'}`;
              elO2Txt.textContent = `🫧 AIR ${Math.ceil(player.oxygen)}%`;
            }
          } else {
            elO2Wrap.classList.add('hidden');
          }

          elXpBar.style.width = (player.lvl >= 5 ? 100 : Math.min(100, (player.xp / player.nextXp) * 100)) + '%';
          const depthAlt = isSubmergedNow
            ? `<span class="text-cyan-300">🤿 ${Math.round(player.y)}m</span>`
            : isBird ? `<span class="text-sky-300">🪽 ${Math.round(player.y)}m</span>` : '';
          elStats.innerHTML = `<span>XP ${player.lvl >= 5 ? 'MAX' : `${player.xp}/${player.nextXp}`}</span><span class="text-rose-300">🍖 ${player.meatEaten}</span><span>KOs ${player.kos}</span><span class="text-amber-300">👑 ${player.bossesDefeated.size}/5</span>${depthAlt}`;
          if (cdChanged) renderMoveButtons();
          drawLiveRadar();
        }

        rafId = requestAnimationFrame(tick);
      }

      rafId = requestAnimationFrame(tick);
      addCleanup(() => {
        stopped = true;
        cancelAnimationFrame(rafId);
        try { renderer.dispose(); } catch (_) {}
      });
    }

    renderPicker();
  }

  return { mount };
})();
