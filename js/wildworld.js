// 3× EVEN BIGGER REAL-WORLD 3D SURVIVAL (9360m × 6920m = 64.8 km² · Three.js WebGL!)
// 240 Playable Lifelike 3D Animals (1,200 Unique Moves · Tree Climbers + Extinct Island Legends + Pouncers + Fliers + Aquatics + Sliders + Burrowers!),
// 10 Ground Biomes + Deep Coral Ocean + Remote Lost Extinct Island + Soaring High Sky Kingdom (232–276m) + 10× Pawville Metropolis!
// 3-Tier Ecosystem: Abundant Prey + Chill (Neutral) Animals + Stronger Predators + Weaker Prey Player Mode!
window.HH = window.HH || {};

window.HH.WILDWORLD = (() => {
  const A = window.HH.Audio;
  const AN = window.HH.ANIMALS;
  const EXTINCT_STORAGE_KEY = 'hh_extinct_unlocked_v1';

  function isExtinctUnlocked() {
    try { return localStorage.getItem(EXTINCT_STORAGE_KEY) === '1'; } catch (_) { return false; }
  }
  function setExtinctUnlocked() {
    try { localStorage.setItem(EXTINCT_STORAGE_KEY, '1'); } catch (_) {}
  }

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
      filter: 'all',
      search: ''
    };

    // =========================================================================
    // 1. 240-ANIMAL 3D SURVIVAL PICKER (Climbers, Extinct Island Gate, Prey/Chill/Predator!)
    // =========================================================================
    function renderPicker() {
      runLocalCleanups();
      A.setMusicMode('lobby');
      const extinctUnlocked = isExtinctUnlocked();
      const curSp = AN.PLAYABLE.find(s => s.id === pref.speciesId) || AN.PLAYABLE[0];
      const curLocked = !!(curSp.isExtinct && !extinctUnlocked);
      const allCount = AN.PLAYABLE.length;
      const socialCount = AN.PLAYABLE.filter(s => s.isSocial).length;
      const climbCount = AN.PLAYABLE.filter(s => s.canClimb).length;
      const extinctCount = AN.PLAYABLE.filter(s => s.isExtinct).length;
      const pounceCount = AN.PLAYABLE.filter(s => s.canPounce).length;
      const birdCount = AN.PLAYABLE.filter(s => s.isBird).length;
      const waterCount = AN.PLAYABLE.filter(s => s.isAquatic).length;
      const slideCount = AN.PLAYABLE.filter(s => s.canSlide).length;
      const burrowCount = AN.PLAYABLE.filter(s => s.canBurrow || s.canRoll).length;
      const q = (pref.search || '').trim().toLowerCase();

      const filtered = AN.PLAYABLE.filter(sp => {
        if (pref.filter === 'social' && !sp.isSocial) return false;
        if (pref.filter === 'climb' && !sp.canClimb) return false;
        if (pref.filter === 'extinct' && !sp.isExtinct) return false;
        if (pref.filter === 'pounce' && !sp.canPounce) return false;
        if (pref.filter === 'bird' && !sp.isBird) return false;
        if (pref.filter === 'water' && !sp.isAquatic) return false;
        if (pref.filter === 'slide' && !sp.canSlide) return false;
        if (pref.filter === 'burrow' && !sp.canBurrow && !sp.canRoll) return false;
        if (q && !(sp.name.toLowerCase().includes(q) || sp.id.includes(q) || sp.title.toLowerCase().includes(q))) return false;
        return true;
      });

      const filters = [
        { id: 'all', label: `🌍 All (${allCount})`, activeCls: 'bg-[#22c55e] text-[#052e16] border-[#4ade80]' },
        { id: 'social', label: `🐾 Pack/Social (${socialCount})`, activeCls: 'bg-yellow-400 text-slate-950 border-yellow-300' },
        { id: 'climb', label: `🧗 Climbers (${climbCount})`, activeCls: 'bg-lime-400 text-slate-950 border-lime-300' },
        { id: 'extinct', label: `${extinctUnlocked ? '🦕' : '🔒'} Extinct (${extinctCount})`, activeCls: 'bg-amber-500 text-slate-950 border-amber-300' },
        { id: 'pounce', label: `⚡ Pouncers (${pounceCount})`, activeCls: 'bg-amber-400 text-slate-950 border-amber-300' },
        { id: 'bird', label: `🪽 Fliers (${birdCount})`, activeCls: 'bg-sky-400 text-slate-950 border-sky-300' },
        { id: 'water', label: `🌊 Water (${waterCount})`, activeCls: 'bg-cyan-400 text-slate-950 border-cyan-300' },
        { id: 'slide', label: `🛷 Sliders (${slideCount})`, activeCls: 'bg-teal-300 text-slate-950 border-teal-200' },
        { id: 'burrow', label: `🕳️ Burrow/Roll (${burrowCount})`, activeCls: 'bg-orange-400 text-slate-950 border-orange-300' }
      ];

      const roleBadge = sp => sp.ecoRole === 'prey'
        ? `<span class="text-[8px] font-black px-1 rounded bg-emerald-500/20 text-emerald-300">🌿 PREY</span>`
        : sp.ecoRole === 'chill'
        ? `<span class="text-[8px] font-black px-1 rounded bg-sky-500/20 text-sky-300">😌 CHILL</span>`
        : `<span class="text-[8px] font-black px-1 rounded bg-rose-500/20 text-rose-300">🔥 PRED</span>`;

      const curHpDisplay = curSp.ecoRole === 'prey' ? Math.max(40, Math.round(curSp.stats.hp * 0.72)) : curSp.stats.hp;

      container.innerHTML = `
        <div class="space-y-3">
          <div class="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-[#14532d]/85 via-[#0f766e]/80 to-[#312e81]/85 border border-emerald-400/40 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-black uppercase tracking-widest text-sky-300">🌍 3× MASSIVE 3D MAP (64.8 km²) · ${allCount} LIFELIKE ANIMALS · 🦕 LOST EXTINCT ISLAND · ☁️ 276m SKY KINGDOM</div>
              <h2 class="text-xl sm:text-2xl font-black tracking-tight text-white">Choose Any of ${allCount} Lifelike 3D Animals</h2>
              <p class="text-xs font-semibold text-slate-200 mt-0.5">
                <strong class="text-lime-300">🧗 Climb Trees</strong> &amp; <strong class="text-amber-300">🕳️ Burrow</strong>, roam the <strong class="text-yellow-300">🦁 Golden Savanna</strong> with herds &amp; packs, survive <strong class="text-rose-300">🔥 Stronger Predators</strong> (<strong class="text-emerald-300">Prey are 3× faster &amp; use abilities instead of attacking!</strong>), and find <strong class="text-amber-300">🦕 Lost Extinct Island</strong> (${extinctUnlocked ? 'UNLOCKED!' : 'Unlocks 26 Extinct Animals!'})!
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
                <button type="button" data-filter="${f.id}" class="act-btn h-8 px-2.5 sm:px-3 rounded-xl text-[11px] font-black cursor-pointer border transition-all ${pref.filter === f.id ? f.activeCls + ' shadow' : 'bg-[var(--card)] border-[var(--border)] text-[var(--foreground)] hover:border-emerald-400/50'}">
                  ${f.label}
                </button>
              `).join('')}
            </div>
            <div class="flex items-center gap-1.5">
              <input id="ww-search" type="search" placeholder="🔍 Search ${allCount} animals..." value="${pref.search.replace(/"/g, '&quot;')}" class="h-8 w-40 sm:w-48 px-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs font-bold text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]" />
              <button id="btn-ww-rand" type="button" class="act-btn h-8 px-3 rounded-xl bg-purple-600/30 border border-purple-400/50 text-purple-200 text-[11px] font-black cursor-pointer hover:bg-purple-600/45">
                🎲 Random
              </button>
            </div>
          </div>

          <div class="max-h-[42vh] overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
            ${filtered.map(sp => {
              const sel = sp.id === pref.speciesId;
              const locked = !!(sp.isExtinct && !extinctUnlocked);
              const styleCls = sel
                ? (locked ? 'bg-amber-950/60 border-amber-400 shadow-lg ring-1 ring-amber-400/60' : 'bg-emerald-500/20 border-[#22c55e] shadow-lg ring-1 ring-[#22c55e]/60')
                : locked
                ? 'bg-slate-950/80 border-amber-600/45 opacity-80 hover:opacity-100 hover:border-amber-400'
                : sp.isExtinct
                ? 'bg-amber-950/45 border-amber-400/55 hover:border-amber-300'
                : sp.canClimb
                ? 'bg-lime-950/35 border-lime-400/40 hover:border-lime-300'
                : sp.canSlide
                ? 'bg-teal-950/40 border-teal-400/40 hover:border-teal-300'
                : (sp.canBurrow || sp.canRoll)
                ? 'bg-orange-950/35 border-orange-400/40 hover:border-orange-300'
                : sp.isBird
                ? 'bg-sky-950/35 border-sky-400/35 hover:border-sky-300'
                : sp.isAquatic
                ? 'bg-cyan-950/40 border-cyan-400/40 hover:border-cyan-300'
                : sp.canPounce
                ? 'bg-amber-950/30 border-amber-400/35 hover:border-amber-300'
                : 'bg-[var(--card)] border-[var(--border)] hover:border-emerald-400/50';
              const dispHp = sp.ecoRole === 'prey' ? Math.max(40, Math.round(sp.stats.hp * 0.72)) : sp.stats.hp;
              return `
                <button type="button" data-species="${sp.id}" data-locked="${locked ? '1' : '0'}" class="act-btn relative text-left p-2 rounded-2xl border-2 cursor-pointer transition-all flex flex-col gap-1 ${styleCls}">
                  <div class="flex items-center gap-2">
                    <canvas data-sp-av="${sp.id}" class="w-10 h-10 rounded-xl shrink-0 border border-[var(--border)] ${locked ? 'grayscale opacity-60' : ''}"></canvas>
                    <div class="min-w-0 flex-1">
                      <div class="text-xs font-black text-[var(--foreground)] truncate">${locked ? '🔒 ' : ''}${sp.icon} ${sp.name}</div>
                      ${locked
                        ? `<div class="text-[9px] font-black text-amber-300 truncate">🦕 FIND LOST ISLAND</div>`
                        : sp.canClimb
                        ? `<div class="text-[9px] font-black text-lime-300 truncate">🧗 CLIMB TREES${sp.canPounce ? ' · ⚡' : ''}</div>`
                        : sp.canSlide
                        ? `<div class="text-[9px] font-black text-teal-300 truncate">🛷 BELLY SLIDE${sp.isAquatic ? ' · 💦' : ''}</div>`
                        : (sp.canBurrow && sp.canRoll)
                        ? `<div class="text-[9px] font-black text-orange-300 truncate">🕳️ BURROW · 🌀 ROLL</div>`
                        : sp.canBurrow
                        ? `<div class="text-[9px] font-black text-orange-300 truncate">🕳️ BURROW${sp.canPounce ? ' · ⚡' : ''}</div>`
                        : sp.canRoll
                        ? `<div class="text-[9px] font-black text-orange-300 truncate">🌀 CURL &amp; ROLL</div>`
                        : sp.isBird
                        ? `<div class="text-[9px] font-black text-sky-300 truncate">🪽 FLY · 276m SKY</div>`
                        : sp.isOceanOnly
                        ? `<div class="text-[9px] font-black text-cyan-300 truncate">🌊 OCEAN · 💦 SHOOT</div>`
                        : sp.isAquatic
                        ? `<div class="text-[9px] font-black text-teal-300 truncate">🫧 DIVE · 💦 SHOOT</div>`
                        : sp.canPounce
                        ? `<div class="text-[9px] font-black text-amber-300 truncate">⚡ POUNCE ${sp.pounceMax}m</div>`
                        : `<div class="text-[9px] font-extrabold text-emerald-400 truncate">${sp.title}</div>`}
                      <div class="flex items-center justify-between gap-1 mt-0.5">
                        <span class="text-[9px] font-mono font-bold text-[var(--muted-foreground)]">❤️${dispHp} ⚡${Math.round(sp.stats.speed * (sp.ecoRole === 'prey' ? 300 : 100))}</span>
                        ${roleBadge(sp)}
                      </div>
                    </div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div class="p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-2.5">
              <div class="flex items-center justify-between gap-1 flex-wrap">
                <span class="text-xs font-black uppercase tracking-wider text-[var(--muted-foreground)]">Customize ${curSp.name}</span>
                ${curSp.isExtinct ? `<span class="px-2 py-0.5 rounded-md bg-amber-500/25 border border-amber-400/60 text-amber-200 text-[10px] font-black">${curLocked ? '🔒 EXTINCT (LOCKED)' : '🦕 EXTINCT LEGEND'}</span>` : ''}
                ${curSp.ecoRole === 'prey' ? `<span class="px-2 py-0.5 rounded-md bg-emerald-500/25 border border-emerald-400/60 text-emerald-200 text-[10px] font-black">🌿 PREY · ⚡ 3× SPEED BTN · NO ATTACK</span>`
                  : curSp.ecoRole === 'chill' ? `<span class="px-2 py-0.5 rounded-md bg-sky-500/20 border border-sky-400/50 text-sky-200 text-[10px] font-black">😌 CHILL · PEACEFUL TO HUMANS</span>`
                  : `<span class="px-2 py-0.5 rounded-md bg-rose-500/20 border border-rose-400/50 text-rose-200 text-[10px] font-black">🔥 PREDATOR</span>`}
                ${curSp.isSocial ? `<span class="px-2 py-0.5 rounded-md bg-yellow-400/25 border border-yellow-300/60 text-yellow-200 text-[10px] font-black">🐾 SOCIAL · PACKS (Y)</span>` : `<span class="px-2 py-0.5 rounded-md bg-slate-700/60 border border-slate-500/50 text-slate-300 text-[10px] font-black">🧭 SOLITARY</span>`}
                ${curSp.canClimb ? `<span class="px-2 py-0.5 rounded-md bg-lime-500/25 border border-lime-400/50 text-lime-200 text-[10px] font-black">🧗 TREE CLIMBER · 🌿 VINE SWING</span>` : ''}
                ${curSp.canSlide ? `<span class="px-2 py-0.5 rounded-md bg-teal-500/25 border border-teal-400/50 text-teal-200 text-[10px] font-black">🛷 BELLY SLIDE</span>` : ''}
                ${curSp.canBurrow ? `<span class="px-2 py-0.5 rounded-md bg-orange-500/25 border border-orange-400/50 text-orange-200 text-[10px] font-black">🕳️ BURROW</span>` : ''}
                ${curSp.canRoll ? `<span class="px-2 py-0.5 rounded-md bg-amber-500/25 border border-amber-400/50 text-amber-200 text-[10px] font-black">🌀 CURL &amp; ROLL</span>` : ''}
                ${curSp.isBird ? `<span class="px-2 py-0.5 rounded-md bg-sky-500/20 border border-sky-400/50 text-sky-300 text-[10px] font-black">🪽 TRUE 3D FLIGHT${curSp.ecoRole !== 'prey' ? ' · 🦅 SWOOP GRAB' : ''}</span>`
                  : curSp.isOceanOnly ? `<span class="px-2 py-0.5 rounded-md bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 text-[10px] font-black">🌊 OCEAN ONLY${curSp.ecoRole === 'prey' ? '' : ' · 💦 WATER'}</span>`
                  : curSp.isAquatic ? `<span class="px-2 py-0.5 rounded-md bg-teal-500/20 border border-teal-400/50 text-teal-300 text-[10px] font-black">🫧 AMPHIBIOUS${curSp.ecoRole === 'prey' ? '' : ' · 💦 WATER'}</span>`
                  : curSp.canPounce ? `<span class="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/50 text-amber-300 text-[10px] font-black">⚡ ${curSp.ecoRole === 'prey' ? 'LEAP' : 'POUNCE'} ${curSp.pounceMax}m</span>` : ''}
                <span class="px-2 py-0.5 rounded-md bg-indigo-500/25 border border-indigo-400/55 text-indigo-200 text-[10px] font-black">🗺️ SPAWNS: ${({
                  savanna: '🦁 SAVANNA', jungle: '🌴 JUNGLE', arctic: '❄️ ARCTIC', desert: '🏜️ DESERT',
                  bamboo: '🎋 BAMBOO', swamp: '🌿 SWAMP', sakura: '🌸 SAKURA', volcano: '🌋 VOLCANO',
                  crystal: '💎 CRYSTAL', sky: '☁️ SKY KINGDOM', ocean: '🌊 DEEP OCEAN', extinct: '🦕 EXTINCT ISLAND', meadow: '🏡 MEADOW'
                })[curSp.habitat] || '🏡 MEADOW'}</span>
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
                <div class="text-xs font-black uppercase tracking-wider ${curSp.ecoRole === 'prey' ? 'text-emerald-400' : 'text-amber-400'}">
                  ${curSp.ecoRole === 'prey'
                    ? `${curSp.icon} ${curSp.name.toUpperCase()} — PRESS ⚡ 3× SPEED BUTTON (F) TO ZOOM 3× FASTER! (❤️ ${curHpDisplay} HP · NO ATTACK)`
                    : `${curSp.icon} ${curSp.name.toUpperCase()}'S UNIQUE 5 UNLOCKABLE MOVES (❤️ ${curHpDisplay} HP)`}
                </div>
                <span class="text-[11px] font-extrabold ${curSp.ecoRole === 'prey' ? 'text-emerald-300' : 'text-rose-400'}">${curLocked ? '🔒 Travel far south across the deep ocean to Lost Extinct Island to unlock!' : curSp.ecoRole === 'prey' ? (curSp.isSocial ? '⚡ 3× Faster! Prey never flee each other! Press Y to form a Herd/Pack!' : '⚡ 3× Faster! Solitary prey — use abilities & bushes to outsmart predators!') : (curSp.isSocial ? '🍖 Hunt for Meat · Press Y to form a Pack · Die by humans → ⛓️ Pawville Pound!' : '🍖 Solitary hunter · Die by humans → ⛓️ Pawville Pound!')}</span>
              </div>
              ${curSp.ecoRole === 'prey' ? `
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  <div class="p-2 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-center">
                    <div class="text-base">⚡</div>
                    <div class="text-[11px] font-black text-emerald-300">3× Turbo Speed</div>
                    <div class="text-[9px] font-mono font-bold text-emerald-200/80">Outrun Predators!</div>
                  </div>
                  <div class="p-2 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-center">
                    <div class="text-base">${curSp.canClimb ? '🧗' : curSp.canBurrow ? '🕳️' : curSp.canSlide ? '🛷' : curSp.isBird ? '🪽' : curSp.canPounce ? '🐾' : '🌿'}</div>
                    <div class="text-[11px] font-black text-[var(--foreground)]">${curSp.canClimb ? 'Trees (T) & Vines (U)' : curSp.canBurrow ? 'Burrow (C / G)' : curSp.canSlide ? 'Belly Slide (V)' : curSp.isBird ? 'True 3D Flight' : curSp.canPounce ? 'Escape Leap (P)' : 'Bush Stealth'}</div>
                    <div class="text-[9px] font-mono font-bold text-emerald-400">Active Ability</div>
                  </div>
                  <div class="p-2 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-center">
                    <div class="text-base">${curSp.canRoll ? '🌀' : curSp.canBurrow && curSp.canClimb ? '🕳️' : curSp.isSocial ? '🐾' : '🫐'}</div>
                    <div class="text-[11px] font-black text-[var(--foreground)]">${curSp.canRoll ? 'Curl & Roll (Shift)' : curSp.canBurrow && curSp.canClimb ? 'Burrow (C / G)' : curSp.isSocial ? 'Build a Pack (Y)' : 'Berry Healing'}</div>
                    <div class="text-[9px] font-mono font-bold text-amber-300">${curSp.canRoll || (curSp.canBurrow && curSp.canClimb) ? 'Active Ability' : curSp.isSocial ? 'Up to 5 Allies!' : '+22 HP & +15 XP'}</div>
                  </div>
                  <div class="p-2 rounded-xl bg-slate-900/70 border border-slate-700 text-center">
                    <div class="text-base">🤝</div>
                    <div class="text-[11px] font-black text-emerald-200">Prey Friendly</div>
                    <div class="text-[9px] font-mono font-bold text-slate-400">No Attacks · Calm!</div>
                  </div>
                </div>
              ` : `
                <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                  ${curSp.moves.map(mv => `
                    <div class="p-2 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-center ${curLocked ? 'opacity-65' : ''}">
                      <div class="text-base">${mv.icon}</div>
                      <div class="text-[11px] font-black text-[var(--foreground)] truncate">${mv.label}</div>
                      <div class="text-[9px] font-mono font-bold text-emerald-400">LV ${mv.unlockLvl} · ${mv.key}</div>
                    </div>
                  `).join('')}
                </div>
              `}
              <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span class="text-[11px] font-bold text-[var(--muted-foreground)]">
                  ${curSp.isSocial ? '<strong class="text-amber-300">Y / 🐾 PACK</strong> · ' : ''}${curSp.isBird && curSp.ecoRole !== 'prey' ? '<strong class="text-orange-300">X / 🦅 SWOOP GRAB</strong> · ' : ''}${curSp.canClimb ? '<strong class="text-lime-300">T / 🧗 CLIMB &amp; U / 🌿 VINES</strong> · ' : ''}${curSp.canSlide ? '<strong class="text-teal-300">Hold Shift/V / 🛷 SLIDE</strong> · ' : ''}${curSp.canBurrow ? '<strong class="text-orange-300">C / 🕳️ BURROW</strong> · ' : ''}${curSp.canRoll ? '<strong class="text-amber-300">Hold V/Shift / 🌀 ROLL</strong> · ' : ''}${curSp.canPounce ? `<strong class="text-amber-300">Hold P / 🐾 ${curSp.ecoRole === 'prey' ? 'LEAP' : 'POUNCE'}</strong> · ` : ''}${curSp.isAquatic && curSp.ecoRole !== 'prey' ? '<strong class="text-cyan-300">P / 💦 WATER</strong> · ' : ''}⛓️ Pawville Pound
                </span>
                <button id="btn-enter-world" type="button" ${curLocked ? 'disabled' : ''} class="act-btn h-11 px-7 rounded-xl text-sm sm:text-base font-black tracking-wide shadow-lg ${curLocked ? 'bg-amber-950/80 border-2 border-amber-500/70 text-amber-300 cursor-not-allowed' : 'bg-[#22c55e] text-[#052e16] cursor-pointer'}">
                  ${curLocked ? '🔒 FIND LOST EXTINCT ISLAND IN OCEAN TO UNLOCK!' : curSp.canClimb ? '🧗 CLIMB INTO 3× WORLD →' : curSp.canSlide ? '🛷 SLIDE INTO 3× WORLD →' : curSp.canBurrow ? '🕳️ BURROW INTO 3× WORLD →' : curSp.isBird ? '🪽 FLY INTO 276m SKY WORLD →' : curSp.isAquatic ? '🌊 SWIM TO FIND LOST ISLAND →' : '🌍 ENTER 3× MEGA 3D WORLD →'}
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
      const searchIn = document.getElementById('ww-search');
      searchIn?.addEventListener('input', () => {
        pref.search = searchIn.value;
        const pos = searchIn.selectionStart || pref.search.length;
        renderPicker();
        const nextIn = document.getElementById('ww-search');
        if (nextIn) { nextIn.focus(); nextIn.setSelectionRange(pos, pos); }
      });
      document.getElementById('btn-ww-rand')?.addEventListener('click', () => {
        A.squeak();
        const basePool = filtered.length ? filtered : AN.PLAYABLE;
        const unlockedPool = basePool.filter(s => !s.isExtinct || extinctUnlocked);
        const pool = unlockedPool.length ? unlockedPool : AN.PLAYABLE.filter(s => !s.isExtinct);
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
        if (curLocked) return;
        A.unlock(); A.finish(); launchWorld3D();
      });
    }

    // =========================================================================
    // 2. LIVE 3× REAL-TIME THREE.JS 3D WORLD + TREE CLIMBING + LOST EXTINCT ISLAND
    // =========================================================================
    function launchWorld3D() {
      runLocalCleanups();
      A.setMusicMode('board');

      const GEO = window.HH.WORLD3D_GEO;
      const M3 = window.HH.MODELS3D;
      let extinctUnlocked = isExtinctUnlocked();
      const sp = AN.PLAYABLE.find(s => s.id === pref.speciesId) || AN.PLAYABLE[0];
      if (sp.isExtinct && !extinctUnlocked) { renderPicker(); return; }
      const tint = AN.COAT_TINTS[pref.tintIdx] || AN.COAT_TINTS[0];
      const playerName = pref.name || sp.name;
      const playerMoves = sp.moves;
      const isBird = !!sp.isBird;
      const isAquatic = !!sp.isAquatic;
      const isOceanOnly = !!sp.isOceanOnly;
      const canPounce = !!sp.canPounce;
      const canSlide = !!sp.canSlide;
      const canBurrow = !!sp.canBurrow;
      const canRoll = !!sp.canRoll;
      const canClimb = !!sp.canClimb;
      const isPreyPlayer = sp.ecoRole === 'prey';
      const isChillPlayer = sp.ecoRole === 'chill';
      const isPredatorPlayer = sp.ecoRole === 'predator';
      const canFormPack = !!sp.isSocial;        // Only social animals (wolves, zebras, lions, elephants, monkeys, dolphins, penguins, raptors, etc.) can form Packs!
      const canSwoop = isBird && !isPreyPlayer; // Predator & Chill Birds can Swoop, pick ANY target (Prey, Chill, or Predator!), grab it & ascend!
      const canSwingVines = canClimb;           // Monkeys, Apes, Lemurs, Squirrels, Koalas & Climbers can swing on Jungle Vines & walk Tree Branches!
      const playerAtkScale = isPreyPlayer ? 0 : 1.0;  // Prey animals cannot attack — abilities & 3× Speed button only!
      const playerMaxHpInit = isPreyPlayer ? Math.max(40, Math.round(sp.stats.hp * 0.72)) : sp.stats.hp;
      const pounceMaxDist = sp.pounceMax || 32;
      const isWildDiff = pref.diff === 'wild';

      container.innerHTML = `
        <div id="mg-shell" class="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0b1220] shadow-2xl">
          <!-- True WebGL 3D Viewport -->
          <div id="ww3d-viewport" class="relative w-full aspect-[16/9.6] max-h-[68vh] min-h-[340px] bg-[#0b1220] select-none overflow-hidden cursor-grab active:cursor-grabbing" style="touch-action:none;">
            <canvas id="ww-cv" class="w-full h-full block"></canvas>

            <!-- Underwater Turquoise Screen Tint -->
            <div id="ww-water-tint" class="pointer-events-none absolute inset-0 bg-cyan-600/0 transition-colors duration-200"></div>

            <!-- Stealth Bush Leaf Vignette & Tranquilized Purple Woozy Overlay -->
            <div id="ww-bush-tint" class="pointer-events-none absolute inset-0 bg-emerald-950/0 transition-all duration-200"></div>
            <div id="ww-tranq-tint" class="pointer-events-none absolute inset-0 bg-purple-700/0 transition-colors duration-200"></div>

            <!-- Red Damage Vignette Flash -->
            <div id="ww-dmg-flash" class="pointer-events-none absolute inset-0 bg-red-600/0 transition-colors duration-150"></div>

            <!-- Top-Left Real-Time Survival HUD -->
            <div class="pointer-events-none absolute top-2.5 left-2.5 z-10 w-[255px] sm:w-[335px] rounded-2xl bg-slate-950/75 backdrop-blur-md border border-white/15 p-2.5 shadow-xl space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <div class="text-xs font-black text-amber-300 truncate">${sp.icon} ${playerName} <span id="hud-lvl" class="text-white">(LV 1)</span>${isPreyPlayer ? ' <span class="px-1 py-0.5 rounded bg-emerald-500/25 text-emerald-200 text-[8px] font-black">🌿 PREY · ⚡3× BTN</span>' : ''}</div>
                <span id="hud-biome" class="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">🌿 MEADOW</span>
              </div>
              <div class="grid grid-cols-2 gap-1.5">
                <div class="h-4 rounded-full bg-slate-800/90 overflow-hidden relative border border-white/10">
                  <div id="hud-hp-bar" class="h-full bg-emerald-500 transition-all duration-150" style="width:100%"></div>
                  <span id="hud-hp-txt" class="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white drop-shadow">❤️ ${playerMaxHpInit}/${playerMaxHpInit}</span>
                </div>
                <div class="h-4 rounded-full bg-slate-800/90 overflow-hidden relative border border-white/10">
                  <div id="hud-en-bar" class="h-full bg-sky-400 transition-all duration-100" style="width:100%"></div>
                  <span id="hud-en-txt" class="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white drop-shadow">⚡ EN 100</span>
                </div>
              </div>
              <!-- Live Tree Climb / Vine Swing / Swoop / Capture Net / Pet Store / 3× Boost / Stealth Status Badge -->
              <div id="hud-status-wrap" class="hidden min-h-[18px] py-0.5 px-2 rounded-full bg-emerald-600/90 border border-emerald-300/80 flex items-center justify-center text-[9px] font-black text-white tracking-wide shadow whitespace-nowrap overflow-hidden">
                🌿 HIDDEN IN BUSH (INVISIBLE!)
              </div>
              <!-- Underwater Breath / Oxygen Bar -->
              <div id="hud-o2-wrap" class="hidden h-3.5 rounded-full bg-slate-800/90 overflow-hidden relative border border-cyan-400/40">
                <div id="hud-o2-bar" class="h-full bg-cyan-400 transition-all duration-100" style="width:100%"></div>
                <span id="hud-o2-txt" class="absolute inset-0 flex items-center justify-center text-[9px] font-black text-white drop-shadow">🫧 O2 100%</span>
              </div>
              <!-- Live Chargeable Pounce Distance Meter -->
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
                ${canFormPack ? '<span class="text-amber-300">🐾 0/5</span>' : ''}
                <span>KOs 0</span>
                <span class="text-amber-300">👑 0/8</span>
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
              ${isPreyPlayer
                ? '🌿 PREY ANIMAL! Press ⚡ 3× SPEED (F) anytime to become 3× faster! Humans never attack you — if spotted they take you to the 🏪 Pet Store until adopted, then you can ESCAPE!'
                : isChillPlayer
                ? '😌 CHILL ANIMAL! Humans won\'t attack unless you hit them (if peaceful, they take you to the 🏪 Pet Store to get adopted & escape — attack them & they shoot 🎯 Darts & throw 🕸️ Nets!)'
                : canSwoop ? '🦅 PREDATOR SWOOP BIRD! Press X to Swoop & Grab ANY animal! Beware Pawville humans — they shoot 🎯 Tranq Darts & throw 🕸️ Capture Nets!'
                : canClimb ? '🐒 TREE CLIMBER & VINE SWINGER! Press T to climb trees, U / 🌿 SWING on Jungle Vines & visit Pawville\'s new 🎡 Ferris Wheel & Skate Park!'
                : '🐾 PREDATOR! Beware Pawville people — they fire 🎯 Tranquilizer Darts & throw 🕸️ Capture Nets! Die by humans & wake up in the ⛓️ Pawville Animal Pound!'}
            </div>

            <!-- 🏪 PAW PALACE PET STORE ADOPTION & ESCAPE OVERLAY (For Peaceful Prey & Peaceful Chill Animals!) -->
            <div id="ww-petstore-ui" class="hidden absolute top-16 left-1/2 -translate-x-1/2 z-25 w-[90%] max-w-[440px] rounded-2xl bg-slate-950/92 backdrop-blur-md border-2 border-pink-400 p-3 shadow-2xl space-y-2 text-center">
              <div id="petstore-title" class="text-xs sm:text-sm font-black text-pink-300">🏪 IN PAW PALACE PET STORE!</div>
              <div id="petstore-bar-wrap" class="h-3.5 rounded-full bg-slate-800 overflow-hidden border border-pink-300/50 relative">
                <div id="petstore-bar" class="h-full bg-gradient-to-r from-pink-400 via-amber-300 to-emerald-400 transition-all duration-150" style="width:0%"></div>
                <span id="petstore-bar-txt" class="absolute inset-0 flex items-center justify-center text-[9px] font-black text-white drop-shadow">Waiting for an adopter...</span>
              </div>
              <div id="petstore-sub" class="text-[10px] sm:text-[11px] font-bold text-slate-200">A friendly human is walking over to adopt you!</div>
              <div class="flex items-center justify-center gap-2">
                <button id="btn-pet-cute" type="button" class="act-btn h-8 px-4 rounded-xl bg-gradient-to-r from-pink-400 to-amber-300 text-slate-950 text-xs font-black shadow-lg cursor-pointer">🥺 ACT CUTE! (+2s Faster · E)</button>
                <button id="btn-pet-escape" type="button" class="hidden act-btn h-9 px-5 rounded-xl bg-gradient-to-r from-emerald-400 via-lime-300 to-amber-300 text-slate-950 text-xs sm:text-sm font-black shadow-xl border-2 border-white cursor-pointer">🏃 BREAK FREE &amp; ESCAPE! (E / Space)</button>
              </div>
            </div>

            <!-- 🧪 SECRET BIO-LAB CONTAINMENT CELL & EXPERIMENT CHAMBER OVERLAY -->
            <div id="ww-lab-ui" class="hidden absolute bottom-24 left-1/2 -translate-x-1/2 z-30 w-[86%] max-w-[400px] rounded-2xl bg-slate-950/94 backdrop-blur-md border-2 border-emerald-400 p-2.5 shadow-2xl text-center space-y-1.5">
              <div id="lab-title" class="text-xs sm:text-sm font-black text-emerald-300">🧪 LOCKED IN SECRET BIO-LAB CELL #3!</div>
              <div class="relative h-4 rounded-full bg-slate-800 overflow-hidden border border-emerald-400/40">
                <div id="lab-bar" class="h-full bg-gradient-to-r from-emerald-400 via-lime-300 to-cyan-400 transition-all duration-150" style="width:0%"></div>
                <span id="lab-bar-txt" class="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white drop-shadow">EXPERIMENT PREPARING...</span>
              </div>
              <div id="lab-sub" class="text-[10px] sm:text-[11px] font-bold text-slate-200">Evil Scientists are preparing a random GOOD (☢️ Nuclear Powers!) or BAD (🦵 1-Leg Hop!) experiment!</div>
              <div class="flex items-center justify-center gap-2 flex-wrap">
                <button id="btn-lab-exp" type="button" class="act-btn h-8 px-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-lime-300 text-slate-950 text-xs font-black shadow-lg cursor-pointer">☢️ START EXPERIMENT! (E)</button>
                <button id="btn-lab-break" type="button" class="act-btn h-8 px-3.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-black shadow-lg cursor-pointer">🔓 BEND BARS (0/6)</button>
              </div>
            </div>

            <!-- 🦅 BIRD SWOOP TARGET LOCK SELECTOR OVERLAY (Choose ANY Animal OR Human to Swoop & Grab!) -->
            <div id="ww-swoop-picker" class="hidden absolute top-14 left-1/2 -translate-x-1/2 z-25 w-[92%] max-w-[540px] rounded-2xl bg-slate-950/92 backdrop-blur-md border-2 border-amber-400 p-2.5 shadow-2xl space-y-2">
              <div class="flex items-center justify-between gap-2">
                <div class="text-[11px] sm:text-xs font-black text-amber-300">🦅👆 SWOOP TARGET LOCK — TAP ANY ANIMAL OR HUMAN ON SCREEN!</div>
                <button id="btn-swoop-cancel" type="button" class="act-btn h-6 px-2.5 rounded-lg bg-slate-800 border border-white/20 text-[10px] font-black text-slate-200 whitespace-nowrap shrink-0 cursor-pointer">✕ Cancel</button>
              </div>
              <div id="ww-swoop-list" class="flex items-center gap-1.5 overflow-x-auto pb-1"></div>
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-1">
                  <button id="btn-swoop-prev" type="button" class="act-btn h-7 px-2.5 rounded-lg bg-slate-800 border border-white/20 text-[11px] font-black text-white cursor-pointer">◀ Prev</button>
                  <button id="btn-swoop-next" type="button" class="act-btn h-7 px-2.5 rounded-lg bg-slate-800 border border-white/20 text-[11px] font-black text-white cursor-pointer">Next ▶</button>
                </div>
                <button id="btn-swoop-go" type="button" class="act-btn h-8 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-xs font-black shadow-lg cursor-pointer">🦅 DIVE &amp; GRAB! (X)</button>
              </div>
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

            <!-- RIGHT-SIDE MULTI-TOUCH 3× PREY BOOST / SWOOP / VINE SWING / CLIMB / POUNCE / WATER SHOT / FLIGHT / DIVE / JUMP / PACK / ATTACK PAD -->
            <div id="ww-touch-acts" class="absolute bottom-4 right-[168px] z-20 flex flex-col items-end gap-2 select-none" style="touch-action:none;">
              <div class="flex items-center gap-1.5 flex-wrap justify-end max-w-[440px]">
                ${isPreyPlayer ? `
                  <button id="touch-prey-turbo" type="button" title="Press to toggle 3× Speed Boost ON/OFF (Key F)!" class="act-btn w-16 h-14 px-2 rounded-2xl bg-gradient-to-b from-lime-300 via-emerald-400 to-green-500 active:from-lime-200 border-2 border-white/90 text-slate-950 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">⚡</span>
                    <span id="touch-prey-turbo-lbl" class="text-[9px] font-black mt-0.5">3× SPEED</span>
                  </button>
                ` : ''}
                ${canSwoop ? `
                  <button id="touch-swoop" type="button" title="Choose Prey, Chill, or Predator to Swoop, Grab & Fly Back Up (X)!" class="act-btn w-16 h-14 px-2 rounded-2xl bg-gradient-to-b from-amber-300 via-orange-400 to-rose-500 active:from-amber-200 border-2 border-white/90 text-slate-950 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">🦅</span>
                    <span id="touch-swoop-lbl" class="text-[9px] font-black mt-0.5">SWOOP</span>
                  </button>
                ` : ''}
                ${canSwingVines ? `
                  <button id="touch-vine" type="button" title="Grab & Swing on Jungle Vines (U or T near Vine)!" class="act-btn w-15 h-14 px-2 rounded-2xl bg-gradient-to-b from-emerald-300 to-green-600 active:from-emerald-200 border-2 border-white/85 text-slate-950 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">🌿</span>
                    <span id="touch-vine-lbl" class="text-[9px] font-black mt-0.5">SWING</span>
                  </button>
                ` : ''}
                ${canClimb ? `
                  <button id="touch-climb" type="button" title="Climb Tree Trunks (T)!" class="act-btn w-15 h-14 px-2 rounded-2xl bg-gradient-to-b from-lime-300 to-emerald-500 active:from-lime-200 active:to-emerald-400 border-2 border-white/85 text-slate-950 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">🧗</span>
                    <span class="text-[9px] font-black mt-0.5">CLIMB</span>
                  </button>
                ` : ''}
                ${canPounce ? `
                  <button id="touch-pounce" type="button" title="${isPreyPlayer ? 'Hold to charge Escape Leap distance (P), release to bound away!' : 'Hold to charge Pounce distance (P), release to leap!'}" class="act-btn w-16 h-14 px-2 rounded-2xl bg-gradient-to-b from-amber-400 to-orange-500 active:from-amber-300 active:to-orange-400 border-2 border-white/80 text-slate-950 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">🐾</span>
                    <span class="text-[9px] font-black mt-0.5">${isPreyPlayer ? 'LEAP' : 'POUNCE'}</span>
                  </button>
                ` : ''}
                ${canSlide ? `
                  <button id="touch-slide" type="button" title="Hold to Belly Slide fast (Shift or V)!" class="act-btn w-15 h-14 px-2 rounded-2xl bg-gradient-to-b from-teal-300 to-cyan-500 active:from-teal-200 active:to-cyan-400 border-2 border-white/85 text-slate-950 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">🛷</span>
                    <span class="text-[9px] font-black mt-0.5">SLIDE</span>
                  </button>
                ` : ''}
                ${canBurrow ? `
                  <button id="touch-burrow" type="button" title="Dig Underground to hide & tunnel (C or G)!" class="act-btn w-15 h-14 px-2 rounded-2xl bg-gradient-to-b from-amber-700 to-stone-800 active:from-amber-600 active:to-stone-700 border-2 border-amber-300/80 text-amber-100 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">🕳️</span>
                    <span class="text-[9px] font-black mt-0.5">BURROW</span>
                  </button>
                ` : ''}
                ${canRoll ? `
                  <button id="touch-roll" type="button" title="Hold to Curl Up & Roll fast (V or Shift)!" class="act-btn w-15 h-14 px-2 rounded-2xl bg-gradient-to-b from-orange-400 to-amber-500 active:from-orange-300 active:to-amber-400 border-2 border-white/85 text-slate-950 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">🌀</span>
                    <span class="text-[9px] font-black mt-0.5">ROLL</span>
                  </button>
                ` : ''}
                ${isAquatic && !isPreyPlayer ? `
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
                ${canFormPack ? `
                  <button id="touch-pack" type="button" title="Call / Recruit same-species animal into your Pack (Y)!" class="act-btn w-15 h-14 px-2 rounded-2xl bg-gradient-to-b from-amber-300 to-yellow-500 active:from-amber-200 active:to-yellow-400 border-2 border-white/85 text-slate-950 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">🐾</span>
                    <span class="text-[9px] font-black mt-0.5">PACK</span>
                  </button>
                ` : ''}
                ${isPreyPlayer ? '' : `
                  <button id="touch-atk" type="button" class="act-btn w-15 h-14 px-2 rounded-2xl bg-rose-500/85 active:bg-rose-400 border-2 border-white/60 text-white shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">${playerMoves[0].icon}</span>
                    <span class="text-[9px] font-black mt-0.5">ATTACK</span>
                  </button>
                `}
              </div>
            </div>

            <!-- Bottom-Right Live 3× Giant Satellite Mini-Radar -->
            <div class="absolute bottom-2.5 right-2.5 z-10 rounded-xl overflow-hidden border-2 border-white/25 bg-slate-950/85 shadow-2xl cursor-pointer" id="ww-radar-box" title="Click or press M for Full 3× Mega Satellite Map">
              <div class="px-2 py-0.5 bg-slate-900/95 text-[9px] font-black tracking-wider text-sky-300 flex items-center justify-between">
                <span>3× WORLD MAP</span><span>(M)</span>
              </div>
              <canvas id="ww-radar" width="148" height="110" class="block"></canvas>
            </div>

            <!-- Full 3× World Satellite Atlas Modal (M) -->
            <div id="ww-atlas" class="hidden absolute inset-0 z-30 bg-black/82 backdrop-blur-sm flex items-center justify-center p-3">
              <div class="w-full max-w-[650px] rounded-2xl bg-[var(--card)] border-2 border-[#38bdf8] p-3.5 shadow-2xl space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <div class="text-[10px] font-black uppercase tracking-widest text-[#38bdf8]">9360m × 6920m (64.8 km²) · 11 BIOMES (incl. 🦁 SAVANNA &amp; 🌴 JUNGLE VINES) + 🎡 FERRIS PLAZA + ⛓️ POUND + 🦕 EXTINCT ISLAND</div>
                    <h3 class="text-base sm:text-lg font-black">🗺️ 3D Wild World Giant Satellite Atlas</h3>
                  </div>
                  <button id="btn-atlas-close" type="button" class="act-btn h-8 px-3 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-xs font-black cursor-pointer">✕ Close (M)</button>
                </div>
                <canvas id="ww-atlas-cv" width="600" height="450" class="w-full h-auto rounded-xl border border-[var(--border)]"></canvas>
                <div class="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-bold text-[var(--muted-foreground)]">
                  <span>🌿 Herds &amp; Prey (Green) · 😌 Chill Herds (Blue) · 🔥 Packs &amp; Prides (Red) · 🎡 Ferris Plaza · ⛓️ Pound</span>
                  <span id="atlas-stats" class="text-amber-400 font-black"></span>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Action Bar & Species Unique 5-Move Hotbar -->
          <div class="px-3 py-2 bg-[#0d1220] border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5 flex-wrap">
              <button id="btn-ww-map" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-[#38bdf8]/20 border border-[#38bdf8]/50 text-[#7dd3fc] text-[11px] font-black cursor-pointer">🗺️ Map (M)</button>
              ${isPreyPlayer ? `<button id="btn-ww-prey-turbo" type="button" title="Toggle 3× Speed Boost ON/OFF (Key F)!" class="act-btn h-8 px-2.5 rounded-lg bg-lime-400/25 border border-lime-300/75 text-lime-200 text-[11px] font-black cursor-pointer">⚡ 3× Speed (F)</button>` : ''}
              ${canFormPack ? `<button id="btn-ww-pack" type="button" title="Build a pack with your own social animal species (Y)!" class="act-btn h-8 px-2.5 rounded-lg bg-amber-400/25 border border-amber-300/70 text-amber-200 text-[11px] font-black cursor-pointer">🐾 Pack (Y)</button>` : ''}
              ${canSwoop ? `<button id="btn-ww-swoop" type="button" title="Pick ANY Prey, Chill, or Predator animal to Swoop & Grab (X)!" class="act-btn h-8 px-2.5 rounded-lg bg-orange-500/25 border border-amber-400/70 text-amber-200 text-[11px] font-black cursor-pointer">🦅 Swoop (X)</button>` : ''}
              <button id="btn-ww-jungle" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-green-600/25 border border-emerald-400/60 text-emerald-200 text-[11px] font-black cursor-pointer">🌴 Jungle Vines</button>
              <button id="btn-ww-forest" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-emerald-700/35 border border-emerald-400/70 text-emerald-100 text-[11px] font-black cursor-pointer">🌲 Mega-Forest</button>
              <button id="btn-ww-lab" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-lime-500/25 border border-lime-400/70 text-lime-200 text-[11px] font-black cursor-pointer">🧪 Secret Lab</button>
              <button id="btn-ww-savanna" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-yellow-500/25 border border-yellow-400/60 text-yellow-200 text-[11px] font-black cursor-pointer">🦁 Savanna</button>
              <button id="btn-ww-city" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-200 text-[11px] font-black cursor-pointer">🏙️ 10× City</button>
              <button id="btn-ww-plaza" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-pink-500/25 border border-pink-400/65 text-pink-200 text-[11px] font-black cursor-pointer">🎡 Fun Plaza</button>
              <button id="btn-ww-pound" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-rose-600/25 border border-rose-400/60 text-rose-200 text-[11px] font-black cursor-pointer">⛓️ Pound</button>
              <button id="btn-ww-zoo" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-lime-500/20 border border-lime-400/50 text-lime-200 text-[11px] font-black cursor-pointer">🦓 Zoo</button>
              <button id="btn-ww-petstore" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-orange-500/20 border border-orange-400/50 text-orange-200 text-[11px] font-black cursor-pointer">🐾 Pet Store</button>
              <button id="btn-ww-crystal" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-violet-500/25 border border-violet-400/60 text-violet-200 text-[11px] font-black cursor-pointer">💎 Crystal</button>
              ${isBird ? `<button id="btn-ww-sky" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-sky-500/25 border border-sky-400/60 text-sky-200 text-[11px] font-black cursor-pointer">☁️ Sky 276m</button>` : ''}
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
      const bushTintEl = document.getElementById('ww-bush-tint');
      const tranqTintEl = document.getElementById('ww-tranq-tint');

      // --- INITIALIZE THREE.JS RENDERER, SCENE, LIGHTING & FOG ---
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;

      const scene = new THREE.Scene();
      const fog = new THREE.FogExp2('#9ecdf2', 0.0018);
      scene.fog = fog;

      const camera = new THREE.PerspectiveCamera(58, 16 / 9.6, 0.7, 1850);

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

      // Build 3× World (9360×6920m, Climbable Trees, Lost Extinct Island, High 232–276m Sky Kingdom!)
      const world = GEO.buildWorld(scene);

      // Ambient 3D Particles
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

      // --- PLAYER 3D RIG & NATURAL HABITAT SPAWN (NEVER SPAWN NON-OCEAN ANIMALS IN WATER!) ---
      const HABITAT_SPAWNS = {
        savanna: { x: 1360, z: -180, yaw: 0.4,  label: '🦁 Golden African Savanna' },
        jungle:  { x: -1120, z: -480, yaw: 0.8, label: '🌴 Emerald Rainforest Jungle' },
        arctic:  { x: 1620, z: -1320, yaw: -2.4, label: '❄️ Frostpeak Arctic Tundra' },
        desert:  { x: 180,  z: 1180, yaw: 0.2,  label: '🏜️ Sunbaked Redrock Desert' },
        bamboo:  { x: 1480, z: 980,  yaw: -1.2, label: '🎋 Jade Bamboo Forest' },
        swamp:   { x: -2280, z: 1280, yaw: 0.6, label: '🌿 Misty Bayou Swamp' },
        sakura:  { x: -2380, z: 40,  yaw: 1.5,  label: '🌸 Sakura Blossom Valley' },
        volcano: { x: 2560, z: 60,   yaw: -1.6, label: '🌋 Obsidian Volcano Highlands' },
        crystal: { x: -2460, z: -1580, yaw: 0.9, label: '💎 Amethyst Crystal Canyon' },
        sky:     { x: GEO.SKY_ISLANDS[0].x, z: GEO.SKY_ISLANDS[0].z + 24, y: GEO.SKY_ISLANDS[0].y + 8.5, yaw: Math.PI, label: '☁️ Soaring Sky Kingdom' },
        ocean:   { x: GEO.OCEAN_SITES.lagoon.x, z: GEO.OCEAN_SITES.lagoon.z, y: -10.5, yaw: Math.PI * 0.85, label: '🌊 Deep Blue Ocean' },
        extinct: { x: GEO.EXTINCT_ISLAND.x + 25, z: GEO.EXTINCT_ISLAND.z - 25, yaw: -0.6, label: '🦕 Lost Extinct Island' },
        meadow:  { x: GEO.DEN_POS.x - 10, z: GEO.DEN_POS.z - 8, yaw: Math.atan2(GEO.CITIES[0].x - (GEO.DEN_POS.x - 10), GEO.CITIES[0].z - (GEO.DEN_POS.z - 8)), label: '🏡 Sunny Meadow' }
      };
      const habKey = isOceanOnly ? 'ocean' : (sp.habitat || 'meadow');
      const habitatSpawn = HABITAT_SPAWNS[habKey] || HABITAT_SPAWNS.meadow;
      const spawnInWater = isOceanOnly || habKey === 'ocean';
      let startX = habitatSpawn.x;
      let startZ = habitatSpawn.z;
      // Guarantee NO land, amphibious, or bird animal EVER spawns in water (rivers, lakes, ditches, or ocean)!
      if (!spawnInWater && habKey !== 'sky') {
        const dry = GEO.findDryLandNear(startX, startZ, 280, 1.0, habKey);
        startX = dry.x;
        startZ = dry.z;
      }
      const startY = habitatSpawn.y !== undefined
        ? habitatSpawn.y
        : (GEO.getHeight(startX, startZ) + (isBird ? 2.2 : 0));
      const startYaw = habitatSpawn.yaw !== undefined ? habitatSpawn.yaw : 0;

      const scaleMap = {
        brachiosaurus: 1.88, diplodocus: 1.82, bluewhale: 1.76, megalodon: 1.72, mosasaurus: 1.66,
        spinosaurus: 1.62, mammoth: 1.58, trex: 1.58, elephant: 1.56, plesiosaur: 1.54, orca: 1.52,
        carnotaurus: 1.50, quetzalcoatlus: 1.46, woollyrhino: 1.44, buffalo: 1.42, waterbuffalo: 1.42,
        rhino: 1.40, giantgroundsloth: 1.40, hippo: 1.38, moose: 1.38, dragon: 1.36, walrus: 1.35,
        griffin: 1.34, hammerhead: 1.34, bear: 1.32, shark: 1.32, camel: 1.32, giraffe: 1.30,
        gorilla: 1.30, panda: 1.26, tiger: 1.26, terrorbird: 1.24, lion: 1.20, mantaray: 1.22,
        narwhal: 1.22, squid: 1.22, zebra: 1.18, kangaroo: 1.16, snowleopard: 1.16, cheetah: 1.14,
        panther: 1.16, cougar: 1.16, boar: 1.14, ostrich: 1.18, dodo: 0.96, koala: 0.96,
        hamster: 0.92, rabbit: 0.94, penguin: 0.96, frog: 0.88, hedgehog: 0.88, meerkat: 0.88,
        squirrel: 0.88, redsquirrel: 0.86, flyingsquirrel: 0.86, sugarglider: 0.82, treefrog: 0.80,
        gecko: 0.82, tarsier: 0.82, bushbaby: 0.82, fieldmouse: 0.78, dormouse: 0.78, lemming: 0.80,
        robin: 0.80, hummingbird: 0.78, seahorse: 0.90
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

      // --- 3D MOVING DIRT MOUND FOR UNDERGROUND BURROWING ---
      const burrowMound = new THREE.Group();
      burrowMound.visible = false;
      const dirtMat1 = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.95 });
      const dirtMat2 = new THREE.MeshStandardMaterial({ color: '#92400e', roughness: 0.92 });
      const dirtStoneMat = new THREE.MeshStandardMaterial({ color: '#a8a29e', roughness: 0.88 });
      const mainMound = new THREE.Mesh(new THREE.SphereGeometry(1.18, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), dirtMat1);
      mainMound.scale.set(1.25, 0.72, 1.38);
      mainMound.castShadow = true; mainMound.receiveShadow = true;
      burrowMound.add(mainMound);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const clod = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32 + (i % 2) * 0.1, 0), i % 2 === 0 ? dirtMat2 : dirtStoneMat);
        clod.position.set(Math.cos(a) * 1.15, 0.16, Math.sin(a) * 1.25);
        clod.rotation.set(i, i * 0.7, 0);
        burrowMound.add(clod);
      }
      const burrowRing = new THREE.Mesh(
        new THREE.RingGeometry(1.42, 1.68, 24),
        new THREE.MeshBasicMaterial({ color: '#fbbf24', side: THREE.DoubleSide, transparent: true, opacity: 0.65 })
      );
      burrowRing.rotation.x = -Math.PI / 2;
      burrowRing.position.y = 0.08;
      burrowMound.add(burrowRing);
      scene.add(burrowMound);

      // --- 🦅 3D SWOOP TARGET LOCK RETICLE & DIVE BEAM (For Predator & Chill Birds!) ---
      const swoopReticleGroup = new THREE.Group();
      swoopReticleGroup.visible = false;
      const swoopRingOuter = new THREE.Mesh(
        new THREE.RingGeometry(2.0, 2.75, 28),
        new THREE.MeshBasicMaterial({ color: '#facc15', side: THREE.DoubleSide, transparent: true, opacity: 0.95 })
      );
      swoopRingOuter.rotation.x = -Math.PI / 2;
      const swoopRingInner = new THREE.Mesh(
        new THREE.RingGeometry(0.95, 1.45, 24),
        new THREE.MeshBasicMaterial({ color: '#f97316', side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
      );
      swoopRingInner.rotation.x = -Math.PI / 2;
      const swoopBeacon = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.55, 24, 8, 1, true),
        new THREE.MeshBasicMaterial({ color: '#facc15', transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false })
      );
      swoopBeacon.position.y = 12;
      swoopReticleGroup.add(swoopRingOuter, swoopRingInner, swoopBeacon);
      scene.add(swoopReticleGroup);

      // --- 🕸️ 3D TANGLED CAPTURE NET WRAP AROUND PLAYER (When Hostile Humans Catch You With a Net!) ---
      const playerNetMesh = new THREE.Group();
      playerNetMesh.visible = false;
      const netWrapCage = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.55, 1),
        new THREE.MeshBasicMaterial({ color: '#fde68a', wireframe: true, transparent: true, opacity: 0.92 })
      );
      netWrapCage.position.y = 0.95;
      const netRim = new THREE.Mesh(
        new THREE.TorusGeometry(1.38, 0.08, 6, 18),
        new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.7 })
      );
      netRim.rotation.x = Math.PI / 2; netRim.position.y = 0.25;
      playerNetMesh.add(netWrapCage, netRim);
      playerRig.root.add(playerNetMesh);

      // --- 💖 3D PET ADOPTER LEASH LINE (Visible When Adopted From Paw Palace Pet Store Before You Escape!) ---
      const leashPts = new Float32Array(6);
      const leashGeo = new THREE.BufferGeometry();
      leashGeo.setAttribute('position', new THREE.BufferAttribute(leashPts, 3));
      const adopterLeashLine = new THREE.Line(
        leashGeo,
        new THREE.LineBasicMaterial({ color: '#f43f5e', linewidth: 2 })
      );
      adopterLeashLine.visible = false;
      scene.add(adopterLeashLine);

      const player = {
        x: startX,
        y: startY,
        z: startZ,
        vy: 0,
        zHeight: isBird ? Math.max(2.2, startY - GEO.getHeight(startX, startZ)) : 0,
        yaw: startYaw,
        speed: 0,
        lastMoveSpd: 0,
        hp: playerMaxHpInit,
        maxHp: playerMaxHpInit,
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
        burrowed: false,
        sliding: false,
        rolling: false,
        preyTurbo: false,      // Pressable 3× Speed Boost toggle for Prey animals!
        preyTurboTrailT: 0,
        climbingTree: null,
        perchedTree: null,
        climbAngle: 0,
        climbCd: 0,
        slideTrailT: 0,
        rollHitCd: 0,
        wasInWater: spawnInWater,
        swimRippleT: 0,
        hiddenInBush: false,
        stealthBreakT: 0,
        tranqTimer: 0,
        tranqSleep: 0,
        attackedHuman: false,  // Chill animals stay peaceful with humans until they attack a human!
        netTimer: 0,           // Trapped in a hostile human's 3D Capture Net!
        netImmune: 0,
        petStoreState: null,   // null | 'caged' (in 5-Cage Animal Adoption Center) | 'at_owner_house' (inside Adopter's House, ready to ESCAPE!)
        petAdoptProg: 0,       // 0..1 adoption progress bar while in Animal Adoption Center
        petEscapeGrace: 0,     // Seconds after escaping where humans can't re-scoop you immediately
        petStoreCaptures: 0,
        petStoreEscapes: 0,
        inSkyBannerShown: habKey === 'sky',
        inOceanBannerShown: habKey === 'ocean',
        packCd: 0,
        poundCaptures: 0,
        lastRespawn: 'home',
        swoopPicking: false,
        swoopCandidates: [],
        swoopPickIdx: 0,
        swoopState: null,      // { phase: 'dive'|'ascend', target, startX, startY, startZ, endX, endY, endZ, t, dur }
        swoopCarry: null,      // { target, timer }
        swoopCd: 0,
        swingingVine: null,    // { vine, angle, angVel, swingDir, gripLen }
        vineLaunch: null,      // { vx, vz, timer, lastVineId }
        vineCd: 0,
        labState: null,        // null | 'in_cell' | 'experimenting'
        labTimer: 0,
        labBreakTaps: 0,
        labImmunity: 0,
        labCaptures: 0,
        mutation: null,        // null | { id, kind: 'good'|'bad', name, icon, color, desc, speedMult, atkMult, dmgTakenMult, scaleMult, jumpMult, oneLeg, nuclear, dizzy }
        baseMaxHp: playerMaxHpInit,
        cds: { m1: 0, m2: 0, m3: 0, m4: 0, m5: 0 }
      };

      // Glowing 3D Mutation Aura Sphere attached to player (lights up neon green for ☢️ Nuclear Powers, cyan for Hyper-Speed, purple for Plasma/Dizzy!)
      const mutationAuraMat = new THREE.MeshBasicMaterial({ color: '#22c55e', transparent: true, opacity: 0.34, wireframe: true });
      const mutationAura = new THREE.Mesh(new THREE.IcosahedronGeometry(1.75, 1), mutationAuraMat);
      mutationAura.position.y = 1.05;
      mutationAura.visible = false;
      playerRig.root.add(mutationAura);

      let camYaw = player.yaw;
      let camPitch = spawnInWater ? 0.18 : 0.28;
      let camDist = 15.0;
      let camTarget = new THREE.Vector3(player.x, player.y + 1.8, player.z);
      let dayPhase = 0;
      let dayCycleT = 0;
      const dayPhaseDurs = [68, 18, 68]; // Automatic Day (68s) -> Sunset (18s) -> Night (68s) -> Day!
      const timeLabels = ['☀️ Day', '🌇 Sunset', '🌙 Night'];
      function setDayPhase(nextPhase, announce = true) {
        dayPhase = ((nextPhase % 3) + 3) % 3;
        dayCycleT = 0;
        const tBtn = document.getElementById('btn-ww-time');
        if (tBtn) tBtn.textContent = timeLabels[dayPhase];
        if (announce && dayPhase === 2) {
          showBanner('🌙 NIGHTFALL! Evil Scientists are rolling out of the Deep Forest Secret Lab in their 10-Animal Capture Van!', 4.8);
        } else if (announce && dayPhase === 0) {
          showBanner('☀️ SUNRISE! Daytime returns — Evil Scientists are heading back to the Secret Bio-Lab!', 3.2);
        }
      }

      let bannerTimer = 4.8;
      function showBanner(msg, dur = 3.2) {
        bannerEl.textContent = msg;
        bannerEl.style.opacity = '1';
        bannerTimer = dur;
      }
      showBanner(`${sp.icon} Spawned in your natural habitat: ${habitatSpawn.label}! Roam wild mountains, waterfalls & enterable cities packed with 15× more prey!`, 5.2);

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

      // --- ABUNDANT 3-TIER ECOSYSTEM + 15× PREY + LIVING ANIMAL GROUPS ACROSS 11 BIOMES + OCEAN + LOST EXTINCT ISLAND! ---
      const wilds = [];
      const predators = [];
      const groups = [];
      const biomePools = {
        meadow:   ['bunny', 'meadow_deer', 'wild_squirrel', 'wild_koala', 'wild_quokka', 'chill_capybara', 'chill_bison', 'chill_tortoise', 'raccoon', 'timber_wolf', 'wild_cougar'],
        savanna:  ['zebra_prey', 'wild_impala', 'savanna_wildebeest', 'wild_gazelle', 'chill_giraffe', 'chill_elephant', 'chill_rhino', 'savanna_ostrich', 'savanna_warthog', 'savanna_lion', 'savanna_cheetah', 'wild_hyena'],
        jungle:   ['jungle_monkey', 'wild_koala', 'wild_squirrel', 'wild_flamingo', 'chill_gorilla', 'chill_elephant', 'chill_hippo', 'chill_capybara', 'croc', 'viper', 'boar', 'wild_panther'],
        arctic:   ['arctic_hare', 'penguin', 'wild_squirrel', 'chill_walrus', 'chill_moose', 'chill_yak', 'icewolf', 'grizzly'],
        desert:   ['meerkat_prey', 'wild_gazelle', 'wild_impala', 'wild_quokka', 'desert_camel', 'chill_kangaroo', 'chill_tortoise', 'scorpion', 'coyote', 'komodo'],
        sakura:   ['sakura_stag', 'bunny', 'wild_squirrel', 'wild_koala', 'wild_flamingo', 'chill_capybara', 'bamboo_panda', 'chill_giraffe', 'sakura_fox', 'wild_cougar'],
        volcano:  ['wild_gazelle', 'desert_camel', 'chill_rhino', 'chill_bison', 'lava_drake', 'ember_lion'],
        swamp:    ['swamp_frog', 'wild_turtle', 'wild_flamingo', 'chill_hippo', 'chill_capybara', 'chill_tortoise', 'swamp_gator', 'viper', 'croc'],
        mushroom: ['mush_koala', 'wild_squirrel', 'wild_quokka', 'chill_capybara', 'chill_tortoise', 'spore_boar', 'glow_fox'],
        bamboo:   ['jungle_monkey', 'wild_koala', 'wild_squirrel', 'bamboo_panda', 'chill_elephant', 'chill_yak', 'bamboo_tiger'],
        crystal:  ['crystal_hare', 'crystal_elk', 'wild_gazelle', 'chill_moose', 'chill_yak', 'crystal_wolf', 'crystal_drake']
      };

      // --- 🐾 NPC SPECIES ABILITY ENGINE (Wild NPCs & Packmates use Pounce, Burrow, Roll, Slide, Climb, Vine Swing, Water Jet & Bird Swoop!) ---
      const PLAYABLE_BY_ID = new Map(AN.PLAYABLE.map(p => [p.id, p]));
      const npcWaterShots = [];
      const npcWaterGeo = new THREE.SphereGeometry(0.46, 8, 8);
      const npcWaterMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
      const npcDirtGeo = new THREE.SphereGeometry(1.02, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.55);
      const npcDirtMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.95 });
      const npcDirtRingGeo = new THREE.RingGeometry(1.15, 1.42, 18);
      const npcDirtRingMat = new THREE.MeshBasicMaterial({ color: '#d97706', side: THREE.DoubleSide, transparent: true, opacity: 0.72 });

      function createNpcBurrowMound() {
        const g = new THREE.Group();
        const m = new THREE.Mesh(npcDirtGeo, npcDirtMat);
        m.scale.set(1.22, 0.72, 1.32);
        const r = new THREE.Mesh(npcDirtRingGeo, npcDirtRingMat);
        r.rotation.x = -Math.PI / 2; r.position.y = 0.08;
        g.add(m, r);
        g.visible = false;
        scene.add(g);
        return g;
      }

      function getNpcAbilities(shape, role, flying, aquatic) {
        const lookupId = shape === 'bunny' ? 'rabbit' : shape === 'fish' ? 'clownfish' : shape;
        const pSp = PLAYABLE_BY_ID.get(lookupId);
        const isPrey = role === 'prey';
        const canPounce = !!(pSp?.canPounce || ['bunny', 'rabbit', 'cougar', 'lion', 'tiger', 'panther', 'wolf', 'fox', 'cheetah', 'hyena', 'velociraptor', 'sabertooth', 'gazelle', 'stag', 'frog', 'kangaroo', 'meerkat'].includes(shape));
        const canBurrow = !!(pSp?.canBurrow || ['bunny', 'rabbit', 'meerkat', 'squirrel', 'hamster', 'hedgehog', 'fox'].includes(shape));
        const canRoll = !!(pSp?.canRoll || ['bunny', 'rabbit', 'meerkat', 'hamster', 'hedgehog'].includes(shape));
        const canSlide = !!(pSp?.canSlide || ['penguin', 'seal', 'walrus', 'otter'].includes(shape));
        const canClimb = !!(pSp?.canClimb || ['monkey', 'koala', 'squirrel', 'gorilla', 'panther', 'bear', 'chameleon', 'cat'].includes(shape));
        const canWaterJet = !isPrey && !!(aquatic || pSp?.isAquatic || ['croc', 'hippo', 'shark', 'hammerhead', 'octopus', 'megalodon', 'orca', 'dolphin', 'otter'].includes(shape));
        const canSwoop = !isPrey && !!flying;
        return { canPounce, canBurrow, canRoll, canSlide, canClimb, canSwingVines: canClimb, canWaterJet, canSwoop };
      }

      function fireNpcWaterJet(src, tx, ty, tz, fromPack = false) {
        const dx = tx - src.x, dy = (ty + 0.8) - (src.y + 1.0), dz = tz - src.z;
        const d = Math.hypot(dx, dy, dz) || 1;
        const spd = 44;
        const mesh = new THREE.Mesh(npcWaterGeo, npcWaterMat);
        const sx = src.x + (dx / d) * 1.4, sy = src.y + 1.0, sz = src.z + (dz / d) * 1.4;
        mesh.position.set(sx, sy, sz);
        scene.add(mesh);
        npcWaterShots.push({
          mesh, x: sx, y: sy, z: sz,
          vx: (dx / d) * spd, vy: (dy / d) * spd + 2.2, vz: (dz / d) * spd,
          life: 1.35, trailT: 0,
          dmg: Math.max(12, Math.round((src.dmg || 22) * 0.85)),
          fromPack,
          ownerName: src.displayName || src.name || 'Water Animal'
        });
        spawnBurstVfx(sx, sy, sz, '#38bdf8', 5);
        A.whoosh();
      }

      function ensureWildRig(w) {
        if (!w || w.rig) return w;
        const rs = w._rigSpec;
        const rig = M3.createAnimalRig(w.shape, {
          bodyCol: rs.bodyCol,
          bellyCol: rs.bellyCol,
          earCol: rs.earCol,
          scale: rs.scale,
          boss: w.isBoss,
          angry: w.isPredator
        });
        rig.root.position.set(w.x, w.y, w.z);
        rig.root.rotation.y = w.yaw;
        scene.add(rig.root);
        const bar = M3.createHealthBarSprite(w.displayName, w.isBoss);
        bar.sprite.position.set(0, w.isBoss ? 5.6 : 2.85, 0);
        bar.sprite.visible = w.isBoss || rs.alwaysShowBar;
        bar.update(w.hp, w.maxHp, w.isBoss ? '#facc15' : w.isPredator ? '#ef4444' : w.isChill ? '#38bdf8' : '#22c55e');
        rig.root.add(bar.sprite);
        w.rig = rig;
        w.bar = bar;
        w.baseScale = rig.root.scale.x || 1;
        return w;
      }

      function spawnWild(specKey, x, z, isBoss = false, customY = null, extraOpts = null) {
        const spec = AN.WILD_SPECIES[specKey];
        if (!spec) return null;
        // Guarantee NO land animal (including bosses, herds & wilds) EVER spawns in water (ocean, lake, river, or ditch)!
        if (!spec.aquatic && !spec.flying && !extraOpts?.enclosure && customY === null) {
          const dry = GEO.findDryLandNear(x, z, 240, 0.95);
          x = dry.x; z = dry.z;
        }
        const y = customY !== null ? customY : Math.max(GEO.WATER_Y + (spec.aquatic ? -4 : 0.95), GEO.getHeight(x, z));
        const role = extraOpts?.roleOverride || spec.role || (spec.hostile ? 'predator' : 'prey');
        const isPredator = role === 'predator';
        const isChill = role === 'chill';
        const shape = extraOpts?.shapeOverride || spec.shape;
        const rigSpec = {
          bodyCol: extraOpts?.colOverride || spec.col,
          bellyCol: extraOpts?.bellyOverride || spec.belly,
          earCol: extraOpts?.colOverride || spec.col,
          scale: extraOpts?.scaleOverride || (isBoss ? 2.4 : (spec.r / 20)),
          alwaysShowBar: !!(extraOpts && extraOpts.alwaysShowBar)
        };
        const lazyRig = !!(extraOpts && extraOpts.lazyRig && !isBoss);
        const tagPrefix = extraOpts?.tagPrefix || (isBoss ? '' : isPredator ? '🔥 Predator · ' : isChill ? '😌 Chill · ' : '🌿 Prey · ');
        const displayName = tagPrefix + (extraOpts?.nameOverride || spec.name);
        const maxHp = Math.round((extraOpts?.hpOverride || spec.hp) * (isWildDiff ? 1.0 : 0.80));
        const abilities = getNpcAbilities(shape, role, !!spec.flying, !!spec.aquatic);
        const wObj = {
          key: specKey, spec, shape, abilities, displayName, role, isPredator, isChill, isBoss,
          flying: !!spec.flying, aquatic: !!spec.aquatic,
          lazyRig, _rigSpec: rigSpec,
          enclosure: extraOpts?.enclosure || null,
          group: extraOpts?.group || null,
          isLeader: !!extraOpts?.isLeader,
          formAngle: extraOpts?.formAngle || 0,
          formDist: extraOpts?.formDist || 0,
          rig: null, bar: null, baseScale: rigSpec.scale || 1,
          x, y, z, homeX: x, homeY: y, homeZ: z,
          yaw: extraOpts?.yawOverride ?? (Math.random() * Math.PI * 2),
          hp: maxHp, maxHp,
          dmg: role === 'prey' ? 0 : Math.round((extraOpts?.dmgOverride ?? spec.dmg) * (isWildDiff ? 1.0 : 0.78)),
          spd: (spec.spd / 14) * (role === 'prey' ? 3.0 : 1.0) * (isWildDiff ? 1.0 : 0.88),
          hitCd: 0, stun: 0, atkAnim: 0, provokedTimer: 0,
          hiddenInBush: false, bushHome: null, ambushCd: 0,
          // Full NPC species ability state (Pounce, Burrow, Roll, Slide, Climb, Vine Swing, Water Jet & Bird Swoop!)
          abilityCd: 1.5 + Math.random() * 2.5,
          pounceState: null,
          burrowTimer: 0,
          burrowMound: null,
          rollTimer: 0,
          slideTimer: 0,
          climbState: null,
          vineState: null,
          swoopState: null,
          lastAbility: null,
          wanderA: Math.random() * Math.PI * 2,
          wanderT: 1 + Math.random() * 3,
          alive: true, respawnT: 0
        };
        if (!lazyRig) ensureWildRig(wObj);
        wilds.push(wObj);
        if (isPredator) predators.push(wObj);
        return wObj;
      }

      // Spawn a Living Traveling Animal Group (Herd, Pack, Pride, Clan, Tower, Flock, Pod, Colony or School!)
      function spawnGroup(specKey, count, cx, cz, groupLabel, spread = 13, customY = null, tagPrefixOverride = null) {
        const spec = AN.WILD_SPECIES[specKey];
        if (!spec || count < 2) return null;
        if (!spec.aquatic && !spec.flying && customY === null) {
          const dryC = GEO.findDryLandNear(cx, cz, 240, 0.95);
          cx = dryC.x; cz = dryC.z;
        }
        const role = spec.role || (spec.hostile ? 'predator' : 'prey');
        const isPredator = role === 'predator';
        const isChill = role === 'chill';
        const baseYaw = Math.random() * Math.PI * 2;
        const travelRange = spec.aquatic ? 85 : (isPredator ? 120 : 100);
        const initA = baseYaw;
        const initDist = 38 + Math.random() * 35;
        let wpX = cx + Math.sin(initA) * initDist;
        let wpZ = cz + Math.cos(initA) * initDist;
        if (!spec.aquatic && !spec.flying && GEO.isWaterAt(wpX, wpZ)) { wpX = cx; wpZ = cz; }

        const g = {
          id: 'grp_' + groups.length,
          specKey,
          label: groupLabel,
          role,
          aquatic: !!spec.aquatic,
          flying: !!spec.flying,
          homeX: cx, homeZ: cz,
          wpX, wpZ,
          wpTimer: 4 + Math.random() * 4,
          travelRange,
          alertTimer: 0,
          fleeTimer: 0,
          fleeDirX: 1, fleeDirZ: 0,
          provokedTimer: 0,
          leader: null,
          members: []
        };

        const groupTag = tagPrefixOverride || (
          spec.aquatic ? '🌊 School · '
          : isPredator ? (groupLabel.includes('Pride') ? '🔥 Pride · ' : groupLabel.includes('Clan') ? '🔥 Clan · ' : '🔥 Pack · ')
          : isChill ? (groupLabel.includes('Tower') ? '😌 Tower · ' : groupLabel.includes('Pod') ? '😌 Pod · ' : groupLabel.includes('Flock') ? '😌 Flock · ' : '😌 Herd · ')
          : (groupLabel.includes('Colony') ? '🌿 Colony · ' : groupLabel.includes('Mob') ? '🌿 Mob · ' : '🌿 Herd · ')
        );

        for (let m = 0; m < count; m++) {
          let formAngle = 0, formDist = 0, mx = cx, mz = cz;
          if (m > 0) {
            const ring = Math.floor((m - 1) / 4) + 1;
            const slotIdx = (m - 1) % 4;
            // Natural traveling formation fanning behind & beside the leader
            formAngle = Math.PI + (slotIdx - 1.5) * 0.62 + ((m % 2 === 0 ? 1 : -1) * 0.14);
            formDist = 4.6 + ring * (spread * 0.36) + (slotIdx % 2) * 1.4;
            const worldA = baseYaw + formAngle;
            mx = cx + Math.sin(worldA) * formDist;
            mz = cz + Math.cos(worldA) * formDist;
            if (!spec.aquatic && !spec.flying && (GEO.isWaterAt(mx, mz) || GEO.getHeight(mx, mz) < GEO.WATER_Y + 0.95)) {
              const dryM = GEO.findDryLandNear(mx, mz, 90, 0.95);
              mx = dryM.x; mz = dryM.z;
            }
          }
          const my = customY !== null ? customY + (m % 3 - 1) * 0.8 : null;
          const member = spawnWild(specKey, mx, mz, false, my, {
            tagPrefix: groupTag,
            group: g,
            isLeader: m === 0,
            formAngle,
            formDist,
            yawOverride: baseYaw
          });
          if (member) {
            g.members.push(member);
            if (m === 0) g.leader = member;
          }
        }
        if (g.members.length > 0) groups.push(g);
        return g;
      }

      // 8 Colossal Alpha Bosses (Jungle, Arctic, Desert, 🦁 GOLDEN SAVANNA PRIDE ROCK, High Sky Kingdom, Atlantis Ocean, Crystal Canyon & 🦕 LOST EXTINCT ISLAND!)
      spawnWild('boss_jungle',  GEO.LANDMARKS[0].x + 32, GEO.LANDMARKS[0].z + 28, true);
      spawnWild('boss_arctic',  GEO.LANDMARKS[1].x + 28, GEO.LANDMARKS[1].z - 24, true);
      spawnWild('boss_desert',  GEO.LANDMARKS[2].x + 32, GEO.LANDMARKS[2].z - 26, true);
      spawnWild('boss_savanna', GEO.LANDMARKS[4].x - 24, GEO.LANDMARKS[4].z + 24, true);
      spawnWild('boss_sky',     GEO.SKY_ISLANDS[0].x, GEO.SKY_ISLANDS[0].z - 34, true, GEO.SKY_ISLANDS[0].y + 14);
      spawnWild('boss_ocean',   GEO.OCEAN_SITES.atlantis.x + 16, GEO.OCEAN_SITES.atlantis.z + 12, true, -11.5);
      spawnWild('boss_crystal', GEO.LANDMARKS[3].x + 30, GEO.LANDMARKS[3].z + 26, true);
      spawnWild('boss_extinct', GEO.EXTINCT_ISLAND.x + 24, GEO.EXTINCT_ISLAND.z - 24, true);

      // 12 Soaring Sky Kingdom Birds at Y = 232–276m!
      GEO.SKY_ISLANDS.slice(1).forEach((isl, idx) => {
        const k = idx % 4 === 0 ? 'sky_griffin' : idx % 4 === 1 ? 'sky_swan' : idx % 4 === 2 ? 'sky_hawk' : 'sky_owl';
        spawnWild(k, isl.x, isl.z, false, isl.y + 6.5);
      });
      spawnWild('sky_griffin', GEO.SKY_ISLANDS[0].x + 28, GEO.SKY_ISLANDS[0].z + 18, false, GEO.SKY_ISLANDS[0].y + 9);
      spawnWild('sky_swan',    GEO.SKY_ISLANDS[0].x - 26, GEO.SKY_ISLANDS[0].z + 18, false, GEO.SKY_ISLANDS[0].y + 8);

      // 50 Underwater 3D Creatures across Dive Lagoon, 7 Scenic Lakes, Atlantis, Shipwreck, Deep Ocean & Lost Extinct Island Seas!
      const oceanPool = ['reef_fish', 'reef_fish', 'manta', 'jellyfish', 'chill_whale', 'wild_shark', 'wild_hammer', 'sea_octopus'];
      for (let i = 0; i < 50; i++) {
        let ox, oz, pickKey = oceanPool[i % oceanPool.length];
        if (i < 7) {
          oz = -120 + Math.random() * 240;
          ox = GEO.riverX(oz) + (Math.random() - 0.5) * 30;
        } else if (i < 21) {
          const lk = GEO.LAKES[i % GEO.LAKES.length];
          const a = Math.random() * Math.PI * 2, rad = Math.random() * lk.r * 0.65;
          ox = lk.x + Math.cos(a) * rad;
          oz = lk.z + Math.sin(a) * rad;
        } else if (i < 31) {
          const site = i % 2 === 0 ? GEO.OCEAN_SITES.atlantis : GEO.OCEAN_SITES.shipwreck;
          ox = site.x + (Math.random() - 0.5) * 120;
          oz = site.z + (Math.random() - 0.5) * 120;
        } else if (i < 39) {
          // Prehistoric sea monsters patrolling the remote waters surrounding Lost Extinct Island!
          const a = (i / 8) * Math.PI * 2;
          const rad = GEO.EXTINCT_ISLAND.r + 55 + Math.random() * 140;
          ox = GEO.EXTINCT_ISLAND.x + Math.cos(a) * rad;
          oz = GEO.EXTINCT_ISLAND.z + Math.sin(a) * rad;
          pickKey = i % 2 === 0 ? 'ext_plesio' : 'ext_megalodon';
        } else {
          ox = (Math.random() - 0.5) * 7600;
          oz = 1740 + Math.random() * 1420;
          if (GEO.isOnExtinctIsland(ox, oz)) continue;
        }
        const floorY = GEO.getHeight(ox, oz);
        if (floorY > GEO.WATER_Y - 2.0) continue;
        const swimY = Math.min(GEO.WATER_Y - 2.2, floorY + 2.5 + Math.random() * Math.max(2, (GEO.WATER_Y - floorY) - 5));
        spawnWild(pickKey, ox, oz, false, swimY);
      }

      // 20 LIVE WILD EXTINCT ANIMALS ON REMOTE LOST EXTINCT ISLAND!
      {
        const extRoster = [
          'ext_dodo', 'ext_dodo', 'ext_para', 'ext_para', 'ext_brachio', 'ext_brachio',
          'ext_tricera', 'ext_tricera', 'ext_stego', 'ext_mammoth', 'ext_ankylo',
          'ext_raptor', 'ext_raptor', 'ext_sabertooth', 'ext_carno', 'ext_spino', 'ext_trex',
          'ext_ptero', 'ext_ptero', 'ext_dodo'
        ];
        extRoster.forEach((ek, idx) => {
          const a = (idx / extRoster.length) * Math.PI * 2 + 0.25;
          const rad = ek === 'ext_ptero' ? 65 + (idx % 3) * 30 : 52 + (idx % 5) * 32;
          let ex = GEO.EXTINCT_ISLAND.x + Math.cos(a) * rad;
          let ez = GEO.EXTINCT_ISLAND.z + Math.sin(a) * rad;
          // Keep clear of lava caldera center
          if (Math.hypot(ex - (GEO.EXTINCT_ISLAND.x - 28), ez - (GEO.EXTINCT_ISLAND.z + 36)) < 48) {
            ex += 70; ez -= 55;
          }
          const baseY = GEO.getHeight(ex, ez);
          const customY = ek === 'ext_ptero' ? Math.max(22, baseY + 18) : null;
          spawnWild(ek, ex, ez, false, customY);
        });
      }

      // =========================================================================
      // 🦁 LIVING TRAVELING ANIMAL GROUPS — GOLDEN AFRICAN SAVANNA & WORLDWIDE!
      // Herds, Packs, Prides, Clans, Towers, Flocks, Pods, Colonies & Fish Schools!
      // =========================================================================
      // --- 🦁 GOLDEN AFRICAN SAVANNA HERDS, PRIDES & CLANS (East of Pawville, around Savanna Watering Hole & Pride Rock!) ---
      spawnGroup('zebra_prey',        14, 1300, -170, 'Savanna Zebra Mega-Herd', 22);
      spawnGroup('zebra_prey',        12, 1250, -260, 'Watering Hole Zebra Herd',20);
      spawnGroup('savanna_wildebeest', 5, 1140, -320, 'Wildebeest Stampede Herd',15);
      spawnGroup('wild_impala',        5, 1390,   60, 'Savanna Impala Herd',     13);
      spawnGroup('wild_gazelle',       5, 1740,   45, 'Golden Gazelle Herd',     13);
      spawnGroup('chill_giraffe',      4, 1415, -260, 'Savanna Giraffe Tower',   16);
      spawnGroup('chill_elephant',     4, 1585, -105, 'Savanna Elephant Herd',   18);
      spawnGroup('chill_hippo',        3, 1465,  -22, 'Watering Hole Hippo Pod', 14);
      spawnGroup('chill_rhino',        3, 1850, -190, 'Armored Rhino Crash',     15);
      spawnGroup('savanna_ostrich',    4, 1280,  140, 'Savanna Ostrich Flock',   14);
      spawnGroup('savanna_warthog',    3, 1180, -340, 'Savanna Warthog Sounder', 12);
      spawnGroup('savanna_lion',       4, 1630, -215, 'Pride Rock Lion Pride',   14);
      spawnGroup('savanna_lion',       3, 1910, -430, 'Eastern Savanna Pride',   14);
      spawnGroup('wild_hyena',         4, 1745, -470, 'Spotted Hyena Clan',      13);
      spawnGroup('savanna_cheetah',    3, 1085, -455, 'Savanna Cheetah Coalition',14);

      // --- 🐺 WORLDWIDE PACKS, HERDS, COLONIES & SCHOOLS ACROSS ALL OTHER BIOMES! ---
      // Near-Den & Meadow-to-Savanna border groups so players spot living herds & wolf packs right away!
      spawnGroup('zebra_prey',        10,  545,   15, 'Border Zebra Herd',       18);
      spawnGroup('meadow_deer',        4,  495,  148, 'Meadow Deer Herd',        12);
      spawnGroup('timber_wolf',        5,  585, -225, 'Timber Wolf Pack',        13);
      spawnGroup('timber_wolf',        4, -680, -340, 'Forest Timber Wolf Pack', 13);
      spawnGroup('chill_bison',        4,  790,  210, 'Prairie Bison Herd',      15);
      spawnGroup('chill_capybara',     4,  360,  215, 'Chill Capybara Squad',    12);
      // Arctic Packs & Colonies
      spawnGroup('icewolf',            5, 1680, -1240,'Dire Snow Wolf Pack',     14);
      spawnGroup('penguin',            5, 2210,  -980,'Emperor Penguin Colony',  12);
      spawnGroup('chill_walrus',       3, 2360, -1120,'Arctic Walrus Pod',       14);
      // Crystal Canyon Pack
      spawnGroup('crystal_wolf',       4, GEO.LANDMARKS[3].x + 95, GEO.LANDMARKS[3].z - 70, 'Prism Crystal Wolf Pack', 14);
      // Desert Packs & Caravans
      spawnGroup('coyote',             4, -180, 1140, 'Desert Coyote Pack',      13);
      spawnGroup('desert_camel',       3,  240, 1180, 'Desert Camel Caravan',    14);
      spawnGroup('meerkat_prey',       4, -460, 1210, 'Desert Meerkat Mob',      11);
      // Lost Extinct Island Dinosaur Packs & Herds!
      spawnGroup('ext_raptor',         4, GEO.EXTINCT_ISLAND.x + 88, GEO.EXTINCT_ISLAND.z - 62, 'Velociraptor Pack', 12);
      spawnGroup('ext_tricera',        3, GEO.EXTINCT_ISLAND.x - 95, GEO.EXTINCT_ISLAND.z - 42, 'Triceratops Herd',  14);
      spawnGroup('ext_para',           4, GEO.EXTINCT_ISLAND.x + 68, GEO.EXTINCT_ISLAND.z + 86, 'Parasaur Herd',     13);
      // Underwater Ocean Fish School near Deep Sunken Atlantis!
      spawnGroup('reef_fish',          8, GEO.OCEAN_SITES.atlantis.x + 55, GEO.OCEAN_SITES.atlantis.z - 35, 'Coral Reef Fish School', 12, -24.0);

      // 195 Wild Land Prey, Chill Neutral & Fierce Predators across ALL 11 Biomes (3× Map!)
      for (let i = 0; i < 195; i++) {
        let wx = 0, wz = 0, ok = false;
        for (let tries = 0; tries < 25; tries++) {
          wx = (Math.random() - 0.5) * (GEO.HALF_W * 2 - 220);
          wz = (Math.random() - 0.5) * (GEO.HALF_D * 2 - 220);
          if (GEO.isWaterAt(wx, wz) || GEO.isOnExtinctIsland(wx, wz)) continue;
          if (Math.hypot(wx - startX, wz - startZ) < 28) continue;
          let inCity = false;
          for (const c of GEO.CITIES) { if (Math.abs(wx - c.x) < c.rx + 18 && Math.abs(wz - c.z) < c.rz + 18) inCity = true; }
          if (!inCity) { ok = true; break; }
        }
        if (!ok) continue;
        const b = GEO.getBiome(wx, wz);
        const pool = biomePools[b] || biomePools.meadow;
        spawnWild(pool[i % pool.length], wx, wz, false);
      }

      // 🐇🦌🦓 15× MORE PREY ANIMALS ACROSS ALL 11 GROUND BIOMES, EXTINCT ISLAND & DEEP OCEAN (Fast Proximity-Streamed 3D Rigs!)
      {
        const preyBiomePools = {
          meadow:   ['bunny', 'meadow_deer', 'wild_squirrel', 'wild_koala', 'wild_quokka'],
          savanna:  ['zebra_prey', 'wild_impala', 'savanna_wildebeest', 'wild_gazelle', 'meerkat_prey'],
          jungle:   ['jungle_monkey', 'wild_koala', 'wild_squirrel', 'wild_flamingo', 'swamp_frog'],
          arctic:   ['arctic_hare', 'penguin', 'wild_squirrel'],
          desert:   ['meerkat_prey', 'wild_gazelle', 'wild_impala', 'wild_quokka'],
          sakura:   ['sakura_stag', 'bunny', 'wild_squirrel', 'wild_koala', 'wild_flamingo'],
          volcano:  ['wild_gazelle', 'wild_impala', 'meerkat_prey', 'wild_quokka'],
          swamp:    ['swamp_frog', 'wild_flamingo', 'bunny', 'wild_quokka'],
          mushroom: ['mush_koala', 'wild_squirrel', 'wild_quokka', 'bunny'],
          bamboo:   ['jungle_monkey', 'wild_koala', 'wild_squirrel', 'meadow_deer'],
          crystal:  ['crystal_hare', 'crystal_elk', 'wild_gazelle'],
          extinct:  ['ext_dodo', 'ext_para']
        };
        const isInAnyCity = (x, z) => {
          for (let ci = 0; ci < GEO.CITIES.length; ci++) {
            const c = GEO.CITIES[ci];
            if (Math.abs(x - c.x) < c.rx + 18 && Math.abs(z - c.z) < c.rz + 18) return true;
          }
          return false;
        };

        // 1) 2,600 Dry-Land Biome-Matched Prey distributed across the entire 3× continent!
        for (let i = 0; i < 2600; i++) {
          let wx = 0, wz = 0, ok = false;
          for (let tries = 0; tries < 12; tries++) {
            wx = (Math.random() - 0.5) * (GEO.HALF_W * 2 - 220);
            wz = (Math.random() - 0.5) * (GEO.HALF_D * 2 - 220);
            if (GEO.isWaterAt(wx, wz) || GEO.isOnExtinctIsland(wx, wz)) continue;
            if (GEO.getHeight(wx, wz) < GEO.WATER_Y + 0.95) continue;
            if (isInAnyCity(wx, wz)) continue;
            ok = true; break;
          }
          if (!ok) continue;
          const b = GEO.getBiome(wx, wz);
          const pPool = preyBiomePools[b] || preyBiomePools.meadow;
          spawnWild(pPool[i % pPool.length], wx, wz, false, null, { lazyRig: true });
        }

        // 2) 330 Dense Habitat-Hub Prey (30 around EVERY biome spawn zone & Lost Extinct Island so 15× prey are visible immediately!)
        const hubKeys = ['meadow', 'savanna', 'jungle', 'arctic', 'desert', 'bamboo', 'swamp', 'sakura', 'volcano', 'crystal', 'extinct'];
        hubKeys.forEach(hk => {
          const hub = HABITAT_SPAWNS[hk];
          if (!hub) return;
          const pPool = preyBiomePools[hk] || preyBiomePools.meadow;
          const maxRad = hk === 'extinct' ? 140 : 310;
          for (let i = 0; i < 30; i++) {
            let wx = hub.x, wz = hub.z, ok = false;
            for (let tries = 0; tries < 12; tries++) {
              const a = Math.random() * Math.PI * 2;
              const rad = 22 + Math.random() * maxRad;
              wx = hub.x + Math.cos(a) * rad;
              wz = hub.z + Math.sin(a) * rad;
              if (GEO.isWaterAt(wx, wz) || GEO.getHeight(wx, wz) < GEO.WATER_Y + 0.95) continue;
              if (isInAnyCity(wx, wz)) continue;
              ok = true; break;
            }
            if (!ok) continue;
            spawnWild(pPool[i % pPool.length], wx, wz, false, null, { lazyRig: true });
          }
        });

        // 3) 180 Extra Underwater Ocean Prey (Reef Fish, Manta Rays & Sea Turtles across the Deep Ocean!)
        const oceanPreyKeys = ['reef_fish', 'manta', 'wild_turtle'];
        for (let i = 0; i < 180; i++) {
          const ox = (Math.random() - 0.5) * 7400;
          const oz = 1720 + Math.random() * 1400;
          if (GEO.isOnExtinctIsland(ox, oz)) continue;
          const floorY = GEO.getHeight(ox, oz);
          if (floorY > GEO.WATER_Y - 2.5) continue;
          const swimY = Math.min(GEO.WATER_Y - 2.4, floorY + 2.8 + Math.random() * Math.max(2, (GEO.WATER_Y - floorY) - 5.5));
          spawnWild(oceanPreyKeys[i % oceanPreyKeys.length], ox, oz, false, swimY, { lazyRig: true });
        }
      }

      // Extra Crystal Canyon Prey, Chill & Predators near the Grand Amethyst Citadel!
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const rad = 55 + Math.random() * 170;
        const cx = GEO.LANDMARKS[3].x + Math.cos(a) * rad, cz = GEO.LANDMARKS[3].z + Math.sin(a) * rad;
        if (!GEO.isWaterAt(cx, cz)) {
          spawnWild(['crystal_hare', 'crystal_elk', 'chill_moose', 'crystal_wolf', 'crystal_drake'][i % 5], cx, cz, false);
        }
      }

      // Nearby Meadow Prey, Chill Neutral & Predator right outside Den so the 3-tier ecosystem is alive immediately!
      spawnWild('bunny',          GEO.DEN_POS.x - 18, GEO.DEN_POS.z + 18, false);
      spawnWild('wild_squirrel',  GEO.DEN_POS.x + 16, GEO.DEN_POS.z + 14, false);
      spawnWild('wild_koala',     GEO.DEN_POS.x + 24, GEO.DEN_POS.z - 8,  false);
      spawnWild('meadow_deer',    GEO.DEN_POS.x + 18, GEO.DEN_POS.z + 24, false);
      spawnWild('chill_capybara', GEO.DEN_POS.x - 14, GEO.DEN_POS.z - 20, false);
      spawnWild('wild_cougar',    GEO.DEN_POS.x - 36, GEO.DEN_POS.z + 36, false);

      // --- 🦁 16 LIVE 3D ZOO ANIMALS INSIDE PAWVILLE GRAND ZOO ENCLOSURES! ---
      {
        const zx = GEO.ZOO_POS.x, zz = GEO.ZOO_POS.z, zy = GEO.CITIES[0].baseH + 0.3;
        const zooRoster = [
          // Savanna Enclosure (NW)
          ['lion',     'Zoo Lion',     -36, -34, -10, -8,  'predator', '#d97706', '#fef3c7', 1.24, 240, 44],
          ['giraffe',  'Zoo Giraffe',  -36, -34,  10, -6,  'chill',    '#f59e0b', '#fef3c7', 1.32, 165, 22],
          ['zebra',    'Zoo Zebra',    -36, -34,  -6,  8,  'prey',     '#f8fafc', '#e2e8f0', 1.16, 95,  0],
          ['elephant', 'Zoo Elephant', -36, -34,  12,  8,  'chill',    '#94a3b8', '#cbd5e1', 1.50, 260, 32],
          // Jungle Enclosure (NE)
          ['tiger',    'Zoo Tiger',     36, -34, -10, -6,  'predator', '#f97316', '#fef3c7', 1.26, 250, 46],
          ['gorilla',  'Zoo Gorilla',   36, -34,  10, -6,  'chill',    '#334155', '#94a3b8', 1.32, 220, 34],
          ['panther',  'Zoo Panther',   36, -34,  -8,  9,  'predator', '#1e293b', '#475569', 1.18, 225, 44],
          ['monkey',   'Zoo Monkey',    36, -34,  10,  9,  'prey',     '#92400e', '#fde68a', 1.02, 65,  0],
          // Polar Enclosure (SW)
          ['bear',     'Zoo Polar Bear',-36,  34, -10, -6, 'predator', '#f1f5f9', '#ffffff', 1.34, 280, 48],
          ['penguin',  'Zoo Penguin',   -36,  34,   8, -8, 'prey',     '#0f172a', '#f8fafc', 0.96, 55,  0],
          ['walrus',   'Zoo Walrus',    -36,  34,  -8,  8, 'chill',    '#785a46', '#d6c1b0', 1.30, 190, 26],
          ['seal',     'Zoo Seal',      -36,  34,  10,  8, 'prey',     '#64748b', '#e2e8f0', 1.08, 85,  0],
          // Bamboo & Outback Enclosure (SE)
          ['panda',    'Zoo Panda',      36,  34, -10, -6, 'chill',    '#f8fafc', '#18181b', 1.26, 170, 22],
          ['kangaroo', 'Zoo Kangaroo',   36,  34,  10, -6, 'chill',    '#c28b59', '#fef3c7', 1.18, 130, 20],
          ['rhino',    'Zoo Rhino',      36,  34,  -8,  9, 'chill',    '#64748b', '#cbd5e1', 1.38, 240, 32],
          ['croc',     'Zoo Gator',      36,  34,  10,  9, 'predator', '#15803d', '#bbf7d0', 1.22, 230, 44]
        ];
        zooRoster.forEach(([shape, label, hx, hz, dx, dz, role, col, belly, sc, hp, dmg]) => {
          const cx = zx + hx, cz = zz + hz;
          spawnWild(role === 'predator' ? 'wild_cougar' : 'meadow_deer', cx + dx, cz + dz, false, zy, {
            shapeOverride: shape, nameOverride: label, tagPrefix: '🦁 Zoo · ',
            roleOverride: role, colOverride: col, bellyOverride: belly, scaleOverride: sc,
            hpOverride: hp, dmgOverride: dmg, alwaysShowBar: true,
            enclosure: { cx, cz, hw: 21, hd: 17 }
          });
        });
      }

      // --- 🐾 10 LIVE 3D PET STORE ANIMALS AT PAW PALACE PET STORE & ADOPTION PARK! ---
      {
        const px = GEO.PETSTORE_POS.x, pz = GEO.PETSTORE_POS.z + 16, py = GEO.CITIES[0].baseH + 0.3;
        const petRoster = [
          ['dog',       'Puppy Buddy',   -30, -10, '#c27a3a', '#fef3c7', 0.96],
          ['cat',       'Tabby Whiskers',-16,  -8, '#f97316', '#ffedd5', 0.92],
          ['hamster',   'Golden Hammy',   -4, -12, '#f59e0b', '#fef3c7', 0.86],
          ['rabbit',    'Snowy Bunny',    10, -10, '#f8fafc', '#ffffff', 0.88],
          ['ferret',    'Noodle Ferret',  26,  -8, '#78350f', '#fef3c7', 0.92],
          ['hedgehog',  'Spike Hog',     -28,  10, '#785a46', '#fde68a', 0.84],
          ['chameleon', 'Prism Gecko',   -12,  12, '#10b981', '#a7f3d0', 0.88],
          ['koala',     'Fuzzy Koala',     6,  12, '#94a3b8', '#f1f5f9', 0.96],
          ['squirrel',  'Nutty Acorn',    22,  10, '#b45309', '#ffedd5', 0.86],
          ['dog',       'Corgi Biscuit',  34,   2, '#ea580c', '#ffffff', 0.92]
        ];
        petRoster.forEach(([shape, label, dx, dz, col, belly, sc]) => {
          spawnWild('bunny', px + dx, pz + Math.max(-4, dz), false, py, {
            shapeOverride: shape, nameOverride: label, tagPrefix: '🐾 Pet · ',
            roleOverride: 'prey', colOverride: col, bellyOverride: belly, scaleOverride: sc,
            hpOverride: 48, dmgOverride: 0, alwaysShowBar: true,
            enclosure: { cx: px, cz: GEO.PETSTORE_POS.z + 23, hw: 41, hd: 17 }
          });
        });

        // 🏥🐾 4 LIVE CAGED SHELTER ANIMALS in the Adjacent Animal Adoption Center Cages (Cages 0, 1, 3, 4)!
        if (GEO.ADOPTION_CAGES) {
          GEO.ADOPTION_CAGES.forEach(cg => {
            if (cg.isPlayerPen || !cg.animal) return;
            const a = cg.animal;
            spawnWild('bunny', cg.cx, cg.cz, false, py + 0.16, {
              shapeOverride: a.shape, nameOverride: a.name, tagPrefix: '🏥 Cage · ',
              roleOverride: 'prey', colOverride: a.col, bellyOverride: a.belly, scaleOverride: a.sc,
              hpOverride: 55, dmgOverride: 0, alwaysShowBar: true,
              enclosure: { cx: cg.cx, cz: cg.cz, hw: cg.hw - 1.1, hd: cg.hd - 1.1 }
            });
          });
        }
        // 🐶🐱 12 LIVELY CITY PARK DOGS, ALLEY CATS & SQUIRRELS strolling Pawville Central Park & Fun Plaza!
        {
          const cc = GEO.CITIES[0], cy = cc.baseH + 0.3;
          const cityPetList = [
            ['dog',      'Park Pup Max',     -16,  14, '#d97706', '#fef3c7', 0.94],
            ['dog',      'Golden Bella',      18,  10, '#f59e0b', '#fef3c7', 0.96],
            ['cat',      'Alley Cat Luna',   -32, -26, '#334155', '#e2e8f0', 0.90],
            ['cat',      'Cafe Kitty Milo',   26,  42, '#f97316', '#ffedd5', 0.88],
            ['squirrel', 'Park Acorn',        -8,  22, '#b45309', '#fef3c7', 0.84],
            ['squirrel', 'Plaza Pip',         14, -22, '#92400e', '#fde68a', 0.84],
            ['dog',      'Plaza Corgi',      118,  10, '#ea580c', '#ffffff', 0.90],
            ['cat',      'Mall Tabby',       -12, 126, '#64748b', '#f8fafc', 0.90],
            ['dog',      'Shop Pup Charlie', -68,  48, '#a16207', '#fef3c7', 0.92],
            ['rabbit',   'Park Hopper',       22,  -6, '#f8fafc', '#ffffff', 0.86],
            ['cat',      'Cinema Cat Shadow',-88, 128, '#1e293b', '#94a3b8', 0.88],
            ['dog',      'Ferris Pup Sunny', 132, -18, '#eab308', '#fef9c3', 0.94]
          ];
          cityPetList.forEach(([shape, label, ox, oz, col, belly, sc]) => {
            spawnWild('bunny', cc.x + ox, cc.z + oz, false, cy, {
              shapeOverride: shape, nameOverride: label, tagPrefix: '🏙️ City · ',
              roleOverride: 'prey', colOverride: col, bellyOverride: belly, scaleOverride: sc,
              hpOverride: 55, dmgOverride: 0, alwaysShowBar: false,
              enclosure: { cx: cc.x + ox, cz: cc.z + oz, hw: 24, hd: 24 }
            });
          });
        }
      }

      // --- 3D KILLABLE & BUSTLING CITY HUMANS (Lively Citizens, Armored Guards & 🎯 CITY TRANQUILIZER HUNTERS!) ---
      const humans = [];
      const tranqDarts = [];
      const captureNets = [];
      const shirtCols = ['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#ea580c', '#0891b2', '#ec4899', '#eab308'];
      GEO.CITIES.forEach((c, ci) => {
        const count = c.id === 'pawville' ? 44 : 14;
        for (let i = 0; i < count; i++) {
          const role = c.id === 'pawville'
            ? (i < 26 ? 'citizen' : i < 34 ? 'guard' : 'hunter')
            : (i < 9 ? 'citizen' : i < 12 ? 'guard' : 'hunter');
          const isGuard = role === 'guard';
          const isHunter = role === 'hunter';
          const hx = c.x + (Math.random() - 0.5) * (c.rx * 1.5);
          const hz = c.z + (Math.random() - 0.5) * (c.rz * 1.5);
          const hy = GEO.getHeight(hx, hz);
          const rig = M3.createHumanRig(role, shirtCols[(ci * 3 + i) % shirtCols.length]);
          rig.root.position.set(hx, hy, hz);
          scene.add(rig.root);
          const label = isHunter ? '🎯 Tranq Hunter' : isGuard ? '🛡️ Elite Guard' : '🧑 Citizen';
          const bar = M3.createHealthBarSprite(label, false);
          bar.sprite.position.set(0, 3.0, 0); bar.sprite.visible = isHunter && isPredatorPlayer; rig.root.add(bar.sprite);
          const maxHp = Math.round((isHunter ? 210 : isGuard ? 185 : 100) * (isWildDiff ? 1.0 : 0.8));
          humans.push({
            city: c, role, isGuard, isHunter, label, rig, bar,
            x: hx, y: hy, z: hz, homeX: hx, homeZ: hz, yaw: Math.random() * Math.PI * 2,
            tx: c.x + (Math.random() - 0.5) * (c.rx * 1.2), tz: c.z + (Math.random() - 0.5) * (c.rz * 1.2),
            waitT: 1 + Math.random() * 2,
            angryTimer: 0, hitCd: 0, shootCd: 0.6 + Math.random() * 1.2, netCd: 2.0 + Math.random() * 2.5,
            atkAnim: 0, stun: 0, scooping: false,
            hiddenInBush: false, bushHome: null, ambushCd: 0,
            alive: true, respawnT: 0,
            hp: maxHp, maxHp
          });
        }
      });

      // --- ⛓️ 6 VERY, VERY STRONG PAWVILLE ANIMAL POUND GUARDS (INCLUDING THE POUND WARDEN!) ---
      {
        const pd = GEO.POUND_POS;
        const poundPosts = [
          { ox:   0, oz:  29, warden: true,  label: '🚨 POUND WARDEN',       hp: 820, dmg: 85, spd: 16.5, dartDmg: 42, sc: 1.42 },
          { ox: -10, oz:  24, warden: false, label: '⛓️ HEAVY POUND GUARD',  hp: 680, dmg: 72, spd: 15.6, dartDmg: 36, sc: 1.28 },
          { ox:  10, oz:  24, warden: false, label: '⛓️ HEAVY POUND GUARD',  hp: 680, dmg: 72, spd: 15.6, dartDmg: 36, sc: 1.28 },
          { ox: -16, oz:  10, warden: false, label: '⛓️ HEAVY POUND GUARD',  hp: 680, dmg: 72, spd: 15.6, dartDmg: 36, sc: 1.28 },
          { ox:  18, oz:  10, warden: false, label: '⛓️ HEAVY POUND GUARD',  hp: 680, dmg: 72, spd: 15.6, dartDmg: 36, sc: 1.28 },
          { ox:  20, oz:  -4, warden: false, label: '⛓️ HEAVY POUND GUARD',  hp: 680, dmg: 72, spd: 15.6, dartDmg: 36, sc: 1.28 }
        ];
        poundPosts.forEach((p, idx) => {
          const hx = pd.x + p.ox, hz = pd.z + p.oz;
          const hy = GEO.getHeight(hx, hz);
          const rig = M3.createHumanRig('guard', p.warden ? '#7f1d1d' : '#991b1b');
          rig.root.scale.setScalar(p.sc);
          rig.root.position.set(hx, hy, hz);
          scene.add(rig.root);
          const bar = M3.createHealthBarSprite(p.label, p.warden);
          bar.sprite.position.set(0, p.warden ? 3.9 : 3.45, 0);
          bar.sprite.visible = true;
          bar.update(1, 1, p.warden ? '#facc15' : '#ef4444');
          rig.root.add(bar.sprite);
          const maxHp = Math.round(p.hp * (isWildDiff ? 1.0 : 0.85));
          humans.push({
            city: { id: 'pound', x: pd.x, z: pd.z, rx: pd.rx + 26, rz: pd.rz + 26 },
            role: 'guard', isGuard: true, isHunter: false,
            isPoundGuard: true, isWarden: p.warden,
            poundDmg: p.dmg, poundSpd: p.spd, poundDartDmg: p.dartDmg, baseScale: p.sc,
            label: p.label, rig, bar,
            x: hx, y: hy, z: hz, homeX: hx, homeZ: hz, yaw: idx % 2 === 0 ? 0 : Math.PI,
            tx: hx, tz: hz, waitT: 1 + idx * 0.4,
            angryTimer: 0, hitCd: 0, shootCd: 1.4 + idx * 0.3, netCd: 2.2 + idx * 0.5,
            atkAnim: 0, stun: 0, scooping: false,
            hiddenInBush: false, bushHome: null, ambushCd: 999,
            alive: true, respawnT: 0,
            hp: maxHp, maxHp
          });
        });
      }

      // --- 🧪 8 EVIL SCIENTISTS INSIDE & AROUND THE SECRET BIO-LAB (Deep Inside Shadowpine Mega-Forest!) ---
      {
        const lab = GEO.SECRET_LAB_POS;
        const sciPosts = [
          { ox: -16, oz:  12, chief: true,  label: '🧪 DR. VEX (CHIEF SCIENTIST)', hp: 340 },
          { ox:  14, oz:  10, chief: false, label: '🧪 Evil Scientist',           hp: 220 },
          { ox:  -6, oz:  -4, chief: false, label: '🧪 Evil Scientist',           hp: 220 },
          { ox:  22, oz: -10, chief: false, label: '🧪 Evil Scientist',           hp: 220 },
          { ox: -28, oz:  32, chief: false, label: '🧪 Evil Scientist',           hp: 220 },
          { ox:  28, oz:  32, chief: false, label: '🧪 Evil Scientist',           hp: 220 },
          { ox:   0, oz:  58, chief: false, label: '🧪 Lab Field Scientist',      hp: 230 },
          { ox: -38, oz:  56, chief: false, label: '🧪 Lab Field Scientist',      hp: 230 }
        ];
        sciPosts.forEach((scP, idx) => {
          const hx = lab.x + scP.ox, hz = lab.z + scP.oz;
          const hy = GEO.getHeight(hx, hz);
          const rig = M3.createHumanRig('hunter', '#f8fafc');
          // Glowing green lab goggles + hazard backpack on every Evil Scientist!
          const goggles = new THREE.Mesh(
            new THREE.BoxGeometry(0.46, 0.16, 0.22),
            new THREE.MeshBasicMaterial({ color: '#4ade80' })
          );
          goggles.position.set(0, 0.14, 0.28);
          if (rig.headPivot) rig.headPivot.add(goggles);
          const bioTank = new THREE.Mesh(
            new THREE.CylinderGeometry(0.16, 0.16, 0.65, 8),
            new THREE.MeshStandardMaterial({ color: '#22c55e', emissive: '#16a34a', emissiveIntensity: 0.9 })
          );
          bioTank.position.set(0, 0.25, -0.32);
          if (rig.bodyPivot) rig.bodyPivot.add(bioTank);
          if (scP.chief) rig.root.scale.setScalar(1.18);
          rig.root.position.set(hx, hy, hz);
          scene.add(rig.root);
          const bar = M3.createHealthBarSprite(scP.label, scP.chief);
          bar.sprite.position.set(0, scP.chief ? 3.45 : 3.05, 0);
          bar.sprite.visible = true;
          bar.update(1, 1, '#22c55e');
          rig.root.add(bar.sprite);
          const maxHp = Math.round(scP.hp * (isWildDiff ? 1.0 : 0.85));
          humans.push({
            city: { id: 'secret_lab', x: lab.x, z: lab.z, rx: lab.rx + 48, rz: lab.rz + 48 },
            role: 'scientist', isGuard: false, isHunter: false, isScientist: true, isChiefScientist: scP.chief,
            baseScale: scP.chief ? 1.18 : 1.0,
            label: scP.label, rig, bar,
            x: hx, y: hy, z: hz, homeX: hx, homeZ: hz, yaw: idx % 2 === 0 ? 0 : Math.PI,
            tx: hx, tz: hz, waitT: 1 + idx * 0.35,
            angryTimer: 0, hitCd: 0, shootCd: 1.0 + idx * 0.25, netCd: 99,
            atkAnim: 0, stun: 0, scooping: false,
            hiddenInBush: false, bushHome: null, ambushCd: 999,
            alive: true, respawnT: 0,
            hp: maxHp, maxHp
          });
        });

        // 4 Live Captured Test-Subject Animals waiting inside the Secret Bio-Lab Containment Cells (#1, #2, #4, #5)!
        const labCellAnimals = [];
        GEO.LAB_CELLS.forEach(cell => {
          if (cell.isPlayerCell || !cell.animal) return;
          const a = cell.animal;
          const arig = M3.createAnimalRig({ id: 'lab_' + a.shape, shape: a.shape, col: a.col, belly: a.belly, accent: '#22c55e', scale: a.sc });
          arig.root.position.set(cell.cx, lab.baseH + 0.48, cell.cz);
          arig.root.rotation.y = 0;
          scene.add(arig.root);
          const abar = M3.createHealthBarSprite(`🧪 ${a.name}`, false);
          abar.sprite.position.set(0, 2.35, 0); abar.sprite.visible = true; abar.update(1, 1, '#4ade80');
          arig.root.add(abar.sprite);
          labCellAnimals.push({ rig: arig, cell, phase: cell.idx * 1.4 });
        });
        window.__HH_LAB_CELL_ANIMALS = labCellAnimals;
      }

      // Mark every human uniformly so Birds can swoop, grab, carry & drop ANY Human!
      humans.forEach(h => {
        h._isHuman = true;
        h.displayName = h.label;
        h.grabbedByPlayer = false;
        h.fallingDrop = null;
      });

      // --- 🚐 EVIL SCIENTIST 10-ANIMAL NIGHT CAPTURE VAN (Comes out at NIGHT to shoot tranq darts & haul up to 10 animals to the Lab!) ---
      const scientistVan = (() => {
        const grp = new THREE.Group();
        const matBody = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.42, metalness: 0.5 });
        const matCage = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.45, metalness: 0.7 });
        const matGlowG = new THREE.MeshBasicMaterial({ color: '#4ade80' });
        const matGlowP = new THREE.MeshBasicMaterial({ color: '#c084fc' });
        const matHead = new THREE.MeshBasicMaterial({ color: '#fef08a' });
        const matTire = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.92 });

        // Armored front cab + rear 10-animal steel cage bed
        const cab = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.5, 3.6), matBody);
        cab.position.set(0, 1.85, 3.2); cab.castShadow = true; grp.add(cab);
        const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.05, 0.16), new THREE.MeshBasicMaterial({ color: '#22d3ee' }));
        windshield.position.set(0, 2.35, 5.02); grp.add(windshield);
        const cageFloor = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.42, 6.2), matBody);
        cageFloor.position.set(0, 0.85, -1.6); grp.add(cageFloor);
        const cageRoof = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.24, 6.2), matCage);
        cageRoof.position.set(0, 3.55, -1.6); grp.add(cageRoof);
        // Steel bars framing the 10-animal rear cage!
        for (let bi = -2; bi <= 2; bi++) {
          [-1.72, 1.72].forEach(sx => {
            const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.6, 6), matCage);
            bar.position.set(sx, 2.2, -1.6 + bi * 1.35); grp.add(bar);
          });
        }
        // Biohazard green neon stripe + headlights + spinning roof siren
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.52, 0.28, 3.7), matGlowG);
        stripe.position.set(0, 1.45, 3.2); grp.add(stripe);
        [-1.1, 1.1].forEach(hx => {
          const hl = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), matHead);
          hl.position.set(hx, 1.45, 5.05); grp.add(hl);
        });
        const sirenG = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), matGlowG);
        sirenG.position.set(-0.55, 3.32, 3.2); grp.add(sirenG);
        const sirenP = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), matGlowP);
        sirenP.position.set(0.55, 3.32, 3.2); grp.add(sirenP);
        // 6 heavy off-road wheels
        const wheels = [];
        [[-1.75, 3.6], [1.75, 3.6], [-1.75, -0.4], [1.75, -0.4], [-1.75, -3.4], [1.75, -3.4]].forEach(([wx, wz]) => {
          const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.52, 12), matTire);
          wh.rotation.z = Math.PI / 2; wh.position.set(wx, 0.68, wz); grp.add(wh);
          wheels.push(wh);
        });
        const vanBar = M3.createHealthBarSprite('🚐 BIO-CAPTURE VAN (0/10)', false);
        vanBar.sprite.position.set(0, 4.9, 0); vanBar.sprite.visible = true; vanBar.update(0, 10, '#4ade80');
        grp.add(vanBar.sprite);

        // 10 Visible Cage Slot Placeholders inside rear cage rack (light up with mini animal figures as animals are captured!)
        const slotMeshes = [];
        for (let si = 0; si < 10; si++) {
          const row = Math.floor(si / 2), col = si % 2;
          const slot = new THREE.Mesh(
            new THREE.BoxGeometry(0.85, 0.78, 0.92),
            new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.75 })
          );
          slot.position.set(col === 0 ? -0.78 : 0.78, 1.48, 0.7 - row * 1.15);
          slot.visible = false;
          grp.add(slot);
          slotMeshes.push(slot);
        }

        const lab = GEO.SECRET_LAB_POS;
        const parkX = lab.x - 36, parkZ = lab.z + 28, parkY = lab.baseH + 0.25;
        grp.position.set(parkX, parkY, parkZ);
        scene.add(grp);
        return {
          grp, wheels, sirenG, sirenP, vanBar, slotMeshes,
          x: parkX, y: parkY, z: parkZ, yaw: 0,
          parkX, parkZ,
          tx: parkX, tz: parkZ,
          maxAnimals: 10,
          capturedAnimals: [],
          shootCd: 1.5,
          activeAtNight: false
        };
      })();

      // --- ☢️ GOOD & BAD SECRET LAB EXPERIMENTS ENGINE (incl. Nuclear Powers & 1-Leg Hop!) ---
      const LAB_MUTATIONS = {
        nuclear:    { id: 'nuclear',    kind: 'good', name: 'NUCLEAR POWERS',     icon: '☢️', color: '#22c55e', desc: '+55% ATK, +45 Max HP & Nuclear Shockwaves on every attack!', speedMult: 1.15, atkMult: 1.55, dmgTakenMult: 0.85, scaleMult: 1.08, jumpMult: 1.15, bonusHp: 45, nuclear: true },
        hyperspeed: { id: 'hyperspeed', kind: 'good', name: 'HYPER-SPEED SERUM',  icon: '⚡', color: '#22d3ee', desc: '1.65× Super Speed & rapid cooldowns!',                        speedMult: 1.65, atkMult: 1.15, dmgTakenMult: 0.95, scaleMult: 1.0,  jumpMult: 1.25, bonusHp: 15 },
        titan:      { id: 'titan',      kind: 'good', name: 'TITAN GIANT SERUM',  icon: '🦾', color: '#f59e0b', desc: '1.45× Giant Size, +80 Max HP & +35% ATK!',                   speedMult: 1.05, atkMult: 1.35, dmgTakenMult: 0.78, scaleMult: 1.45, jumpMult: 1.10, bonusHp: 80 },
        plasma:     { id: 'plasma',     kind: 'good', name: 'PLASMA ANTI-GRAV',   icon: '🛡️', color: '#a855f7', desc: '45% Damage Shield & Super-High Moon Jumps!',                 speedMult: 1.12, atkMult: 1.10, dmgTakenMult: 0.55, scaleMult: 1.0,  jumpMult: 1.75, bonusHp: 25 },
        one_leg:    { id: 'one_leg',    kind: 'bad',  name: '1-LEG MUTATION',     icon: '🦵', color: '#ef4444', desc: 'OH NO! You only have 1 goofy hopping leg! (0.58× speed)',    speedMult: 0.58, atkMult: 0.85, dmgTakenMult: 1.10, scaleMult: 1.0,  jumpMult: 0.95, bonusHp: 0, oneLeg: true },
        tiny:       { id: 'tiny',       kind: 'bad',  name: 'MICRO SHRINK RAY',   icon: '🫧', color: '#fb7185', desc: 'Shrunk to 0.55× tiny size & -30% ATK!',                      speedMult: 0.92, atkMult: 0.70, dmgTakenMult: 1.15, scaleMult: 0.55, jumpMult: 0.85, bonusHp: 0 },
        dizzy:      { id: 'dizzy',      kind: 'bad',  name: 'DIZZY JELLY-BRAIN',  icon: '😵', color: '#e879f9', desc: 'Wobbly dizzy steering & glowing purple brain fog!',          speedMult: 0.82, atkMult: 0.85, dmgTakenMult: 1.05, scaleMult: 1.0,  jumpMult: 0.90, bonusHp: 0, dizzy: true },
        lead:       { id: 'lead',       kind: 'bad',  name: 'HEAVY LEAD COAT',    icon: '🪨', color: '#94a3b8', desc: 'Super heavy sluggish coat (0.65× speed & tiny jumps)!',      speedMult: 0.65, atkMult: 1.0,  dmgTakenMult: 0.90, scaleMult: 1.05, jumpMult: 0.55, bonusHp: 0 }
      };
      let bonusOneLegMesh = null;
      const elLabUi = document.getElementById('ww-lab-ui');
      const elLabTitle = document.getElementById('lab-title');
      const elLabBar = document.getElementById('lab-bar');
      const elLabBarTxt = document.getElementById('lab-bar-txt');
      const elLabSub = document.getElementById('lab-sub');
      const btnLabExp = document.getElementById('btn-lab-exp');
      const btnLabBreak = document.getElementById('btn-lab-break');

      function clearLabMutation(silent = false) {
        if (!player.mutation) return false;
        player.mutation = null;
        mutationAura.visible = false;
        playerRig.root.scale.setScalar(baseRigScale);
        if (playerRig.legs) {
          playerRig.legs.forEach(lg => { lg.visible = true; lg.scale.set(1, 1, 1); });
        }
        if (bonusOneLegMesh) {
          bonusOneLegMesh.parent?.remove(bonusOneLegMesh);
          bonusOneLegMesh = null;
        }
        player.maxHp = player.baseMaxHp + (player.lvl - 1) * (isPreyPlayer ? 11 : 15);
        player.hp = Math.min(player.maxHp, player.hp);
        if (!silent) {
          A.heal();
          spawnRingVfx(player.x, player.y + 0.5, player.z, '#22d3ee', 0.8, 5.0, 0.45);
          showBanner('🚿 ANTIDOTE SHOWER! All Lab mutations cured — back to normal!', 3.0);
        }
        return true;
      }

      function applyLabExperiment(forceId = null) {
        clearLabMutation(true);
        const ids = Object.keys(LAB_MUTATIONS);
        const chosenId = (forceId && LAB_MUTATIONS[forceId]) ? forceId : ids[Math.floor(Math.random() * ids.length)];
        const mut = LAB_MUTATIONS[chosenId];
        player.mutation = mut;
        player.labState = null;
        player.labTimer = 0;
        player.labImmunity = 14.0;
        elLabUi?.classList.add('hidden');
        if (world.labAnim?.playerCellBar) world.labAnim.playerCellBar.visible = false;

        // Place player right outside the Mutagen Chamber ready to escape the Lab!
        const ch = GEO.LAB_CHAMBER_POS;
        player.x = ch.x; player.z = ch.z + 8.5;
        player.y = GEO.SECRET_LAB_POS.baseH + 0.5 + (isBird ? 0.8 : 0);
        player.vy = 0; player.tranqTimer = 0; player.tranqSleep = 0;

        // Apply visual & stat effects!
        playerRig.root.scale.setScalar(baseRigScale * mut.scaleMult);
        mutationAuraMat.color.set(mut.color);
        mutationAura.visible = true;
        if (mut.oneLeg) {
          if (playerRig.legs && playerRig.legs.length >= 2) {
            playerRig.legs.forEach((lg, li) => {
              lg.visible = (li === 0);
              if (li === 0) lg.scale.set(1.55, 1.32, 1.55);
            });
          } else {
            // For snakes/fish without legs, attach one goofy hopping green leg!
            bonusOneLegMesh = new THREE.Mesh(
              new THREE.CylinderGeometry(0.18, 0.24, 1.15, 8),
              new THREE.MeshStandardMaterial({ color: '#4ade80', roughness: 0.6 })
            );
            bonusOneLegMesh.position.set(0, -0.42, 0);
            playerRig.bodyPivot?.add(bonusOneLegMesh);
          }
        }
        player.maxHp = player.baseMaxHp + (player.lvl - 1) * (isPreyPlayer ? 11 : 15) + (mut.bonusHp || 0);
        player.hp = Math.min(player.maxHp, player.hp + (mut.bonusHp || 20));

        spawnRingVfx(player.x, player.y + 0.6, player.z, mut.color, 1.0, 9.5, 0.72);
        spawnBurstVfx(player.x, player.y + 1.2, player.z, mut.color, 24);
        mut.kind === 'good' ? A.star() : A.bonk();
        showBanner(mut.kind === 'good'
          ? `🧪 GOOD EXPERIMENT! ${mut.icon} ${mut.name}: ${mut.desc} Escape the Lab!`
          : `🧪 BAD EXPERIMENT! ${mut.icon} ${mut.name}: ${mut.desc} Step in the 🚿 Antidote Shower to cure!`, 5.4);
        return mut;
      }

      function sendPlayerToLabCell(captorLabel = '🧪 Evil Scientist') {
        if (player.labState || player.labImmunity > 0) return false;
        if (player.swoopPicking) closeSwoopPicker();
        if (player.swoopCarry) releaseSwoopCarry(false);
        player.swoopState = null;
        if (player.swingingVine) releaseVine(false);
        if (player.burrowed) exitBurrow(false);
        clearPetStoreState();
        player.climbingTree = null; player.perchedTree = null;
        player.netTimer = 0; playerNetMesh.visible = false;
        player.tranqTimer = 0; player.tranqSleep = 0;

        const cell = GEO.LAB_CELLS[2];
        player.labState = 'in_cell';
        player.labTimer = 7.0;
        player.labBreakTaps = 0;
        player.labCaptures++;
        player.x = cell.cx; player.z = cell.cz;
        player.y = GEO.SECRET_LAB_POS.baseH + 0.45;
        player.zHeight = 0; player.vy = 0; player.yaw = 0;
        camYaw = Math.PI; camPitch = 0.22; camDist = 7.5;
        camTarget.set(player.x, player.y + 1.5, player.z);
        if (world.labAnim?.playerCellBar) world.labAnim.playerCellBar.visible = true;
        elLabUi?.classList.remove('hidden');
        if (elLabTitle) elLabTitle.textContent = '🧪 LOCKED IN SECRET BIO-LAB CELL #3!';
        if (btnLabBreak) btnLabBreak.textContent = '🔓 BEND BARS (0/6)';
        A.bonk();
        showBanner(`🧪 TRANQUILIZED & CAPTURED BY ${captorLabel}! Locked inside the Secret Bio-Lab Containment Cell until the experiment begins!`, 4.8);
        return true;
      }

      function startLabExperimentSequence(forceId = null) {
        if (player.labState === 'experimenting') return false;
        player.labState = 'experimenting';
        player.labTimer = 2.2;
        player._forcedLabMut = forceId;
        const ch = GEO.LAB_CHAMBER_POS;
        player.x = ch.x; player.z = ch.z;
        player.y = GEO.SECRET_LAB_POS.baseH + 0.9;
        player.vy = 0;
        camYaw = Math.PI; camPitch = 0.24; camDist = 11.5;
        camTarget.set(ch.x, player.y + 1.6, ch.z);
        elLabUi?.classList.remove('hidden');
        if (elLabTitle) elLabTitle.textContent = '☢️ RUNNING MUTAGEN EXPERIMENT CHAMBER...';
        if (elLabBarTxt) elLabBarTxt.textContent = 'ZAPPING DNA WITH BIO-RAYS...';
        A.whoosh();
        spawnRingVfx(ch.x, player.y + 0.5, ch.z, '#22c55e', 1.2, 7.5, 0.7);
        return true;
      }

      btnLabExp?.addEventListener('click', () => { A.click(); startLabExperimentSequence(); });
      btnLabBreak?.addEventListener('click', () => {
        if (player.labState !== 'in_cell') return;
        A.bonk();
        player.labBreakTaps++;
        if (btnLabBreak) btnLabBreak.textContent = `🔓 BEND BARS (${player.labBreakTaps}/6)`;
        spawnBurstVfx(player.x, player.y + 1.2, player.z + 2.8, '#facc15', 8);
        if (player.labBreakTaps >= 6) {
          player.labState = null;
          player.labImmunity = 12.0;
          elLabUi?.classList.add('hidden');
          if (world.labAnim?.playerCellBar) world.labAnim.playerCellBar.visible = false;
          player.z = GEO.LAB_CELLS[2].cz + 6.5;
          A.star();
          showBanner('🔓 BENT THE LASER BARS & ESCAPED YOUR LAB CELL! Run out the Bio-Lab doors!', 3.6);
        }
      });

      // --- 🚁 POLICE HELICOPTERS & 🏍️ POLICE MOTORBIKES (+ GUARD SPOTS LAB -> FULL POLICE RAID!) ---
      const policeHelis = [];
      const policeBikes = [];
      let policeLabRaidActive = false;

      function createPoliceHeliRig() {
        const grp = new THREE.Group();
        const matNavy  = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.35, metalness: 0.5 });
        const matWhite = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35 });
        const matGlass = new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.35, roughness: 0.12 });
        const matRed   = new THREE.MeshBasicMaterial({ color: '#ef4444' });
        const matBlue  = new THREE.MeshBasicMaterial({ color: '#3b82f6' });
        const matMetal = new THREE.MeshStandardMaterial({ color: '#64748b', metalness: 0.7, roughness: 0.3 });

        const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.0, 6.2), matNavy);
        body.castShadow = true; grp.add(body);
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.42, 5.2), matWhite);
        stripe.position.y = -0.15; grp.add(stripe);
        const cockpit = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.15, 2.2), matGlass);
        cockpit.position.set(0, 0.25, 2.55); grp.add(cockpit);
        const tailBoom = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.72, 5.4), matNavy);
        tailBoom.position.set(0, 0.2, -5.2); grp.add(tailBoom);
        const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.85, 1.15), matWhite);
        tailFin.position.set(0, 0.9, -7.6); grp.add(tailFin);
        // Landing skids
        [-1.25, 1.25].forEach(sx => {
          const skid = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 5.4), matMetal);
          skid.position.set(sx, -1.55, 0.2); grp.add(skid);
        });
        // Spinning Main Rotor + Tail Rotor
        const rotor = new THREE.Group(); rotor.position.set(0, 1.45, 0.2);
        const b1 = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.12, 0.36), matMetal);
        const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 10.8), matMetal);
        rotor.add(b1, b2); grp.add(rotor);
        const tailRotor = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.1, 0.24), matMetal);
        tailRotor.position.set(0.35, 0.9, -7.6); grp.add(tailRotor);
        // Flashing Red & Blue Police Strobes + Downward Searchlight Cone!
        const strobeR = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 8), matRed);
        strobeR.position.set(-1.1, -0.95, 2.4); grp.add(strobeR);
        const strobeB = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 8), matBlue);
        strobeB.position.set(1.1, -0.95, 2.4); grp.add(strobeB);
        const beam = new THREE.Mesh(
          new THREE.ConeGeometry(7.5, 28, 12, 1, true),
          new THREE.MeshBasicMaterial({ color: '#bae6fd', transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })
        );
        beam.position.set(0, -14.8, 1.8); grp.add(beam);
        const hBar = M3.createHealthBarSprite('🚁 POLICE CHOPPER', false);
        hBar.sprite.position.set(0, 3.2, 0); hBar.sprite.visible = true; hBar.update(1, 1, '#3b82f6');
        grp.add(hBar.sprite);
        return { grp, rotor, tailRotor, strobeR, strobeB };
      }

      function createPoliceBikeRig() {
        const grp = new THREE.Group();
        const matBlack = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.35, metalness: 0.5 });
        const matWhite = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35 });
        const matTire  = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.92 });
        const matRed   = new THREE.MeshBasicMaterial({ color: '#ef4444' });
        const matBlue  = new THREE.MeshBasicMaterial({ color: '#3b82f6' });
        const matGlass = new THREE.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.72 });

        const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.72, 2.35), matBlack);
        chassis.position.set(0, 0.85, 0); chassis.castShadow = true; grp.add(chassis);
        const fairing = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.78, 0.95), matWhite);
        fairing.position.set(0, 1.15, 0.82); grp.add(fairing);
        const shield = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.65, 0.12), matGlass);
        shield.position.set(0, 1.72, 1.05); shield.rotation.x = -0.35; grp.add(shield);
        const handle = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.12, 0.12), matWhite);
        handle.position.set(0, 1.48, 0.88); grp.add(handle);
        const wF = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.28, 12), matTire);
        wF.rotation.z = Math.PI / 2; wF.position.set(0, 0.46, 1.05); grp.add(wF);
        const wB = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.32, 12), matTire);
        wB.rotation.z = Math.PI / 2; wB.position.set(0, 0.48, -0.98); grp.add(wB);
        const strobeR = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), matRed);
        strobeR.position.set(-0.32, 1.56, -1.05); grp.add(strobeR);
        const strobeB = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), matBlue);
        strobeB.position.set(0.32, 1.56, -1.05); grp.add(strobeB);
        // Uniformed Police Officer Rider sitting on bike!
        const riderTorso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.92, 0.48), new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.6 }));
        riderTorso.position.set(0, 1.75, -0.12); grp.add(riderTorso);
        const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.30, 10, 8), matWhite);
        helmet.position.set(0, 2.42, -0.04); grp.add(helmet);
        const visor = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.14, 0.18), matBlack);
        visor.position.set(0, 2.42, 0.22); grp.add(visor);
        const bBar = M3.createHealthBarSprite('🏍️ POLICE BIKE', false);
        bBar.sprite.position.set(0, 3.2, 0); bBar.sprite.visible = true; bBar.update(1, 1, '#3b82f6');
        grp.add(bBar.sprite);
        return { grp, wheels: [wF, wB], strobeR, strobeB };
      }

      // Spawn 1 Pawville City Patrol Police Helicopter + 2 Pawville Patrol Police Motorbikes!
      {
        const pc = GEO.CITIES[0];
        const hRig = createPoliceHeliRig();
        scene.add(hRig.grp);
        policeHelis.push({
          ...hRig, mode: 'city_patrol',
          cx: pc.x, cz: pc.z, rad: 125, alt: 46, angle: 0.5, spd: 0.42,
          x: pc.x + 125, y: 46, z: pc.z
        });
        [0, 2].forEach((sIdx, bi) => {
          const bRig = createPoliceBikeRig();
          scene.add(bRig.grp);
          const pts = [
            { x: pc.x - 118, z: pc.z - 98 }, { x: pc.x + 44, z: pc.z - 98 },
            { x: pc.x + 44, z: pc.z + 98 },  { x: pc.x - 118, z: pc.z + 98 }
          ];
          const p0 = pts[sIdx];
          policeBikes.push({
            ...bRig, mode: 'city_patrol', pts, seg: sIdx,
            x: p0.x, y: pc.baseH + 0.25, z: p0.z, yaw: 0, speed: 24 + bi * 3
          });
        });
      }

      function triggerPoliceLabRaid(guardWhoSaw = null) {
        if (policeLabRaidActive) return false;
        policeLabRaidActive = true;
        const lab = GEO.SECRET_LAB_POS;
        A.boom();
        showBanner(`🚨 ${guardWhoSaw ? guardWhoSaw.label : 'CITY GUARD'} SPOTTED THE SECRET BIO-LAB! CALLING IN POLICE HELICOPTERS & MOTORBIKES! 🚁🏍️`, 5.8);

        // Dispatch 2 Police Raid Helicopters orbiting the Secret Bio-Lab!
        [0, Math.PI].forEach((ang, idx) => {
          const hRig = createPoliceHeliRig();
          scene.add(hRig.grp);
          const startX = lab.x - 160 + idx * 320, startZ = lab.z + 180;
          hRig.grp.position.set(startX, lab.baseH + 34, startZ);
          policeHelis.push({
            ...hRig, mode: 'lab_raid',
            cx: lab.x, cz: lab.z, rad: 48 + idx * 14, alt: lab.baseH + 28 + idx * 6,
            angle: ang, spd: 0.65,
            x: startX, y: lab.baseH + 34, z: startZ, shootCd: 1.5 + idx
          });
        });

        // Dispatch 3 Police Raid Motorbikes racing to surround the Secret Bio-Lab!
        [-24, 0, 24].forEach((ox, idx) => {
          const bRig = createPoliceBikeRig();
          scene.add(bRig.grp);
          const bx = lab.x + ox, bz = lab.z + 96 + idx * 12;
          const by = GEO.getHeight(bx, bz);
          bRig.grp.position.set(bx, by, bz);
          const raidLoop = [
            { x: lab.x - 42, z: lab.z + 58 }, { x: lab.x + 42, z: lab.z + 58 },
            { x: lab.x + 48, z: lab.z + 24 }, { x: lab.x - 48, z: lab.z + 24 }
          ];
          policeBikes.push({
            ...bRig, mode: 'lab_raid', pts: raidLoop, seg: idx % 4,
            x: bx, y: by, z: bz, yaw: Math.PI, speed: 27 + idx * 2, shootCd: 2.0 + idx * 0.5
          });
        });
        return true;
      }

      // --- 💖 HUMAN DISPOSITION + PET STORE ADOPTION & ESCAPE SYSTEM + PRESSABLE 3× PREY SPEED + NET STRUGGLE ---
      function isPlayerHostileToHumans() {
        return isPredatorPlayer || (isChillPlayer && player.attackedHuman);
      }

      // Dedicated 3D Friendly Adopter Human for Paw Palace Pet Store Adoption & Escape!
      const petAdopterRig = M3.createHumanRig('citizen', '#ec4899');
      petAdopterRig.root.visible = false;
      const petAdopterBar = M3.createHealthBarSprite('💖 Pet Adopter', false);
      petAdopterBar.sprite.position.set(0, 3.05, 0);
      petAdopterBar.update(1, 1, '#f472b6');
      petAdopterRig.root.add(petAdopterBar.sprite);
      scene.add(petAdopterRig.root);
      const petAdopter = {
        rig: petAdopterRig,
        x: GEO.PETSTORE_PEN.x, y: GEO.PETSTORE_PEN.baseH + 0.28, z: GEO.PETSTORE_PEN.z + 18,
        yaw: Math.PI, walkDir: 1, active: false
      };

      const elPetStoreUi = document.getElementById('ww-petstore-ui');
      const elPetTitle = document.getElementById('petstore-title');
      const elPetBarWrap = document.getElementById('petstore-bar-wrap');
      const elPetBar = document.getElementById('petstore-bar');
      const elPetBarTxt = document.getElementById('petstore-bar-txt');
      const elPetSub = document.getElementById('petstore-sub');
      const btnPetCute = document.getElementById('btn-pet-cute');
      const btnPetEscape = document.getElementById('btn-pet-escape');
      const btnTouchTurbo = document.getElementById('touch-prey-turbo');
      const elTouchTurboLbl = document.getElementById('touch-prey-turbo-lbl');
      const btnDockTurbo = document.getElementById('btn-ww-prey-turbo');

      function syncPreyTurboUi() {
        if (!isPreyPlayer) return;
        const on = !!player.preyTurbo;
        if (btnTouchTurbo) {
          btnTouchTurbo.className = on
            ? 'act-btn w-16 h-14 px-2 rounded-2xl bg-gradient-to-b from-yellow-200 via-lime-300 to-emerald-400 border-2 border-yellow-200 ring-2 ring-lime-300 text-slate-950 shadow-2xl flex flex-col items-center justify-center cursor-pointer scale-105'
            : 'act-btn w-16 h-14 px-2 rounded-2xl bg-gradient-to-b from-lime-300 via-emerald-400 to-green-500 active:from-lime-200 border-2 border-white/90 text-slate-950 shadow-xl flex flex-col items-center justify-center cursor-pointer';
        }
        if (elTouchTurboLbl) elTouchTurboLbl.textContent = on ? '3× ON!' : '3× SPEED';
        if (btnDockTurbo) {
          btnDockTurbo.textContent = on ? '⚡ 3× SPEED: ON (F)' : '⚡ 3× Speed (F)';
          btnDockTurbo.className = on
            ? 'act-btn h-8 px-2.5 rounded-lg bg-lime-400 border border-white text-slate-950 text-[11px] font-black cursor-pointer shadow-lg'
            : 'act-btn h-8 px-2.5 rounded-lg bg-lime-400/25 border border-lime-300/75 text-lime-200 text-[11px] font-black cursor-pointer';
        }
      }

      function togglePreyTurbo(forceState = null) {
        if (!isPreyPlayer) return false;
        if (player.tranqSleep > 0) return false;
        player.preyTurbo = forceState !== null ? !!forceState : !player.preyTurbo;
        syncPreyTurboUi();
        if (player.preyTurbo) {
          A.whoosh();
          spawnRingVfx(player.x, player.y + 0.25, player.z, '#bef264', 0.6, 4.4, 0.36);
          spawnBurstVfx(player.x, player.y + 0.6, player.z, '#4ade80', 10);
          if (player.petStoreState === 'at_owner_house') {
            escapeFromAdopter(true);
            return true;
          }
          showBanner('⚡ 3× PREY SPEED BOOST ON! You are now 3× faster — press F or tap ⚡ 3× ON! to turn off!', 2.6);
        } else {
          A.click();
          showBanner('🌿 3× Speed Boost OFF — back to normal pace!', 1.8);
        }
        hudTick = 0.2;
        return player.preyTurbo;
      }

      function clearPetStoreState() {
        player.petStoreState = null;
        player.petAdoptProg = 0;
        petAdopter.active = false;
        petAdopter.rig.root.visible = false;
        adopterLeashLine.visible = false;
        if (elPetStoreUi) elPetStoreUi.classList.add('hidden');
      }

      function sendPlayerToPetStore(byLabel = '🧑 Citizen') {
        if (isPlayerHostileToHumans() || player.petStoreState) return false;
        if (player.swoopPicking) closeSwoopPicker();
        if (player.swoopCarry) releaseSwoopCarry(false);
        player.swoopState = null;
        if (player.swingingVine) releaseVine(false);
        player.vineLaunch = null;
        if (player.burrowed) exitBurrow(false);
        player.climbingTree = null; player.perchedTree = null;
        player.pounceCharging = false; player.pounceFlight = null; pounceGuideGroup.visible = false;
        player.tranqTimer = 0; player.tranqSleep = 0; player.netTimer = 0;
        playerNetMesh.visible = false;

        const pen = GEO.PETSTORE_PEN;
        player.x = pen.x;
        player.z = pen.z;
        player.y = pen.baseH + 0.45 + (isBird ? 0.4 : 0);
        player.zHeight = isBird ? 0.4 : 0;
        player.vy = 0;
        player.yaw = 0;
        camYaw = 0; camPitch = 0.26; camDist = 17.0;
        camTarget.set(player.x, player.y + 1.5, player.z);
        player.petStoreState = 'caged';
        player.petAdoptProg = 0;
        player.petStoreCaptures++;

        petAdopter.active = true;
        petAdopter.x = pen.x + 12;
        petAdopter.z = pen.z + 22;
        petAdopter.y = pen.baseH + 0.28;
        petAdopter.yaw = Math.PI;
        petAdopter.rig.root.visible = true;
        petAdopter.rig.root.position.set(petAdopter.x, petAdopter.y, petAdopter.z);
        adopterLeashLine.visible = false;

        humans.forEach(hm => { hm.scooping = false; hm.angryTimer = 0; });

        if (elPetStoreUi) elPetStoreUi.classList.remove('hidden');
        if (elPetTitle) elPetTitle.textContent = '🏥 ANIMAL ADOPTION CENTER (LOCKED CAGE)';
        if (elPetBarWrap) elPetBarWrap.classList.remove('hidden');
        if (elPetBar) elPetBar.style.width = '0%';
        if (elPetBarTxt) elPetBarTxt.textContent = 'Waiting for adoption... 0%';
        if (elPetSub) elPetSub.textContent = `${byLabel} placed you in a shelter cage alongside Buddy, Whiskers, Cotton & Nibbles! You CANNOT escape here — wait to be adopted & taken to your Owner's House!`;
        if (btnPetCute) btnPetCute.classList.remove('hidden');
        if (btnPetEscape) btnPetEscape.classList.add('hidden');

        A.pop(2);
        spawnRingVfx(player.x, player.y + 0.2, player.z, '#f472b6', 0.6, 4.2, 0.45);
        spawnBurstVfx(player.x, player.y + 1.0, player.z, '#fde047', 12);
        showBanner(`🏥 ${byLabel} placed you in the ANIMAL ADOPTION CENTER! You can only escape once adopted to an Owner's House!`, 4.6);
        hudTick = 0.2;
        return true;
      }

      function actCuteInPetStore() {
        if (player.petStoreState !== 'caged') return false;
        player.petAdoptProg = Math.min(1, player.petAdoptProg + 0.28);
        player.vy = 6.5;
        player.spinTimer = 0.35;
        A.pop(3);
        spawnBurstVfx(player.x, player.y + 1.2, player.z, '#f472b6', 10);
        if (player.petAdoptProg >= 1) adoptPlayerFromPetStore();
        return true;
      }

      function adoptPlayerFromPetStore() {
        if (player.petStoreState !== 'caged') return false;
        player.petStoreState = 'at_owner_house';
        player.petAdoptProg = 1;
        const oh = GEO.OWNER_HOUSE_POS;
        const gy = oh.baseH + 0.42;
        petAdopter.active = true;
        petAdopter.x = oh.x - 2.6;
        petAdopter.z = oh.z - 0.6;
        petAdopter.y = gy;
        petAdopter.yaw = Math.PI * 0.42;
        petAdopter.rig.root.visible = true;
        petAdopter.rig.root.position.set(petAdopter.x, petAdopter.y, petAdopter.z);
        adopterLeashLine.visible = false;

        // Place adopted player INSIDE the furnished Owner's House on the open rug facing the open north front doorway!
        player.x = oh.x - 0.6;
        player.z = oh.z - 1.4;
        player.y = gy + 0.1 + (isBird ? 0.35 : 0);
        player.zHeight = isBird ? 0.35 : 0;
        player.vy = 0;
        player.yaw = Math.PI;
        camYaw = Math.PI; camPitch = 0.20; camDist = 9.2;
        camTarget.set(player.x, player.y + 1.35, player.z);

        if (elPetStoreUi) elPetStoreUi.classList.remove('hidden');
        if (elPetTitle) elPetTitle.textContent = "🏡 AT YOUR OWNER'S HOUSE — ESCAPE NOW!";
        if (elPetBarWrap) elPetBarWrap.classList.add('hidden');
        if (elPetSub) elPetSub.textContent = "Your adopter brought you home! Walk straight out the OPEN FRONT DOOR (North) or tap 🏃 ESCAPE OWNER'S HOUSE! (E / Space)!";
        if (btnPetCute) btnPetCute.classList.add('hidden');
        if (btnPetEscape) {
          btnPetEscape.textContent = "🏃 ESCAPE OWNER'S HOUSE! (E)";
          btnPetEscape.classList.remove('hidden');
        }

        A.crown();
        spawnRingVfx(player.x, player.y + 0.25, player.z, '#facc15', 0.8, 4.6, 0.5);
        spawnBurstVfx(player.x, player.y + 1.0, player.z, '#f472b6', 16);
        showBanner("🏡 ADOPTED & TAKEN TO YOUR OWNER'S HOUSE! Walk out the open front door or press 🏃 ESCAPE! (E / Space)!", 4.8);
        hudTick = 0.2;
        return true;
      }

      function escapeFromAdopter(viaButton = true) {
        if (player.petStoreState !== 'at_owner_house') return false;
        const oh = GEO.OWNER_HOUSE_POS;
        clearPetStoreState();
        player.petEscapeGrace = 16.0;
        player.petStoreEscapes++;
        // If triggered via button while still inside the house, dash straight out the open front door!
        if (viaButton && oh && player.z > oh.exitZ) {
          player.x = oh.x;
          player.z = oh.exitZ - 1.4;
          player.y = GEO.getHeight(player.x, player.z) + (isBird ? 1.2 : 0.2);
          player.yaw = Math.PI;
          camYaw = Math.PI;
        }
        const ex = Math.sin(player.yaw), ez = Math.cos(player.yaw);
        player.lungeTimer = 0.38;
        player.lungeVx = ex * 30;
        player.lungeVz = ez * 30;
        player.vy = 7.5;
        A.whoosh();
        spawnRingVfx(player.x, player.y + 0.3, player.z, '#4ade80', 0.6, 5.5, 0.45);
        spawnBurstVfx(player.x, player.y + 0.9, player.z, '#fde047', 16);
        showBanner(`🎉 FREEDOM!! You bolted out of your Owner's House & ESCAPED! (Escape #${player.petStoreEscapes} · 16s getaway head-start!)`, 4.6);
        hudTick = 0.2;
        return true;
      }

      function struggleOutOfNet() {
        if (player.netTimer <= 0) return false;
        player.netTimer = Math.max(0, player.netTimer - 0.72);
        A.pop(1);
        spawnBurstVfx(player.x, player.y + 1.0, player.z, '#fde68a', 6);
        if (player.netTimer <= 0) {
          playerNetMesh.visible = false;
          player.netImmune = 3.5;
          spawnRingVfx(player.x, player.y + 0.3, player.z, '#facc15', 0.6, 4.2, 0.35);
          showBanner('💥 TORE FREE FROM THE CAPTURE NET! Run or hide in a 🌿 Bush!', 2.4);
        }
        return true;
      }

      btnPetCute?.addEventListener('click', () => { A.unlock(); actCuteInPetStore(); });
      btnPetEscape?.addEventListener('click', () => { A.unlock(); escapeFromAdopter(true); });

      // --- 🐾 MAKE A PACK WITH YOUR OWN ANIMAL SPECIES! (Organic Loose Pack — Packmates Can Also Be Attacked!) ---
      const MAX_PACK = 5;
      const playerPack = [];
      let packTarget = null; // { kind: 'wild'|'human', ref }
      let packAlertCd = 0;

      function damagePackMate(pm, dmg, attackerName = 'Enemy', attackerKind = null, attackerRef = null) {
        if (!pm || !pm.alive || (pm.invuln && pm.invuln > 0)) return false;
        pm.hp = Math.max(0, pm.hp - Math.max(1, Math.round(dmg)));
        pm.invuln = 0.45;
        const pct = pm.hp / Math.max(1, pm.maxHp);
        const barCol = pct < 0.35 ? '#ef4444' : pct < 0.65 ? '#f59e0b' : '#22d3ee';
        pm.bar.update(pm.hp, pm.maxHp, barCol);
        pm.bar.sprite.visible = true;
        spawnBurstVfx(pm.x, pm.y + 0.9, pm.z, '#ef4444', 7);
        A.bonk();
        // Rally packmates to defend against the attacker!
        if (!isPreyPlayer && attackerRef && attackerRef.alive && !packTarget) {
          packTarget = { kind: attackerKind, ref: attackerRef };
        }
        if (pm.hp <= 0) {
          pm.alive = false;
          pm.respawnT = 14.0;
          pm.pounceState = null;
          pm.rig.root.visible = false;
          if (pm.burrowMound) pm.burrowMound.visible = false;
          spawnRingVfx(pm.x, pm.y + 0.3, pm.z, '#ef4444', 0.6, 4.4, 0.45);
          spawnBurstVfx(pm.x, pm.y + 1.0, pm.z, '#f97316', 14);
          showBanner(`💥 PACKMATE DOWN! ${attackerName} knocked out your ${sp.name} packmate! Rejoining in 14s!`, 3.4);
        } else if (packAlertCd <= 0) {
          packAlertCd = 2.6;
          showBanner(`⚔️ YOUR PACK IS UNDER ATTACK! ${attackerName} hit your ${sp.name} packmate (-${Math.round(dmg)} HP)!`, 2.4);
        }
        return true;
      }

      function placePackAround(cx, cz, cy, yaw) {
        for (let i = 0; i < playerPack.length; i++) {
          const pm = playerPack[i];
          if (!pm.alive) continue;
          const randA = Math.random() * Math.PI * 2;
          const randD = 4.2 + Math.random() * 6.5;
          let tx = cx + Math.sin(randA) * randD;
          let tz = cz + Math.cos(randA) * randD;
          if (!isOceanOnly && !isBird && GEO.isWaterAt(tx, tz)) {
            const dry = GEO.findDryLandNear(cx, cz, 120, 0.95);
            tx = dry.x; tz = dry.z;
          }
          pm.x = tx; pm.z = tz;
          pm.y = (isBird || isOceanOnly) ? cy : Math.max(GEO.WATER_Y + 0.95, GEO.getHeight(tx, tz));
          pm.yaw = yaw + (Math.random() - 0.5) * 1.4;
          pm.idleYaw = pm.yaw;
          pm.wanderOffX = (Math.random() - 0.5) * 14;
          pm.wanderOffZ = (Math.random() - 0.5) * 14;
          pm.wanderTimer = 1.2 + Math.random() * 3.0;
          pm.rig.root.position.set(pm.x, pm.y, pm.z);
          pm.rig.root.rotation.y = pm.yaw;
        }
      }

      function recruitPackMate() {
        if (!canFormPack) {
          showBanner(`🧭 ${sp.name}s are solitary animals and cannot form a pack! Pick a social animal (like Wolf, Zebra, Lion, Elephant, Monkey, Dolphin, Penguin, or Raptor) to form a Pack!`, 3.4);
          return false;
        }
        if (player.tranqSleep > 0) return false;
        if (playerPack.length >= MAX_PACK) {
          showBanner(`🐾 YOUR ${sp.name.toUpperCase()} PACK IS FULL (${MAX_PACK}/${MAX_PACK})! All ${MAX_PACK + 1} of you roam freely together!`, 2.6);
          return false;
        }
        if (player.packCd > 0) {
          showBanner(`🐾 Pack Call ready in ${player.packCd.toFixed(1)}s!`, 1.4);
          return false;
        }
        if (player.energy < 15) {
          showBanner('⚡ Need 15 Energy to call another packmate!', 1.8);
          return false;
        }

        player.energy = Math.max(0, player.energy - 15);
        player.packCd = 1.6;
        const slotIdx = playerPack.length;
        // Organic non-aligned scatter offset (no rigid V-formation or locked yaw!)
        const randA = Math.random() * Math.PI * 2;
        const randDist = 4.6 + Math.random() * 7.2;

        // 1) Check if an alive wild animal of YOUR species is nearby (within 36m in any direction — no alignment needed!)
        let recruitedWild = null, bestD = 36;
        for (let i = 0; i < wilds.length; i++) {
          const w = wilds[i];
          if (!w.alive || w.isBoss || w.enclosure) continue;
          const sameSpecies = (w.spec.shape === sp.id || w.key === sp.id || w.spec.name.toLowerCase().includes(sp.name.toLowerCase()));
          if (!sameSpecies) continue;
          const d = Math.hypot(w.x - player.x, w.z - player.z);
          if (d < bestD) { bestD = d; recruitedWild = w; }
        }

        let spawnX, spawnZ, spawnY, rig, baseScale;
        if (recruitedWild) {
          spawnX = recruitedWild.x; spawnZ = recruitedWild.z; spawnY = recruitedWild.y;
          recruitedWild.alive = false;
          const wIdx = wilds.indexOf(recruitedWild);
          if (wIdx >= 0) wilds.splice(wIdx, 1);
          if (recruitedWild.group) {
            const mIdx = recruitedWild.group.members.indexOf(recruitedWild);
            if (mIdx >= 0) recruitedWild.group.members.splice(mIdx, 1);
            if (recruitedWild.group.leader === recruitedWild) {
              recruitedWild.group.leader = recruitedWild.group.members.find(m => m.alive) || null;
              if (recruitedWild.group.leader) recruitedWild.group.leader.isLeader = true;
            }
          }
          if (recruitedWild.rig) scene.remove(recruitedWild.rig.root);
        } else {
          spawnX = player.x + Math.sin(randA) * randDist;
          spawnZ = player.z + Math.cos(randA) * randDist;
          if (!isOceanOnly && !isBird && GEO.isWaterAt(spawnX, spawnZ)) {
            const dry = GEO.findDryLandNear(player.x, player.z, 120, 0.95);
            spawnX = dry.x; spawnZ = dry.z;
          }
          spawnY = (isBird || isOceanOnly) ? player.y : Math.max(GEO.WATER_Y + 0.95, GEO.getHeight(spawnX, spawnZ));
        }

        const scaleVar = (scaleMap[sp.id] || 1.08) * (0.90 + (slotIdx % 3) * 0.05);
        rig = M3.createAnimalRig(sp.id, {
          bodyCol: (tint && tint.body) || sp.baseCoat,
          bellyCol: (tint && tint.belly) || sp.belly,
          earCol: sp.earCol,
          scale: scaleVar,
          angry: false
        });
        rig.root.position.set(spawnX, spawnY, spawnZ);
        scene.add(rig.root);
        baseScale = rig.root.scale.x || 1;

        const bar = M3.createHealthBarSprite(`🐾 Pack · ${sp.name}`, false);
        bar.sprite.position.set(0, 2.95, 0);
        bar.sprite.visible = true;
        bar.update(1, 1, '#22d3ee');
        rig.root.add(bar.sprite);

        const maxHp = Math.round(player.maxHp * 0.92);
        const pm = {
          id: 'pm_' + slotIdx,
          name: `${sp.name} #${slotIdx + 1}`,
          rig, bar, baseScale,
          x: spawnX, y: spawnY, z: spawnZ,
          yaw: Math.random() * Math.PI * 2,
          idleYaw: Math.random() * Math.PI * 2,
          // Organic free-roam pack parameters (NO rigid alignment!)
          wanderOffX: (Math.random() - 0.5) * 16,
          wanderOffZ: (Math.random() - 0.5) * 16,
          wanderTimer: 1.4 + Math.random() * 3.2,
          followRadius: 7.5 + Math.random() * 5.5,
          speedVar: 0.88 + Math.random() * 0.24,
          hp: maxHp, maxHp,
          dmg: isPreyPlayer ? 0 : Math.round(20 * sp.stats.atk),
          hitCd: 0, atkAnim: 0,
          abilityCd: 1.4 + slotIdx * 0.4,
          pounceState: null,
          burrowMound: canBurrow ? createNpcBurrowMound() : null,
          swoopState: null,
          vineState: null,
          lastAbility: null,
          alive: true, respawnT: 0
        };
        playerPack.push(pm);

        A.crown();
        spawnRingVfx(spawnX, spawnY + 0.3, spawnZ, '#facc15', 0.8, 4.8, 0.45);
        spawnBurstVfx(spawnX, spawnY + 0.8, spawnZ, '#22d3ee', 14);
        showBanner(
          recruitedWild
            ? `🐾 RECRUITED A WILD ${sp.name.toUpperCase()} INTO YOUR PACK (${playerPack.length}/${MAX_PACK})!`
            : `🐾 NEW ${sp.name.toUpperCase()} JOINED YOUR PACK (${playerPack.length}/${MAX_PACK})! They roam freely alongside you!`,
          3.2
        );
        hudTick = 0.2;
        return true;
      }

      // =====================================================================
      // MULTI-TOUCH JOYSTICK, CLIMB / POUNCE / DIVE / SWIM / FLY / ATTACK & KEYBOARD!
      // =====================================================================
      const keys = {};
      const touchState = {
        joyPtrId: null, joyX: 0, joyY: 0,
        holdUp: false, holdDown: false, holdPounce: false, holdSlide: false, holdRoll: false, holdClimb: false,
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
      wireHoldBtn('touch-up', v => { touchState.holdUp = v; }, () => {
        if (player.netTimer > 0) struggleOutOfNet();
        else if (player.petStoreState === 'at_owner_house') escapeFromAdopter(true);
        else if (player.petStoreState === 'caged') actCuteInPetStore();
        else if (player.swingingVine) releaseVine(true);
        else if (!isBird && !player.climbingTree && player.y >= GEO.WATER_Y - 0.2) doJump();
      });
      wireHoldBtn('touch-down', v => { touchState.holdDown = v; });
      wireHoldBtn('touch-pounce', v => {
        touchState.holdPounce = v;
        if (v) startPounceCharge();
        else releasePounce();
      });
      wireHoldBtn('touch-slide', v => { touchState.holdSlide = v; });
      wireHoldBtn('touch-roll', v => { touchState.holdRoll = v; });
      wireHoldBtn('touch-climb', v => { touchState.holdClimb = v; }, () => {
        if (player.swingingVine) releaseVine(true);
        else if (player.perchedTree) dismountTree(true);
        else if (!player.climbingTree) startClimbingNearestTree();
      });
      document.getElementById('touch-prey-turbo')?.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); A.unlock(); togglePreyTurbo(); });
      document.getElementById('touch-burrow')?.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); A.unlock(); toggleBurrow(); });
      document.getElementById('touch-water')?.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); A.unlock(); shootWater(); });
      document.getElementById('touch-atk')?.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); A.unlock(); triggerMove('m1'); });
      document.getElementById('touch-pack')?.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); A.unlock(); recruitPackMate(); });

      // --- 🦅 PREDATOR & CHILL BIRD SWOOP (CHOOSE PREY, CHILL OR PREDATOR TARGET, DIVE, GRAB & FLY BACK UP!) ---
      const elSwoopPicker = document.getElementById('ww-swoop-picker');
      const elSwoopList = document.getElementById('ww-swoop-list');
      const elSwoopTouchLbl = document.getElementById('touch-swoop-lbl');
      const elVineTouchLbl = document.getElementById('touch-vine-lbl');

      function closeSwoopPicker() {
        player.swoopPicking = false;
        player.swoopCandidates = [];
        player.swoopPickIdx = 0;
        swoopReticleGroup.visible = false;
        elSwoopPicker?.classList.add('hidden');
        if (elSwoopTouchLbl) elSwoopTouchLbl.textContent = player.swoopCarry ? 'DROP' : 'SWOOP';
      }

      function renderSwoopPicker() {
        if (!elSwoopList || !player.swoopPicking) return;
        elSwoopList.innerHTML = player.swoopCandidates.map((w, idx) => {
          const active = idx === player.swoopPickIdx;
          const dist = Math.round(Math.hypot(w.x - player.x, w.z - player.z));
          const roleTag = w._isHuman
            ? (w.isScientist ? '<span class="text-emerald-300">🧪 SCIENTIST</span>' : w.isGuard ? '<span class="text-blue-300">🛡️ GUARD</span>' : '<span class="text-amber-300">🧑 HUMAN</span>')
            : w.isPredator
            ? '<span class="text-rose-300">🩸 PRED</span>'
            : w.isChill
            ? '<span class="text-sky-300">😌 CHILL</span>'
            : '<span class="text-emerald-300">🌿 PREY</span>';
          return `
            <button type="button" data-swoop-idx="${idx}" class="act-btn shrink-0 px-2.5 py-1.5 rounded-xl border text-left transition cursor-pointer ${active ? 'bg-amber-400/25 border-amber-300 shadow-lg ring-2 ring-amber-300/60' : 'bg-slate-900/90 border-white/15 hover:border-amber-300/50'}">
              <div class="text-[11px] font-black text-white whitespace-nowrap">${w.displayName || w.label}</div>
              <div class="text-[9px] font-mono font-bold flex items-center gap-1.5">${roleTag}<span class="text-amber-200">${dist}m</span><span class="text-slate-300">❤️${Math.ceil(w.hp)}</span></div>
            </button>
          `;
        }).join('');
        elSwoopList.querySelectorAll('[data-swoop-idx]').forEach(btn => {
          btn.addEventListener('click', e => {
            e.stopPropagation();
            const idx = Number(btn.getAttribute('data-swoop-idx'));
            player.swoopPickIdx = idx;
            executeSwoopDive();
          });
        });
      }

      // Compute realistic fall damage directly from drop height (fly higher -> way bigger drop slam damage!)
      function computeDropDamage(dropH) {
        if (dropH < 3.5) return 0;
        return Math.round(Math.pow(dropH, 1.18) * 3.1);
      }

      // Touch-Screen / Pointer Direct Tap-on-Animal OR Human Swoop Picker!
      function pickSwoopTargetAtClientPos(clientX, clientY) {
        if (!player.swoopPicking || !canSwoop) return null;
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        const tapX = clientX - rect.left;
        const tapY = clientY - rect.top;
        const proj = new THREE.Vector3();
        let bestW = null, bestPx = 88; // Generous 88px touch-screen tap target radius!
        const checkPool = (arr, yOff) => {
          for (let i = 0; i < arr.length; i++) {
            const w = arr[i];
            if (!w.alive || w.grabbedByPlayer) continue;
            const d = Math.hypot(w.x - player.x, w.z - player.z);
            if (d > 155) continue;
            proj.set(w.x, w.y + yOff, w.z).project(camera);
            if (proj.z < -1 || proj.z > 1) continue; // Behind camera
            const sx = (proj.x * 0.5 + 0.5) * rect.width;
            const sy = (-proj.y * 0.5 + 0.5) * rect.height;
            const pxDist = Math.hypot(sx - tapX, sy - tapY);
            if (pxDist < bestPx) {
              bestPx = pxDist;
              bestW = w;
            }
          }
        };
        checkPool(wilds, 1.0);
        checkPool(humans, 1.4);
        if (bestW) {
          executeSwoopDive(bestW);
          return bestW;
        }
        showBanner('🦅👆 Tap right on any animal or human on screen (or tap a target card below) to Swoop!', 2.0);
        return null;
      }

      function openSwoopPicker() {
        if (!canSwoop) {
          showBanner('🦅 Only Predator & Chill Birds can Swoop! Switch to an Eagle, Hawk, Falcon, Toucan, Swan, Parrot, or Flamingo!', 2.6);
          return false;
        }
        if (player.tranqSleep > 0 || player.swoopState) return false;
        if (player.swoopCd > 0) {
          showBanner(`🦅 Swoop ready in ${player.swoopCd.toFixed(1)}s!`, 1.4);
          return false;
        }
        // Gather ALL alive wild animals AND humans within 145m!
        const cands = [];
        for (let i = 0; i < wilds.length; i++) {
          const w = wilds[i];
          if (!w.alive || w.grabbedByPlayer) continue;
          const d = Math.hypot(w.x - player.x, w.z - player.z);
          if (d <= 145) cands.push({ w, d });
        }
        for (let i = 0; i < humans.length; i++) {
          const h = humans[i];
          if (!h.alive || h.grabbedByPlayer) continue;
          const d = Math.hypot(h.x - player.x, h.z - player.z);
          if (d <= 145) cands.push({ w: h, d });
        }
        cands.sort((a, b) => a.d - b.d);
        if (cands.length === 0) {
          showBanner('🦅 No animals or humans within 145m to swoop at! Fly closer!', 2.4);
          return false;
        }
        // Ensure bird is airborne so you swoop down from the sky!
        const gY = Math.max(GEO.WATER_Y, GEO.getHeight(player.x, player.z));
        if (player.y < gY + 12) {
          player.y = gY + 14;
          player.zHeight = Math.max(14, player.y - gY);
        }
        player.swoopPicking = true;
        player.swoopCandidates = cands.slice(0, 12).map(c => c.w);
        player.swoopPickIdx = 0;
        elSwoopPicker?.classList.remove('hidden');
        if (elSwoopTouchLbl) elSwoopTouchLbl.textContent = 'GRAB!';
        renderSwoopPicker();
        A.click();
        showBanner('🦅👆 TAP ANY ANIMAL OR HUMAN ON SCREEN to Swoop & Grab! (Or tap a card below!)', 3.6);
        return true;
      }

      function cycleSwoopTarget(delta) {
        if (!player.swoopPicking || player.swoopCandidates.length === 0) return;
        player.swoopPickIdx = (player.swoopPickIdx + delta + player.swoopCandidates.length) % player.swoopCandidates.length;
        A.click();
        renderSwoopPicker();
      }

      function releaseSwoopCarry(doDropSlam = true) {
        if (!player.swoopCarry) return false;
        const { target } = player.swoopCarry;
        player.swoopCarry = null;
        if (elSwoopTouchLbl) elSwoopTouchLbl.textContent = 'SWOOP';
        if (target) {
          target.grabbedByPlayer = false;
          if (target.alive) {
            const groundY = (!target._isHuman && target.aquatic)
              ? Math.min(GEO.WATER_Y - 1.5, target.homeY)
              : Math.max(GEO.WATER_Y + 0.1, GEO.getHeight(player.x, player.z));
            const startY = Math.max(groundY, player.y - 1.4);
            const dropH = Math.max(0, startY - groundY);
            target.x = player.x;
            target.z = player.z;
            target.y = startY;
            if (!target._isHuman) ensureWildRig(target);
            if (target.rig) target.rig.root.position.set(target.x, target.y, target.z);
            if (doDropSlam && dropH >= 1.2) {
              // Real 3D falling gravity — animal plummets through the air and takes damage on impact based on flight height!
              target.fallingDrop = {
                vy: -2.0,
                startY,
                groundY,
                dropH,
                doDropSlam: true
              };
              A.whoosh();
              const estDmg = computeDropDamage(dropH);
              showBanner(estDmg > 0
                ? `🦅 DROPPED ${target.displayName.toUpperCase()} from ${Math.round(dropH)}m! Falling for ~${estDmg} DMG!`
                : `🕊️ Dropped ${target.displayName} from low altitude (${Math.round(dropH)}m) — fly higher for fall damage!`, 2.4);
            } else {
              target.y = groundY;
              if (target.rig) target.rig.root.position.set(target.x, target.y, target.z);
            }
          }
        }
        return true;
      }

      function executeSwoopDive(targetOverride = null) {
        if (!canSwoop) return false;
        const target = targetOverride || (player.swoopPicking ? player.swoopCandidates[player.swoopPickIdx] : null);
        closeSwoopPicker();
        if (!target || !target.alive) {
          showBanner('🦅 Swoop target got away!', 1.8);
          return false;
        }
        if (player.energy < 14) {
          showBanner('⚡ Need 14 Energy to Swoop!', 1.8);
          return false;
        }
        player.energy = Math.max(0, player.energy - 14);
        player.swoopCd = 2.0;
        player.stealthBreakT = 2.2;
        const gY = Math.max(GEO.WATER_Y, GEO.getHeight(player.x, player.z));
        const startAirY = Math.max(player.y, gY + 14, target.y + 12);
        player.y = startAirY;
        const dist = Math.hypot(target.x - player.x, target.z - player.z);
        const dur = Math.max(0.45, Math.min(1.05, dist / 68));
        player.yaw = Math.atan2(target.x - player.x, target.z - player.z);
        player.swoopState = {
          phase: 'dive',
          target,
          startX: player.x, startY: startAirY, startZ: player.z,
          endX: target.x, endY: target.y + 1.2, endZ: target.z,
          t: 0, dur
        };
        A.whoosh();
        spawnRingVfx(player.x, player.y, player.z, '#facc15', 0.8, 4.4, 0.35);
        showBanner(`🦅 SWOOPING AT ${target.displayName.toUpperCase()}!`, 2.0);
        return true;
      }

      function onSwoopButtonPressed() {
        if (!canSwoop) return false;
        if (player.swoopCarry) return releaseSwoopCarry(true);
        if (player.swoopPicking) return executeSwoopDive();
        return openSwoopPicker();
      }

      // --- 🌿🌴 JUNGLE VINE SWINGING (For Monkeys, Apes, Lemurs, Koalas, Squirrels & Climbers!) ---
      function grabNearestVine(excludeId = null) {
        if (!canSwingVines || player.tranqSleep > 0) return false;
        const v = world.getNearestVine(player.x, player.y, player.z, 10.5, excludeId);
        if (!v) {
          showBanner('🌿 Move near a hanging Jungle Vine (look for the golden grab ring in the 🌴 Jungle!) to swing!', 2.4);
          return false;
        }
        if (player.burrowed) exitBurrow(false);
        player.climbingTree = null;
        player.perchedTree = null;
        player.pounceCharging = false;
        player.pounceFlight = null;
        pounceGuideGroup.visible = false;
        player.vineLaunch = null;
        v.activePlayerSwing = true;
        const dir = Math.atan2(v.anchorX - player.x, v.anchorZ - player.z);
        const swingDir = Math.hypot(v.anchorX - player.x, v.anchorZ - player.z) > 1.2 ? dir : player.yaw;
        player.swingingVine = {
          vine: v,
          angle: -0.52,
          angVel: 2.35,
          swingDir,
          gripLen: v.gripLen
        };
        player.yaw = swingDir;
        if (elVineTouchLbl) elVineTouchLbl.textContent = 'LAUNCH!';
        A.whoosh();
        spawnBurstVfx(v.anchorX, v.grabY, v.anchorZ, '#4ade80', 10);
        showBanner('🌿🐒 SWINGING ON JUNGLE VINE! Pump with W/S, steer with A/D & press J / Space / 🌿 LAUNCH to leap to the next vine or branch!', 3.2);
        return true;
      }

      function releaseVine(withLaunch = true) {
        if (!player.swingingVine) return false;
        const sv = player.swingingVine;
        sv.vine.activePlayerSwing = false;
        player.swingingVine = null;
        player.vineCd = 0.25;
        if (elVineTouchLbl) elVineTouchLbl.textContent = 'SWING';
        if (withLaunch) {
          const swingSpd = Math.max(24, Math.min(44, 24 + Math.abs(sv.angVel) * 6.5));
          const fwdSign = sv.angVel >= -0.2 ? 1 : -1;
          const launchYaw = fwdSign > 0 ? sv.swingDir : sv.swingDir + Math.PI;
          player.vineLaunch = {
            vx: Math.sin(launchYaw) * swingSpd,
            vz: Math.cos(launchYaw) * swingSpd,
            timer: 1.55,
            lastVineId: sv.vine.id
          };
          player.vy = 14.5 + Math.max(0, Math.sin(Math.abs(sv.angle)) * 6.5);
          player.yaw = launchYaw;
          A.hop();
          spawnRingVfx(player.x, player.y, player.z, '#4ade80', 0.6, 3.8, 0.35);
          showBanner('🐒 VINE LAUNCH! Fly toward another Jungle Vine to chain-swing or land on a high Tree Branch!', 2.2);
        }
        return true;
      }

      function onVineButtonPressed() {
        if (!canSwingVines) return false;
        if (player.swingingVine) return releaseVine(true);
        return grabNearestVine();
      }

      document.getElementById('touch-swoop')?.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); A.unlock(); onSwoopButtonPressed(); });
      document.getElementById('touch-vine')?.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); A.unlock(); onVineButtonPressed(); });
      document.getElementById('btn-swoop-prev')?.addEventListener('click', e => { e.stopPropagation(); cycleSwoopTarget(-1); });
      document.getElementById('btn-swoop-next')?.addEventListener('click', e => { e.stopPropagation(); cycleSwoopTarget(1); });
      document.getElementById('btn-swoop-go')?.addEventListener('click', e => { e.stopPropagation(); executeSwoopDive(); });
      document.getElementById('btn-swoop-cancel')?.addEventListener('click', e => { e.stopPropagation(); closeSwoopPicker(); });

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
        touchState.tapStartX = e.clientX; touchState.tapStartY = e.clientY;
        touchState.tapMoved = false;
      });
      const onPM = e => {
        if (e.pointerId !== touchState.camPtrId) return;
        const dx = e.clientX - touchState.lastCamX, dy = e.clientY - touchState.lastCamY;
        touchState.lastCamX = e.clientX; touchState.lastCamY = e.clientY;
        if (Math.hypot(e.clientX - touchState.tapStartX, e.clientY - touchState.tapStartY) > 15) {
          touchState.tapMoved = true;
        }
        camYaw -= dx * 0.0075;
        camPitch = Math.max(-0.35, Math.min(1.08, camPitch + dy * 0.0055));
      };
      const onPU = e => {
        if (e.pointerId !== touchState.camPtrId) return;
        touchState.camPtrId = null;
        // Touch-Screen Tap-on-Animal Swoop: tapping directly on an animal while Swoop-Picking dives right at it!
        if (player.swoopPicking && !touchState.tapMoved) {
          pickSwoopTargetAtClientPos(e.clientX, e.clientY);
        }
      };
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

      // --- 🧗 TREE CLIMBING HELPERS (Koalas, Squirrels, Monkeys, Sloths, Jaguars & Climbers!) ---
      function startClimbingNearestTree(silent = false) {
        if (!canClimb || player.climbingTree || player.perchedTree || player.pounceFlight || player.tranqSleep > 0) return false;
        const tree = world.getNearestClimbTree(player.x, player.z, 4.2);
        if (!tree) {
          if (!silent) showBanner('🌳 Walk right next to a Tree trunk, then press T or hold 🧗 CLIMB!', 2.2);
          return false;
        }
        if (player.burrowed) exitBurrow(false);
        player.sliding = false; player.rolling = false;
        player.pounceCharging = false; pounceGuideGroup.visible = false;
        player.climbingTree = tree;
        player.climbAngle = Math.atan2(player.x - tree.x, player.z - tree.z);
        player.y = Math.max(tree.baseY + 0.6, player.y);
        player.vy = 0;
        A.hop();
        spawnBurstVfx(player.x, player.y + 0.6, player.z, '#84cc16', 8);
        showBanner('🧗 CLIMBING TREE! Hold W / ⬆️ or 🧗 CLIMB to reach the treetop canopy!', 2.8);
        hudTick = 0.2;
        return true;
      }

      function dismountTree(jumpOff = true) {
        const tr = player.climbingTree || player.perchedTree;
        if (!tr) return;
        player.climbingTree = null;
        player.perchedTree = null;
        player.climbCd = 0.45;
        if (jumpOff) {
          const outA = Math.atan2(player.x - tr.x, player.z - tr.z);
          player.x += Math.sin(outA) * 1.4;
          player.z += Math.cos(outA) * 1.4;
          player.vy = 9.5;
          player.zHeight = Math.max(0.4, player.y - GEO.getHeight(player.x, player.z));
          A.hop();
        } else {
          player.zHeight = 0; player.vy = 0;
          player.y = GEO.getHeight(player.x, player.z);
        }
        hudTick = 0.2;
      }

      function enterBurrow() {
        if (!canBurrow || player.burrowed || player.pounceFlight || player.tranqSleep > 0) return;
        if (player.climbingTree || player.perchedTree) dismountTree(false);
        const gY = GEO.getHeight(player.x, player.z);
        if (gY < GEO.WATER_Y - 0.15) {
          showBanner('💧 Can only burrow underground on dry land!', 1.8);
          return;
        }
        player.burrowed = true;
        player.sliding = false;
        player.rolling = false;
        player.pounceCharging = false;
        pounceGuideGroup.visible = false;
        player.zHeight = 0; player.vy = 0; player.y = gY;
        playerRig.root.visible = false;
        burrowMound.position.set(player.x, gY, player.z);
        burrowMound.visible = true;
        A.whoosh();
        spawnRingVfx(player.x, gY + 0.1, player.z, '#b45309', 0.6, 3.0, 0.38);
        spawnBurstVfx(player.x, gY + 0.4, player.z, '#92400e', 14);
        showBanner('🕳️ BURROWED UNDERGROUND! Tunnel freely — predators & hunters CANNOT see you! Press C / G or BURROW to pop up!', 3.4);
        hudTick = 0.2;
      }

      function exitBurrow(ambushPop = true) {
        if (!player.burrowed) return;
        const gY = GEO.getHeight(player.x, player.z);
        player.burrowed = false;
        burrowMound.visible = false;
        playerRig.root.visible = true;
        player.y = Math.max(gY, GEO.WATER_Y - 0.6);
        player.zHeight = ambushPop ? 0.25 : 0;
        player.vy = ambushPop ? 10.2 : 0;
        if (ambushPop) {
          A.hop();
          spawnRingVfx(player.x, gY + 0.12, player.z, '#d97706', 0.7, 3.8, 0.4);
          spawnBurstVfx(player.x, gY + 0.5, player.z, '#b45309', 16);
          if (!isPreyPlayer) {
            const popDmg = Math.round(18 * sp.stats.atk * playerAtkScale);
            wilds.forEach(w => {
              if (w.alive && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < 4.5) {
                w.stun = Math.max(w.stun, 0.8);
                hitWild(w, popDmg, 3.2);
              }
            });
          }
          showBanner('🕳️ POPPED OUT OF BURROW!', 1.8);
        }
        hudTick = 0.2;
      }

      function toggleBurrow() {
        if (player.burrowed) exitBurrow(true);
        else enterBurrow();
      }

      function doJump() {
        if (player.climbingTree || player.perchedTree) { dismountTree(true); return; }
        if (player.burrowed) { exitBurrow(true); return; }
        const jMult = player.mutation?.jumpMult || 1.0;
        if (isBird) {
          player.vy = 18.5 * jMult; A.whoosh();
        } else if (player.zHeight <= 0.15 && !player.pounceFlight) {
          const baseJ = ['cat', 'redpanda', 'stag', 'kangaroo', 'rabbit', 'dwarfrabbit', 'arctichare', 'jackrabbit', 'cheetah', 'snowleopard', 'squirrel', 'koala'].includes(sp.id) ? 14.2 : 11.6;
          player.vy = baseJ * jMult;
          A.hop();
        }
      }

      // --- CHARGEABLE DISTANCE-CONTROLLED POUNCE (6m to pounceMaxDist!) ---
      function startPounceCharge() {
        if (!canPounce || player.pounceFlight || player.pounceCd > 0) return;
        if (player.climbingTree || player.perchedTree) dismountTree(false);
        if (player.burrowed) exitBurrow(false);
        if (player.y < GEO.WATER_Y - 0.5) return;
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
        showBanner(isPreyPlayer ? `🐾 ESCAPE LEAP! (${Math.round(dist)}m)` : `🐾 POUNCE LEAP! (${Math.round(dist)}m)`, 1.6);
        hudTick = 0.2;
      }

      // --- HIGH-PRESSURE 3D WATER JET SHOOT FOR ALL WATER ANIMALS! ---
      const waterShots = [];
      const wBoltGeo = new THREE.CylinderGeometry(0.24, 0.42, 3.0, 8);
      wBoltGeo.rotateX(Math.PI / 2);
      const wBoltMat = new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.92 });
      const wCoreGeo = new THREE.SphereGeometry(0.46, 8, 8);
      const wCoreMat = new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.95 });

      function shootWater() {
        if (!isAquatic || isPreyPlayer || player.waterCd > 0 || player.energy < 5) return;
        player.waterCd = 0.48;
        player.energy = Math.max(0, player.energy - 5);
        player.atkAnim = 0.28;

        const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);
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
          dmg: Math.round(25 * sp.stats.atk * playerAtkScale * (player.surgeTimer > 0 ? 1.45 : 1.0))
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
          player.maxHp += isPreyPlayer ? 11 : 15;
          player.hp = Math.min(player.maxHp, player.hp + 30);
          A.levelup();
          const unlocked = playerMoves.find(m => m.unlockLvl === player.lvl);
          spawnRingVfx(player.x, player.y, player.z, '#facc15', 1.2, 7.5, 0.7);
          showBanner(`⭐ LEVEL ${player.lvl}! UNLOCKED ${unlocked ? unlocked.icon + ' ' + unlocked.label.toUpperCase() : 'POWER UP'}!`, 4.0);
          renderMoveButtons();
        }
      }

      function damagePlayer(dmg, attackerName, skipInvuln = false, byHuman = false) {
        if (!skipInvuln && (player.invuln > 0 || player.spinTimer > 0 || player.burrowed)) return;
        const dmgMult = (player.surgeTimer > 0 ? 0.55 : 1.0) * (player.mutation?.dmgTakenMult || 1.0);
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
          : byHuman
          ? `🚨 ${attackerName} hit you (-${taken} HP)! Watch out — die by people and you wake up in the ⛓️ Pawville Pound!`
          : `💥 ${attackerName} hit you (-${taken} HP)! ${isPreyPlayer ? 'Eat 🫐 Berries to heal!' : 'Hunt creatures for 🍖 Meat to heal!'}`, 2.6);

        if (player.hp <= 0) {
          A.ko();
          if (player.swoopPicking) closeSwoopPicker();
          if (player.swoopCarry) releaseSwoopCarry(false);
          player.swoopState = null;
          if (player.swingingVine) releaseVine(false);
          player.vineLaunch = null;
          clearPetStoreState();

          player.hp = player.maxHp; player.energy = player.maxEnergy; player.oxygen = 100;
          player.tranqTimer = 0; player.tranqSleep = 0;
          player.netTimer = 0; player.netImmune = 2.0;
          playerNetMesh.visible = false;
          player.vy = 0;
          player.climbingTree = null; player.perchedTree = null;
          player.burrowed = false; player.sliding = false; player.rolling = false;
          burrowMound.visible = false; playerRig.root.visible = true;
          player.pounceCharging = false; player.pounceFlight = null; pounceGuideGroup.visible = false;
          packTarget = null;
          wilds.forEach(w => { w.provokedTimer = 0; w.grabbedByPlayer = false; });
          groups.forEach(g => { g.alertTimer = 0; g.provokedTimer = 0; g.fleeTimer = 0; });

          if (byHuman) {
            // ⛓️ EVERY TIME YOU DIE BY PEOPLE, YOU RESPAWN INSIDE THE PAWVILLE ANIMAL POUND!
            const pd = GEO.POUND_POS;
            player.x = pd.x;
            player.z = pd.z - 2;
            player.y = pd.baseH + 0.35 + (isBird ? 1.0 : 0);
            player.zHeight = isBird ? 1.0 : 0;
            player.yaw = 0;
            camYaw = 0; camPitch = 0.24; camDist = 16.5;
            player.invuln = 2.6;
            player.poundCaptures++;
            player.lastRespawn = 'pound';
            camTarget.set(player.x, player.y + 1.8, player.z);
            humans.forEach(h => {
              h.angryTimer = 0;
              if (h.isPoundGuard) {
                h.x = h.homeX; h.z = h.homeZ; h.y = GEO.getHeight(h.x, h.z);
                h.shootCd = 2.4; h.hitCd = 1.4; h.netCd = 3.2;
                h.rig.root.position.set(h.x, h.y, h.z);
              }
            });
            // Loyal packmates wait just outside the Pound's South Security Gate ready to help you break out!
            placePackAround(pd.x, pd.z + 42, pd.baseH + 0.35, 0);
            showBanner(`⛓️ CAPTURED BY PEOPLE! Woke up inside the PAWVILLE ANIMAL POUND (Capture #${player.poundCaptures}) — BREAK PAST THE SUPER-STRONG POUND GUARDS!`, 5.2);
          } else {
            player.x = startX; player.y = startY; player.z = startZ;
            player.zHeight = isBird ? 1.2 : 0;
            player.lastRespawn = 'home';
            camTarget.set(player.x, player.y + 1.8, player.z);
            humans.forEach(h => { h.angryTimer = 0; });
            placePackAround(startX, startZ, startY, startYaw);
            showBanner('🏠 Knocked out! Woke up fully healed at your Home!', 3.8);
          }
        }
      }

      function hitWild(w, dmg, knock, opts = null) {
        if (!w.alive || w.burrowTimer > 0) return;
        if (w.grabbedByPlayer && !(opts && opts.fromDropSlam)) {
          showBanner('🦅 You cannot attack an animal while carrying it! Fly HIGH & tap 🦅 DROP (X) to deal fall damage!', 2.4);
          return;
        }
        if (!isPreyPlayer) packTarget = { kind: 'wild', ref: w };
        w.hp -= dmg; w.stun = Math.max(w.stun, 0.25);
        // Chill animals are peaceful until attacked — attacking one provokes them (and their whole herd!) to fight back!
        if (w.isChill) {
          const newlyProvoked = w.provokedTimer <= 0;
          w.provokedTimer = 28;
          if (w.group) {
            const groupNewly = w.group.provokedTimer <= 0;
            w.group.provokedTimer = 28;
            w.group.members.forEach(m => {
              if (!m.alive) return;
              m.provokedTimer = Math.max(m.provokedTimer, 28);
              m.bar.sprite.visible = true;
              m.bar.update(m.hp, m.maxHp, '#ef4444');
            });
            if (groupNewly) {
              showBanner(`⚠️ PROVOKED THE ${w.group.label.toUpperCase()}! The whole herd is defending together!`, 3.4);
            }
          } else if (newlyProvoked && w.hp > 0) {
            showBanner(`⚠️ PROVOKED ${w.displayName}! Chill animals fight back if you attack them!`, 3.0);
          }
        } else if (w.isPredator && w.group) {
          w.group.alertTimer = Math.max(w.group.alertTimer, 14);
          w.group.members.forEach(m => {
            if (m.alive) { m.hiddenInBush = false; m.bushHome = null; m.bar.sprite.visible = true; }
          });
        } else if (w.role === 'prey' && w.group) {
          const fdx = w.x - player.x, fdz = w.z - player.z, fd = Math.hypot(fdx, fdz) || 1;
          w.group.fleeTimer = 5.5;
          w.group.fleeDirX = fdx / fd;
          w.group.fleeDirZ = fdz / fd;
        }
        ensureWildRig(w);
        w.bar.sprite.visible = true;
        w.bar.update(Math.max(0, w.hp), w.maxHp, w.isBoss ? '#facc15' : (w.isPredator || w.provokedTimer > 0) ? '#ef4444' : '#38bdf8');
        const dx = w.x - player.x, dz = w.z - player.z, d = Math.hypot(dx, dz) || 1;
        if (!w.grabbedByPlayer) {
          w.x += (dx / d) * knock; w.z += (dz / d) * knock;
        }
        spawnBurstVfx(w.x, w.y + 0.6, w.z, '#facc15', 7);
        A.pop(2);

        if (w.hp <= 0) {
          w.alive = false; w.grabbedByPlayer = false; if (w.rig) w.rig.root.visible = false;
          w.burrowTimer = 0; w.rollTimer = 0; w.slideTimer = 0;
          w.pounceState = null; w.climbState = null; w.vineState = null; w.swoopState = null;
          if (w.burrowMound) w.burrowMound.visible = false;
          if (player.swoopCarry?.target === w) { player.swoopCarry = null; if (elSwoopTouchLbl) elSwoopTouchLbl.textContent = 'SWOOP'; }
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

      function hitHuman(h, dmg, opts = null) {
        if (!h.alive) return;
        if (h.grabbedByPlayer && !(opts && opts.fromDropSlam)) {
          showBanner('🦅 You cannot attack a human while carrying them! Fly HIGH & tap 🦅 DROP (X) for fall damage!', 2.4);
          return;
        }
        const newlyHostileChill = isChillPlayer && !player.attackedHuman;
        if (!h.isScientist) player.attackedHuman = true;
        if (player.petStoreState) clearPetStoreState();
        if (!isPreyPlayer) packTarget = { kind: 'human', ref: h };
        h.scooping = false;
        h.angryTimer = 18; h.stun = h.isPoundGuard ? 0.14 : 0.25;
        h.hiddenInBush = false; h.bushHome = null;
        h.hp -= dmg;
        h.bar.sprite.visible = true;
        h.bar.update(Math.max(0, h.hp), h.maxHp, h.isScientist ? '#22c55e' : h.isWarden ? '#facc15' : h.isPoundGuard ? '#dc2626' : h.isHunter ? '#a855f7' : '#f97316');
        spawnBurstVfx(h.x, h.y + 1, h.z, '#fb923c', 7);
        A.pop(2);

        if (h.hp <= 0) {
          h.alive = false; h.grabbedByPlayer = false; h.fallingDrop = null; h.rig.root.visible = false; h.respawnT = h.isPoundGuard ? 55 : 45;
          if (player.swoopCarry?.target === h) { player.swoopCarry = null; if (elSwoopTouchLbl) elSwoopTouchLbl.textContent = 'SWOOP'; }
          player.kos++; A.boom();
          spawnBurstVfx(h.x, h.y + 1.2, h.z, '#ef4444', 18);
          spawnMeat(h.x, GEO.getHeight(h.x, h.z), h.z, h.isPoundGuard ? 70 : h.isScientist ? 60 : h.isHunter ? 55 : h.isGuard ? 45 : 35);
          gainXp(h.isWarden ? 240 : h.isPoundGuard ? 160 : h.isScientist ? 130 : h.isHunter ? 95 : h.isGuard ? 75 : 45);
          showBanner(h.isPoundGuard
            ? `🏆 DEFEATED ${h.label}! Huge +${h.isWarden ? 240 : 160} XP & 🍖 +70 HP Meat!`
            : h.isScientist
            ? `🧪 DEFEATED ${h.label}! (+130 XP & 🍖 +60 HP Meat!)`
            : newlyHostileChill
            ? `🚨 YOU ATTACKED A HUMAN! People are now HOSTILE — they will shoot 🎯 Tranq Darts & throw 🕸️ Capture Nets!`
            : `💀 Defeated ${h.label}! Eat the 🍖 3D Meat for huge Health + XP!`, 3.6);
        } else {
          humans.forEach(other => {
            if (!other.alive) return;
            const sameZone = other.city === h.city || (h.isPoundGuard && other.isPoundGuard);
            if (sameZone && (other.isGuard || other.isHunter || other.isPoundGuard || other.isScientist) && Math.hypot(other.x - h.x, other.z - h.z) < 95) {
              other.scooping = false;
              other.angryTimer = 18; other.bar.sprite.visible = true;
              other.bar.update(other.hp, other.maxHp, other.isScientist ? '#22c55e' : other.isWarden ? '#facc15' : other.isPoundGuard ? '#dc2626' : other.isHunter ? '#a855f7' : '#ef4444');
            }
          });
          if (!(opts && opts.fromDropSlam)) {
            showBanner(newlyHostileChill && !h.isScientist
              ? `🚨 YOU ATTACKED A HUMAN! Humans are now HOSTILE — firing 🎯 Tranq Darts & throwing 🕸️ Capture Nets!`
              : h.isPoundGuard
              ? `🚨 ${h.label} (-${dmg} HP)! ALL HEAVY POUND GUARDS ARE CONVERGING!`
              : h.isScientist
              ? `🧪 ${h.label} (-${dmg} HP)! Watch out for Scientist Bio-Tranq Darts!`
              : `🚨 ${h.label} (-${dmg} HP)! Nearby Guards & Hunters alerted with 🎯 Darts & 🕸️ Nets!`, 3.2);
          }
        }
      }

      // 3D Glowing Tranquilizer, Pound Capture & 🧪 Evil Scientist Bio-Tranq Dart Projectiles!
      const tDartGeo = new THREE.CylinderGeometry(0.11, 0.14, 1.45, 7);
      tDartGeo.rotateX(Math.PI / 2);
      const tDartMat = new THREE.MeshBasicMaterial({ color: '#c084fc' });
      const tPoundDartMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
      const tSciDartMat = new THREE.MeshBasicMaterial({ color: '#22c55e' });
      const tTipGeo = new THREE.SphereGeometry(0.18, 6, 6);
      const tTipMat = new THREE.MeshBasicMaterial({ color: '#22d3ee' });
      const tPoundTipMat = new THREE.MeshBasicMaterial({ color: '#facc15' });
      const tSciTipMat = new THREE.MeshBasicMaterial({ color: '#a3e635' });

      function fireTranqDart(h, customTarget = null) {
        const fromPound = !!h.isPoundGuard;
        const fromScientist = !!(h.isScientist || h.isScientistVan);
        const tx = customTarget ? customTarget.x : player.x;
        const ty = customTarget ? (customTarget.y + 1.0) : (player.y + 1.0);
        const tz = customTarget ? customTarget.z : player.z;
        const dx = tx - h.x, dy = ty - (h.y + 1.65), dz = tz - h.z;
        const d = Math.hypot(dx, dy, dz) || 1;
        const spd = fromPound ? 58 : fromScientist ? 56 : 52;
        const grp = new THREE.Group();
        const body = new THREE.Mesh(tDartGeo, fromScientist ? tSciDartMat : fromPound ? tPoundDartMat : tDartMat);
        const tip = new THREE.Mesh(tTipGeo, fromScientist ? tSciTipMat : fromPound ? tPoundTipMat : tTipMat);
        tip.position.z = 0.72;
        grp.add(body, tip);
        const sx = h.x + (dx / d) * 1.4, sy = h.y + 1.65, sz = h.z + (dz / d) * 1.4;
        grp.position.set(sx, sy, sz);
        grp.rotation.y = Math.atan2(dx, dz);
        scene.add(grp);
        tranqDarts.push({
          mesh: grp, x: sx, y: sy, z: sz,
          vx: (dx / d) * spd, vy: (dy / d) * spd, vz: (dz / d) * spd,
          life: 1.7, trailT: 0,
          fromPound, fromScientist,
          ownerLabel: h.label || '🧪 Evil Scientist',
          dmg: fromPound ? (h.poundDartDmg || 36) : fromScientist ? 18 : (isWildDiff ? 22 : 15)
        });
        A.whoosh();
        spawnBurstVfx(sx, sy, sz, fromScientist ? '#4ade80' : fromPound ? '#ef4444' : '#c084fc', 5);
        if (!customTarget) {
          showBanner(fromScientist
            ? `🧪 ${h.label || 'EVIL SCIENTIST'} SHOT A BIO-TRANQ DART! Get hit and they take you to the Secret Lab!`
            : fromPound
            ? `⛓️ ${h.label} FIRED A HEAVY CAPTURE DART!`
            : '🎯 CITY HUNTER FIRED A TRANQUILIZER DART! Hide in a 🌿 Bush!', 2.4);
        }
      }

      // 🕸️ 3D THROWN CAPTURE NET PROJECTILES (For Hostile Predators & Chill Animals That Attacked a Human!)
      const cNetRingGeo = new THREE.TorusGeometry(1.15, 0.08, 6, 16);
      cNetRingGeo.rotateX(Math.PI / 2);
      const cNetMeshGeo = new THREE.IcosahedronGeometry(1.1, 1);
      const cNetRingMat = new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.6 });
      const cNetWireMat = new THREE.MeshBasicMaterial({ color: '#fef08a', wireframe: true });

      function throwCaptureNet(h) {
        const fromPound = !!h.isPoundGuard;
        const dx = player.x - h.x, dy = (player.y + 1.0) - (h.y + 1.75), dz = player.z - h.z;
        const d = Math.hypot(dx, dy, dz) || 1;
        const spd = fromPound ? 34 : 29;
        const grp = new THREE.Group();
        const ring = new THREE.Mesh(cNetRingGeo, cNetRingMat);
        const mesh = new THREE.Mesh(cNetMeshGeo, cNetWireMat);
        mesh.scale.set(1.0, 0.45, 1.0);
        grp.add(ring, mesh);
        const sx = h.x + (dx / d) * 1.4, sy = h.y + 1.75, sz = h.z + (dz / d) * 1.4;
        grp.position.set(sx, sy, sz);
        scene.add(grp);
        captureNets.push({
          mesh: grp, x: sx, y: sy, z: sz,
          vx: (dx / d) * spd, vy: (dy / d) * spd + 3.2, vz: (dz / d) * spd,
          life: 1.4,
          fromPound,
          ownerLabel: h.label,
          dmg: fromPound ? 34 : (isWildDiff ? 20 : 14)
        });
        A.whoosh();
        spawnBurstVfx(sx, sy, sz, '#fde047', 6);
        showBanner(`🕸️ ${h.label} THREW A CAPTURE NET AT YOU! Dodge or mash Space/Jump if caught!`, 2.4);
      }

      function dist3D(ax, ay, az, bx, by, bz) {
        return Math.hypot(ax - bx, (ay - by) * 0.85, az - bz);
      }

      function triggerMove(mvId) {
        if (isPreyPlayer) {
          showBanner('🌿 Prey animals cannot attack — press ⚡ 3× SPEED (F) & use your survival abilities (Climb, Burrow, Roll, Slide, Leap, Bushes)!', 2.6);
          return false;
        }
        const mv = playerMoves.find(m => m.id === mvId);
        if (!mv || player.lvl < mv.unlockLvl) return false;
        if (player.cds[mvId] > 0 || player.energy < mv.cost || player.tranqSleep > 0) return false;
        if (player.burrowed) exitBurrow(true);

        const mut = player.mutation;
        const cdMult = (sp.id === 'fox' ? 0.75 : 1.0) * (mut?.id === 'hyperspeed' ? 0.68 : 1.0);
        const atkMult = sp.stats.atk * playerAtkScale * (player.surgeTimer > 0 ? 1.45 : 1.0) * (mut?.atkMult || 1.0);
        const dmg = Math.round(mv.dmg * atkMult);
        player.cds[mvId] = mv.cd * cdMult;
        player.energy = Math.max(0, player.energy - mv.cost);
        player.atkAnim = 0.32;
        player.stealthBreakT = 1.8;

        const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);

        let hitNonCarried = false;
        if (mv.kind === 'melee') {
          A.sword();
          spawnRingVfx(player.x + fx * 2.4, player.y, player.z + fz * 2.4, mv.color, 0.8, 3.8, 0.25);
          wilds.forEach(w => {
            if (w.alive && !w.grabbedByPlayer && dist3D(w.x, w.y, w.z, player.x + fx * 2.2, player.y, player.z + fz * 2.2) < 5.4 + (w.isBoss ? 2.0 : 0)) { hitWild(w, dmg, 1.8); hitNonCarried = true; }
          });
          humans.forEach(h => {
            if (h.alive && !h.grabbedByPlayer && dist3D(h.x, h.y, h.z, player.x + fx * 2.2, player.y, player.z + fz * 2.2) < 4.8) { hitHuman(h, dmg); hitNonCarried = true; }
          });
        } else if (mv.kind === 'lunge') {
          A.dash();
          const spd = (isBird || isAquatic || sp.id === 'jaguar') ? 38 : 30;
          player.lungeTimer = 0.36; player.lungeVx = fx * spd; player.lungeVz = fz * spd;
          if (!isBird && player.y >= GEO.WATER_Y) player.vy = Math.max(player.vy, 9.2);
          spawnBurstVfx(player.x, player.y, player.z, mv.color, 10);
          wilds.forEach(w => {
            if (w.alive && !w.grabbedByPlayer && dist3D(w.x, w.y, w.z, player.x + fx * 4.5, player.y, player.z + fz * 4.5) < 7.2) { hitWild(w, dmg, 3.0); hitNonCarried = true; }
          });
          humans.forEach(h => {
            if (h.alive && !h.grabbedByPlayer && dist3D(h.x, h.y, h.z, player.x + fx * 4.5, player.y, player.z + fz * 4.5) < 6.4) { hitHuman(h, dmg); hitNonCarried = true; }
          });
        } else if (mv.kind === 'nova') {
          A.boom();
          const rad = (mv.rad || 225) / 14;
          spawnRingVfx(player.x, player.y, player.z, mv.color, 1.2, rad, 0.55);
          wilds.forEach(w => {
            if (w.alive && !w.grabbedByPlayer && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < rad) { w.stun = 1.6; hitWild(w, dmg, 4.2); hitNonCarried = true; }
          });
          humans.forEach(h => {
            if (h.alive && !h.grabbedByPlayer && dist3D(h.x, h.y, h.z, player.x, player.y, player.z) < rad * 0.85) { hitHuman(h, dmg); hitNonCarried = true; }
          });
        } else if (mv.kind === 'spin') {
          A.whoosh(); player.spinTimer = 1.1;
          spawnRingVfx(player.x, player.y + 0.5, player.z, mv.color, 1.0, 6.4, 0.9);
          wilds.forEach(w => {
            if (w.alive && !w.grabbedByPlayer && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < 7.0) { hitWild(w, dmg, 2.5); hitNonCarried = true; }
          });
          humans.forEach(h => {
            if (h.alive && !h.grabbedByPlayer && dist3D(h.x, h.y, h.z, player.x, player.y, player.z) < 6.5) { hitHuman(h, dmg); hitNonCarried = true; }
          });
        } else if (mv.kind === 'surge') {
          A.star(); player.surgeTimer = 7.0; surgeAura.visible = true;
          spawnRingVfx(player.x, player.y, player.z, mv.color, 1.5, 18, 0.75);
          spawnBurstVfx(player.x, player.y + 1.2, player.z, '#facc15', 18);
          wilds.forEach(w => {
            if (w.alive && !w.grabbedByPlayer && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < 18) { hitWild(w, dmg, 5.5); hitNonCarried = true; }
          });
          humans.forEach(h => {
            if (h.alive && !h.grabbedByPlayer && dist3D(h.x, h.y, h.z, player.x, player.y, player.z) < 16) { hitHuman(h, dmg); hitNonCarried = true; }
          });
        }
        // ☢️ NUCLEAR POWERS EXPERIMENT BONUS: Every attack unleashes a neon-green Nuclear Shockwave!
        if (mut?.nuclear) {
          const nucDmg = Math.round(dmg * 0.55);
          spawnRingVfx(player.x, player.y + 0.4, player.z, '#22c55e', 1.2, 13.5, 0.55);
          spawnBurstVfx(player.x, player.y + 1.0, player.z, '#a3e635', 14);
          wilds.forEach(w => {
            if (w.alive && !w.grabbedByPlayer && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < 13.5) { hitWild(w, nucDmg, 3.2); hitNonCarried = true; }
          });
          humans.forEach(h => {
            if (h.alive && !h.grabbedByPlayer && dist3D(h.x, h.y, h.z, player.x, player.y, player.z) < 12.5) { hitHuman(h, nucDmg); hitNonCarried = true; }
          });
        }
        if (player.swoopCarry?.target?.alive && !hitNonCarried) {
          showBanner('🦅 You cannot attack while carrying! Fly HIGH & tap 🦅 DROP (X) to deal fall damage!', 2.4);
        }
        renderMoveButtons();
        return true;
      }

      function renderMoveButtons() {
        if (isPreyPlayer) {
          const pills = [
            `<span class="h-8 px-2.5 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[11px] font-black inline-flex items-center gap-1">🌿 PREY · ⚡ 3× SPEED · 🚫 NO ATTACK</span>`
          ];
          if (canClimb) pills.push(`<button type="button" id="bar-prey-climb" class="act-btn h-8 px-2.5 rounded-lg bg-lime-500/25 border border-lime-400/60 text-lime-200 text-[11px] font-black cursor-pointer">🧗 Climb Tree (T)</button>`);
          if (canBurrow) pills.push(`<button type="button" id="bar-prey-burrow" class="act-btn h-8 px-2.5 rounded-lg bg-amber-700/40 border border-amber-400/60 text-amber-200 text-[11px] font-black cursor-pointer">🕳️ Burrow (C/G)</button>`);
          if (canRoll) pills.push(`<span class="h-8 px-2.5 rounded-lg bg-orange-500/20 border border-orange-400/50 text-orange-200 text-[11px] font-black inline-flex items-center">🌀 Curl &amp; Roll (Shift/V)</span>`);
          if (canSlide) pills.push(`<span class="h-8 px-2.5 rounded-lg bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 text-[11px] font-black inline-flex items-center">🛷 Belly Slide (Shift/V)</span>`);
          if (canPounce) pills.push(`<span class="h-8 px-2.5 rounded-lg bg-yellow-500/20 border border-yellow-400/50 text-yellow-200 text-[11px] font-black inline-flex items-center">🐾 Escape Leap (Hold P)</span>`);
          if (isBird) pills.push(`<span class="h-8 px-2.5 rounded-lg bg-sky-500/20 border border-sky-400/50 text-sky-200 text-[11px] font-black inline-flex items-center">🪽 3D Flight (Space/Up)</span>`);
          pills.push(`<span class="h-8 px-2.5 rounded-lg bg-slate-800/80 border border-white/15 text-slate-300 text-[11px] font-bold inline-flex items-center">🫐 Berries Heal · 🌿 Hide in Bushes</span>`);
          moveBar.innerHTML = pills.join('');
          document.getElementById('bar-prey-climb')?.addEventListener('pointerdown', e => {
            e.preventDefault(); A.unlock();
            if (player.climbingTree || player.perchedTree) dismountTree(true);
            else startClimbingNearestTree();
          });
          document.getElementById('bar-prey-burrow')?.addEventListener('pointerdown', e => {
            e.preventDefault(); A.unlock(); toggleBurrow();
          });
          return;
        }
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

      // --- 3× MEGA 10-BIOME + 6 LAKES + REAL CITY + HIGHER SKY KINGDOM + LOST EXTINCT ISLAND SATELLITE MAP & LIVE RADAR ---
      function renderSatelliteMap(ctx, w, h, full) {
        const step = full ? 5 : 4;
        for (let py = 0; py < h; py += step) {
          for (let px = 0; px < w; px += step) {
            const wx = (px / w - 0.5) * GEO.HALF_W * 2;
            const wz = (py / h - 0.5) * GEO.HALF_D * 2;
            if (GEO.isOnExtinctIsland(wx, wz)) {
              const elev = GEO.getHeight(wx, wz);
              ctx.fillStyle = elev > 18 ? '#ea580c' : '#10b981';
            } else if (GEO.isInOcean(wx, wz)) {
              ctx.fillStyle = wz > 2200 ? '#082f49' : '#0284c7';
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
              else if (b === 'savanna') ctx.fillStyle = elev > 5.2 ? '#b8822e' : '#d4a72c';
              else if (b === 'sakura') ctx.fillStyle = '#ec90b6';
              else if (b === 'volcano') ctx.fillStyle = elev > 11 ? '#b91c1c' : '#3f3b45';
              else if (b === 'swamp') ctx.fillStyle = '#2d4f33';
              else if (b === 'mushroom') ctx.fillStyle = '#7e5bef';
              else if (b === 'bamboo') ctx.fillStyle = '#22c55e';
              else if (b === 'crystal') ctx.fillStyle = '#6366f1';
              else if (b === 'deepforest') ctx.fillStyle = elev > 14 ? '#064e3b' : '#14532d';
              else ctx.fillStyle = '#4d8b35';
            }
            ctx.fillRect(px, py, step, step);
          }
        }
        const toX = x => ((x + GEO.HALF_W) / (GEO.HALF_W * 2)) * w;
        const toY = z => ((z + GEO.HALF_D) / (GEO.HALF_D * 2)) * h;

        // Higher Floating Sky Kingdom ring (11 islands at 232–276m!)
        ctx.save();
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.92)';
        ctx.lineWidth = full ? 2.4 : 1.6;
        ctx.setLineDash(full ? [6, 4] : [2, 2]);
        ctx.beginPath(); ctx.arc(toX(160), toY(-40), full ? 28 : 9, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();

        // Lost Extinct Island beacon ring far south in the deep ocean!
        ctx.save();
        const exX = toX(GEO.EXTINCT_ISLAND.x), exY = toY(GEO.EXTINCT_ISLAND.z);
        ctx.strokeStyle = extinctUnlocked ? '#facc15' : '#fb923c';
        ctx.lineWidth = full ? 2.2 : 1.4;
        ctx.setLineDash(full ? [4, 3] : [2, 2]);
        ctx.beginPath(); ctx.arc(exX, exY, full ? 18 : 5.5, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();

        // 🏔️ Towering Mountain Peak markers on Full Atlas
        if (full && GEO.MOUNTAINS) {
          ctx.save();
          ctx.fillStyle = '#f8fafc';
          ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center';
          GEO.MOUNTAINS.forEach(mt => {
            const mx = toX(mt.x), my = toY(mt.z);
            ctx.fillText('🏔️', mx, my + 3);
          });
          ctx.restore();
        }

        // Scale City blocks accurately on the map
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

        // 🧪 Secret Evil Scientist Bio-Lab deep inside Shadowpine Mega-Forest (very far from Pawville!)
        if (GEO.SECRET_LAB_POS) {
          const lb = GEO.SECRET_LAB_POS;
          const lbx = toX(lb.x), lby = toY(lb.z);
          const lrw = Math.max(full ? 11 : 3.5, (lb.rx * 2 / (GEO.HALF_W * 2)) * w);
          const lrh = Math.max(full ? 9 : 3.0, (lb.rz * 2 / (GEO.HALF_D * 2)) * h);
          ctx.fillStyle = '#15803d';
          ctx.fillRect(lbx - lrw / 2, lby - lrh / 2, lrw, lrh);
          ctx.strokeStyle = '#4ade80'; ctx.lineWidth = full ? 1.8 : 1.0;
          ctx.strokeRect(lbx - lrw / 2, lby - lrh / 2, lrw, lrh);
          if (full) {
            ctx.fillStyle = '#86efac'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText('🧪 SECRET BIO-LAB', lbx, lby - lrh / 2 - 4);
          }
        }

        // ⛓️ Pawville Animal Pound marker south of Pawville Metropolis
        if (GEO.POUND_POS) {
          const pd = GEO.POUND_POS;
          const pdx = toX(pd.x), pdy = toY(pd.z);
          const prw = Math.max(full ? 9 : 3.2, (pd.rx * 2 / (GEO.HALF_W * 2)) * w);
          const prh = Math.max(full ? 7 : 2.6, (pd.rz * 2 / (GEO.HALF_D * 2)) * h);
          ctx.fillStyle = '#991b1b';
          ctx.fillRect(pdx - prw / 2, pdy - prh / 2, prw, prh);
          if (full) {
            ctx.strokeStyle = '#fca5a5'; ctx.lineWidth = 1.5; ctx.strokeRect(pdx - prw / 2, pdy - prh / 2, prw, prh);
            ctx.fillStyle = '#fecaca'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText('⛓️ POUND', pdx, pdy + prh / 2 + 10);
          }
        }

        if (full) {
          ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#e0f2fe';
          GEO.LAKES.forEach(lk => {
            if (lk.id === 'bayou_lake') return;
            ctx.fillText('💧 ' + lk.name.replace(' Lake', '').replace(' Watering', ''), toX(lk.x), toY(lk.z) + 3);
          });

          ctx.font = '900 11px sans-serif'; ctx.textAlign = 'center';
          ctx.fillStyle = '#a5f3fc'; ctx.fillText('💎 CRYSTAL CANYON', w * 0.16, h * 0.16);
          ctx.fillStyle = '#bbf7d0'; ctx.fillText('🌴 JUNGLE · VINES', w * 0.34, h * 0.24);
          ctx.fillStyle = '#f5d0fe'; ctx.fillText('🍄 MUSHROOM', w * 0.52, h * 0.13);
          ctx.fillStyle = '#1e293b'; ctx.fillText('❄️ ARCTIC', w * 0.72, h * 0.20);
          ctx.fillStyle = '#86efac'; ctx.fillText('🌲 MEGA-FOREST', w * 0.90, h * 0.27);
          ctx.fillStyle = '#831843'; ctx.fillText('🌸 SAKURA', w * 0.13, h * 0.50);
          ctx.fillStyle = '#451a03'; ctx.fillText('🦁 GOLDEN SAVANNA', toX(1520), toY(180));
          ctx.fillStyle = '#fed7aa'; ctx.fillText('🌋 VOLCANO', w * 0.87, h * 0.51);
          ctx.fillStyle = '#a7f3d0'; ctx.fillText('🌿 SWAMP', w * 0.14, h * 0.68);
          ctx.fillStyle = '#052e16'; ctx.fillText('🎋 BAMBOO', w * 0.68, h * 0.68);
          ctx.fillStyle = '#451a03'; ctx.fillText('🏜️ DESERT', w * 0.42, h * 0.66);
          ctx.fillStyle = '#e0f2fe'; ctx.fillText('🌊 DEEP OCEAN · ⚓ SHIPWRECK · 🏛️ ATLANTIS', w * 0.50, h * 0.80);
          ctx.fillStyle = extinctUnlocked ? '#fef08a' : '#fed7aa';
          ctx.fillText(extinctUnlocked ? '🦕 LOST EXTINCT ISLAND (UNLOCKED!)' : '❓ MYSTERIOUS DISTANT OCEAN ISLAND', exX, exY + 26);
          ctx.fillStyle = '#fef08a'; ctx.fillText('☁️ HIGH SKY KINGDOM (232–276m)', toX(160), toY(-40) - 34);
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
        for (let i = 0; i < wilds.length; i++) {
          const wk = wilds[i];
          if (!wk.alive || wk.hiddenInBush) continue;
          if (wk.lazyRig && (i % 5 !== 0) && (Math.abs(wk.x - player.x) > 520 || Math.abs(wk.z - player.z) > 520)) continue;
          radarCtx.fillStyle = wk.isBoss ? (wk.flying ? '#38bdf8' : wk.aquatic ? '#c084fc' : '#ef4444')
            : wk.aquatic ? '#22d3ee'
            : wk.isPredator ? '#ef4444'
            : wk.isChill ? '#38bdf8' : '#86efac';
          const rx = toX(wk.x), ry = toY(wk.z);
          if (wk.isBoss) {
            radarCtx.beginPath(); radarCtx.arc(rx, ry, 2.8, 0, Math.PI * 2); radarCtx.fill();
          } else {
            radarCtx.fillRect(rx - 0.8, ry - 0.8, 1.6, 1.6);
          }
        }
        playerPack.forEach(pm => {
          if (!pm.alive) return;
          radarCtx.fillStyle = '#facc15';
          radarCtx.beginPath(); radarCtx.arc(toX(pm.x), toY(pm.z), 2.1, 0, Math.PI * 2); radarCtx.fill();
        });
        meats.forEach(m => {
          radarCtx.fillStyle = '#4ade80';
          radarCtx.beginPath(); radarCtx.arc(toX(m.x), toY(m.z), 2.3, 0, Math.PI * 2); radarCtx.fill();
        });
        const px = toX(player.x), py = toY(player.z);
        radarCtx.save();
        radarCtx.translate(px, py);
        radarCtx.rotate(Math.atan2(Math.sin(player.yaw), Math.cos(player.yaw)));
        radarCtx.fillStyle = player.swingingVine ? '#4ade80' : player.climbingTree || player.perchedTree ? '#a3e635' : player.burrowed ? '#d97706' : player.hiddenInBush ? '#10b981' : player.y < GEO.WATER_Y ? '#22d3ee' : (isBird && player.y > 190 ? '#38bdf8' : '#22c55e');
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
          if (st) st.textContent = `LV ${player.lvl} · Pack: ${playerPack.length}/5 · Pound Captures: ${player.poundCaptures} · KOs: ${player.kos} · Bosses: ${player.bossesDefeated.size}/8`;
        }
      }

      // Keyboard Events (F Prey 3× Speed, Y Pack, X Bird Swoop, U Jungle Vine Swing, T Climb/Vine, Shift/V/Z Slide/Roll, C/G Burrow, P Pounce/Water, J Jump!)
      const onKD = e => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'].includes(e.code)) e.preventDefault();
        keys[e.code] = true;
        if (e.repeat) return;
        if (player.swoopPicking) {
          if (e.code === 'Escape') { closeSwoopPicker(); return; }
          if (e.code === 'ArrowLeft' || e.code === 'KeyA') { cycleSwoopTarget(-1); return; }
          if (e.code === 'ArrowRight' || e.code === 'KeyD' || e.code === 'Tab') { cycleSwoopTarget(1); return; }
          if (e.code === 'KeyX' || e.code === 'Enter' || e.code === 'Space') { executeSwoopDive(); return; }
        }
        if (player.labState === 'in_cell' && (e.code === 'KeyE' || e.code === 'Enter')) {
          startLabExperimentSequence(); return;
        }
        if (player.petStoreState === 'caged' && (e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter')) {
          actCuteInPetStore(); return;
        }
        if (player.petStoreState === 'at_owner_house' && (e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter')) {
          escapeFromAdopter(true); return;
        }
        if (player.netTimer > 0 && (e.code === 'Space' || e.code === 'KeyJ' || e.code === 'KeyE')) {
          struggleOutOfNet(); return;
        }
        if (e.code === 'KeyM') toggleAtlas();
        else if (e.code === 'KeyF' && isPreyPlayer) togglePreyTurbo();
        else if (e.code === 'KeyY') recruitPackMate();
        else if (e.code === 'KeyX' && canSwoop) onSwoopButtonPressed();
        else if (e.code === 'KeyU' && canSwingVines) onVineButtonPressed();
        else if (e.code === 'KeyT' && canClimb) {
          if (player.swingingVine) releaseVine(true);
          else if (player.climbingTree || player.perchedTree) dismountTree(true);
          else {
            const nearV = world.getNearestVine(player.x, player.y, player.z, 9.5);
            const nearT = world.getNearestClimbTree(player.x, player.z, 4.2);
            if (nearV && !nearT) grabNearestVine();
            else startClimbingNearestTree();
          }
        }
        else if ((e.code === 'KeyC' || e.code === 'KeyG') && canBurrow) toggleBurrow();
        else if (e.code === 'KeyP') { if (isAquatic && !isPreyPlayer) shootWater(); else if (canPounce) startPounceCharge(); }
        else if (e.code === 'KeyB' && isAquatic && !isPreyPlayer) shootWater();
        else if (e.code === 'KeyJ') {
          if (player.swingingVine) releaseVine(true);
          else doJump();
        }
        else if (!canSlide && !canRoll && !isBird && player.y >= GEO.WATER_Y - 0.2 && (e.code === 'ShiftLeft' || e.code === 'ShiftRight')) {
          if (player.swingingVine) releaseVine(true);
          else if (canClimb && !player.climbingTree && !player.perchedTree && world.getNearestClimbTree(player.x, player.z, 3.8)) startClimbingNearestTree();
          else doJump();
        }
        else if (e.code === 'Space') {
          if (player.swingingVine) releaseVine(true);
          else if (isPreyPlayer) doJump();
          else triggerMove('m1');
        }
        else if (e.code === 'Digit1') triggerMove('m1');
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
      document.getElementById('btn-ww-prey-turbo')?.addEventListener('click', () => { A.unlock(); togglePreyTurbo(); });
      document.getElementById('btn-ww-pack')?.addEventListener('click', () => { A.click(); recruitPackMate(); });
      document.getElementById('btn-ww-swoop')?.addEventListener('click', () => { A.click(); onSwoopButtonPressed(); });
      document.getElementById('ww-radar-box')?.addEventListener('click', () => { A.click(); toggleAtlas(); });
      document.getElementById('btn-atlas-close')?.addEventListener('click', () => { A.click(); toggleAtlas(); });
      document.getElementById('btn-cam-l')?.addEventListener('click', () => { camYaw += 0.55; });
      document.getElementById('btn-cam-r')?.addEventListener('click', () => { camYaw -= 0.55; });
      document.getElementById('btn-ww-time')?.addEventListener('click', () => {
        A.click();
        setDayPhase((dayPhase + 1) % 3, true);
      });
      let hudTick = 0.2;
      function warpPlayerTo(tx, tz, ty, yaw, msg) {
        A.warp();
        clearPetStoreState();
        if (player.labState) {
          player.labState = null; player.labTimer = 0;
          elLabUi?.classList.add('hidden');
          if (world.labAnim?.playerCellBar) world.labAnim.playerCellBar.visible = false;
        }
        if (player.swoopPicking) closeSwoopPicker();
        if (player.swoopCarry) releaseSwoopCarry(false);
        player.swoopState = null;
        if (player.swingingVine) releaseVine(false);
        player.vineLaunch = null;
        if (player.burrowed) exitBurrow(false);
        player.climbingTree = null; player.perchedTree = null;
        player.netTimer = 0; playerNetMesh.visible = false;
        player.x = tx; player.z = tz; player.y = ty;
        player.zHeight = isBird ? Math.max(1.2, ty - GEO.getHeight(tx, tz)) : 0;
        player.vy = 0; player.oxygen = 100;
        player.sliding = false; player.rolling = false;
        player.pounceCharging = false; player.pounceFlight = null; pounceGuideGroup.visible = false;
        player.yaw = yaw; camYaw = yaw; camPitch = 0.24; camDist = 16.5;
        camTarget.set(player.x, player.y + 1.8, player.z);
        placePackAround(tx, tz, ty, yaw);
        hudTick = 0.2;
        showBanner(msg, 4.4);
      }
      document.getElementById('btn-ww-forest')?.addEventListener('click', () => {
        const fx = 3340, fz = -1820;
        const fy = Math.max(GEO.WATER_Y + 0.5, GEO.getHeight(fx, fz)) + (isBird ? 8.0 : 0.25);
        warpPlayerTo(fx, fz, fy, Math.PI * 0.22, '🌲 SHADOWPINE MEGA-FOREST! Over 1,250 towering trees (20× larger than Pawville)! Head deeper NE to find the hidden 🧪 Secret Bio-Lab!');
      });
      document.getElementById('btn-ww-lab')?.addEventListener('click', () => {
        const lb = GEO.SECRET_LAB_POS;
        const lx = lb.x, lz = lb.z + 68;
        const ly = Math.max(GEO.WATER_Y + 0.5, GEO.getHeight(lx, lz)) + (isBird ? 6.0 : 0.35);
        warpPlayerTo(lx, lz, ly, Math.PI, '🧪 SECRET EVIL SCIENTIST BIO-LAB! Deep inside Shadowpine Mega-Forest (4,193m from Pawville)! Beware Bio-Tranq Darts, Containment Cells & Good/Bad Experiments!');
      });
      document.getElementById('btn-ww-jungle')?.addEventListener('click', () => {
        const jc = GEO.JUNGLE_CANOPY_POS;
        const jx = jc.x - 16, jz = jc.z + 12;
        const jy = Math.max(GEO.WATER_Y + 0.5, GEO.getHeight(jx, jz)) + (isBird ? 8.0 : 0.25);
        warpPlayerTo(jx, jz, jy, Math.PI * 0.25, '🌿🌴 JUNGLE VINE CANOPY! Monkeys & Climbers: press U or tap 🌿 SWING to swing vine-to-vine & walk high Tree Branches!');
      });
      document.getElementById('btn-ww-savanna')?.addEventListener('click', () => {
        const sx = 1335, sz = -175;
        const sy = Math.max(GEO.WATER_Y + 0.5, GEO.getHeight(sx, sz)) + (isBird ? 2.5 : 0.2);
        warpPlayerTo(sx, sz, sy, Math.PI * 0.42, '🦁 GOLDEN AFRICAN SAVANNA! Watch Zebra Herds, Giraffe Towers & Elephants at the Watering Hole — and beware Pride Rock Lions!');
      });
      document.getElementById('btn-ww-city')?.addEventListener('click', () => {
        const c = GEO.CITIES[0];
        warpPlayerTo(c.x - 45, c.z + 42, c.baseH + 0.35 + (isBird ? 1.2 : 0), Math.PI * 0.85, '🏙️ PAWVILLE METROPOLIS! Skytrain, Circling News Helicopter, Blimp, 🎡 Ferris Wheel Plaza, Skate Park, Food Trucks & 16 Shops!');
      });
      document.getElementById('btn-ww-plaza')?.addEventListener('click', () => {
        const pl = GEO.CITY_PLAZA_POS, y = GEO.CITIES[0].baseH + 0.35 + (isBird ? 1.5 : 0);
        warpPlayerTo(pl.x, pl.z + 18, y, Math.PI, '🎡 PAWVILLE FUN PLAZA! Giant Spinning Ferris Wheel, 🛹 Skate Park, 🌮 Street Food Trucks, 🏀 Basketball Court & Playground!');
      });
      document.getElementById('btn-ww-pound')?.addEventListener('click', () => {
        const pd = GEO.POUND_POS;
        warpPlayerTo(pd.x, pd.z + 46, pd.baseH + 0.35 + (isBird ? 1.8 : 0), Math.PI, '⛓️ PAWVILLE ANIMAL POUND! Beware the SUPER-STRONG Pound Guards & Pound Warden — die by people and you wake up inside!');
      });
      document.getElementById('btn-ww-zoo')?.addEventListener('click', () => {
        const z = GEO.ZOO_POS, y = GEO.CITIES[0].baseH + 0.35 + (isBird ? 1.2 : 0);
        warpPlayerTo(z.x - 84, z.z, y, Math.PI / 2, '🦓 PAWVILLE GRAND ZOO! Enter through the Ticket Plaza to visit 4 Glass-Walled Habitats & 16 Live Zoo Animals!');
      });
      document.getElementById('btn-ww-petstore')?.addEventListener('click', () => {
        const p = GEO.PETSTORE_POS, y = GEO.CITIES[0].baseH + 0.35 + (isBird ? 1.2 : 0);
        warpPlayerTo(p.x, p.z + 50, y, Math.PI, '🐾 PAW PALACE PET STORE! Visit the Featured Adoption Pen, Agility Play Park & 10 Live Pet Store Animals!');
      });
      document.getElementById('btn-ww-crystal')?.addEventListener('click', () => {
        const lm = GEO.LANDMARKS[3];
        const cx = lm.x + 42, cz = lm.z + 42;
        warpPlayerTo(cx, cz, GEO.getHeight(cx, cz) + (isBird ? 1.5 : 0.2), Math.atan2(-42, -42), '💎 CRYSTAL CANYON! Beware the 👑 CRYSTAL T-REX TITAN & Prism Wolf Pack!');
      });
      document.getElementById('btn-ww-sky')?.addEventListener('click', () => {
        if (!isBird) return;
        A.warp();
        clearPetStoreState();
        if (player.swoopPicking) closeSwoopPicker();
        if (player.swoopCarry) releaseSwoopCarry(false);
        player.swoopState = null;
        if (player.burrowed) exitBurrow(false);
        player.climbingTree = null; player.perchedTree = null;
        const pal = GEO.SKY_ISLANDS[0];
        player.x = pal.x; player.z = pal.z + 46; player.y = pal.y + 12.5;
        player.zHeight = 12.5; player.vy = 0; player.yaw = Math.PI;
        camYaw = Math.PI; camPitch = 0.16; camDist = 19.5;
        camTarget.set(player.x, player.y + 2.0, player.z);
        placePackAround(player.x, player.z, player.y, player.yaw);
        hudTick = 0.2;
        showBanner('☁️ SOARING SKY KINGDOM (232m–276m HIGH ABOVE THE CLOUDS)! Explore 11 Floating Islands & the Grand Sky Palace!', 4.6);
      });
      document.getElementById('btn-ww-ocean')?.addEventListener('click', () => {
        A.warp();
        clearPetStoreState();
        if (player.swoopPicking) closeSwoopPicker();
        if (player.swoopCarry) releaseSwoopCarry(false);
        player.swoopState = null;
        if (player.swingingVine) releaseVine(false);
        player.vineLaunch = null;
        if (player.burrowed) exitBurrow(false);
        player.climbingTree = null; player.perchedTree = null;
        const at = GEO.OCEAN_SITES.atlantis;
        player.x = at.x + 10; player.z = at.z + 52; player.y = -22.0;
        player.zHeight = 0; player.vy = 0; player.yaw = Math.PI + 0.18;
        player.sliding = false; player.rolling = false;
        player.pounceCharging = false; player.pounceFlight = null; pounceGuideGroup.visible = false;
        camYaw = Math.PI + 0.18; camPitch = 0.22; camDist = 17.5;
        camTarget.set(player.x, player.y + 1.6, player.z);
        placePackAround(player.x, player.z, player.y, player.yaw);
        hudTick = 0.2;
        showBanner(isAquatic
          ? '🔱 COLOSSAL SUNKEN ATLANTIS! Swim way further south into the open sea to hunt for the secret 🦕 Lost Extinct Island!'
          : '🔱 COLOSSAL SUNKEN ATLANTIS! Watch your 🫧 Oxygen Bar — legend says a secret 🦕 Extinct Island lies far south in the deep ocean!', 4.8);
      });
      document.getElementById('btn-ww-home')?.addEventListener('click', () => {
        warpPlayerTo(startX, startZ, startY, startYaw, '🏠 Fast-traveled back Home!');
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
      const elStatusWrap = document.getElementById('hud-status-wrap');
      const elO2Wrap = document.getElementById('hud-o2-wrap');
      const elO2Bar = document.getElementById('hud-o2-bar');
      const elO2Txt = document.getElementById('hud-o2-txt');
      const elPounceWrap = document.getElementById('hud-pounce-wrap');
      const elPounceBar = document.getElementById('hud-pounce-bar');
      const elPounceTxt = document.getElementById('hud-pounce-txt');
      const elXpBar = document.getElementById('hud-xp-bar');
      const elStats = document.getElementById('hud-stats');

      const biomeNames = {
        meadow: '🌿 MEADOW', savanna: '🦁 GOLDEN SAVANNA', jungle: '🌴 JUNGLE', arctic: '❄️ ARCTIC', desert: '🏜️ DESERT',
        sakura: '🌸 SAKURA', volcano: '🌋 VOLCANO', swamp: '🌿 SWAMP',
        mushroom: '🍄 MUSHROOM', bamboo: '🎋 BAMBOO', crystal: '💎 CRYSTAL CANYON',
        deepforest: '🌲 SHADOWPINE MEGA-FOREST',
        ocean: '🌊 CORAL OCEAN', underwater: '🤿 UNDERWATER', extinct: '🦕 LOST EXTINCT ISLAND', sky: '☁️ SKY KINGDOM'
      };

      // =====================================================================
      // MAIN 60FPS REAL-TIME 3D GAME LOOP (Tree Climbing + Chill Neutral AI + 3× Map!)
      // =====================================================================
      const baseRigScale = playerRig.root.scale.x || 1;
      let rafId = null;
      let lastTs = performance.now();
      let stopped = false;

      function tick(now) {
        if (stopped) return;
        const dt = Math.max(0.001, Math.min(0.05, (now - lastTs) / 1000));
        lastTs = now;
        const t = now / 1000;

        // ☀️🌇🌙 AUTOMATIC DAY & NIGHT CYCLE (Evil Scientists come out in their 10-Animal Van at Night!)
        dayCycleT += dt;
        if (dayCycleT >= dayPhaseDurs[dayPhase]) {
          setDayPhase((dayPhase + 1) % 3, true);
        }

        if (keys['KeyZ'] && !canSlide && !canRoll) camYaw += 2.0 * dt;
        if (keys['KeyC'] && !canBurrow) camYaw -= 2.0 * dt;

        if (player.invuln > 0) player.invuln -= dt;
        if (player.atkAnim > 0) player.atkAnim -= dt;
        if (player.spinTimer > 0) player.spinTimer -= dt;
        if (player.pounceCd > 0) player.pounceCd -= dt;
        if (player.waterCd > 0) player.waterCd -= dt;
        if (player.rollHitCd > 0) player.rollHitCd -= dt;
        if (player.climbCd > 0) player.climbCd -= dt;
        if (player.packCd > 0) player.packCd = Math.max(0, player.packCd - dt);
        if (player.swoopCd > 0) player.swoopCd = Math.max(0, player.swoopCd - dt);
        if (player.vineCd > 0) player.vineCd = Math.max(0, player.vineCd - dt);
        if (player.stealthBreakT > 0) player.stealthBreakT -= dt;
        if (player.tranqTimer > 0) player.tranqTimer -= dt;
        if (player.tranqSleep > 0) player.tranqSleep -= dt;
        if (player.netImmune > 0) player.netImmune = Math.max(0, player.netImmune - dt);
        if (player.petEscapeGrace > 0) player.petEscapeGrace = Math.max(0, player.petEscapeGrace - dt);
        if (player.labImmunity > 0) player.labImmunity = Math.max(0, player.labImmunity - dt);

        // 🧪 Animate Lab Mutation Aura + 🚿 Antidote Shower Cure inside Secret Bio-Lab!
        if (player.mutation) {
          mutationAura.visible = true;
          mutationAura.rotation.y = t * 2.2;
          mutationAura.rotation.x = t * 1.4;
          const aPulse = 1.0 + Math.sin(t * 5.2) * 0.08;
          mutationAura.scale.setScalar(aPulse);
          if (GEO.LAB_ANTIDOTE_POS && !player.labState && Math.hypot(player.x - GEO.LAB_ANTIDOTE_POS.x, player.z - GEO.LAB_ANTIDOTE_POS.z) < GEO.LAB_ANTIDOTE_POS.r) {
            clearLabMutation(false);
          }
        } else {
          mutationAura.visible = false;
        }

        // 🧪 Animate Captured Test Animals inside the other Secret Bio-Lab Containment Cells
        if (window.__HH_LAB_CELL_ANIMALS) {
          for (let li = 0; li < window.__HH_LAB_CELL_ANIMALS.length; li++) {
            const la = window.__HH_LAB_CELL_ANIMALS[li];
            if (Math.abs(player.x - la.cell.cx) < 120 && Math.abs(player.z - la.cell.cz) < 120) {
              la.rig.root.rotation.y = Math.sin(t * 0.9 + la.phase) * 0.7;
              M3.animateRig(la.rig, dt, 1.2, 0, 0, t + la.phase);
            }
          }
        }

        // 🧪 Secret Bio-Lab Containment Cell & Mutagen Experiment Chamber State Machine!
        if (player.labState === 'in_cell') {
          const cell = GEO.LAB_CELLS[2];
          player.labTimer = Math.max(0, player.labTimer - dt);
          player.x = Math.max(cell.cx - 3.6, Math.min(cell.cx + 3.6, player.x));
          player.z = Math.max(cell.cz - 3.6, Math.min(cell.cz + 3.6, player.z));
          player.y = GEO.SECRET_LAB_POS.baseH + 0.45;
          player.vy = 0;
          const pct = Math.min(100, Math.round(((7.0 - player.labTimer) / 7.0) * 100));
          if (elLabBar) elLabBar.style.width = pct + '%';
          if (elLabBarTxt) elLabBarTxt.textContent = `Experiment starting in ${player.labTimer.toFixed(1)}s...`;
          if (player.labTimer <= 0) startLabExperimentSequence();
        } else if (player.labState === 'experimenting') {
          const ch = GEO.LAB_CHAMBER_POS;
          player.labTimer = Math.max(0, player.labTimer - dt);
          player.x = ch.x; player.z = ch.z;
          player.y = GEO.SECRET_LAB_POS.baseH + 0.9 + Math.sin(t * 14) * 0.28;
          player.yaw += dt * 4.5;
          if (Math.random() < dt * 16) spawnBurstVfx(ch.x, player.y + 0.8, ch.z, '#22c55e', 2);
          const pct = Math.min(100, Math.round(((2.2 - player.labTimer) / 2.2) * 100));
          if (elLabBar) elLabBar.style.width = pct + '%';
          if (player.labTimer <= 0) applyLabExperiment(player._forcedLabMut || null);
        }

        if (player.netTimer > 0) {
          player.netTimer = Math.max(0, player.netTimer - dt);
          playerNetMesh.visible = true;
          playerNetMesh.rotation.y = Math.sin(t * 22) * 0.25;
          playerNetMesh.rotation.z = Math.cos(t * 19) * 0.14;
          if (player.netTimer <= 0) {
            playerNetMesh.visible = false;
            player.netImmune = 3.5;
            spawnBurstVfx(player.x, player.y + 0.9, player.z, '#fde68a', 10);
            showBanner('💥 BROKE FREE FROM THE CAPTURE NET!', 2.2);
          }
        } else {
          playerNetMesh.visible = false;
        }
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
        const lockedInLab = (player.labState === 'in_cell' || player.labState === 'experimenting');
        let inFwd = (player.tranqSleep > 0 || lockedInLab) ? 0 : touchState.joyY;
        let inRight = (player.tranqSleep > 0 || lockedInLab) ? 0 : touchState.joyX;
        if (player.tranqSleep <= 0 && !lockedInLab) {
          if (keys['KeyW'] || keys['ArrowUp']) inFwd += 1;
          if (keys['KeyS'] || keys['ArrowDown']) inFwd -= 1;
          if (keys['KeyD'] || keys['ArrowRight']) inRight += 1;
          if (keys['KeyA'] || keys['ArrowLeft']) inRight -= 1;
        }
        if (player.mutation?.dizzy && (Math.abs(inFwd) > 0.1 || Math.abs(inRight) > 0.1)) {
          inRight += Math.sin(t * 5.5) * 0.45;
        }

        const inputMag = Math.min(1, Math.hypot(inFwd, inRight));
        const seaFloorY = GEO.getHeight(player.x, player.z);
        const inWaterZone = seaFloorY < GEO.WATER_Y - 0.15 && player.y <= GEO.WATER_Y + 0.55;
        const groundBiome = GEO.getBiome(player.x, player.z);

        // --- BELLY SLIDE & CURL-UP ROLL ---
        const holdSlideKey = !!(keys['ShiftLeft'] || keys['ShiftRight'] || keys['KeyV'] || keys['KeyZ'] || touchState.holdSlide);
        const holdRollKey = !!(keys['ShiftLeft'] || keys['ShiftRight'] || keys['KeyV'] || keys['KeyZ'] || touchState.holdRoll || (!canPounce && !isAquatic && keys['KeyP']));
        player.sliding = canSlide && !player.climbingTree && !player.perchedTree && !player.swingingVine && !player.burrowed && !inWaterZone && !player.pounceFlight && !player.pounceCharging && player.zHeight < 0.8 && player.tranqSleep <= 0 && player.netTimer <= 0 && holdSlideKey;
        player.rolling = canRoll && !player.climbingTree && !player.perchedTree && !player.swingingVine && !player.sliding && !player.burrowed && !inWaterZone && !player.pounceFlight && !player.pounceCharging && player.tranqSleep <= 0 && player.netTimer <= 0 && holdRollKey;

        const preySpeedMult = (isPreyPlayer && player.preyTurbo) ? 3.0 : 1.0;
        const swimMult = inWaterZone ? (isAquatic ? 1.55 : isBird ? 1.1 : 0.85) : 1.0;
        const airBoost = (isBird && player.zHeight > 1.5) ? 1.95 : 1.0;
        const tranqMult = player.tranqTimer > 0 ? 0.50 : 1.0;
        const netMult = player.netTimer > 0 ? 0.18 : 1.0;
        const slideBoost = player.sliding ? (groundBiome === 'arctic' ? 2.20 : 1.85) : 1.0;
        const rollBoost = player.rolling ? 1.90 : 1.0;
        const burrowBoost = player.burrowed ? 1.15 : 1.0;
        const mutSpdMult = player.mutation?.speedMult || 1.0;
        const baseMoveSpd = 21.5 * sp.stats.speed * preySpeedMult * airBoost * swimMult * tranqMult * netMult * slideBoost * rollBoost * burrowBoost * mutSpdMult * (player.surgeTimer > 0 ? 1.28 : 1.0);
        player.lastMoveSpd = baseMoveSpd;

        // 🦵 Goofy hopping bounce when cursed with the 1-Leg Bad Experiment!
        if (player.mutation?.oneLeg && inputMag > 0.15 && !isBird && !inWaterZone && player.zHeight <= 0.1 && !player.pounceFlight && !lockedInLab) {
          player.vy = 5.4;
        }

        // Bright speed-dust trail behind Prey when 3× Speed Boost button is active!
        if (isPreyPlayer && player.preyTurbo && inputMag > 0.1 && !player.burrowed) {
          player.preyTurboTrailT += dt;
          if (player.preyTurboTrailT >= 0.08) {
            player.preyTurboTrailT = 0;
            spawnBurstVfx(player.x - Math.sin(player.yaw) * 1.1, player.y + 0.35, player.z - Math.cos(player.yaw) * 1.1, '#bef264', 2);
          }
        }

        let yawRate = 0;
        let animPitch = 0, climbing = false;

        // 🦅 Update Swoop Target Lock 3D Reticle while player is choosing a Prey, Chill, Predator, OR Human target!
        if (player.swoopPicking) {
          const sel = player.swoopCandidates[player.swoopPickIdx];
          if (!sel || !sel.alive) {
            closeSwoopPicker();
          } else {
            swoopReticleGroup.visible = true;
            swoopReticleGroup.position.set(sel.x, sel.y + 0.35, sel.z);
            swoopRingOuter.rotation.z = t * 2.8;
            swoopRingInner.rotation.z = -t * 4.2;
            const pulse = 1.0 + Math.sin(t * 7) * 0.12;
            swoopRingOuter.scale.setScalar(pulse);
          }
        } else {
          swoopReticleGroup.visible = false;
        }

        if (player.swoopState) {
          // --- 🦅 HIGH-SPEED BIRD SWOOP DIVE → TALON GRAB (ANIMAL OR HUMAN!) → ASCEND BACK INTO AIR! ---
          const ss = player.swoopState;
          ss.t += dt;
          const p = Math.min(1, ss.t / ss.dur);
          if (ss.phase === 'dive') {
            if (ss.target && ss.target.alive) {
              ss.endX = ss.target.x;
              ss.endY = ss.target.y + 1.25;
              ss.endZ = ss.target.z;
            }
            const ease = p * p * (3 - 2 * p);
            player.x = ss.startX + (ss.endX - ss.startX) * ease;
            player.z = ss.startZ + (ss.endZ - ss.startZ) * ease;
            player.y = ss.startY + (ss.endY - ss.startY) * Math.pow(p, 1.35);
            player.yaw = Math.atan2(ss.endX - ss.startX, ss.endZ - ss.startZ);
            player.zHeight = Math.max(0.5, player.y - GEO.getHeight(player.x, player.z));
            player.speed = 64;
            animPitch = 0.65;
            if (Math.random() < dt * 28) spawnBurstVfx(player.x, player.y + 0.4, player.z, '#fef08a', 1);

            if (p >= 1) {
              const tgt = ss.target;
              if (tgt && tgt.alive) {
                const grabDmg = Math.round((tgt.isBoss ? 52 : 22) * sp.stats.atk * (player.mutation?.atkMult || 1.0) * (player.surgeTimer > 0 ? 1.45 : 1.0));
                spawnRingVfx(tgt.x, tgt.y + 0.4, tgt.z, '#facc15', 0.9, 5.2, 0.42);
                spawnBurstVfx(tgt.x, tgt.y + 0.9, tgt.z, '#fb923c', 12);
                A.boom();
                const tgtName = (tgt.displayName || tgt.label || tgt.spec?.name || 'TARGET').toUpperCase();
                if (tgt._isHuman) {
                  // 🦅 BIRDS CAN SWOOP AT HUMANS! Deal swoop-strike damage, then grab & lift into the sky!
                  hitHuman(tgt, grabDmg);
                  if (tgt.alive) {
                    tgt.grabbedByPlayer = true;
                    tgt.fallingDrop = null;
                    tgt.hiddenInBush = false; tgt.bushHome = null;
                    player.swoopCarry = { target: tgt, timer: 16.0 };
                    if (elSwoopTouchLbl) elSwoopTouchLbl.textContent = 'DROP';
                    showBanner(`🦅 SWOOP STRIKE (-${grabDmg} HP) & GRABBED ${tgtName}! Fly HIGH & tap 🦅 DROP (X) for fall damage!`, 3.8);
                  } else {
                    showBanner(`🦅 SWOOP KO on ${tgtName} (-${grabDmg} HP)! Collect the 🍖 Meat!`, 3.0);
                  }
                } else if (!tgt.isBoss) {
                  // Deal swoop-strike impact damage on connect, then clamp talons & carry (no attacking while carrying — drop high for fall damage!)
                  hitWild(tgt, grabDmg, 0);
                  if (tgt.alive) {
                    tgt.grabbedByPlayer = true;
                    tgt.fallingDrop = null;
                    tgt.hiddenInBush = false; tgt.bushHome = null;
                    player.swoopCarry = { target: tgt, timer: 16.0 };
                    if (elSwoopTouchLbl) elSwoopTouchLbl.textContent = 'DROP';
                    showBanner(`🦅 SWOOP STRIKE (-${grabDmg} HP) & GRABBED ${tgtName}! Fly HIGH & tap 🦅 DROP (X) for fall damage!`, 3.8);
                  } else {
                    showBanner(`🦅 SWOOP KO on ${tgtName} (-${grabDmg} HP)! Collect the 🍖 Meat!`, 3.0);
                  }
                } else {
                  hitWild(tgt, grabDmg, 2.0);
                  showBanner(`🦅 AERIAL DIVE-BOMB ON ${tgtName} (-${grabDmg} HP)! Pull up back into the sky!`, 3.0);
                }
              }
              // Immediately pull up & climb back high into the air!
              const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);
              const baseG = Math.max(GEO.WATER_Y, GEO.getHeight(player.x + fx * 22, player.z + fz * 22));
              player.swoopState = {
                phase: 'ascend',
                target: ss.target,
                startX: player.x, startY: player.y, startZ: player.z,
                endX: player.x + fx * 22,
                endY: Math.max(player.y + 24, baseG + 24),
                endZ: player.z + fz * 22,
                t: 0, dur: 0.82
              };
              A.whoosh();
            }
          } else {
            // ASCEND BACK INTO THE AIR carrying the grabbed animal!
            const ease = 1 - Math.pow(1 - p, 2);
            player.x = ss.startX + (ss.endX - ss.startX) * p;
            player.z = ss.startZ + (ss.endZ - ss.startZ) * p;
            player.y = ss.startY + (ss.endY - ss.startY) * ease;
            player.zHeight = Math.max(2.0, player.y - GEO.getHeight(player.x, player.z));
            player.speed = 46;
            climbing = true;
            animPitch = -0.45;
            if (p >= 1) {
              player.swoopState = null;
              player.vy = 0;
            }
          }
        } else if (player.swoopPicking) {
          // Hover steadily in the sky while choosing which animal to swoop at!
          const sel = player.swoopCandidates[player.swoopPickIdx];
          if (sel) {
            const targetYaw = Math.atan2(sel.x - player.x, sel.z - player.z);
            let diff = targetYaw - player.yaw;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            player.yaw += diff * Math.min(1, dt * 6);
            camYaw += diff * Math.min(1, dt * 3.5);
          }
          player.y += Math.sin(t * 3.5) * 0.45 * dt;
          player.zHeight = Math.max(8, player.y - GEO.getHeight(player.x, player.z));
          player.vy = 0;
          player.speed = 6;
        } else if (player.swingingVine) {
          // --- 🌿🐒 JUNGLE VINE PENDULUM SWING PHYSICS! ---
          const sv = player.swingingVine;
          const v = sv.vine;
          const angAcc = -11.2 * Math.sin(sv.angle) + inFwd * 8.6;
          sv.angVel = (sv.angVel + angAcc * dt) * Math.pow(0.988, dt * 60);
          sv.angle = Math.max(-1.26, Math.min(1.26, sv.angle + sv.angVel * dt));
          if (Math.abs(inRight) > 0.1) sv.swingDir -= inRight * 2.2 * dt;

          const horiz = Math.sin(sv.angle) * sv.gripLen;
          const vert = Math.cos(sv.angle) * sv.gripLen;
          player.x = v.anchorX + Math.sin(sv.swingDir) * horiz;
          player.z = v.anchorZ + Math.cos(sv.swingDir) * horiz;
          player.y = v.anchorY - vert;
          player.yaw = sv.swingDir;
          player.vy = 0;
          player.zHeight = Math.max(0.5, player.y - GEO.getHeight(player.x, player.z));
          player.speed = Math.abs(sv.angVel) * sv.gripLen;
          animPitch = -sv.angle * 0.65;

          // Pivot the 3D Jungle Vine mesh cleanly in the player's swing plane!
          v.group.rotation.order = 'YXZ';
          v.group.rotation.y = sv.swingDir;
          v.group.rotation.x = -sv.angle;
          v.group.rotation.z = 0;
        } else if (player.vineLaunch) {
          // --- 🐒 AIRBORNE VINE LAUNCH ARC (CHAIN-GRAB NEXT VINE OR LAND ON TREE BRANCH!) ---
          const vl = player.vineLaunch;
          vl.timer -= dt;
          player.x += vl.vx * dt;
          player.z += vl.vz * dt;
          player.y += player.vy * dt;
          player.vy -= 22.0 * dt;
          world.resolveCollisions(player, 1.15);
          player.speed = Math.hypot(vl.vx, vl.vz);
          animPitch = Math.max(-0.5, Math.min(0.5, -player.vy * 0.035));

          // Auto-chain grab onto another Jungle Vine if you swing right into it mid-air!
          if (player.vineCd <= 0) {
            const nextV = world.getNearestVine(player.x, player.y, player.z, 6.8, vl.lastVineId);
            if (nextV) {
              grabNearestVine(vl.lastVineId);
            }
          }
          if (player.vineLaunch) {
            const bFloor = world.getBranchFloorAt(player.x, player.y, player.z);
            const rawG = GEO.getHeight(player.x, player.z);
            const landFloor = bFloor !== null ? Math.max(rawG, bFloor) : rawG;
            if (player.y <= landFloor + 0.1 || vl.timer <= 0) {
              player.y = Math.max(landFloor, player.y);
              player.zHeight = Math.max(0, player.y - rawG);
              player.vy = 0;
              player.vineLaunch = null;
              if (bFloor !== null && player.y >= bFloor - 0.35) {
                A.hop();
                spawnBurstVfx(player.x, player.y + 0.2, player.z, '#4ade80', 8);
                showBanner('🌿 LANDED ON HIGH JUNGLE TREE BRANCH! Walk along branches or press U / 🌿 SWING onto another vine!', 2.8);
              }
            } else {
              player.zHeight = Math.max(0, player.y - rawG);
            }
          }
        } else if (player.climbingTree) {
          // --- 🧗 VERTICAL TREE TRUNK CLIMBING (Koalas, Squirrels, Monkeys, Sloths, Jaguars & Climbers!) ---
          const tr = player.climbingTree;
          const climbUp = (inFwd > 0.1 || keys['KeyT'] || touchState.holdClimb || touchState.holdUp) ? 1 : 0;
          const climbDn = (inFwd < -0.1 || touchState.holdDown) ? 1 : 0;
          const climbSpd = 15.0 * sp.stats.speed * (isPreyPlayer ? 1.85 : 1.0);
          if (Math.abs(inRight) > 0.12) {
            player.climbAngle -= inRight * 2.2 * dt;
          }
          if (climbUp) {
            player.y += climbSpd * dt;
            player.speed = climbSpd;
            climbing = true;
          } else if (climbDn) {
            player.y -= climbSpd * 0.9 * dt;
            player.speed = climbSpd * 0.9;
            climbing = true;
          } else {
            player.speed = 0;
          }
          const gripR = tr.r + 0.58;
          player.x = tr.x + Math.sin(player.climbAngle) * gripR;
          player.z = tr.z + Math.cos(player.climbAngle) * gripR;
          player.yaw = Math.atan2(tr.x - player.x, tr.z - player.z);
          player.vy = 0;
          player.zHeight = Math.max(0, player.y - tr.baseY);

          if (player.y >= tr.topY - 0.55) {
            // Reached the leafy canopy — perch safely in the treetop!
            player.perchedTree = tr;
            player.climbingTree = null;
            player.x = tr.x + Math.sin(player.climbAngle) * Math.min(1.6, tr.r * 0.65);
            player.z = tr.z + Math.cos(player.climbAngle) * Math.min(1.6, tr.r * 0.65);
            player.y = tr.topY;
            player.zHeight = Math.max(0, tr.topY - tr.baseY);
            A.hop();
            spawnBurstVfx(player.x, player.y + 0.4, player.z, '#4ade80', 10);
            showBanner('🌳 PERCHED IN TREETOP! Ground predators & hunters cannot reach you up here! Walk off or press J to leap down!', 3.6);
          } else if (player.y <= tr.baseY + 0.3 && climbDn) {
            dismountTree(false);
          }
        } else if (player.pounceFlight) {
          // --- PARABOLIC 3D POUNCE / ESCAPE LEAP FLIGHT! ---
          const pf = player.pounceFlight;
          pf.t += dt;
          const p = Math.min(1, pf.t / pf.dur);
          const nx = pf.sx + (pf.ex - pf.sx) * p;
          const nz = pf.sz + (pf.ez - pf.sz) * p;
          const arcY = pf.sy + (pf.ey - pf.sy) * p + 4 * pf.peakH * p * (1 - p);
          player.x = nx; player.z = nz;
          world.resolveCollisions(player, 1.25);
          const rawG = GEO.getHeight(player.x, player.z);
          const minFloor = rawG < GEO.WATER_Y - 0.2 ? Math.max(rawG + 0.5, GEO.WATER_Y - 1.65) : rawG;
          player.y = Math.max(minFloor, arcY);
          player.zHeight = Math.max(0, player.y - minFloor);
          player.speed = (pf.dist / pf.dur) * 0.9;
          animPitch = (p - 0.45) * 0.95;

          if (p >= 1) {
            player.pounceFlight = null;
            player.zHeight = 0;
            player.vy = 0;
            const landedInWater = rawG < GEO.WATER_Y - 0.2;
            const slamRad = 5.5 + pf.charge * 3.4;
            const slamDmg = Math.round((24 + pf.charge * 38) * sp.stats.atk * playerAtkScale * (player.surgeTimer > 0 ? 1.45 : 1.0));
            A.boom();
            if (landedInWater) {
              player.y = Math.min(player.y, GEO.WATER_Y - 1.35);
              spawnRingVfx(player.x, GEO.WATER_Y + 0.05, player.z, '#38bdf8', 1.2, slamRad + 1.5, 0.55);
              spawnBurstVfx(player.x, GEO.WATER_Y + 0.3, player.z, '#bae6fd', 16);
              showBanner('💦 SPLASH! Plunged straight into the water!', 1.8);
            } else {
              spawnRingVfx(player.x, player.y, player.z, isPreyPlayer ? '#4ade80' : '#f97316', 1.0, slamRad, 0.48);
              spawnBurstVfx(player.x, player.y + 0.5, player.z, '#facc15', 14);
            }
            if (!isPreyPlayer) {
              let hits = 0;
              wilds.forEach(w => {
                if (w.alive && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < slamRad + (w.isBoss ? 2.0 : 0)) {
                  w.stun = Math.max(w.stun, 1.1);
                  hitWild(w, slamDmg, 3.6);
                  hits++;
                }
              });
              humans.forEach(h => {
                if (h.alive && dist3D(h.x, h.y, h.z, player.x, player.y, player.z) < 5.2) { hitHuman(h, Math.round(slamDmg * 0.75)); hits++; }
              });
              if (hits > 0) showBanner(`💥 POUNCE SLAM! Hit ${hits} target${hits > 1 ? 's' : ''} for ${slamDmg} DMG!`, 2.4);
            }
          }
        } else if (player.pounceCharging) {
          // --- CROUCHING & AIMING CHARGEABLE 3D POUNCE / ESCAPE LEAP TRAJECTORY! ---
          player.pounceCharge = Math.min(1, player.pounceCharge + dt / 1.15);
          player.speed = 0;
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

          elPounceWrap.classList.remove('hidden');
          const pct = Math.round(player.pounceCharge * 100);
          elPounceBar.style.width = Math.max(8, pct) + '%';
          elPounceTxt.textContent = `${isPreyPlayer ? '🐾 LEAP' : '🐾 POUNCE'}: ${Math.round(dist)}m (${pct}%)`;
        } else {
          pounceGuideGroup.visible = false;
          elPounceWrap.classList.add('hidden');
          const prevMoveX = player.x, prevMoveZ = player.z;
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
            player.yaw += diff * Math.min(1, dt * (player.sliding ? 7.5 : 11));
          } else if (player.sliding || player.rolling) {
            const autoSpd = baseMoveSpd * 0.88;
            player.x += Math.sin(player.yaw) * autoSpd * dt;
            player.z += Math.cos(player.yaw) * autoSpd * dt;
            player.speed = autoSpd;
          } else {
            player.speed = 0;
          }
          player._prevMoveX = prevMoveX;
          player._prevMoveZ = prevMoveZ;

          // Auto-latch onto a climbable tree trunk when holding Climb (T / #touch-climb) near any tree!
          if (canClimb && !player.perchedTree && !player.burrowed && player.climbCd <= 0 && (keys['KeyT'] || touchState.holdClimb)) {
            startClimbingNearestTree(true);
          }
        }

        // --- BELLY SLIDE & CURL-UP ROLL TRAIL VFX + BASH COLLISION HITBOXES (No attack damage for Prey!) ---
        if ((player.sliding || player.rolling) && player.speed > 6) {
          player.slideTrailT += dt;
          if (player.slideTrailT >= 0.085) {
            player.slideTrailT = 0;
            const trailCol = player.sliding
              ? (groundBiome === 'arctic' ? '#e0f2fe' : '#bae6fd')
              : '#fbbf24';
            spawnBurstVfx(player.x - Math.sin(player.yaw) * 0.9, player.y + 0.15, player.z - Math.cos(player.yaw) * 0.9, trailCol, 2);
          }
          if (!isPreyPlayer && player.rollHitCd <= 0) {
            const bashDmg = Math.round((player.rolling ? 24 : 18) * sp.stats.atk * playerAtkScale * (player.surgeTimer > 0 ? 1.45 : 1.0));
            const knock = player.rolling ? 4.4 : 3.2;
            let bashed = false;
            for (let i = 0; i < wilds.length; i++) {
              const w = wilds[i];
              if (w.alive && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < (w.isBoss ? 3.8 : 2.6)) {
                hitWild(w, bashDmg, knock); w.stun = Math.max(w.stun, 0.55); bashed = true; break;
              }
            }
            if (!bashed) {
              for (let i = 0; i < humans.length; i++) {
                const h = humans[i];
                if (h.alive && dist3D(h.x, h.y, h.z, player.x, player.y, player.z) < 2.5) {
                  hitHuman(h, bashDmg); bashed = true; break;
                }
              }
            }
            if (bashed) {
              player.rollHitCd = player.rolling ? 0.45 : 0.50;
              spawnRingVfx(player.x, player.y + 0.3, player.z, player.rolling ? '#f59e0b' : '#38bdf8', 0.6, 3.6, 0.32);
              showBanner(player.rolling ? `🌀 ROLL BASH! Bowled over target for ${bashDmg} DMG!` : `🛷 BELLY SLIDE TACKLE! Knocked target for ${bashDmg} DMG!`, 1.8);
            }
          }
        } else if (player.burrowed && player.speed > 4) {
          player.slideTrailT += dt;
          if (player.slideTrailT >= 0.11) {
            player.slideTrailT = 0;
            spawnBurstVfx(player.x, player.y + 0.15, player.z, '#92400e', 2);
          }
        }

        // SOLID 3D BUILDING, ROCK & MOUNTAIN CLIFF COLLISIONS ON EVERY FRAME
        const skyFloor = isBird ? GEO.getSkyFloorAt(player.x, player.y, player.z) : null;
        const branchFloor = (canClimb || isBird) ? world.getBranchFloorAt(player.x, player.y, player.z) : null;
        let inWaterBody = false;
        if (!player.pounceFlight && !player.climbingTree && !player.swoopState && !player.swoopPicking && !player.swingingVine && !player.vineLaunch) {
          world.resolveCollisions(player, 1.25);

          // 🏔️ Solid Steep Mountain Slope Blocking: non-flying ground animals slide cleanly along steep cliffs instead of walking into/through mountains!
          if (!isBird && !player.perchedTree && typeof player._prevMoveX === 'number') {
            const pmx = player._prevMoveX, pmz = player._prevMoveZ;
            const stepD = Math.hypot(player.x - pmx, player.z - pmz);
            if (stepD > 0.005) {
              const hPrev = GEO.getHeight(pmx, pmz);
              const hNext = GEO.getHeight(player.x, player.z);
              const dh = hNext - hPrev;
              const eps = 2.0;
              const gx = (GEO.getHeight(player.x + eps, player.z) - GEO.getHeight(player.x - eps, player.z)) / (2 * eps);
              const gz = (GEO.getHeight(player.x, player.z + eps) - GEO.getHeight(player.x, player.z - eps)) / (2 * eps);
              const gradMag = Math.hypot(gx, gz);
              if (dh > 0.02 && hNext > GEO.WATER_Y + 0.8 && (dh / stepD > 0.50 || (hNext > 18 && gradMag > 0.42))) {
                let slid = false;
                if (gradMag > 0.001) {
                  const ux = gx / gradMag, uz = gz / gradMag;
                  const dx = player.x - pmx, dz = player.z - pmz;
                  const upDot = dx * ux + dz * uz;
                  if (upDot > 0) {
                    const sx = pmx + (dx - upDot * ux);
                    const sz = pmz + (dz - upDot * uz);
                    if (GEO.getHeight(sx, sz) <= hPrev + 0.14) {
                      player.x = sx; player.z = sz;
                      slid = true;
                    }
                  }
                }
                if (!slid) {
                  player.x = pmx; player.z = pmz;
                }
                world.resolveCollisions(player, 1.25);
              }
            }
          }

          const newTerrainY = GEO.getHeight(player.x, player.z);
          const overWater = newTerrainY < GEO.WATER_Y - 0.15;
          if (player.burrowed && overWater && newTerrainY < GEO.WATER_Y - 0.55) {
            exitBurrow(false);
          }

          const wantUp = (overWater || isBird)
            ? !!(keys['ShiftLeft'] || keys['ShiftRight'] || keys['KeyV'] || touchState.holdUp)
            : !!touchState.holdUp;
          const wantDown = !!(keys['ControlLeft'] || keys['ControlRight'] || (!canSwoop && keys['KeyX']) || touchState.holdDown);
          const birdFlyingAboveWater = isBird && player.y > GEO.WATER_Y + 0.45 && !wantDown;

          if (player.perchedTree) {
            // Perched safely atop a tree canopy — stay at canopy top until walking off edge or jumping!
            const tr = player.perchedTree;
            if (Math.hypot(player.x - tr.x, player.z - tr.z) > tr.r + 3.9 || wantDown) {
              player.perchedTree = null;
              player.zHeight = Math.max(0.2, player.y - newTerrainY);
              player.vy = wantDown ? -4 : 2.5;
            } else {
              player.y = tr.topY;
              player.zHeight = Math.max(0, tr.topY - newTerrainY);
              player.vy = 0;
            }
          } else if (overWater && !birdFlyingAboveWater) {
            // --- REALISTIC WATER SUBMERSION & 3D SWIMMING (CANNOT WALK ON WATER!) ---
            inWaterBody = true;
            const minSeaY = newTerrainY + (newTerrainY < GEO.WATER_Y - 1.2 ? 0.55 : 0.0);
            const swimTopY = Math.max(minSeaY, GEO.WATER_Y - 0.88);

            if (!player.wasInWater) {
              player.wasInWater = true;
              A.whoosh();
              spawnRingVfx(player.x, GEO.WATER_Y + 0.05, player.z, '#38bdf8', 0.8, 3.8, 0.45);
              spawnBurstVfx(player.x, GEO.WATER_Y + 0.25, player.z, '#bae6fd', 10);
            }

            if (wantDown) {
              player.vy = -14.5;
              animPitch = 0.38;
            } else if (wantUp) {
              player.vy = isBird ? 28.0 : 13.5;
              animPitch = -0.32;
              if (isBird) climbing = true;
            } else if (!isAquatic) {
              player.vy = Math.max(-3.6, player.vy - 6.5 * dt);
              animPitch = 0.12;
            } else {
              player.vy *= Math.max(0, 1 - dt * 6);
            }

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

            player.swimRippleT += dt;
            if (player.swimRippleT >= 0.48 && player.y > GEO.WATER_Y - 1.7) {
              player.swimRippleT = 0;
              spawnRingVfx(player.x, GEO.WATER_Y + 0.04, player.z, '#bae6fd', 0.6, 2.4, 0.45);
            }
          } else if (isBird) {
            // --- HIGH-ALTITUDE 3D BIRD FLIGHT & SOARING SKY KINGDOM (Y = 232–276m, Ceiling 350m!) ---
            player.wasInWater = false;
            let floorY = skyFloor !== null ? Math.max(newTerrainY, skyFloor) : newTerrainY;
            if (branchFloor !== null) floorY = Math.max(floorY, branchFloor);
            let inUpdraft = false;
            for (let i = 0; i < GEO.UPDRAFTS.length; i++) {
              const u = GEO.UPDRAFTS[i];
              if (Math.hypot(player.x - u.x, player.z - u.z) < u.r && player.y < u.topY) { inUpdraft = true; break; }
            }
            if (inUpdraft) { player.vy = Math.max(player.vy, 64); climbing = true; animPitch = -0.42; }
            else if (wantUp) { player.vy = 44.0; climbing = true; animPitch = -0.34; }
            else if (wantDown) { player.vy = -38.0; animPitch = 0.40; }
            else if (player.y > floorY + 0.4) {
              player.vy += ((player.speed > 2 ? -0.45 : -0.15) - player.vy) * Math.min(1, dt * 6);
              animPitch = 0.04;
            } else { player.vy = 0; }

            player.y = Math.min(350, player.y + player.vy * dt);
            if (player.y < floorY) { player.y = floorY; if (player.vy < 0) player.vy = 0; }
            player.zHeight = Math.max(0, player.y - floorY);

            if (GEO.isInSkyKingdom(player.x, player.y, player.z) && !player.inSkyBannerShown) {
              player.inSkyBannerShown = true; A.crown();
              showBanner('☁️ ENTERED THE HIGH SKY KINGDOM (232m–276m)! Explore 11 Floating Islands soaring high above the clouds!', 4.6);
            } else if (!GEO.isInSkyKingdom(player.x, player.y, player.z)) {
              player.inSkyBannerShown = false;
            }
          } else {
            // --- STANDARD DRY LAND + ELEVATED JUNGLE TREE BRANCH WALKING & GRAVITY ---
            player.wasInWater = false;
            const landFloor = branchFloor !== null ? Math.max(newTerrainY, branchFloor) : newTerrainY;
            if (player.burrowed) {
              player.zHeight = 0; player.vy = 0;
              player.y = newTerrainY;
            } else {
              if (player.y > landFloor + 0.05 || player.vy > 0) {
                player.y += player.vy * dt;
                player.vy -= 28.0 * dt;
                if (player.y <= landFloor) { player.y = landFloor; player.vy = 0; }
              } else {
                player.y = landFloor;
                player.vy = 0;
              }
              player.zHeight = Math.max(0, player.y - landFloor);
            }
          }
        }

        // --- 🦅 KEEP TALON-GRABBED ANIMAL OR HUMAN DANGLING UNDER BIRD WHILE SOARING! ---
        if (player.swoopCarry) {
          const sc = player.swoopCarry;
          sc.timer -= dt;
          if (!sc.target || !sc.target.alive) {
            player.swoopCarry = null;
            if (elSwoopTouchLbl) elSwoopTouchLbl.textContent = 'SWOOP';
          } else {
            sc.target.x = player.x;
            sc.target.y = player.y - (sc.target._isHuman ? 2.1 : 1.6);
            sc.target.z = player.z;
            sc.target.yaw = player.yaw;
            if (!sc.target._isHuman) ensureWildRig(sc.target);
            sc.target.rig.root.position.set(sc.target.x, sc.target.y, sc.target.z);
            sc.target.rig.root.rotation.y = sc.target.yaw;
            M3.animateRig(sc.target.rig, dt, 18, 4, 0, t);
            if (sc.timer <= 0 && !player.swoopState) {
              releaseSwoopCarry(true);
            }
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

        // --- 🏪 PAW PALACE PET STORE ADOPTION PEN & ADOPTER LEASH WALK (Peaceful Prey & Chill Animals!) ---
        if (player.petStoreState === 'caged') {
          const pen = GEO.PETSTORE_PEN;
          player.x = Math.max(pen.x - pen.hw + 1.1, Math.min(pen.x + pen.hw - 1.1, player.x));
          player.z = Math.max(pen.z - pen.hd + 1.1, Math.min(pen.z + pen.hd - 1.1, player.z));
          const minY = pen.baseH + 0.45;
          if (player.y < minY) { player.y = minY; player.vy = 0; }
          if (isBird && player.y > pen.baseH + 2.8) { player.y = pen.baseH + 2.8; player.zHeight = 2.2; }
          player.petAdoptProg = Math.min(1, player.petAdoptProg + dt / 7.2);
          if (elPetBar) elPetBar.style.width = Math.round(player.petAdoptProg * 100) + '%';
          if (elPetBarTxt) elPetBarTxt.textContent = `💖 Adopter approaching... ${Math.round(player.petAdoptProg * 100)}%`;
          // Walk the friendly 3D Pet Adopter smoothly right up to the front glass of the Adoption Pen!
          if (petAdopter.active) {
            const targetAx = pen.x, targetAz = pen.z + pen.hd + 2.4;
            const adx = targetAx - petAdopter.x, adz = targetAz - petAdopter.z, ad = Math.hypot(adx, adz);
            let aSpd = 0;
            if (ad > 0.6) {
              const step = Math.min(ad, 4.2 * dt);
              petAdopter.x += (adx / ad) * step; petAdopter.z += (adz / ad) * step;
              petAdopter.yaw = Math.atan2(adx, adz); aSpd = 4.2;
            } else {
              petAdopter.yaw = Math.atan2(player.x - petAdopter.x, player.z - petAdopter.z);
            }
            petAdopter.y = pen.baseH + 0.28;
            petAdopter.rig.root.position.set(petAdopter.x, petAdopter.y, petAdopter.z);
            petAdopter.rig.root.rotation.y = petAdopter.yaw;
            M3.animateRig(petAdopter.rig, dt, aSpd, 0, 0, t);
          }
          if (player.petAdoptProg >= 1) adoptPlayerFromPetStore();
        } else if (player.petStoreState === 'at_owner_house') {
          const oh = GEO.OWNER_HOUSE_POS;
          const gy = oh.baseH + 0.42;
          // Adopter happily watches their new pet inside the cozy living room!
          petAdopter.y = gy;
          petAdopter.yaw = Math.atan2(player.x - petAdopter.x, player.z - petAdopter.z);
          petAdopter.rig.root.position.set(petAdopter.x, petAdopter.y, petAdopter.z);
          petAdopter.rig.root.rotation.y = petAdopter.yaw;
          M3.animateRig(petAdopter.rig, dt, 0, 0, 0, t);
          // Once you walk out the open front doorway (North) or leave the house perimeter, YOU ESCAPE!
          if (player.z <= oh.exitZ + 1.4 || Math.hypot(player.x - oh.x, player.z - oh.z) > 8.8) {
            escapeFromAdopter(false);
          }
        }

        const flyBank = (isBird || inWaterBody) && (player.zHeight > 0.4 || inWaterBody)
          ? Math.max(-0.55, Math.min(0.55, -yawRate * 0.7)) : 0;
        const poseMode = player.climbingTree ? 'climb' : player.rolling ? 'roll' : player.sliding ? 'slide' : 'normal';
        playerRig.root.visible = !player.burrowed;
        burrowMound.visible = player.burrowed;
        if (player.burrowed) {
          const moundY = GEO.getHeight(player.x, player.z);
          burrowMound.position.set(player.x, moundY, player.z);
          const wobble = player.speed > 2 ? 1 + Math.sin(t * 22) * 0.08 : 1 + Math.sin(t * 4) * 0.025;
          burrowMound.scale.set(wobble, 1 / Math.sqrt(wobble), wobble);
          burrowMound.rotation.y = player.yaw;
        } else {
          playerRig.root.position.set(player.x, player.y, player.z);
          playerRig.root.rotation.y = player.spinTimer > 0 ? player.yaw + t * 22 : player.yaw;
          if (player.pounceCharging) {
            // Dramatic predator crouch compression while charging Pounce!
            const c = 0.25 + player.pounceCharge * 0.75;
            playerRig.root.scale.set(baseRigScale * (1 + c * 0.14), baseRigScale * (1 - c * 0.30), baseRigScale * (1 + c * 0.18));
          } else {
            playerRig.root.scale.setScalar(baseRigScale);
          }
          M3.animateRig(playerRig, dt, player.speed, inWaterBody ? 2 : player.zHeight, player.atkAnim, t, animPitch, flyBank, climbing, poseMode);
        }

        // --- 🦕 REMOTE LOST EXTINCT ISLAND DISCOVERY & PERMANENT EXTINCT UNLOCK! ---
        if (!extinctUnlocked && GEO.isOnExtinctIsland(player.x, player.z)) {
          extinctUnlocked = true;
          setExtinctUnlocked();
          A.crown();
          spawnRingVfx(player.x, player.y + 0.3, player.z, '#facc15', 1.5, 22, 1.1);
          spawnBurstVfx(player.x, player.y + 1.5, player.z, '#f59e0b', 28);
          showBanner('🦕 DISCOVERED LOST EXTINCT ISLAND! ALL 26 EXTINCT ANIMALS PERMANENTLY UNLOCKED!', 6.8);
          renderSatelliteMap(radarBase.getContext('2d'), 148, 110, false);
        }

        // --- STEALTH HIDING BUSH CHECK FOR PLAYER ---
        let inBushNow = false;
        if (player.zHeight < 2.2 && !inWaterBody && !player.burrowed && !player.climbingTree && !player.perchedTree) {
          for (let i = 0; i < world.hidingBushes.length; i++) {
            const hb = world.hidingBushes[i];
            if (Math.hypot(player.x - hb.x, player.z - hb.z) < hb.r + 0.45) {
              inBushNow = true; break;
            }
          }
        }
        const wasHidden = player.hiddenInBush;
        player.hiddenInBush = inBushNow && player.stealthBreakT <= 0;
        if (player.hiddenInBush && !wasHidden) {
          showBanner('🌿 HIDDEN IN BUSH! Predators, Guards & Tranquilizer Hunters cannot see you!', 2.2);
        }
        bushTintEl.style.backgroundColor = player.burrowed
          ? 'rgba(92, 56, 28, 0.24)'
          : player.hiddenInBush ? 'rgba(6, 78, 59, 0.22)' : 'rgba(6, 78, 59, 0)';
        tranqTintEl.style.backgroundColor = player.tranqSleep > 0 ? 'rgba(126, 34, 206, 0.42)' : player.tranqTimer > 0 ? 'rgba(147, 51, 234, 0.22)' : 'rgba(147, 51, 234, 0)';

        // Wild Berry Bushes & Pawville Shop Food Treats!
        for (let i = 0; i < world.berries.length; i++) {
          const b = world.berries[i];
          if (b.cooldown > 0) {
            b.cooldown -= dt;
            if (b.cooldown <= 0) b.berryMeshes.forEach(m => { m.visible = true; });
          } else if (dist3D(player.x, player.y, player.z, b.x, b.y, b.z) < 2.8) {
            b.cooldown = 24; b.berryMeshes.forEach(m => { m.visible = false; });
            player.energy = Math.min(player.maxEnergy, player.energy + 28);
            if (isPreyPlayer) {
              player.hp = Math.min(player.maxHp, player.hp + 22);
              gainXp(15);
              showBanner('🫐 Ate Wild Berries! +22 HP, +28 Energy & +15 XP!', 2.0);
            }
            A.coin(); spawnBurstVfx(b.x, b.y + 0.6, b.z, '#38bdf8', 7);
          }
        }
        for (let i = 0; i < world.shopFoods.length; i++) {
          const sf = world.shopFoods[i];
          if (sf.cooldown > 0) {
            sf.cooldown -= dt;
            if (sf.cooldown <= 0) sf.mesh.visible = true;
          } else {
            sf.mesh.rotation.y = t * 1.8;
            if (dist3D(player.x, player.y, player.z, sf.x, sf.y, sf.z) < 3.0) {
              sf.cooldown = 25; sf.mesh.visible = false;
              player.hp = Math.min(player.maxHp, player.hp + 26);
              player.energy = Math.min(player.maxEnergy, player.energy + 35);
              A.perfect(); spawnBurstVfx(sf.x, sf.y + 0.8, sf.z, '#facc15', 10);
              showBanner(`🛍️ Grabbed ${sf.label} Treat! +26 HP & +35 Energy!`, 2.4);
            }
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

        // --- LIVING ANIMAL GROUPS MANAGER (HERDS, PACKS, PRIDES, CLANS, FLOCKS, PODS & SCHOOLS!) ---
        function pickGroupWaypoint(g) {
          for (let tries = 0; tries < 10; tries++) {
            const a = Math.random() * Math.PI * 2;
            const r = 34 + Math.random() * (g.travelRange - 34);
            const tx = g.homeX + Math.sin(a) * r;
            const tz = g.homeZ + Math.cos(a) * r;
            if (Math.abs(tx) > GEO.HALF_W - 140 || Math.abs(tz) > GEO.HALF_D - 140) continue;
            if (g.aquatic) {
              if (GEO.getHeight(tx, tz) < GEO.WATER_Y - 2.2) { g.wpX = tx; g.wpZ = tz; return; }
            } else if (!g.flying) {
              if (GEO.isWaterAt(tx, tz) || GEO.getHeight(tx, tz) < GEO.WATER_Y + 0.6) continue;
              let inCity = false;
              for (let ci = 0; ci < GEO.CITIES.length; ci++) {
                const c = GEO.CITIES[ci];
                if (Math.abs(tx - c.x) < c.rx + 18 && Math.abs(tz - c.z) < c.rz + 18) { inCity = true; break; }
              }
              if (inCity) continue;
              g.wpX = tx; g.wpZ = tz; return;
            } else {
              g.wpX = tx; g.wpZ = tz; return;
            }
          }
          g.wpX = g.homeX; g.wpZ = g.homeZ;
        }

        for (let gi = 0; gi < groups.length; gi++) {
          const g = groups[gi];
          if (g.alertTimer > 0) g.alertTimer = Math.max(0, g.alertTimer - dt);
          if (g.fleeTimer > 0) g.fleeTimer = Math.max(0, g.fleeTimer - dt);
          if (g.provokedTimer > 0) g.provokedTimer = Math.max(0, g.provokedTimer - dt);
          // Promote next alive member if group leader was KO'd
          if (!g.leader || !g.leader.alive) {
            g.leader = null;
            for (let mi = 0; mi < g.members.length; mi++) {
              if (g.members[mi].alive) { g.leader = g.members[mi]; g.leader.isLeader = true; break; }
            }
          }
          if (!g.leader) continue;
          const gDist = Math.hypot(player.x - g.leader.x, player.z - g.leader.z);
          if (gDist > 265) continue;

          // Smooth group migration across the plains / forests / ocean!
          g.wpTimer -= dt;
          const wpDist = Math.hypot(g.wpX - g.leader.x, g.wpZ - g.leader.z);
          if (g.wpTimer <= 0 || wpDist < 7.5) {
            pickGroupWaypoint(g);
            g.wpTimer = 7.5 + Math.random() * 6.5;
          }
        }

        function steerInGroup(w, pace) {
          const g = w.group;
          const ldr = g.leader;
          if (!ldr || !ldr.alive) return 0;
          let mx = 0, mz = 0, spdOut = 0;
          if (w === ldr) {
            const tx = g.wpX - w.x, tz = g.wpZ - w.z;
            const td = Math.hypot(tx, tz);
            if (td > 2.2) {
              const step = w.spd * pace;
              mx = (tx / td) * step * dt;
              mz = (tz / td) * step * dt;
              w.x += mx; w.z += mz;
              w.yaw = Math.atan2(mx, mz);
              spdOut = step;
            }
          } else {
            // Dynamic traveling formation slot anchored behind & beside the group leader!
            const a = ldr.yaw + w.formAngle;
            const slotX = ldr.x + Math.sin(a) * w.formDist;
            const slotZ = ldr.z + Math.cos(a) * w.formDist;
            const tx = slotX - w.x, tz = slotZ - w.z;
            const td = Math.hypot(tx, tz);
            if (td > 1.8) {
              const catchMult = td > 9 ? Math.min(0.96, pace * 1.65) : td > 4.5 ? Math.min(0.84, pace * 1.25) : pace;
              const step = w.spd * catchMult;
              mx = (tx / td) * step * dt;
              mz = (tz / td) * step * dt;
              w.x += mx; w.z += mz;
              w.yaw = Math.atan2(mx, mz);
              spdOut = step;
            } else {
              // Settled in formation — smoothly face the leader's travel direction
              const dYaw = Math.atan2(Math.sin(ldr.yaw - w.yaw), Math.cos(ldr.yaw - w.yaw));
              w.yaw += dYaw * Math.min(1, dt * 4);
              spdOut = 0;
            }
          }
          if (w.flying || w.aquatic) {
            w.y += (w.homeY + Math.sin(t * 2 + w.formDist) * 1.8 - w.y) * Math.min(1, dt * 2.5);
          }
          return spdOut;
        }

        // --- HELPER: LAUNCH 3D PARABOLIC POUNCE / ESCAPE LEAP FOR WILD & PACK NPCS! ---
        function startNpcPounce(npc, tx, tz, isAttack = true, targetKind = null, targetRef = null) {
          const dx = tx - npc.x, dz = tz - npc.z;
          const rawD = Math.hypot(dx, dz) || 1;
          const leapDist = Math.max(6, Math.min(20, rawD));
          const ex = npc.x + (dx / rawD) * leapDist;
          const ez = npc.z + (dz / rawD) * leapDist;
          if (!npc.aquatic && !npc.flying && GEO.getHeight(ex, ez) < GEO.WATER_Y + 0.25) return false;
          const ey = GEO.getHeight(ex, ez);
          npc.yaw = Math.atan2(dx, dz);
          npc.pounceState = {
            sx: npc.x, sy: npc.y, sz: npc.z,
            ex, ey, ez,
            peakH: 3.4 + leapDist * 0.19,
            t: 0, dur: Math.max(0.36, Math.min(0.68, leapDist / 26)),
            isAttack, targetKind, targetRef
          };
          npc.lastAbility = 'pounce';
          spawnRingVfx(npc.x, npc.y + 0.18, npc.z, isAttack ? '#f97316' : '#4ade80', 0.5, 2.8, 0.3);
          return true;
        }

        // --- LIVE 3-TIER ECOSYSTEM + 15× PREY PROXIMITY STREAMING + FULL NPC SPECIES ABILITIES! ---
        let rigsBuiltThisFrame = 0;
        for (let i = 0; i < wilds.length; i++) {
          const w = wilds[i];
          if (!w.alive) {
            w.respawnT -= dt;
            if (w.respawnT <= 0) {
              w.alive = true; w.hp = w.maxHp;
              if (w.group && w.group.leader && w.group.leader.alive && w !== w.group.leader) {
                const a = w.group.leader.yaw + w.formAngle;
                const rx = w.group.leader.x + Math.sin(a) * w.formDist;
                const rz = w.group.leader.z + Math.cos(a) * w.formDist;
                if (!w.aquatic && !w.flying && GEO.isWaterAt(rx, rz)) {
                  const dryR = GEO.findDryLandNear(w.group.leader.x, w.group.leader.z, 90, 0.95);
                  w.x = dryR.x; w.z = dryR.z;
                } else {
                  w.x = rx; w.z = rz;
                }
                w.y = w.aquatic || w.flying ? w.homeY : GEO.getHeight(w.x, w.z);
              } else {
                w.x = w.homeX; w.y = w.homeY; w.z = w.homeZ;
              }
              w.hiddenInBush = false; w.bushHome = null; w.provokedTimer = 0;
              w.burrowTimer = 0; w.rollTimer = 0; w.slideTimer = 0;
              w.pounceState = null; w.climbState = null; w.vineState = null; w.swoopState = null; w.fallingDrop = null;
              if (w.burrowMound) w.burrowMound.visible = false;
              if (w.rig) { w.rig.root.visible = true; w.rig.root.scale.setScalar(w.baseScale); w.rig.root.rotation.x = 0; }
              if (w.bar) {
                w.bar.sprite.visible = w.isBoss || !!w.enclosure;
                w.bar.update(w.hp, w.maxHp, w.isBoss ? '#facc15' : w.isPredator ? '#ef4444' : w.isChill ? '#38bdf8' : '#22c55e');
              }
            }
            continue;
          }
          if (w.grabbedByPlayer) continue;
          // 🦅 Real 3D falling gravity & height-scaled impact damage after bird drops carried animal!
          if (w.fallingDrop) {
            const fd = w.fallingDrop;
            fd.vy -= 34.0 * dt;
            w.y += fd.vy * dt;
            ensureWildRig(w);
            w.rig.root.visible = true;
            w.rig.root.position.set(w.x, w.y, w.z);
            w.rig.root.rotation.x += dt * 7.2;
            if (Math.random() < dt * 20) spawnBurstVfx(w.x, w.y + 0.5, w.z, '#fef08a', 1);
            if (w.y <= fd.groundY) {
              w.y = fd.groundY;
              w.rig.root.position.set(w.x, w.y, w.z);
              w.rig.root.rotation.x = 0;
              w.fallingDrop = null;
              const dropDmg = fd.doDropSlam ? computeDropDamage(fd.dropH) : 0;
              if (dropDmg > 0) {
                spawnRingVfx(w.x, w.y + 0.35, w.z, '#fb923c', 0.9, Math.min(12, 4.5 + fd.dropH * 0.14), 0.52);
                spawnBurstVfx(w.x, w.y + 0.8, w.z, '#facc15', Math.min(26, 10 + Math.round(fd.dropH * 0.35)));
                A.boom();
                hitWild(w, dropDmg, 2.5, { fromDropSlam: true });
                showBanner(`💥 SKY DROP SLAM from ${Math.round(fd.dropH)}m on ${w.displayName.toUpperCase()}! (-${dropDmg} HP!)`, 3.2);
              } else if (fd.doDropSlam) {
                spawnRingVfx(w.x, w.y + 0.25, w.z, '#e2e8f0', 0.5, 2.4, 0.3);
                showBanner(`🕊️ Dropped ${w.displayName} from ${Math.round(fd.dropH)}m — too low for fall damage! Fly higher next time!`, 2.6);
              }
            }
            continue;
          }
          const dx = player.x - w.x, dz = player.z - w.z;
          // Ultra-fast 2-axis early-out for distant lazy-streamed prey (skips ~3,000 far prey in <0.04ms/frame!)
          if (w.lazyRig && (dx > 185 || dx < -185 || dz > 185 || dz < -185)) {
            if (w.rig) w.rig.root.visible = false;
            if (w.burrowMound) w.burrowMound.visible = false;
            continue;
          }
          if (w.hitCd > 0) w.hitCd -= dt;
          if (w.atkAnim > 0) w.atkAnim -= dt;
          if (w.ambushCd > 0) w.ambushCd -= dt;
          if (w.abilityCd > 0) w.abilityCd -= dt;
          if (w.rollTimer > 0) w.rollTimer = Math.max(0, w.rollTimer - dt);
          if (w.slideTimer > 0) w.slideTimer = Math.max(0, w.slideTimer - dt);
          if (w.provokedTimer > 0) {
            w.provokedTimer -= dt;
            if (w.provokedTimer <= 0 && w.isChill && !w.enclosure && w.bar) {
              w.bar.sprite.visible = false;
            }
          }
          if (w.stun > 0) { w.stun -= dt; continue; }

          const dy = player.y - w.y;
          const dist = Math.hypot(dx, dy, dz);
          const groupNearDist = (w.group && w.group.leader && w.group.leader.alive)
            ? Math.min(dist, Math.hypot(player.x - w.group.leader.x, player.z - w.group.leader.z))
            : dist;
          const cullR = w.lazyRig ? 185 : 255;
          if (groupNearDist > cullR && !w.isBoss) {
            if (w.rig) w.rig.root.visible = false;
            if (w.burrowMound) w.burrowMound.visible = false;
            continue;
          }
          // Lazily materialize full 3D animal rig when within proximity (budgeted per frame for zero stutter!)
          if (!w.rig) {
            if (rigsBuiltThisFrame >= 6) continue;
            ensureWildRig(w);
            rigsBuiltThisFrame++;
          }
          const ab = w.abilities || {};
          const canSeePlayer = !player.burrowed && (!player.hiddenInBush || dist < 4.2);
          const packAlert = !!(w.group && w.isPredator && w.group.alertTimer > 0);
          const herdDefend = !!(w.group && w.isChill && w.group.provokedTimer > 0);
          if (herdDefend && w.provokedTimer < w.group.provokedTimer) w.provokedTimer = w.group.provokedTimer;
          const hostileNow = w.isPredator || (w.isChill && w.provokedTimer > 0);
          const aggroRange = w.isBoss ? 56 : (w.enclosure ? 18 : packAlert ? 68 : w.isChill ? 46 : 36);
          const reachableHeight = w.flying || w.aquatic || Math.abs(dy) < 5.5;
          let spdNow = 0;
          const prevWx = w.x, prevWz = w.z;

          // --- ACTIVE NPC ABILITY 1: 🐾 PARABOLIC 3D POUNCE / ESCAPE LEAP ---
          if (w.pounceState) {
            const ps = w.pounceState;
            ps.t += dt;
            const p = Math.min(1, ps.t / ps.dur);
            w.x = ps.sx + (ps.ex - ps.sx) * p;
            w.z = ps.sz + (ps.ez - ps.sz) * p;
            w.y = ps.sy + (ps.ey - ps.sy) * p + 4 * ps.peakH * p * (1 - p);
            w.rig.root.visible = true;
            w.rig.root.position.set(w.x, w.y, w.z);
            w.rig.root.rotation.y = w.yaw;
            M3.animateRig(w.rig, dt, 24, 3, 0, t, (p - 0.45) * 0.8);
            if (p >= 1) {
              w.pounceState = null;
              world.resolveCollisions(w, w.isBoss ? 1.8 : 0.9);
              w.y = GEO.getHeight(w.x, w.z);
              spawnRingVfx(w.x, w.y + 0.2, w.z, ps.isAttack ? '#f97316' : '#4ade80', 0.6, 4.2, 0.36);
              if (ps.isAttack) {
                if (ps.targetKind === 'player' && canSeePlayer && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < 4.5 && w.hitCd <= 0) {
                  w.hitCd = 1.05; w.atkAnim = 0.38;
                  damagePlayer(Math.round(w.dmg * 1.25), `${w.displayName} (🐾 Pounce!)`);
                } else if (ps.targetKind === 'wild' && ps.targetRef?.alive && dist3D(w.x, w.y, w.z, ps.targetRef.x, ps.targetRef.y, ps.targetRef.z) < 4.4) {
                  ps.targetRef.hp -= Math.round(w.dmg * 0.95);
                  spawnBurstVfx(ps.targetRef.x, ps.targetRef.y + 0.8, ps.targetRef.z, '#ef4444', 6);
                  if (ps.targetRef.hp <= 0) {
                    ps.targetRef.alive = false; if (ps.targetRef.rig) ps.targetRef.rig.root.visible = false; ps.targetRef.respawnT = 24;
                    spawnMeat(ps.targetRef.x, GEO.getHeight(ps.targetRef.x, ps.targetRef.z), ps.targetRef.z, 32);
                  }
                }
              }
            }
            continue;
          }

          // --- ACTIVE NPC ABILITY 2: 🕳️ UNDERGROUND BURROWING WITH MOVING 3D DIRT MOUND ---
          if (w.burrowTimer > 0) {
            w.burrowTimer -= dt;
            if (!w.burrowMound) w.burrowMound = createNpcBurrowMound();
            w.rig.root.visible = false;
            w.bar.sprite.visible = false;
            // Tunnel swiftly away underground!
            const tunnelSpd = w.spd * 1.22;
            const nx = w.x + Math.sin(w.yaw) * tunnelSpd * dt;
            const nz = w.z + Math.cos(w.yaw) * tunnelSpd * dt;
            if (GEO.getHeight(nx, nz) >= GEO.WATER_Y + 0.25) {
              w.x = nx; w.z = nz;
              world.resolveCollisions(w, 0.85);
            } else {
              w.yaw += Math.PI * 0.7;
            }
            w.y = GEO.getHeight(w.x, w.z);
            w.burrowMound.visible = true;
            w.burrowMound.position.set(w.x, w.y, w.z);
            w.burrowMound.rotation.y = w.yaw;
            if (Math.random() < dt * 7 && dist < 85) spawnBurstVfx(w.x, w.y + 0.2, w.z, '#92400e', 2);
            if (w.burrowTimer <= 0) {
              w.burrowMound.visible = false;
              w.rig.root.visible = true;
              spawnBurstVfx(w.x, w.y + 0.5, w.z, '#a16207', 8);
            }
            continue;
          }

          // --- ACTIVE NPC ABILITY 3: 🧗 TREE TRUNK CLIMBING & TREETOP PERCH ---
          if (w.climbState) {
            const cs = w.climbState;
            const tr = cs.tree;
            w.rig.root.visible = true;
            if (cs.phase === 'up') {
              w.y += 11.5 * dt;
              const gripR = tr.r + 0.55;
              w.x = tr.x + Math.sin(cs.angle) * gripR;
              w.z = tr.z + Math.cos(cs.angle) * gripR;
              w.yaw = Math.atan2(tr.x - w.x, tr.z - w.z);
              w.rig.root.position.set(w.x, w.y, w.z);
              w.rig.root.rotation.y = w.yaw;
              M3.animateRig(w.rig, dt, 11.5, 2, 0, t, 0, 0, true, 'climb');
              if (w.y >= tr.topY - 0.4) {
                w.y = tr.topY;
                cs.phase = 'perch';
                cs.perchT = 4.5 + Math.random() * 2.5;
                spawnBurstVfx(w.x, w.y + 0.3, w.z, '#4ade80', 6);
              }
            } else if (cs.phase === 'perch') {
              cs.perchT -= dt;
              w.x = tr.x + Math.sin(cs.angle) * Math.min(1.4, tr.r * 0.6);
              w.z = tr.z + Math.cos(cs.angle) * Math.min(1.4, tr.r * 0.6);
              w.y = tr.topY;
              w.rig.root.position.set(w.x, w.y, w.z);
              w.rig.root.rotation.y = w.yaw + Math.sin(t * 1.4) * 0.3;
              M3.animateRig(w.rig, dt, 0, 0, 0, t);
              if (cs.perchT <= 0) cs.phase = 'down';
            } else {
              w.y -= 13.0 * dt;
              const gripR = tr.r + 0.7;
              w.x = tr.x + Math.sin(cs.angle) * gripR;
              w.z = tr.z + Math.cos(cs.angle) * gripR;
              w.rig.root.position.set(w.x, w.y, w.z);
              M3.animateRig(w.rig, dt, 10, 2, 0, t, 0, 0, true, 'climb');
              if (w.y <= tr.baseY + 0.2) {
                w.y = GEO.getHeight(w.x, w.z);
                w.climbState = null;
              }
            }
            continue;
          }

          // --- ACTIVE NPC ABILITY 4: 🌿🐒 JUNGLE VINE SWINGING ---
          if (w.vineState) {
            const vs = w.vineState;
            const v = vs.vine;
            vs.timer -= dt;
            if (v.activePlayerSwing || vs.timer <= 0) {
              w.vineState = null;
              w.y = Math.max(GEO.WATER_Y, GEO.getHeight(w.x, w.z));
            } else {
              vs.angVel += (-10.5 * Math.sin(vs.angle)) * dt;
              vs.angle = Math.max(-1.05, Math.min(1.05, vs.angle + vs.angVel * dt));
              const hOff = Math.sin(vs.angle) * v.gripLen;
              const vOff = Math.cos(vs.angle) * v.gripLen;
              w.x = v.anchorX + Math.sin(vs.swingDir) * hOff;
              w.z = v.anchorZ + Math.cos(vs.swingDir) * hOff;
              w.y = v.anchorY - vOff;
              w.yaw = vs.swingDir;
              v.group.rotation.order = 'YXZ';
              v.group.rotation.y = vs.swingDir;
              v.group.rotation.x = -vs.angle;
              v.group.rotation.z = 0;
              w.rig.root.visible = true;
              w.rig.root.position.set(w.x, w.y, w.z);
              w.rig.root.rotation.y = w.yaw;
              M3.animateRig(w.rig, dt, 16, 4, 0, t, -vs.angle * 0.5);
              continue;
            }
          }

          // --- ACTIVE NPC ABILITY 5: 🦅 FLYING BIRD SWOOP DIVE & ASCEND ---
          if (w.swoopState) {
            const ss = w.swoopState;
            ss.t += dt;
            const p = Math.min(1, ss.t / ss.dur);
            w.rig.root.visible = true;
            if (ss.phase === 'dive') {
              if (ss.targetKind === 'player') { ss.ex = player.x; ss.ey = player.y + 1.1; ss.ez = player.z; }
              else if (ss.targetRef?.alive) { ss.ex = ss.targetRef.x; ss.ey = ss.targetRef.y + 1.0; ss.ez = ss.targetRef.z; }
              w.x = ss.sx + (ss.ex - ss.sx) * p;
              w.z = ss.sz + (ss.ez - ss.sz) * p;
              w.y = ss.sy + (ss.ey - ss.sy) * Math.pow(p, 1.3);
              w.yaw = Math.atan2(ss.ex - ss.sx, ss.ez - ss.sz);
              w.rig.root.position.set(w.x, w.y, w.z);
              w.rig.root.rotation.y = w.yaw;
              M3.animateRig(w.rig, dt, 44, 6, 0.25, t, 0.55);
              if (p >= 1) {
                spawnRingVfx(w.x, w.y, w.z, '#facc15', 0.7, 4.4, 0.38);
                if (ss.targetKind === 'player' && canSeePlayer && dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < 4.5 && w.hitCd <= 0) {
                  w.hitCd = 1.1; w.atkAnim = 0.4;
                  damagePlayer(Math.round(w.dmg * 1.2), `${w.displayName} (🦅 Swoop!)`);
                } else if (ss.targetRef?.alive && dist3D(w.x, w.y, w.z, ss.targetRef.x, ss.targetRef.y, ss.targetRef.z) < 4.5) {
                  ss.targetRef.hp -= Math.round(w.dmg * 0.9);
                  spawnBurstVfx(ss.targetRef.x, ss.targetRef.y + 0.8, ss.targetRef.z, '#facc15', 6);
                }
                const fx = Math.sin(w.yaw), fz = Math.cos(w.yaw);
                w.swoopState = {
                  phase: 'ascend', targetKind: ss.targetKind, targetRef: ss.targetRef,
                  sx: w.x, sy: w.y, sz: w.z,
                  ex: w.x + fx * 18, ey: Math.max(w.homeY, w.y + 18), ez: w.z + fz * 18,
                  t: 0, dur: 0.75
                };
              }
            } else {
              w.x = ss.sx + (ss.ex - ss.sx) * p;
              w.z = ss.sz + (ss.ez - ss.sz) * p;
              w.y = ss.sy + (ss.ey - ss.sy) * (1 - Math.pow(1 - p, 2));
              w.rig.root.position.set(w.x, w.y, w.z);
              w.rig.root.rotation.y = w.yaw;
              M3.animateRig(w.rig, dt, 36, 8, 0, t, -0.4, 0, true);
              if (p >= 1) w.swoopState = null;
            }
            continue;
          }

          w.rig.root.visible = true;

          // PREDATOR BUSH AMBUSH: Solo wild land predators near a hiding bush crouch inside & ambush when you walk close!
          if (w.isPredator && !w.isBoss && !w.group && !w.flying && !w.aquatic && !w.enclosure) {
            if (w.hiddenInBush) {
              if (dist < 13.5 && canSeePlayer && Math.abs(dy) < 5.5) {
                w.hiddenInBush = false; w.bushHome = null; w.ambushCd = 16;
                w.rig.root.scale.setScalar(w.baseScale);
                w.bar.sprite.visible = true;
                spawnBurstVfx(w.x, w.y + 1.0, w.z, '#22c55e', 8);
                showBanner(`⚠️ BUSH AMBUSH! ${w.displayName} sprang out of a bush!`, 2.6);
              } else {
                w.rig.root.scale.setScalar(w.baseScale * 0.72);
                w.bar.sprite.visible = false;
                if (Math.random() < dt * 0.65 && dist < 45) spawnBurstVfx(w.x, w.y + 1.2, w.z, '#4ade80', 2);
                w.rig.root.position.set(w.x, w.y - 0.15, w.z);
                continue;
              }
            } else if (w.ambushCd <= 0 && dist > 16 && dist < 75 && Math.random() < dt * 0.20) {
              for (let bi = 0; bi < world.hidingBushes.length; bi++) {
                const hb = world.hidingBushes[bi];
                if (!hb.isCity && Math.hypot(w.x - hb.x, w.z - hb.z) < 16) {
                  w.x = hb.x; w.z = hb.z; w.y = GEO.getHeight(w.x, w.z);
                  w.hiddenInBush = true; w.bushHome = hb;
                  break;
                }
              }
            }
          }

          // Check if any alive, non-burrowed playerPack mate is a nearby reachable target!
          let pmTarget = null, pmDist = aggroRange;
          if (hostileNow && playerPack.length > 0 && !(canBurrow && player.burrowed)) {
            for (let pi = 0; pi < playerPack.length; pi++) {
              const pm = playerPack[pi];
              if (!pm.alive) continue;
              const pdy = pm.y - w.y;
              if (!w.flying && !w.aquatic && Math.abs(pdy) >= 5.5) continue;
              const pd = Math.hypot(pm.x - w.x, pm.z - w.z);
              if (pd < pmDist) { pmDist = pd; pmTarget = pm; }
            }
          }
          const playerValidTgt = hostileNow && canSeePlayer && dist < aggroRange && reachableHeight;
          const chasePackMate = hostileNow && pmTarget && (!playerValidTgt || pmDist + 1.5 < dist);

          if ((playerValidTgt || chasePackMate) && (chasePackMate ? pmDist : dist) > 2.2) {
            const tgtX = chasePackMate ? pmTarget.x : player.x;
            const tgtY = chasePackMate ? pmTarget.y : player.y;
            const tgtZ = chasePackMate ? pmTarget.z : player.z;
            const tdx = tgtX - w.x, tdy = tgtY - w.y, tdz = tgtZ - w.z;
            const tDist = Math.hypot(tdx, tdz) || 1;
            // Fierce Predator (or ENTIRE Pack/Pride!) OR Provoked Chill Herd relentlessly chases Player OR Packmates — USING THEIR REAL SPECIES ABILITIES!
            if (w.isPredator && w.group && w.group.alertTimer < 6) {
              w.group.alertTimer = 10;
            }
            if (w.abilityCd <= 0 && !w.enclosure) {
              if (!chasePackMate && ab.canSwoop && tDist > 12 && tDist < 46) {
                w.abilityCd = 6.2; w.lastAbility = 'swoop';
                w.swoopState = { phase: 'dive', targetKind: 'player', targetRef: null, sx: w.x, sy: Math.max(w.y, tgtY + 12), sz: w.z, ex: tgtX, ey: tgtY + 1.1, ez: tgtZ, t: 0, dur: Math.max(0.45, tDist / 52) };
                continue;
              } else if (ab.canWaterJet && tDist > 9 && tDist < 34) {
                w.abilityCd = 4.6; w.atkAnim = 0.35; w.lastAbility = 'water_jet';
                w.yaw = Math.atan2(tdx, tdz);
                fireNpcWaterJet(w, tgtX, tgtY, tgtZ, false);
              } else if (!chasePackMate && ab.canPounce && !w.flying && !w.aquatic && tDist > 7.5 && tDist < 24) {
                if (startNpcPounce(w, tgtX, tgtZ, true, 'player', null)) {
                  w.abilityCd = 5.4;
                  continue;
                }
              } else if (ab.canSlide && !w.flying && !w.aquatic && tDist > 7 && tDist < 28) {
                w.slideTimer = 2.8; w.abilityCd = 6.5; w.lastAbility = 'slide';
              } else if (ab.canRoll && !w.flying && !w.aquatic && tDist > 6 && tDist < 22) {
                w.rollTimer = 2.4; w.abilityCd = 6.2; w.lastAbility = 'roll';
              }
            }

            const abilityBoost = w.slideTimer > 0 ? 1.95 : w.rollTimer > 0 ? 1.85 : 1.0;
            const chaseMult = ((w.isChill && w.provokedTimer > 0) ? 1.15 : 1.0) * abilityBoost;
            let dirX = tdx / tDist, dirZ = tdz / tDist;
            if (w.group && !w.isLeader && tDist > 6.5) {
              const flank = Math.sin(w.formAngle) * 0.24;
              const cf = Math.cos(flank), sf = Math.sin(flank);
              const rx = dirX * cf - dirZ * sf, rz = dirX * sf + dirZ * cf;
              dirX = rx; dirZ = rz;
            }
            const mx = dirX * w.spd * chaseMult * dt, mz = dirZ * w.spd * chaseMult * dt;
            w.x += mx; w.z += mz;
            if (w.flying || w.aquatic) w.y += (tdy / tDist) * w.spd * 0.8 * dt;
            w.yaw = Math.atan2(mx, mz); spdNow = w.spd * chaseMult;
            w.bar.sprite.visible = true;
          } else if (w.isPredator && !w.isBoss && !w.enclosure && dist < 135) {
            // Predator actively hunts nearby PREY animals — using Pounce, Swoop & Water Jets!
            let preyTarget = null, bestPd = 32;
            for (let j = 0; j < wilds.length; j++) {
              const p = wilds[j];
              if (!p.alive || p.burrowTimer > 0 || p.climbState || p.role !== 'prey' || p.enclosure || p.flying !== w.flying || p.aquatic !== w.aquatic) continue;
              const pd = Math.hypot(p.x - w.x, p.z - w.z);
              if (pd < bestPd) { bestPd = pd; preyTarget = p; }
            }
            if (preyTarget) {
              const pdx = preyTarget.x - w.x, pdz = preyTarget.z - w.z, pd = Math.hypot(pdx, pdz) || 1;
              if (w.abilityCd <= 0 && ab.canPounce && !w.flying && !w.aquatic && pd > 7.5 && pd < 20) {
                if (startNpcPounce(w, preyTarget.x, preyTarget.z, true, 'wild', preyTarget)) {
                  w.abilityCd = 6.2;
                  continue;
                }
              }
              if (pd > 2.2) {
                w.x += (pdx / pd) * w.spd * 0.92 * dt; w.z += (pdz / pd) * w.spd * 0.92 * dt;
                w.yaw = Math.atan2(pdx, pdz); spdNow = w.spd * 0.92;
              } else if (w.hitCd <= 0) {
                w.hitCd = 1.3; w.atkAnim = 0.35;
                preyTarget.hp -= Math.round(w.dmg * 0.7);
                spawnBurstVfx(preyTarget.x, preyTarget.y + 0.8, preyTarget.z, '#ef4444', 5);
                if (preyTarget.group) {
                  preyTarget.group.fleeTimer = 5.0;
                  preyTarget.group.fleeDirX = pdx / pd;
                  preyTarget.group.fleeDirZ = pdz / pd;
                }
                if (preyTarget.hp <= 0) {
                  preyTarget.alive = false; if (preyTarget.rig) preyTarget.rig.root.visible = false; preyTarget.respawnT = 24;
                  spawnMeat(preyTarget.x, GEO.getHeight(preyTarget.x, preyTarget.z), preyTarget.z, 32);
                }
              }
            } else if (w.group) {
              spdNow = steerInGroup(w, 0.56);
            } else {
              w.wanderT -= dt;
              if (w.wanderT <= 0) {
                w.wanderT = 2 + Math.random() * 3.5;
                const hd = Math.hypot(w.homeX - w.x, w.homeZ - w.z);
                w.wanderA = hd > 48 ? Math.atan2(w.homeX - w.x, w.homeZ - w.z) : Math.random() * Math.PI * 2;
              }
              const factor = (w.flying || w.aquatic) ? 0.65 : 0.38;
              w.x += Math.sin(w.wanderA) * w.spd * factor * dt; w.z += Math.cos(w.wanderA) * w.spd * factor * dt;
              if (w.flying || w.aquatic) w.y += (w.homeY + Math.sin(t * 2 + i) * 2.0 - w.y) * Math.min(1, dt * 2.5);
              w.yaw = w.wanderA; spdNow = w.spd * factor;
            }
          } else if (w.isChill) {
            // CHILL (NEUTRAL) AI: Peacefully travels in herds/towers/pods — plus playful ambient abilities (Vine Swing, Belly Slide)!
            if (w.abilityCd <= 0 && !w.enclosure && dist < 85) {
              if (ab.canSwingVines && Math.random() < dt * 0.28) {
                const nv = world.getNearestVine(w.x, w.y, w.z, 10.5);
                if (nv && !nv.activePlayerSwing) {
                  w.vineState = { vine: nv, angle: -0.55, angVel: 2.1, swingDir: w.yaw, timer: 2.4 };
                  w.abilityCd = 9.0; w.lastAbility = 'vine_swing';
                  continue;
                }
              } else if (ab.canSlide && Math.random() < dt * 0.22) {
                w.slideTimer = 2.6; w.abilityCd = 8.5; w.lastAbility = 'slide';
              }
            }
            const ambMult = w.slideTimer > 0 ? 1.85 : 1.0;
            if (w.group) {
              spdNow = steerInGroup(w, 0.42 * ambMult);
            } else {
              w.wanderT -= dt;
              if (w.wanderT <= 0) {
                w.wanderT = 2.4 + Math.random() * 4.0;
                const hd = Math.hypot(w.homeX - w.x, w.homeZ - w.z);
                w.wanderA = hd > (w.enclosure ? 14 : 44) ? Math.atan2(w.homeX - w.x, w.homeZ - w.z) : Math.random() * Math.PI * 2;
              }
              const factor = ((w.flying || w.aquatic) ? 0.58 : 0.28) * ambMult;
              w.x += Math.sin(w.wanderA) * w.spd * factor * dt; w.z += Math.cos(w.wanderA) * w.spd * factor * dt;
              if (w.flying || w.aquatic) w.y += (w.homeY + Math.sin(t * 1.8 + i) * 2.0 - w.y) * Math.min(1, dt * 2.5);
              w.yaw = w.wanderA; spdNow = w.spd * factor;
            }
          } else if (!w.isPredator) {
            // PREY AI: Flee from non-Prey Players OR from any nearby Predator — USING BURROW, TREE CLIMB, VINE SWING, BELLY SLIDE, ROLL & ESCAPE LEAP!
            let fleeX = 0, fleeZ = 0, fleeing = false;
            if (!isPreyPlayer && canSeePlayer && dist < 17 && (w.flying || w.aquatic || Math.abs(dy) < 7)) {
              fleeX = -dx / (dist || 1); fleeZ = -dz / (dist || 1); fleeing = true;
            } else if (!w.enclosure && dist < 140) {
              for (let j = 0; j < predators.length; j++) {
                const pr = predators[j];
                if (!pr.alive || pr.hiddenInBush) continue;
                const pd = Math.hypot(w.x - pr.x, w.z - pr.z);
                if (pd < 22) { fleeX = (w.x - pr.x) / (pd || 1); fleeZ = (w.z - pr.z) / (pd || 1); fleeing = true; break; }
              }
            }
            if (fleeing && w.group) {
              w.group.fleeTimer = Math.max(w.group.fleeTimer, 4.5);
              w.group.fleeDirX = fleeX;
              w.group.fleeDirZ = fleeZ;
            } else if (!fleeing && w.group && w.group.fleeTimer > 0) {
              fleeX = w.group.fleeDirX;
              fleeZ = w.group.fleeDirZ;
              fleeing = true;
            }
            if (fleeing) {
              // Trigger real species escape abilities when fleeing!
              if (w.abilityCd <= 0 && !w.enclosure && !w.flying && !w.aquatic) {
                if (ab.canClimb) {
                  const nv = world.getNearestVine(w.x, w.y, w.z, 10.5);
                  if (nv && !nv.activePlayerSwing) {
                    w.vineState = { vine: nv, angle: -0.5, angVel: 2.3, swingDir: Math.atan2(fleeX, fleeZ), timer: 2.5 };
                    w.abilityCd = 7.5; w.lastAbility = 'vine_swing';
                    continue;
                  }
                  const nearTree = world.getNearestClimbTree(w.x, w.z, 10.5);
                  if (nearTree) {
                    w.climbState = { tree: nearTree, phase: 'up', angle: Math.atan2(w.x - nearTree.x, w.z - nearTree.z), perchT: 5.0 };
                    w.abilityCd = 9.0; w.lastAbility = 'climb';
                    continue;
                  }
                }
                if (ab.canBurrow) {
                  w.yaw = Math.atan2(fleeX, fleeZ);
                  w.burrowTimer = 3.4; w.abilityCd = 8.0; w.lastAbility = 'burrow';
                  spawnBurstVfx(w.x, w.y + 0.4, w.z, '#92400e', 10);
                  continue;
                } else if (ab.canSlide) {
                  w.slideTimer = 3.0; w.abilityCd = 6.8; w.lastAbility = 'slide';
                } else if (ab.canRoll) {
                  w.rollTimer = 2.6; w.abilityCd = 6.5; w.lastAbility = 'roll';
                } else if (ab.canPounce) {
                  if (startNpcPounce(w, w.x + fleeX * 16, w.z + fleeZ * 16, false, null, null)) {
                    w.abilityCd = 6.0;
                    continue;
                  }
                }
              }
              const escBoost = w.slideTimer > 0 ? 1.85 : w.rollTimer > 0 ? 1.75 : 1.0;
              w.x += fleeX * w.spd * 1.15 * escBoost * dt; w.z += fleeZ * w.spd * 1.15 * escBoost * dt;
              w.yaw = Math.atan2(fleeX, fleeZ); spdNow = w.spd * 1.15 * escBoost;
            } else {
              // Playful ambient Prey abilities when roaming near player (Monkeys swing on Jungle Vines, Penguins belly-slide, Squirrels climb trees!)
              if (w.abilityCd <= 0 && !w.enclosure && dist < 85 && !w.flying && !w.aquatic) {
                if (ab.canSwingVines && Math.random() < dt * 0.35) {
                  const nv = world.getNearestVine(w.x, w.y, w.z, 10.5);
                  if (nv && !nv.activePlayerSwing) {
                    w.vineState = { vine: nv, angle: -0.5, angVel: 2.2, swingDir: w.yaw, timer: 2.5 };
                    w.abilityCd = 8.5; w.lastAbility = 'vine_swing';
                    continue;
                  }
                } else if (ab.canSlide && Math.random() < dt * 0.25) {
                  w.slideTimer = 2.8; w.abilityCd = 8.0; w.lastAbility = 'slide';
                } else if (ab.canClimb && Math.random() < dt * 0.14) {
                  const nearTree = world.getNearestClimbTree(w.x, w.z, 8.5);
                  if (nearTree) {
                    w.climbState = { tree: nearTree, phase: 'up', angle: Math.atan2(w.x - nearTree.x, w.z - nearTree.z), perchT: 4.5 };
                    w.abilityCd = 11.0; w.lastAbility = 'climb';
                    continue;
                  }
                }
              }
              const ambBoost = w.slideTimer > 0 ? 1.85 : w.rollTimer > 0 ? 1.7 : 1.0;
              if (w.group) {
                spdNow = steerInGroup(w, (w.aquatic ? 0.68 : 0.50) * ambBoost);
              } else {
                w.wanderT -= dt;
                if (w.wanderT <= 0) {
                  w.wanderT = 2 + Math.random() * 3.5;
                  const hd = Math.hypot(w.homeX - w.x, w.homeZ - w.z);
                  w.wanderA = hd > (w.enclosure ? 14 : 38) ? Math.atan2(w.homeX - w.x, w.homeZ - w.z) : Math.random() * Math.PI * 2;
                }
                const factor = ((w.flying || w.aquatic) ? 0.65 : 0.34) * ambBoost;
                w.x += Math.sin(w.wanderA) * w.spd * factor * dt; w.z += Math.cos(w.wanderA) * w.spd * factor * dt;
                if (w.flying || w.aquatic) w.y += (w.homeY + Math.sin(t * 2 + i) * 2.0 - w.y) * Math.min(1, dt * 2.5);
                w.yaw = w.wanderA; spdNow = w.spd * factor;
              }
            }
          } else {
            if (w.group) {
              spdNow = steerInGroup(w, 0.54);
            } else {
              w.wanderT -= dt;
              if (w.wanderT <= 0) {
                w.wanderT = 2 + Math.random() * 3.5;
                const hd = Math.hypot(w.homeX - w.x, w.homeZ - w.z);
                w.wanderA = hd > (w.enclosure ? 14 : 42) ? Math.atan2(w.homeX - w.x, w.homeZ - w.z) : Math.random() * Math.PI * 2;
              }
              const factor = (w.flying || w.aquatic) ? 0.65 : 0.35;
              w.x += Math.sin(w.wanderA) * w.spd * factor * dt; w.z += Math.cos(w.wanderA) * w.spd * factor * dt;
              if (w.flying || w.aquatic) w.y += (w.homeY + Math.sin(t * 2 + i) * 2.0 - w.y) * Math.min(1, dt * 2.5);
              w.yaw = w.wanderA; spdNow = w.spd * factor;
            }
          }

          // Slide / Roll trail VFX for wild NPCs!
          if ((w.slideTimer > 0 || w.rollTimer > 0) && dist < 85 && Math.random() < dt * 8) {
            spawnBurstVfx(w.x, w.y + 0.2, w.z, w.slideTimer > 0 ? '#bae6fd' : '#fbbf24', 2);
          }

          // Boids Personal-Space Separation so group members travel cleanly side-by-side without stacking!
          if (w.group) {
            const members = w.group.members;
            for (let mi = 0; mi < members.length; mi++) {
              const other = members[mi];
              if (other === w || !other.alive || other.burrowTimer > 0 || other.climbState) continue;
              const sdx = w.x - other.x, sdz = w.z - other.z;
              const sd = Math.hypot(sdx, sdz);
              const minSep = Math.max(3.2, (w.spec.r + other.spec.r) * 0.095);
              if (sd > 0.01 && sd < minSep) {
                const push = ((minSep - sd) / minSep) * 5.2 * dt;
                w.x += (sdx / sd) * push;
                w.z += (sdz / sd) * push;
              }
            }
          }

          // Keep Zoo & Pet Store animals inside their enclosures!
          if (w.enclosure) {
            w.x = Math.max(w.enclosure.cx - w.enclosure.hw, Math.min(w.enclosure.cx + w.enclosure.hw, w.x));
            w.z = Math.max(w.enclosure.cz - w.enclosure.hd, Math.min(w.enclosure.cz + w.enclosure.hd, w.z));
          }

          if (w.aquatic) {
            const sf = GEO.getHeight(w.x, w.z);
            if (sf > GEO.WATER_Y - 1.5) {
              w.x = prevWx; w.z = prevWz; w.wanderA += Math.PI * 0.85;
              if (w.group && w === w.group.leader) w.group.wpTimer = 0;
            } else {
              w.y = Math.max(sf + 1.2, Math.min(GEO.WATER_Y - 1.6, w.y));
            }
          } else if (!w.flying) {
            if (GEO.getHeight(w.x, w.z) < GEO.WATER_Y + 0.15) {
              w.x = prevWx; w.z = prevWz; w.wanderA += Math.PI * 0.85;
              if (w.group && w === w.group.leader) w.group.wpTimer = 0;
            }
            world.resolveCollisions(w, w.isBoss ? 1.8 : 0.9);
            w.y = GEO.getHeight(w.x, w.z);
          }

          // Ground predators cannot strike a climber perched high up in a treetop — but CAN strike nearby Packmates!
          if (hostileNow && w.hitCd <= 0) {
            const hitR = w.isBoss ? 4.6 : 3.2;
            if (pmTarget && pmDist < hitR && (!canSeePlayer || !reachableHeight || pmDist <= dist)) {
              w.hitCd = w.isBoss ? 0.92 : 1.05; w.atkAnim = 0.35;
              damagePackMate(pmTarget, w.dmg, w.displayName, 'wild', w);
            } else if (canSeePlayer && reachableHeight && dist < (w.isBoss ? 4.6 : 3.0)) {
              w.hitCd = w.isBoss ? 0.92 : 1.05; w.atkAnim = 0.35;
              damagePlayer(w.dmg, w.displayName);
            }
          }

          const npcPose = w.rollTimer > 0 ? 'roll' : w.slideTimer > 0 ? 'slide' : 'normal';
          w.rig.root.position.set(w.x, w.y, w.z);
          w.rig.root.rotation.y = w.yaw;
          M3.animateRig(w.rig, dt, spdNow, (w.flying || w.aquatic) ? 4 : 0, w.atkAnim, t, 0, 0, false, npcPose);
        }

        // --- 🐾 PLAYER'S SOCIAL SAME-SPECIES PACK AI (LOOSE ROAMING + ALL SPECIES ABILITIES + CAN BE ATTACKED!) ---
        if (packAlertCd > 0) packAlertCd -= dt;
        if (packTarget && (!packTarget.ref || !packTarget.ref.alive || Math.hypot(packTarget.ref.x - player.x, packTarget.ref.z - player.z) > 58)) {
          packTarget = null;
        }
        if (!isPreyPlayer && !packTarget && playerPack.length > 0) {
          let bestT = null, bestD = 26;
          for (let j = 0; j < humans.length; j++) {
            const hm = humans[j];
            if (!hm.alive || hm.angryTimer <= 0) continue;
            const hd = Math.hypot(hm.x - player.x, hm.z - player.z);
            if (hd < bestD) { bestD = hd; bestT = { kind: 'human', ref: hm }; }
          }
          if (!bestT) {
            for (let j = 0; j < wilds.length; j++) {
              const wk = wilds[j];
              if (!wk.alive || wk.burrowTimer > 0 || wk.enclosure || (!wk.isPredator && wk.provokedTimer <= 0)) continue;
              const wd = Math.hypot(wk.x - player.x, wk.z - player.z);
              if (wd < bestD) { bestD = wd; bestT = { kind: 'wild', ref: wk }; }
            }
          }
          if (bestT) packTarget = bestT;
        }
        for (let i = 0; i < playerPack.length; i++) {
          const pm = playerPack[i];
          if (!pm.alive) {
            pm.respawnT -= dt;
            if (pm.respawnT <= 0) {
              pm.alive = true; pm.hp = pm.maxHp; pm.invuln = 1.0; pm.rig.root.visible = true;
              const ra = Math.random() * Math.PI * 2, rd = 5.0 + Math.random() * 6.5;
              let rx = player.x + Math.sin(ra) * rd;
              let rz = player.z + Math.cos(ra) * rd;
              if (!isOceanOnly && !isBird && GEO.isWaterAt(rx, rz)) {
                const dryP = GEO.findDryLandNear(player.x, player.z, 120, 0.95);
                rx = dryP.x; rz = dryP.z;
              }
              pm.x = rx; pm.z = rz;
              pm.y = (isBird || isOceanOnly) ? player.y : Math.max(GEO.WATER_Y + 0.95, GEO.getHeight(pm.x, pm.z));
              pm.bar.update(pm.hp, pm.maxHp, '#22d3ee');
            }
            continue;
          }
          if (pm.hitCd > 0) pm.hitCd -= dt;
          if (pm.invuln > 0) pm.invuln -= dt;
          if (pm.atkAnim > 0) pm.atkAnim -= dt;
          if (pm.abilityCd > 0) pm.abilityCd -= dt;
          if (pm.hp < pm.maxHp) {
            pm.hp = Math.min(pm.maxHp, pm.hp + 1.8 * dt);
            const pct = pm.hp / Math.max(1, pm.maxHp);
            pm.bar.update(pm.hp, pm.maxHp, pct < 0.35 ? '#ef4444' : pct < 0.65 ? '#f59e0b' : '#22d3ee');
          }

          // Active Packmate 3D Pounce arc!
          if (pm.pounceState) {
            const ps = pm.pounceState;
            ps.t += dt;
            const p = Math.min(1, ps.t / ps.dur);
            pm.x = ps.sx + (ps.ex - ps.sx) * p;
            pm.z = ps.sz + (ps.ez - ps.sz) * p;
            pm.y = ps.sy + (ps.ey - ps.sy) * p + 4 * ps.peakH * p * (1 - p);
            pm.rig.root.visible = true;
            pm.rig.root.position.set(pm.x, pm.y, pm.z);
            pm.rig.root.rotation.y = pm.yaw;
            M3.animateRig(pm.rig, dt, 24, 3, 0, t, (p - 0.45) * 0.8);
            if (p >= 1) {
              pm.pounceState = null;
              pm.y = GEO.getHeight(pm.x, pm.z);
              spawnRingVfx(pm.x, pm.y + 0.2, pm.z, '#facc15', 0.6, 3.8, 0.34);
              if (ps.targetRef?.alive && dist3D(pm.x, pm.y, pm.z, ps.targetRef.x, ps.targetRef.y, ps.targetRef.z) < 4.8) {
                if (ps.targetKind === 'wild') hitWild(ps.targetRef, Math.round(pm.dmg * 1.35), 2.2);
                else if (ps.targetKind === 'human') hitHuman(ps.targetRef, Math.round(pm.dmg * 1.35));
              }
            }
            continue;
          }

          const packSpd = Math.max(baseMoveSpd * 0.96, 20) * (pm.speedVar || 1.0);
          let spdNow = 0;
          const prevPx = pm.x, prevPz = pm.z;

          if (!isPreyPlayer && packTarget && packTarget.ref && packTarget.ref.alive) {
            const tgt = packTarget.ref;
            const tdx = tgt.x - pm.x, tdz = tgt.z - pm.z, td = Math.hypot(tdx, tdz) || 1;
            pm.yaw = Math.atan2(tdx, tdz);
            // Packmates use their species abilities in combat (Pounce & Water Jet)!
            if (pm.abilityCd <= 0) {
              if (isAquatic && td > 9 && td < 34) {
                pm.abilityCd = 4.2; pm.atkAnim = 0.35; pm.lastAbility = 'water_jet';
                fireNpcWaterJet(pm, tgt.x, tgt.y, tgt.z, true);
              } else if (canPounce && !isBird && !isAquatic && td > 7.5 && td < 22) {
                if (startNpcPounce(pm, tgt.x, tgt.z, true, packTarget.kind, tgt)) {
                  pm.abilityCd = 4.8;
                  continue;
                }
              }
            }
            if (td > 2.6) {
              pm.x += (tdx / td) * packSpd * 0.95 * dt;
              pm.z += (tdz / td) * packSpd * 0.95 * dt;
              spdNow = packSpd * 0.95;
            }
            if (td < 3.4 && pm.hitCd <= 0) {
              pm.hitCd = 1.05; pm.atkAnim = 0.35;
              if (packTarget.kind === 'wild') hitWild(tgt, pm.dmg, 1.6);
              else hitHuman(tgt, pm.dmg);
            }
          } else {
            // 🐾 ORGANIC LOOSE PACK ROAMING (NO rigid yaw-locked alignment or military grid!)
            pm.wanderTimer -= dt;
            if (pm.wanderTimer <= 0) {
              pm.wanderTimer = 1.8 + Math.random() * 3.4;
              const wa = Math.random() * Math.PI * 2;
              const wr = 3.5 + Math.random() * 11.5;
              pm.wanderOffX = Math.sin(wa) * wr;
              pm.wanderOffZ = Math.cos(wa) * wr;
              pm.idleYaw = Math.random() * Math.PI * 2;
            }
            const distToPlayer = Math.hypot(player.x - pm.x, player.z - pm.z);
            const leashR = pm.followRadius || 10.5;
            if (distToPlayer > 72) {
              const ra = Math.random() * Math.PI * 2, rd = 5.0 + Math.random() * 7.0;
              pm.x = player.x + Math.sin(ra) * rd;
              pm.z = player.z + Math.cos(ra) * rd;
            } else if (distToPlayer > leashR) {
              // Jog casually toward a loose nearby spot along our own approach angle (not forced behind player!)
              const goalX = player.x + pm.wanderOffX * 0.65;
              const goalZ = player.z + pm.wanderOffZ * 0.65;
              const gdx = goalX - pm.x, gdz = goalZ - pm.z, gd = Math.hypot(gdx, gdz) || 1;
              const catchSpd = distToPlayer > leashR + 10 ? packSpd * 1.12 : packSpd * 0.85;
              const step = Math.min(gd, catchSpd * dt);
              pm.x += (gdx / gd) * step;
              pm.z += (gdz / gd) * step;
              const targetYaw = Math.atan2(gdx, gdz);
              let diff = targetYaw - pm.yaw;
              while (diff > Math.PI) diff -= Math.PI * 2;
              while (diff < -Math.PI) diff += Math.PI * 2;
              pm.yaw += diff * Math.min(1, dt * 6.5);
              spdNow = step / Math.max(0.001, dt);
            } else {
              // Relaxed casual wander near the player — sniff around, drift naturally, look different directions!
              const goalX = player.x + pm.wanderOffX;
              const goalZ = player.z + pm.wanderOffZ;
              const gdx = goalX - pm.x, gdz = goalZ - pm.z, gd = Math.hypot(gdx, gdz);
              if (gd > 2.4) {
                const strollSpd = Math.min(packSpd * 0.45, 7.2);
                const step = Math.min(gd, strollSpd * dt);
                pm.x += (gdx / gd) * step;
                pm.z += (gdz / gd) * step;
                const targetYaw = Math.atan2(gdx, gdz);
                let diff = targetYaw - pm.yaw;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                pm.yaw += diff * Math.min(1, dt * 4.2);
                spdNow = step / Math.max(0.001, dt);
              } else {
                let diff = (pm.idleYaw || pm.yaw) - pm.yaw;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                pm.yaw += diff * Math.min(1, dt * 2.5);
              }
            }
          }

          // Gentle personal-space separation from other packmates & the player so they spread out naturally!
          const pdx = pm.x - player.x, pdz = pm.z - player.z, pd = Math.hypot(pdx, pdz);
          if (pd > 0.01 && pd < 3.1) {
            const push = ((3.1 - pd) / 3.1) * 5.8 * dt;
            pm.x += (pdx / pd) * push; pm.z += (pdz / pd) * push;
          }
          for (let j = 0; j < playerPack.length; j++) {
            if (j === i || !playerPack[j].alive) continue;
            const o = playerPack[j];
            const ox = pm.x - o.x, oz = pm.z - o.z, od = Math.hypot(ox, oz);
            const minSep = 3.4;
            if (od > 0.01 && od < minSep) {
              const push = ((minSep - od) / minSep) * 6.5 * dt;
              pm.x += (ox / od) * push;
              pm.z += (oz / od) * push;
            }
          }

          if (isBird) {
            const targetY = Math.max(GEO.getHeight(pm.x, pm.z) + 0.5, player.y + ((i % 2 === 0 ? 1 : -1) * 0.9));
            pm.y += (targetY - pm.y) * Math.min(1, dt * 4.5);
          } else if (isAquatic) {
            const sf = GEO.getHeight(pm.x, pm.z);
            const targetY = sf < GEO.WATER_Y - 0.5 ? Math.max(sf + 1.0, Math.min(GEO.WATER_Y - 1.2, player.y)) : sf;
            pm.y += (targetY - pm.y) * Math.min(1, dt * 6.0);
          } else {
            if (GEO.getHeight(pm.x, pm.z) < GEO.WATER_Y + 0.15) { pm.x = prevPx; pm.z = prevPz; }
            world.resolveCollisions(pm, 0.85);
            pm.y = GEO.getHeight(pm.x, pm.z);
          }

          // Packmates sync Burrow (with moving 3D dirt mound!), Belly Slide & Curl-Up Roll with player!
          const pmBurrowed = canBurrow && player.burrowed;
          pm.rig.root.visible = !pmBurrowed;
          if (pm.burrowMound) {
            pm.burrowMound.visible = pmBurrowed;
            if (pmBurrowed) {
              pm.burrowMound.position.set(pm.x, pm.y, pm.z);
              pm.burrowMound.rotation.y = pm.yaw;
              pm.lastAbility = 'burrow';
            }
          }
          const pmPose = (canRoll && player.rolling) ? 'roll' : (canSlide && player.sliding) ? 'slide' : 'normal';
          if (pmPose !== 'normal') pm.lastAbility = pmPose;
          pm.rig.root.position.set(pm.x, pm.y, pm.z);
          pm.rig.root.rotation.y = pm.yaw;
          M3.animateRig(pm.rig, dt, spdNow, (isBird || isAquatic) ? 4 : 0, pm.atkAnim, t, 0, 0, false, pmPose);
        }

        // --- CITY HUMANS, GUARDS, 🎯 TRANQUILIZER HUNTERS, ⛓️ POUND GUARDS & 🧪 EVIL SCIENTISTS! ---
        // Peaceful Prey & Peaceful Chill: NEVER attacked by city humans! Humans scoop them gently into Paw Palace Pet Store until adopted!
        // Predators & Chill Animals That Attacked a Human: Attacked with 🎯 Tranquilizer Darts, 🕸️ Capture Nets & Melee!
        // Evil Scientists at the Secret Bio-Lab: Shoot green Bio-Tranq Darts at ANY animal to lock them in Containment Cell #3 for Experiments!
        const playerHostile = isPlayerHostileToHumans();
        for (let i = 0; i < humans.length; i++) {
          const h = humans[i];
          if (!h.alive) {
            h.respawnT -= dt;
            if (h.respawnT <= 0) {
              h.alive = true; h.hp = h.maxHp; h.x = h.homeX; h.z = h.homeZ; h.y = GEO.getHeight(h.x, h.z);
              h.angryTimer = 0; h.scooping = false; h.hiddenInBush = false; h.bushHome = null;
              h.grabbedByPlayer = false; h.fallingDrop = null;
              h.rig.root.visible = true; h.rig.root.scale.setScalar(h.baseScale || 1);
              h.rig.root.rotation.set(0, h.yaw, 0);
              h.bar.sprite.visible = h.isScientist || (h.isHunter && playerHostile) || h.isPoundGuard;
              h.bar.update(h.hp, h.maxHp, h.isScientist ? '#22c55e' : h.isWarden ? '#facc15' : h.isPoundGuard ? '#dc2626' : h.isHunter ? '#a855f7' : '#ef4444');
            }
            continue;
          }
          if (h.hitCd > 0) h.hitCd -= dt;
          if (h.shootCd > 0) h.shootCd -= dt;
          if (h.netCd > 0) h.netCd -= dt;
          if (h.atkAnim > 0) h.atkAnim -= dt;
          if (h.ambushCd > 0) h.ambushCd -= dt;
          if (h.grabbedByPlayer) continue;

          // 🦅 HUMAN DROPPED FROM BIRD TALONS: 3D Gravity Fall & Height-Based Impact Slam!
          if (h.fallingDrop) {
            const fd = h.fallingDrop;
            fd.vy -= 30.0 * dt;
            h.x += (fd.vx || 0) * dt;
            h.z += (fd.vz || 0) * dt;
            h.y += fd.vy * dt;
            h.x = Math.max(-GEO.HALF_W + 24, Math.min(GEO.HALF_W - 24, h.x));
            h.z = Math.max(-GEO.HALF_D + 24, Math.min(GEO.HALF_D - 24, h.z));
            const landY = Math.max(GEO.WATER_Y - 0.5, GEO.getHeight(h.x, h.z));
            h.rig.root.position.set(h.x, h.y, h.z);
            h.rig.root.rotation.x += dt * 7.0;
            h.rig.root.rotation.z += dt * 4.5;
            if (h.y <= landY) {
              h.y = landY;
              h.fallingDrop = null;
              h.rig.root.rotation.set(0, h.yaw, 0);
              const dropH = Math.max(0, fd.startY - landY);
              const dropDmg = computeDropDamage(dropH);
              const inWater = GEO.getHeight(h.x, h.z) < GEO.WATER_Y - 0.35;
              spawnRingVfx(h.x, h.y + 0.3, h.z, inWater ? '#38bdf8' : '#ef4444', 0.9, 5.8 + Math.min(4, dropH * 0.08), 0.48);
              spawnBurstVfx(h.x, h.y + 0.9, h.z, inWater ? '#bae6fd' : '#fb923c', 16);
              A.boom();
              hitHuman(h, dropDmg, { fromDropSlam: true });
              if (h.alive) {
                h.stun = Math.max(h.stun || 0, 1.4);
                showBanner(`💥 SKY DROP SLAM! ${h.label} fell ${Math.round(dropH)}m for -${dropDmg} HP!`, 3.4);
              }
            }
            continue;
          }

          // 🚨 IF A GUARD SEES THE SECRET BIO-LAB → IMMEDIATELY CALLS POLICE HELICOPTERS & MOTORBIKES!
          if ((h.isGuard || h.isPoundGuard) && !policeLabRaidActive && GEO.SECRET_LAB_POS && Math.hypot(h.x - GEO.SECRET_LAB_POS.x, h.z - GEO.SECRET_LAB_POS.z) < 220) {
            triggerPoliceLabRaid(h);
          }

          if (h.stun > 0) { h.stun -= dt; continue; }
          if (h.angryTimer > 0) {
            h.angryTimer -= dt;
            if (h.angryTimer <= 0 && !h.isHunter && !h.isPoundGuard && !h.isScientist) h.bar.sprite.visible = false;
          }

          const dx = player.x - h.x, dz = player.z - h.z, dist = Math.hypot(dx, dz);
          if (dist > 260) continue;
          const lowEnough = Math.abs(player.y - h.y) < 16;
          const inTown = Math.abs(player.x - h.city.x) < h.city.rx + 26 && Math.abs(player.z - h.city.z) < h.city.rz + 26 && lowEnough;
          const canSeePlayer = !player.hiddenInBush && !player.burrowed && !player.perchedTree;

          // 🧪 EVIL SCIENTISTS AT THE SECRET BIO-LAB: Always shoot green Bio-Tranq Darts at ANY spotted animal!
          if (h.isScientist) {
            let spdNow = 0;
            if (canSeePlayer && !player.labState && player.labImmunity <= 0 && dist < 68 && lowEnough) {
              h.yaw = Math.atan2(dx, dz);
              h.bar.sprite.visible = true;
              h.bar.update(h.hp, h.maxHp, '#22c55e');
              if (dist > 18) {
                const sSpd = 9.2;
                h.x += (dx / dist) * sSpd * dt; h.z += (dz / dist) * sSpd * dt; spdNow = sSpd;
              }
              if (h.shootCd <= 0 && dist < 62) {
                h.shootCd = h.isChiefScientist ? 2.4 : 3.2;
                h.atkAnim = 0.4;
                fireTranqDart(h);
              }
            } else {
              const tdx = h.tx - h.x, tdz = h.tz - h.z, td = Math.hypot(tdx, tdz);
              if (td < 2.0) {
                h.waitT -= dt;
                if (h.waitT <= 0) {
                  h.waitT = 1.4 + Math.random() * 2.4;
                  h.tx = h.homeX + (Math.random() - 0.5) * 28;
                  h.tz = h.homeZ + (Math.random() - 0.5) * 24;
                }
              } else {
                const pSpd = 4.6;
                h.x += (tdx / td) * pSpd * dt; h.z += (tdz / td) * pSpd * dt; h.yaw = Math.atan2(tdx, tdz); spdNow = pSpd;
              }
            }
            world.resolveCollisions(h, 0.7);
            h.y = GEO.getHeight(h.x, h.z);
            h.rig.root.position.set(h.x, h.y, h.z);
            h.rig.root.rotation.y = h.yaw;
            M3.animateRig(h.rig, dt, spdNow, 0, h.atkAnim, t);
            continue;
          }

          if (!playerHostile) {
            // 💖 PEACEFUL PREY OR UNPROVOKED CHILL PLAYER: Humans NEVER attack! If spotted, they scoop you into the Pet Store!
            h.angryTimer = 0;
            if (h.hiddenInBush) { h.hiddenInBush = false; h.bushHome = null; h.rig.root.scale.setScalar(h.baseScale || 1); }
            let spdNow = 0;
            const canScoop = canSeePlayer && inTown && dist < 26 && lowEnough && !player.petStoreState && player.petEscapeGrace <= 0;
            if (canScoop) {
              h.scooping = true;
              h.yaw = Math.atan2(dx, dz);
              h.bar.sprite.visible = true;
              h.bar.update(h.hp, h.maxHp, '#f472b6');
              const scoopSpd = h.isGuard || h.isHunter ? 10.6 : 9.4;
              if (dist > 2.2) {
                h.x += (dx / dist) * scoopSpd * dt; h.z += (dz / dist) * scoopSpd * dt;
                spdNow = scoopSpd;
              }
              if (dist < 2.75 && Math.abs(player.y - h.y) < 4.0) {
                sendPlayerToPetStore(h.label);
              }
            } else {
              h.scooping = false;
              if (!h.isPoundGuard) h.bar.sprite.visible = false;
              const tdx = h.tx - h.x, tdz = h.tz - h.z, td = Math.hypot(tdx, tdz);
              if (td < 2.0) {
                h.waitT -= dt;
                if (h.waitT <= 0) {
                  h.waitT = 1.2 + Math.random() * 2.2;
                  if (h.isPoundGuard) {
                    h.tx = h.homeX + (Math.random() - 0.5) * 12;
                    h.tz = h.homeZ + (Math.random() - 0.5) * 10;
                  } else {
                    h.tx = h.city.x + (Math.random() - 0.5) * (h.city.rx * 1.55);
                    h.tz = h.city.z + (Math.random() - 0.5) * (h.city.rz * 1.55);
                  }
                }
              } else {
                const pSpd = h.isPoundGuard ? 5.6 : 4.4;
                h.x += (tdx / td) * pSpd * dt; h.z += (tdz / td) * pSpd * dt; h.yaw = Math.atan2(tdx, tdz); spdNow = pSpd;
              }
            }
            world.resolveCollisions(h, 0.7);
            h.y = GEO.getHeight(h.x, h.z);
            h.rig.root.position.set(h.x, h.y, h.z);
            h.rig.root.rotation.y = h.yaw;
            M3.animateRig(h.rig, dt, spdNow, 0, h.atkAnim, t);
            continue;
          }

          // 🚨 HOSTILE MODE (Predators OR Chill Animals That Attacked a Human!): Bush Ambush + 🎯 Tranq Darts + 🕸️ Capture Nets + Melee!
          h.scooping = false;
          if (!h.isPoundGuard && (h.isHunter || h.isGuard) && h.hiddenInBush) {
            if (canSeePlayer && inTown && dist < (h.isHunter ? 28 : 14)) {
              h.hiddenInBush = false; h.bushHome = null; h.ambushCd = 20;
              h.rig.root.scale.setScalar(h.baseScale || 1); h.bar.sprite.visible = true; h.angryTimer = 14;
              spawnBurstVfx(h.x, h.y + 1.1, h.z, '#22c55e', 8);
              showBanner(`⚠️ BUSH AMBUSH! ${h.label} popped out of a city bush!`, 2.6);
              if (h.isHunter && h.shootCd <= 0) { h.shootCd = 2.4; h.atkAnim = 0.4; fireTranqDart(h); }
            } else {
              h.rig.root.scale.setScalar(0.76); h.bar.sprite.visible = false;
              if (Math.random() < dt * 0.5 && dist < 40) spawnBurstVfx(h.x, h.y + 1.2, h.z, '#4ade80', 2);
              h.rig.root.position.set(h.x, h.y - 0.15, h.z);
              continue;
            }
          } else if (!h.isPoundGuard && (h.isHunter || h.isGuard) && h.ambushCd <= 0 && dist > 20 && dist < 90 && Math.random() < dt * 0.16) {
            for (let bi = 0; bi < world.hidingBushes.length; bi++) {
              const hb = world.hidingBushes[bi];
              if (hb.isCity && Math.hypot(h.x - hb.x, h.z - hb.z) < 22) {
                h.x = hb.x; h.z = hb.z; h.y = GEO.getHeight(h.x, h.z);
                h.hiddenInBush = true; h.bushHome = hb;
                break;
              }
            }
          }

          // If player hides in a bush or high treetop, Guards & Hunters lose sight!
          if (!canSeePlayer) {
            h.angryTimer = Math.min(h.angryTimer, 0.2);
          } else {
            if (h.isPoundGuard && inTown && dist < 52 && player.invuln <= 0) {
              h.angryTimer = 14; h.bar.sprite.visible = true;
              h.bar.update(h.hp, h.maxHp, h.isWarden ? '#facc15' : '#dc2626');
            } else if (h.isHunter && inTown && dist < 58) {
              h.angryTimer = 10; h.bar.sprite.visible = true; h.bar.update(h.hp, h.maxHp, '#a855f7');
            } else if (h.isGuard && inTown && dist < 28 && h.angryTimer <= 0) {
              h.angryTimer = 10; h.bar.sprite.visible = true; h.bar.update(h.hp, h.maxHp, '#ef4444');
            }
          }

          let spdNow = 0;
          if (h.isPoundGuard && h.angryTimer > 0 && canSeePlayer && inTown && dist < 56 && lowEnough) {
            // ⛓️ VERY, VERY STRONG PAWVILLE POUND GUARDS & WARDEN: Fast chase + Heavy Capture Darts + Capture Nets + Brutal Melee!
            h.yaw = Math.atan2(dx, dz);
            const chaseSpd = h.poundSpd || 15.6;
            if (dist > 2.0) {
              h.x += (dx / dist) * chaseSpd * dt; h.z += (dz / dist) * chaseSpd * dt; spdNow = chaseSpd;
            }
            if (dist > 5 && dist < 22 && h.netCd <= 0 && player.netTimer <= 0 && player.netImmune <= 0) {
              h.netCd = 5.5; h.atkAnim = 0.45;
              throwCaptureNet(h);
            } else if (dist > 10 && dist < 48 && h.shootCd <= 0) {
              h.shootCd = h.isWarden ? 2.2 : 2.8; h.atkAnim = 0.4;
              fireTranqDart(h);
            }
          } else if (h.isHunter && canSeePlayer && inTown && dist < 58) {
            // 🎯 CITY TRANQUILIZER HUNTER: Fires 3D Tranquilizer Darts at range AND throws 🕸️ Capture Nets closer up!
            h.yaw = Math.atan2(dx, dz);
            if (dist > 22) {
              h.x += (dx / dist) * 11.4 * dt; h.z += (dz / dist) * 11.4 * dt; spdNow = 11.4;
            }
            if (dist > 4.5 && dist < 22 && h.netCd <= 0 && player.netTimer <= 0 && player.netImmune <= 0) {
              h.netCd = isWildDiff ? 5.2 : 6.8; h.atkAnim = 0.45;
              throwCaptureNet(h);
            } else if (h.shootCd <= 0 && dist < 54) {
              h.shootCd = isWildDiff ? 2.3 : 3.2; h.atkAnim = 0.4;
              fireTranqDart(h);
            }
          } else if (h.angryTimer > 0 && canSeePlayer && dist < 44 && dist > 1.8 && lowEnough) {
            const chaseSpd = h.isGuard ? 12.8 : 9.8;
            h.x += (dx / dist) * chaseSpd * dt; h.z += (dz / dist) * chaseSpd * dt;
            h.yaw = Math.atan2(dx, dz); spdNow = chaseSpd;
            // 🛡️ Elite Guards also throw Capture Nets to grab Predators & hostile Chill animals!
            if (h.isGuard && dist > 4.5 && dist < 20 && h.netCd <= 0 && player.netTimer <= 0 && player.netImmune <= 0) {
              h.netCd = 5.8; h.atkAnim = 0.45;
              throwCaptureNet(h);
            }
          } else {
            const tdx = h.tx - h.x, tdz = h.tz - h.z, td = Math.hypot(tdx, tdz);
            if (td < 2.0) {
              h.waitT -= dt;
              if (h.waitT <= 0) {
                h.waitT = 1.2 + Math.random() * 2.2;
                if (h.isPoundGuard) {
                  h.tx = h.homeX + (Math.random() - 0.5) * 12;
                  h.tz = h.homeZ + (Math.random() - 0.5) * 10;
                } else {
                  h.tx = h.city.x + (Math.random() - 0.5) * (h.city.rx * 1.55);
                  h.tz = h.city.z + (Math.random() - 0.5) * (h.city.rz * 1.55);
                }
              }
            } else {
              const pSpd = h.isPoundGuard ? 5.6 : 4.4;
              h.x += (tdx / td) * pSpd * dt; h.z += (tdz / td) * pSpd * dt; h.yaw = Math.atan2(tdx, tdz); spdNow = pSpd;
            }
          }

          if (h.angryTimer > 0 && h.hitCd <= 0) {
            const meleeDmg = h.isPoundGuard ? (h.poundDmg || 72) : h.isHunter ? 24 : h.isGuard ? 26 : 16;
            const hitR = h.isPoundGuard ? 3.2 : 2.7;
            let hitPm = null;
            if (playerPack.length > 0 && !(canBurrow && player.burrowed)) {
              for (let pi = 0; pi < playerPack.length; pi++) {
                const pm = playerPack[pi];
                if (pm.alive && Math.hypot(pm.x - h.x, pm.z - h.z) < hitR + 0.5 && Math.abs(pm.y - h.y) < 4.5) {
                  hitPm = pm; break;
                }
              }
            }
            if (canSeePlayer && dist < hitR && Math.abs(player.y - h.y) < 4.5) {
              h.hitCd = h.isPoundGuard ? 0.82 : 1.0; h.atkAnim = 0.4;
              damagePlayer(meleeDmg, h.label, false, true);
            } else if (hitPm) {
              h.hitCd = h.isPoundGuard ? 0.82 : 1.0; h.atkAnim = 0.4;
              damagePackMate(hitPm, meleeDmg, h.label, 'human', h);
            }
          }
          world.resolveCollisions(h, 0.7);
          h.y = GEO.getHeight(h.x, h.z);
          h.rig.root.position.set(h.x, h.y, h.z);
          h.rig.root.rotation.y = h.yaw;
          M3.animateRig(h.rig, dt, spdNow, 0, h.atkAnim, t);
        }

        // --- 🚐 NIGHTTIME EVIL SCIENTIST 10-ANIMAL CAPTURE VAN AI ---
        {
          const van = scientistVan;
          van.activeAtNight = (dayPhase === 2);
          if (van.shootCd > 0) van.shootCd -= dt;
          const flash = Math.floor(t * 7) % 2 === 0;
          van.sirenG.visible = van.activeAtNight ? flash : true;
          van.sirenP.visible = van.activeAtNight ? !flash : false;

          let vanSpd = 0;
          if (van.activeAtNight) {
            const dPl = Math.hypot(player.x - van.x, player.z - van.z);
            const playerInForest = GEO.getBiome(player.x, player.z) === 'deepforest' || dPl < 220;
            const canHuntPlayer = playerInForest && !player.labState && player.labImmunity <= 0 && !player.hiddenInBush && !player.burrowed && Math.abs(player.y - van.y) < 16;

            // If full (10/10), haul captured animals back to Secret Lab & unload!
            if (van.capturedAnimals.length >= van.maxAnimals) {
              van.tx = van.parkX; van.tz = van.parkZ;
              if (Math.hypot(van.x - van.parkX, van.z - van.parkZ) < 12) {
                van.capturedAnimals.length = 0;
                van.slotMeshes.forEach(sm => { sm.visible = false; });
                van.vanBar.update(0, van.maxAnimals, '#4ade80');
              }
            } else if (canHuntPlayer) {
              van.tx = player.x; van.tz = player.z;
              if (dPl < 62 && van.shootCd <= 0) {
                van.shootCd = 2.6;
                fireTranqDart({ x: van.x, y: van.y + 1.2, z: van.z, isScientistVan: true, label: '🚐 Night Scientist Capture Van' });
              }
              if (dPl < 6.8 && !player.labState && player.labImmunity <= 0) {
                sendPlayerToLabCell('🚐 Night Scientist Capture Van');
              }
            } else {
              // Patrol Shadowpine Mega-Forest & shoot wild animals down to fill its 10-animal cage!
              let nearWild = null, bestWD = 85;
              for (let wi = 0; wi < wilds.length; wi++) {
                const w = wilds[wi];
                if (!w.alive || w.isBoss || w.flying || w.aquatic || w.grabbedByPlayer) continue;
                const wd = Math.hypot(w.x - van.x, w.z - van.z);
                if (wd < bestWD) { bestWD = wd; nearWild = w; }
              }
              if (nearWild) {
                van.tx = nearWild.x; van.tz = nearWild.z;
                if (bestWD < 54 && van.shootCd <= 0) {
                  van.shootCd = 2.2;
                  fireTranqDart({ x: van.x, y: van.y + 1.2, z: van.z, isScientistVan: true, label: '🚐 Night Scientist Capture Van' }, nearWild);
                }
                if (bestWD < 6.5 && van.capturedAnimals.length < van.maxAnimals) {
                  const idx = van.capturedAnimals.length;
                  van.capturedAnimals.push({ name: nearWild.displayName, id: nearWild.spec?.id });
                  if (van.slotMeshes[idx]) {
                    van.slotMeshes[idx].material.color.set(nearWild.spec?.col || '#f59e0b');
                    van.slotMeshes[idx].visible = true;
                  }
                  van.vanBar.update(van.capturedAnimals.length, van.maxAnimals, '#4ade80');
                  nearWild.alive = false; nearWild.respawnT = 65;
                  if (nearWild.rig) nearWild.rig.root.visible = false;
                  spawnBurstVfx(nearWild.x, nearWild.y + 1.0, nearWild.z, '#4ade80', 10);
                }
              } else if (Math.hypot(van.tx - van.x, van.tz - van.z) < 12) {
                const df = GEO.DEEP_FOREST_POS;
                van.tx = Math.max(3040, Math.min(GEO.HALF_W - 140, df.x + (Math.random() - 0.5) * 900));
                van.tz = Math.max(-GEO.HALF_D + 140, Math.min(-1150, df.z + (Math.random() - 0.5) * 850));
              }
            }
            const vdx = van.tx - van.x, vdz = van.tz - van.z, vd = Math.hypot(vdx, vdz);
            if (vd > 4.5) {
              vanSpd = 24;
              const nx = van.x + (vdx / vd) * vanSpd * dt;
              const nz = van.z + (vdz / vd) * vanSpd * dt;
              if (!GEO.isWaterAt(nx, nz)) {
                van.x = nx; van.z = nz;
                van.yaw = Math.atan2(vdx, vdz);
              } else {
                van.tx = van.parkX; van.tz = van.parkZ;
              }
            }
          } else {
            // Daytime: return & park outside Secret Bio-Lab tarmac
            const vdx = van.parkX - van.x, vdz = van.parkZ - van.z, vd = Math.hypot(vdx, vdz);
            if (vd > 3.0) {
              vanSpd = 20;
              van.x += (vdx / vd) * vanSpd * dt;
              van.z += (vdz / vd) * vanSpd * dt;
              van.yaw = Math.atan2(vdx, vdz);
            }
          }
          van.y = Math.max(GEO.WATER_Y + 0.3, GEO.getHeight(van.x, van.z)) + 0.15;
          van.grp.position.set(van.x, van.y, van.z);
          van.grp.rotation.y = van.yaw;
          if (vanSpd > 0.5) {
            van.wheels.forEach(wh => { wh.rotation.x += dt * vanSpd * 0.9; });
          }
        }

        // --- 🚁 POLICE HELICOPTERS & 🏍️ POLICE MOTORBIKES (City Patrol + Secret Bio-Lab Raid!) ---
        {
          const strobeFlip = Math.floor(t * 9) % 2 === 0;
          for (let hi = 0; hi < policeHelis.length; hi++) {
            const ph = policeHelis[hi];
            ph.angle += ph.spd * dt;
            const targetX = ph.cx + Math.cos(ph.angle) * ph.rad;
            const targetZ = ph.cz + Math.sin(ph.angle) * ph.rad;
            const targetY = ph.alt + Math.sin(t * 2.1 + hi) * 1.4;
            ph.x += (targetX - ph.x) * Math.min(1, dt * 2.5);
            ph.z += (targetZ - ph.z) * Math.min(1, dt * 2.5);
            ph.y += (targetY - ph.y) * Math.min(1, dt * 2.5);
            ph.grp.position.set(ph.x, ph.y, ph.z);
            ph.grp.rotation.y = Math.atan2(targetX - ph.x, targetZ - ph.z) || (-ph.angle);
            ph.rotor.rotation.y += dt * 26;
            ph.tailRotor.rotation.x += dt * 32;
            ph.strobeR.visible = strobeFlip;
            ph.strobeB.visible = !strobeFlip;
            if (ph.mode === 'lab_raid') {
              ph.shootCd = (ph.shootCd || 0) - dt;
              if (ph.shootCd <= 0) {
                ph.shootCd = 3.2;
                const sci = humans.find(hm => hm.alive && hm.isScientist && Math.hypot(hm.x - ph.cx, hm.z - ph.cz) < 110);
                if (sci) {
                  sci.hp -= 18;
                  spawnRingVfx(sci.x, sci.y + 0.4, sci.z, '#3b82f6', 0.8, 4.2, 0.38);
                  spawnBurstVfx(sci.x, sci.y + 1.0, sci.z, '#60a5fa', 8);
                  sci.bar.update(Math.max(0, sci.hp), sci.maxHp, '#22c55e');
                  if (sci.hp <= 0) { sci.alive = false; sci.rig.root.visible = false; sci.respawnT = 45; }
                }
              }
            }
          }
          for (let bi = 0; bi < policeBikes.length; bi++) {
            const pb = policeBikes[bi];
            const tgt = pb.pts[pb.seg];
            const bdx = tgt.x - pb.x, bdz = tgt.z - pb.z, bd = Math.hypot(bdx, bdz);
            if (bd < 4.0) {
              pb.seg = (pb.seg + 1) % pb.pts.length;
            } else {
              pb.x += (bdx / bd) * pb.speed * dt;
              pb.z += (bdz / bd) * pb.speed * dt;
              pb.yaw = Math.atan2(bdx, bdz);
            }
            pb.y = Math.max(GEO.WATER_Y + 0.2, GEO.getHeight(pb.x, pb.z)) + 0.1;
            pb.grp.position.set(pb.x, pb.y, pb.z);
            pb.grp.rotation.y = pb.yaw;
            pb.wheels.forEach(wh => { wh.rotation.x += dt * pb.speed * 1.4; });
            pb.strobeR.visible = strobeFlip;
            pb.strobeB.visible = !strobeFlip;
          }
        }

        // --- UPDATE 3D TRANQUILIZER, POUND CAPTURE & 🧪 EVIL SCIENTIST BIO-TRANQ DART PROJECTILES! ---
        for (let i = tranqDarts.length - 1; i >= 0; i--) {
          const td = tranqDarts[i];
          td.life -= dt; td.trailT += dt;
          td.x += td.vx * dt; td.y += td.vy * dt; td.z += td.vz * dt;
          td.mesh.position.set(td.x, td.y, td.z);
          if (td.trailT >= 0.05) {
            td.trailT = 0;
            spawnBurstVfx(td.x, td.y - 0.4, td.z, td.fromScientist ? '#4ade80' : td.fromPound ? '#ef4444' : '#c084fc', 1);
          }
          let remove = td.life <= 0 || td.y <= GEO.getHeight(td.x, td.z) + 0.1;
          if (!remove && !player.burrowed && dist3D(td.x, td.y, td.z, player.x, player.y + 1.0, player.z) < 2.4) {
            remove = true;
            if (td.fromScientist && !player.labState && player.labImmunity <= 0) {
              spawnRingVfx(player.x, player.y + 0.4, player.z, '#22c55e', 0.8, 5.2, 0.5);
              spawnBurstVfx(player.x, player.y + 1.0, player.z, '#86efac', 14);
              sendPlayerToLabCell(td.ownerLabel || '🧪 Evil Scientist');
            } else {
              const wasTranq = player.tranqTimer > 0;
              player.tranqTimer = 5.5;
              if (wasTranq) player.tranqSleep = 1.8;
              spawnRingVfx(player.x, player.y + 0.4, player.z, td.fromPound ? '#ef4444' : '#a855f7', 0.6, 4.5, 0.45);
              spawnBurstVfx(player.x, player.y + 1.0, player.z, td.fromPound ? '#facc15' : '#22d3ee', 12);
              const prevCap = player.poundCaptures;
              damagePlayer(td.dmg, td.fromPound ? '⛓️ Pound Capture Dart' : '🎯 Tranquilizer Dart', true, true);
              if (player.poundCaptures === prevCap) {
                showBanner(wasTranq ? '😴 KNOCKED DROWSY BY CAPTURE DARTS! Hide in a 🌿 Bush!' : '💤 HIT BY CAPTURE DART! Speed halved — duck into a 🌿 Bush!', 3.2);
              }
            }
          } else if (!remove && td.fromScientist && scientistVan.capturedAnimals.length < scientistVan.maxAnimals) {
            // 🚐 Night Scientist Bio-Tranq Darts also knock out wild animals & load them into the 10-Animal Capture Van!
            for (let wi = 0; wi < wilds.length; wi++) {
              const w = wilds[wi];
              if (w.alive && !w.isBoss && !w.grabbedByPlayer && dist3D(td.x, td.y, td.z, w.x, w.y + 1.0, w.z) < 2.6) {
                remove = true;
                const idx = scientistVan.capturedAnimals.length;
                scientistVan.capturedAnimals.push({ name: w.displayName, id: w.spec?.id });
                if (scientistVan.slotMeshes[idx]) {
                  scientistVan.slotMeshes[idx].material.color.set(w.spec?.col || '#f59e0b');
                  scientistVan.slotMeshes[idx].visible = true;
                }
                scientistVan.vanBar.update(scientistVan.capturedAnimals.length, scientistVan.maxAnimals, '#4ade80');
                w.alive = false; w.respawnT = 65;
                if (w.rig) w.rig.root.visible = false;
                spawnRingVfx(w.x, w.y + 0.4, w.z, '#22c55e', 0.6, 4.0, 0.42);
                break;
              }
            }
          } else if (!remove && playerPack.length > 0 && !(canBurrow && player.burrowed)) {
            for (let pi = 0; pi < playerPack.length; pi++) {
              const pm = playerPack[pi];
              if (pm.alive && dist3D(td.x, td.y, td.z, pm.x, pm.y + 1.0, pm.z) < 2.3) {
                remove = true;
                spawnRingVfx(pm.x, pm.y + 0.4, pm.z, '#a855f7', 0.6, 3.8, 0.38);
                damagePackMate(pm, td.dmg, td.fromPound ? '⛓️ Pound Capture Dart' : '🎯 Tranquilizer Dart');
                break;
              }
            }
          }
          if (remove) {
            scene.remove(td.mesh);
            tranqDarts.splice(i, 1);
          }
        }

        // --- 🕸️ UPDATE 3D THROWN CAPTURE NET PROJECTILES! ---
        for (let i = captureNets.length - 1; i >= 0; i--) {
          const cn = captureNets[i];
          cn.life -= dt;
          cn.x += cn.vx * dt; cn.y += cn.vy * dt; cn.z += cn.vz * dt;
          cn.vy -= 9.5 * dt;
          cn.mesh.position.set(cn.x, cn.y, cn.z);
          cn.mesh.rotation.y += dt * 11;
          cn.mesh.rotation.x += dt * 4;
          let remove = cn.life <= 0 || cn.y <= GEO.getHeight(cn.x, cn.z) + 0.1;
          if (!remove && !player.burrowed && player.netImmune <= 0 && dist3D(cn.x, cn.y, cn.z, player.x, player.y + 1.0, player.z) < 2.6) {
            remove = true;
            player.netTimer = 3.2;
            playerNetMesh.visible = true;
            spawnRingVfx(player.x, player.y + 0.35, player.z, '#fde047', 0.6, 4.4, 0.42);
            spawnBurstVfx(player.x, player.y + 1.0, player.z, '#f59e0b', 12);
            const prevCap = player.poundCaptures;
            damagePlayer(cn.dmg, `🕸️ ${cn.ownerLabel}'s Capture Net`, true, true);
            if (player.poundCaptures === prevCap) {
              showBanner('🕸️ GRABBED IN A CAPTURE NET! Mash SPACE / JUMP to tear free fast!', 3.4);
            }
          } else if (!remove && playerPack.length > 0 && !(canBurrow && player.burrowed)) {
            for (let pi = 0; pi < playerPack.length; pi++) {
              const pm = playerPack[pi];
              if (pm.alive && dist3D(cn.x, cn.y, cn.z, pm.x, pm.y + 1.0, pm.z) < 2.6) {
                remove = true;
                spawnRingVfx(pm.x, pm.y + 0.35, pm.z, '#fde047', 0.6, 3.8, 0.38);
                damagePackMate(pm, cn.dmg, `🕸️ ${cn.ownerLabel}'s Capture Net`);
                break;
              }
            }
          }
          if (remove) {
            scene.remove(cn.mesh);
            captureNets.splice(i, 1);
          }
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
          for (let j = 0; j < wilds.length; j++) {
            const w = wilds[j];
            if (!w.alive || w.grabbedByPlayer) continue;
            if (dist3D(ws.x, ws.y, ws.z, w.x, w.y + 1.0, w.z) < (w.isBoss ? 4.4 : 2.8)) {
              const isLandTarget = !w.aquatic;
              const hitDmg = isLandTarget ? Math.round(ws.dmg * 1.3) : ws.dmg;
              w.stun = Math.max(w.stun, 0.75);
              hitWild(w, hitDmg, 4.2);
              spawnRingVfx(w.x, w.y + 0.3, w.z, '#38bdf8', 0.8, 5.2, 0.42);
              spawnBurstVfx(w.x, w.y + 0.9, w.z, '#bae6fd', 14);
              A.boom();
              if (w.alive) showBanner(`💦 SOAKED ${w.displayName} (-${hitDmg} HP)!`, 2.0);
              hitSomething = true;
              break;
            }
          }
          if (!hitSomething) {
            for (let j = 0; j < humans.length; j++) {
              const h = humans[j];
              if (!h.alive) continue;
              if (dist3D(ws.x, ws.y, ws.z, h.x, h.y + 1.0, h.z) < 2.6) {
                hitHuman(h, ws.dmg);
                spawnRingVfx(h.x, h.y + 0.3, h.z, '#38bdf8', 0.8, 4.5, 0.38);
                spawnBurstVfx(h.x, h.y + 0.9, h.z, '#bae6fd', 12);
                hitSomething = true;
                break;
              }
            }
          }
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

        // Update NPC 3D Water Jet Projectiles (Aquatic Wild Predators/Chill & Packmates shooting water!)
        for (let i = npcWaterShots.length - 1; i >= 0; i--) {
          const nw = npcWaterShots[i];
          nw.life -= dt; nw.trailT += dt;
          nw.x += nw.vx * dt; nw.y += nw.vy * dt; nw.z += nw.vz * dt;
          nw.vy -= 5.0 * dt;
          nw.mesh.position.set(nw.x, nw.y, nw.z);
          if (nw.trailT >= 0.055) { nw.trailT = 0; spawnBurstVfx(nw.x, nw.y - 0.3, nw.z, '#bae6fd', 1); }
          let rm = nw.life <= 0 || nw.y <= GEO.getHeight(nw.x, nw.z) + 0.15;
          if (!rm && !nw.fromPack && !player.burrowed && dist3D(nw.x, nw.y, nw.z, player.x, player.y + 1.0, player.z) < 2.4) {
            rm = true;
            spawnRingVfx(player.x, player.y + 0.3, player.z, '#38bdf8', 0.7, 4.2, 0.38);
            damagePlayer(nw.dmg, `${nw.ownerName} (💦 Water Jet!)`);
          } else if (!rm && !nw.fromPack && playerPack.length > 0 && !(canBurrow && player.burrowed)) {
            for (let pi = 0; pi < playerPack.length; pi++) {
              const pm = playerPack[pi];
              if (pm.alive && dist3D(nw.x, nw.y, nw.z, pm.x, pm.y + 1.0, pm.z) < 2.5) {
                rm = true;
                spawnRingVfx(pm.x, pm.y + 0.3, pm.z, '#38bdf8', 0.7, 4.0, 0.35);
                damagePackMate(pm, nw.dmg, `${nw.ownerName} (💦 Water Jet!)`);
                break;
              }
            }
          } else if (!rm && nw.fromPack) {
            for (let j = 0; j < wilds.length; j++) {
              const wk = wilds[j];
              if (wk.alive && !wk.grabbedByPlayer && wk.burrowTimer <= 0 && dist3D(nw.x, nw.y, nw.z, wk.x, wk.y + 1.0, wk.z) < 2.8) {
                hitWild(wk, nw.dmg, 2.5);
                spawnRingVfx(wk.x, wk.y + 0.3, wk.z, '#38bdf8', 0.7, 4.0, 0.35);
                rm = true; break;
              }
            }
            if (!rm) {
              for (let j = 0; j < humans.length; j++) {
                const hm = humans[j];
                if (hm.alive && dist3D(nw.x, nw.y, nw.z, hm.x, hm.y + 1.0, hm.z) < 2.6) {
                  hitHuman(hm, nw.dmg);
                  spawnRingVfx(hm.x, hm.y + 0.3, hm.z, '#38bdf8', 0.7, 4.0, 0.35);
                  rm = true; break;
                }
              }
            }
          }
          if (rm) {
            scene.remove(nw.mesh);
            npcWaterShots.splice(i, 1);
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

        // Smooth Third-Person 3D Camera (Follows smoothly on Land, Swinging Vines, Climbing Trunks, Treetops, Swoop & Underwater!)
        const desiredTarget = new THREE.Vector3(player.x, player.y + 1.6, player.z);
        camTarget.lerp(desiredTarget, Math.min(1, dt * 10));
        let curHouse = null;
        if (world.enterableHouses) {
          for (let hi = 0; hi < world.enterableHouses.length; hi++) {
            const eh = world.enterableHouses[hi];
            if (Math.abs(player.x - eh.x) < eh.hx + 0.3 && Math.abs(player.z - eh.z) < eh.hz + 0.3 && player.y < eh.ceilY) {
              curHouse = eh; break;
            }
          }
        }
        const effCamDist = curHouse
          ? Math.min(camDist, 4.4)
          : (player.climbingTree || player.swingingVine) ? Math.max(camDist, 20.5) : camDist;
        const horizDist = Math.cos(camPitch) * effCamDist;
        let camX = camTarget.x - Math.sin(camYaw) * horizDist;
        let camZ = camTarget.z - Math.cos(camYaw) * horizDist;
        const camTerrainY = Math.max(
          GEO.getHeight(camX, camZ),
          GEO.getHeight(camX + 1.2, camZ),
          GEO.getHeight(camX - 1.2, camZ),
          GEO.getHeight(camX, camZ + 1.2),
          GEO.getHeight(camX, camZ - 1.2)
        ) + 1.1;
        let camY = Math.max(camTerrainY, camTarget.y + Math.sin(camPitch) * effCamDist);
        if (curHouse) {
          camX = Math.max(curHouse.x - curHouse.hx + 0.65, Math.min(curHouse.x + curHouse.hx - 0.65, camX));
          camZ = Math.max(curHouse.z - curHouse.hz + 0.65, Math.min(curHouse.z + curHouse.hz - 0.65, camZ));
          camY = Math.min(curHouse.ceilY - 0.45, camY);
        }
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
          : curBiome === 'savanna' ? '#fcd34d'
          : curBiome === 'extinct' ? '#fbbf24'
          : curBiome === 'sky' ? '#fef08a'
          : curBiome === 'crystal' ? '#c084fc'
          : curBiome === 'sakura' ? '#fbcfe8'
          : curBiome === 'mushroom' ? '#2dd4bf'
          : curBiome === 'volcano' ? '#fb923c'
          : curBiome === 'arctic' ? '#ffffff'
          : curBiome === 'desert' ? '#fde68a'
          : '#86efac'
        );
        const ap = ambGeo.attributes.position;
        const riseMode = camUnderwater || curBiome === 'volcano' || curBiome === 'crystal' || curBiome === 'extinct';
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

          // Capture Net / Lab Cell / Pet Store / 3× Boost / Swoop / Vine Swing / Mutation / Stealth Bush / Tree Climb / Burrow / Slide / Roll / Tranquilized Status Badge
          if (player.labState === 'in_cell') {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-emerald-600/95 border border-lime-200 flex items-center justify-center text-[9px] font-black text-white tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = `🧪 LAB CONTAINMENT CELL #3 · EXPERIMENT IN ${player.labTimer.toFixed(1)}s`;
          } else if (player.labState === 'experimenting') {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-lime-400/95 border border-white flex items-center justify-center text-[9px] font-black text-slate-950 tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = '☢️ MUTAGEN CHAMBER ACTIVE — CHANGING DNA!';
          } else if (player.netTimer > 0) {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-amber-500/95 border border-yellow-200 flex items-center justify-center text-[9px] font-black text-slate-950 tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = `🕸️ CAUGHT IN NET (${player.netTimer.toFixed(1)}s) · MASH SPACE/JUMP!`;
          } else if (player.petStoreState === 'caged') {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-pink-500/95 border border-pink-200 flex items-center justify-center text-[9px] font-black text-white tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = `🏥 ADOPTION CENTER CAGE (${Math.round(player.petAdoptProg * 100)}% ADOPTED)`;
          } else if (player.petStoreState === 'at_owner_house') {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-emerald-400/95 border border-white flex items-center justify-center text-[9px] font-black text-slate-950 tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = "🏡 OWNER'S HOUSE · EXIT DOOR OR [E]";
          } else if (player.tranqSleep > 0) {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-purple-700/95 border border-purple-300 flex items-center justify-center text-[9px] font-black text-white tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = `😴 TRANQUILIZED SLEEP (${player.tranqSleep.toFixed(1)}s)`;
          } else if (player.tranqTimer > 0) {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-purple-600/90 border border-fuchsia-300 flex items-center justify-center text-[9px] font-black text-white tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = `💤 TRANQUILIZED — SLOWED (${player.tranqTimer.toFixed(1)}s)`;
          } else if (player.swoopCarry && player.swoopCarry.target) {
            const carryGroundY = Math.max(GEO.WATER_Y, GEO.getHeight(player.x, player.z));
            const carryH = Math.max(0, player.y - 1.4 - carryGroundY);
            const estDmg = computeDropDamage(carryH);
            const cName = (player.swoopCarry.target.spec?.name || player.swoopCarry.target.label || player.swoopCarry.target.displayName || 'TARGET').toUpperCase();
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-amber-400/95 border border-white flex items-center justify-center text-[9px] font-black text-slate-950 tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = `🦅 CARRYING ${cName} · ${Math.round(carryH)}m (~${estDmg} DMG) · DROP (X)`;
          } else if (player.swoopState) {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-orange-500/95 border border-amber-200 flex items-center justify-center text-[9px] font-black text-white tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = player.swoopState.phase === 'dive' ? '🦅 HIGH-SPEED SWOOP DIVE!' : '🦅 ASCENDING BACK INTO THE AIR!';
          } else if (player.swingingVine) {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-emerald-500/95 border border-lime-200 flex items-center justify-center text-[9px] font-black text-slate-950 tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = '🌿🐒 VINE SWING · J / SPACE TO LAUNCH!';
          } else if (player.climbingTree) {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-lime-600/95 border border-lime-200 flex items-center justify-center text-[9px] font-black text-slate-950 tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = `🧗 CLIMBING TREE (${Math.round(player.y)}m / ${Math.round(player.climbingTree.topY)}m)`;
          } else if (player.perchedTree) {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-emerald-500/95 border border-white flex items-center justify-center text-[9px] font-black text-slate-950 tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = `🌳 PERCHED IN TREETOP (${Math.round(player.y)}m · SAFE!)`;
          } else if (player.burrowed) {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-amber-800/95 border border-amber-300 flex items-center justify-center text-[9px] font-black text-amber-100 tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = '🕳️ BURROWED UNDERGROUND (INVISIBLE!)';
          } else if (isPreyPlayer && player.preyTurbo) {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-lime-400/95 border border-white flex items-center justify-center text-[9px] font-black text-slate-950 tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = '⚡ 3× PREY SPEED BOOST ACTIVE! (F)';
          } else if (player.sliding) {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-cyan-500/95 border border-white flex items-center justify-center text-[9px] font-black text-slate-950 tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = curBiome === 'arctic' ? '🛷 ARCTIC ICE BELLY SLIDE (2.2×)!' : '🛷 TURBO BELLY SLIDE (1.85×)!';
          } else if (player.rolling) {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-amber-400/95 border border-white flex items-center justify-center text-[9px] font-black text-slate-950 tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = '🌀 CURL-UP ROLL (1.9× BASH)!';
          } else if (player.hiddenInBush) {
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = 'min-h-[18px] py-0.5 px-2 rounded-full bg-emerald-600/95 border border-emerald-300 flex items-center justify-center text-[9px] font-black text-white tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = '🌿 HIDDEN IN BUSH (INVISIBLE!)';
          } else if (player.mutation) {
            const m = player.mutation;
            elStatusWrap.classList.remove('hidden');
            elStatusWrap.className = m.kind === 'good'
              ? 'min-h-[18px] py-0.5 px-2 rounded-full bg-emerald-400/95 border border-white flex items-center justify-center text-[9px] font-black text-slate-950 tracking-wide shadow whitespace-nowrap overflow-hidden'
              : 'min-h-[18px] py-0.5 px-2 rounded-full bg-rose-600/95 border border-rose-200 flex items-center justify-center text-[9px] font-black text-white tracking-wide shadow whitespace-nowrap overflow-hidden';
            elStatusWrap.textContent = `${m.icon} ${m.name} (${m.kind === 'good' ? 'GOOD LAB POWER' : 'BAD · 🚿 Cure at Lab'})`;
          } else {
            elStatusWrap.classList.add('hidden');
          }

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
            : (isBird || player.climbingTree || player.perchedTree || player.swingingVine) ? `<span class="text-sky-300">⬆️ ${Math.round(player.y)}m</span>` : '';
          elStats.innerHTML = `<span>XP ${player.lvl >= 5 ? 'MAX' : `${player.xp}/${player.nextXp}`}</span><span class="text-rose-300">🍖 ${player.meatEaten}</span>${canFormPack ? `<span class="text-amber-300">🐾 ${playerPack.length}/${MAX_PACK}</span>` : ''}<span>KOs ${player.kos}</span><span class="text-amber-300">👑 ${player.bossesDefeated.size}/8</span>${depthAlt}`;
          if (cdChanged) renderMoveButtons();
          drawLiveRadar();
        }

        rafId = requestAnimationFrame(tick);
      }

      window.__HH_WW_LIVE = {
        player, playerRig, world, camera, sp, habitatSpawn, wilds, groups, humans, playerPack, npcWaterShots, tranqDarts, captureNets, petAdopter, keys,
        scientistVan, policeHelis, policeBikes, LAB_MUTATIONS,
        OWNER_HOUSE_POS: GEO.OWNER_HOUSE_POS, ADOPTION_CAGES: GEO.ADOPTION_CAGES,
        SECRET_LAB_POS: GEO.SECRET_LAB_POS, DEEP_FOREST_POS: GEO.DEEP_FOREST_POS,
        isPreyPlayer, isChillPlayer, isPredatorPlayer,
        getPreySpeedMult: () => (isPreyPlayer && player.preyTurbo) ? 3.0 : 1.0,
        togglePreyTurbo, isPlayerHostileToHumans,
        setDayPhase, getDayPhase: () => dayPhase,
        sendPlayerToLabCell, startLabExperimentSequence, applyLabExperiment, clearLabMutation,
        triggerPoliceLabRaid, getPoliceLabRaidActive: () => policeLabRaidActive,
        sendPlayerToPetStore, actCuteInPetStore, adoptPlayerFromPetStore, escapeFromAdopter,
        throwCaptureNet, fireTranqDart, struggleOutOfNet,
        canFormPack, canSwoop, canSwingVines, triggerMove,
        recruitPackMate, damagePackMate, damagePlayer, fireNpcWaterJet,
        openSwoopPicker, closeSwoopPicker, cycleSwoopTarget, executeSwoopDive, releaseSwoopCarry, onSwoopButtonPressed,
        computeDropDamage, pickSwoopTargetAtClientPos,
        grabNearestVine, releaseVine, onVineButtonPressed,
        enterBurrow, exitBurrow, toggleBurrow,
        startClimbingNearestTree, dismountTree,
        startPounceCharge, releasePounce,
        hitWild, hitHuman, warpPlayerTo, isExtinctUnlocked,
        setCam: (yaw, pitch, dist) => { camYaw = yaw; camPitch = pitch; camDist = dist; }
      };
      rafId = requestAnimationFrame(tick);
      addCleanup(() => {
        stopped = true;
        cancelAnimationFrame(rafId);
        if (window.__HH_WW_LIVE?.player === player) delete window.__HH_WW_LIVE;
        try { renderer.dispose(); } catch (_) {}
      });
    }

    renderPicker();
  }

  return { mount };
})();
