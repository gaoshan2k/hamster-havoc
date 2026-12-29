// REAL-WORLD 3D OPEN-WORLD ANIMAL SURVIVAL MODE (Powered by Three.js WebGL!)
// 18 Playable Articulated 3D Animals (Including 5 TRUE FLYING BIRDS · 90 Unique Moves!),
// 7 Sculpted Ground Biomes + Floating 3D Sky Kingdom with Grand Sky Palace & Thermal Updrafts,
// Multi-Touch Screen Virtual Joystick & Fly/Jump/Attack Pad, Day/Sunset/Night Lighting,
// 3 Tiny Realistic Human Cities, Balanced Wild NPCs + 4 Alpha Bosses, Health Bar & 3D Meat Healing!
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
      speciesId: 'dog',
      tintIdx: 0,
      name: 'Scout',
      diff: 'wild' // 'chill' | 'wild'
    };

    // =========================================================================
    // 1. 18-ANIMAL 3D SURVIVAL PICKER (5 Flying Birds + 13 Land/Water Animals!)
    // =========================================================================
    function renderPicker() {
      runLocalCleanups();
      A.setMusicMode('lobby');
      const curSp = AN.PLAYABLE.find(s => s.id === pref.speciesId) || AN.PLAYABLE[0];

      container.innerHTML = `
        <div class="space-y-3">
          <div class="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-[#14532d]/85 via-[#0f766e]/80 to-[#1e3a8a]/85 border border-emerald-400/40 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-black uppercase tracking-widest text-sky-300">🌍 REAL-WORLD 3D · 7 BIOMES + ☁️ FLOATING SKY KINGDOM · 📱 TOUCH READY</div>
              <h2 class="text-xl sm:text-2xl font-black tracking-tight text-white">Choose Any of 18 Realistic 3D Animals</h2>
              <p class="text-xs font-semibold text-slate-200 mt-0.5">
                Pick a <strong class="text-sky-300">🪽 Flying Bird</strong> (Eagle, Snowy Owl, Toucan, Falcon, Solar Phoenix) to soar up to the <strong class="text-amber-300">☁️ Sky Kingdom</strong> — or roam Sakura Highlands, Volcano, Swamp, Jungle, Arctic, Desert &amp; 3 tiny towns!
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

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            ${AN.PLAYABLE.map(sp => {
              const sel = sp.id === pref.speciesId;
              return `
                <button type="button" data-species="${sp.id}" class="act-btn text-left p-2 rounded-2xl border-2 cursor-pointer transition-all flex flex-col gap-1 ${sel ? 'bg-emerald-500/15 border-[#22c55e] shadow-lg' : sp.isBird ? 'bg-sky-950/35 border-sky-400/35 hover:border-sky-300' : 'bg-[var(--card)] border-[var(--border)] hover:border-emerald-400/50'}">
                  <div class="flex items-center gap-2">
                    <canvas data-sp-av="${sp.id}" class="w-10 h-10 rounded-xl shrink-0 border border-[var(--border)]"></canvas>
                    <div class="min-w-0">
                      <div class="text-xs font-black text-[var(--foreground)] truncate">${sp.icon} ${sp.name}</div>
                      ${sp.isBird
                        ? `<div class="text-[9px] font-black text-sky-300 truncate">🪽 CAN FLY · SKY</div>`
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
              <div class="flex items-center justify-between">
                <span class="text-xs font-black uppercase tracking-wider text-[var(--muted-foreground)]">Customize ${curSp.name}</span>
                ${curSp.isBird ? `<span class="px-2 py-0.5 rounded-md bg-sky-500/20 border border-sky-400/50 text-sky-300 text-[10px] font-black">🪽 TRUE 3D FLIGHT</span>` : ''}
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
                <span class="text-[11px] font-extrabold text-rose-400">🍖 Kill wild animals for 3D Meat to heal!</span>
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
                  📱 <strong class="text-white">Touch Joystick</strong> + <strong class="text-white">WASD</strong> · ${curSp.isBird ? '<strong class="text-sky-300">Shift / 🪽 Fly Up</strong> to soar into ☁️ Sky Kingdom · <strong class="text-sky-300">X / ⬇️</strong> Dive' : '<strong class="text-white">Shift</strong> Jump · <strong class="text-white">Drag</strong> Look Around'}
                </span>
                <button id="btn-enter-world" type="button" class="act-btn h-11 px-7 rounded-xl bg-[#22c55e] text-[#052e16] text-sm sm:text-base font-black tracking-wide shadow-lg cursor-pointer">
                  ${curSp.isBird ? '🪽 FLY INTO 3D WORLD →' : '🌍 ENTER REAL 3D WORLD →'}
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
        A.unlock(); A.finish(); launchWorld3D();
      });
    }

    // =========================================================================
    // 2. LIVE REAL-TIME THREE.JS 3D SURVIVAL WORLD + TOUCH CONTROLS + BIRD FLIGHT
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
      const isWildDiff = pref.diff === 'wild';

      container.innerHTML = `
        <div id="mg-shell" class="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0b1220] shadow-2xl">
          <!-- True WebGL 3D Viewport -->
          <div id="ww3d-viewport" class="relative w-full aspect-[16/9.6] max-h-[68vh] min-h-[340px] bg-[#0b1220] select-none overflow-hidden cursor-grab active:cursor-grabbing" style="touch-action:none;">
            <canvas id="ww-cv" class="w-full h-full block"></canvas>

            <!-- Red Damage Vignette Flash -->
            <div id="ww-dmg-flash" class="pointer-events-none absolute inset-0 bg-red-600/0 transition-colors duration-150"></div>

            <!-- Top-Left Real-Time Survival HUD -->
            <div class="pointer-events-none absolute top-2.5 left-2.5 z-10 w-[245px] sm:w-[305px] rounded-2xl bg-slate-950/75 backdrop-blur-md border border-white/15 p-2.5 shadow-xl space-y-1.5">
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
              <div class="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div id="hud-xp-bar" class="h-full bg-purple-400 transition-all duration-150" style="width:0%"></div>
              </div>
              <div id="hud-stats" class="flex items-center justify-between text-[10px] font-mono font-bold text-slate-300">
                <span>XP 0/55</span>
                <span class="text-rose-300">🍖 0</span>
                <span>KOs 0</span>
                <span class="text-amber-300">👑 0/4</span>
                ${isBird ? '<span id="hud-alt" class="text-sky-300">🪽 2m</span>' : ''}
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
              ${isBird ? '🪽 BIRD FLIGHT READY! Hold 🪽 FLY UP (Shift) to soar into the ☁️ Sky Kingdom!' : '🌍 REAL-WORLD 3D! Use Touch Joystick or WASD · Hunt prey for 🍖 Meat!'}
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

            <!-- RIGHT-SIDE MULTI-TOUCH FLIGHT / JUMP / ATTACK PAD (Beside Satellite Radar) -->
            <div id="ww-touch-acts" class="absolute bottom-4 right-[168px] z-20 flex flex-col items-end gap-2 select-none" style="touch-action:none;">
              <div class="flex items-center gap-2">
                ${isBird ? `
                  <button id="touch-fly-up" type="button" class="act-btn w-16 h-14 rounded-2xl bg-sky-500/80 active:bg-sky-400 border-2 border-white/60 text-white shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">🪽</span>
                    <span class="text-[9px] font-black mt-0.5">FLY UP</span>
                  </button>
                  <button id="touch-fly-down" type="button" class="act-btn w-14 h-14 rounded-2xl bg-indigo-600/80 active:bg-indigo-500 border-2 border-white/50 text-white shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">⬇️</span>
                    <span class="text-[9px] font-black mt-0.5">DIVE</span>
                  </button>
                ` : `
                  <button id="touch-jump" type="button" class="act-btn w-16 h-14 rounded-2xl bg-amber-500/80 active:bg-amber-400 border-2 border-white/60 text-slate-950 shadow-xl flex flex-col items-center justify-center cursor-pointer">
                    <span class="text-lg leading-none">⬆️</span>
                    <span class="text-[9px] font-black mt-0.5">JUMP</span>
                  </button>
                `}
                <button id="touch-atk" type="button" class="act-btn w-16 h-14 rounded-2xl bg-rose-500/85 active:bg-rose-400 border-2 border-white/60 text-white shadow-xl flex flex-col items-center justify-center cursor-pointer">
                  <span class="text-lg leading-none">${playerMoves[0].icon}</span>
                  <span class="text-[9px] font-black mt-0.5">ATTACK</span>
                </button>
              </div>
            </div>

            <!-- Bottom-Right Live Satellite Mini-Radar -->
            <div class="absolute bottom-2.5 right-2.5 z-10 rounded-xl overflow-hidden border-2 border-white/25 bg-slate-950/85 shadow-2xl cursor-pointer" id="ww-radar-box" title="Click or press M for Full 3D Satellite Map">
              <div class="px-2 py-0.5 bg-slate-900/95 text-[9px] font-black tracking-wider text-sky-300 flex items-center justify-between">
                <span>7-BIOME RADAR</span><span>(M)</span>
              </div>
              <canvas id="ww-radar" width="148" height="110" class="block"></canvas>
            </div>

            <!-- Full 3D World Satellite Atlas Modal (M) -->
            <div id="ww-atlas" class="hidden absolute inset-0 z-30 bg-black/82 backdrop-blur-sm flex items-center justify-center p-3">
              <div class="w-full max-w-[630px] rounded-2xl bg-[var(--card)] border-2 border-[#38bdf8] p-3.5 shadow-2xl space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <div class="text-[10px] font-black uppercase tracking-widest text-[#38bdf8]">720m × 540m · 7 BIOMES + ☁️ FLOATING SKY KINGDOM</div>
                    <h3 class="text-base sm:text-lg font-black">🗺️ 3D Wild World Satellite Atlas</h3>
                  </div>
                  <button id="btn-atlas-close" type="button" class="act-btn h-8 px-3 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-xs font-black cursor-pointer">✕ Close (M)</button>
                </div>
                <canvas id="ww-atlas-cv" width="600" height="450" class="w-full h-auto rounded-xl border border-[var(--border)]"></canvas>
                <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[var(--muted-foreground)]">
                  <span>🌴 Jungle · ❄️ Arctic · 🏜️ Desert · 🌸 Sakura · 🌋 Volcano · 🌿 Swamp · ☁️ Sky Kingdom</span>
                  <span id="atlas-stats" class="text-amber-400 font-black"></span>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Action Bar & Species Unique 5-Move Hotbar -->
          <div class="px-3 py-2 bg-[#0d1220] border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5 flex-wrap">
              <button id="btn-ww-map" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-[#38bdf8]/20 border border-[#38bdf8]/50 text-[#7dd3fc] text-[11px] font-black cursor-pointer">🗺️ Map (M)</button>
              ${isBird ? `
                <button id="btn-ww-sky" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-sky-500/25 border border-sky-400/60 text-sky-200 text-[11px] font-black cursor-pointer">☁️ Sky Kingdom</button>
              ` : `
                <button id="btn-ww-jump" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-300 text-[11px] font-black cursor-pointer">⬆️ Jump (Shift)</button>
              `}
              <button id="btn-ww-home" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[11px] font-black cursor-pointer">🏠 Den</button>
              <button id="btn-ww-swap" type="button" class="act-btn h-8 px-2.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-[11px] font-extrabold cursor-pointer">🐾 Animals (18)</button>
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

      // --- INITIALIZE THREE.JS RENDERER, SCENE, LIGHTING & FOG ---
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;

      const scene = new THREE.Scene();
      const fog = new THREE.FogExp2('#9ecdf2', 0.0034);
      scene.fog = fog;

      const camera = new THREE.PerspectiveCamera(58, 16 / 9.6, 0.4, 760);

      const hemiLight = new THREE.HemisphereLight('#93c5fd', '#4b5e3c', 0.72);
      scene.add(hemiLight);

      const sunLight = new THREE.DirectionalLight('#fff7e0', 1.35);
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.width = 2048;
      sunLight.shadow.mapSize.height = 2048;
      sunLight.shadow.camera.near = 5;
      sunLight.shadow.camera.far = 240;
      const shSpan = 65;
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

      // Build the Full 7-Biome + Floating Sky Kingdom 3D World!
      const world = GEO.buildWorld(scene);

      // Ambient 3D Weather Particles (Snowflakes, Sakura Petals, Volcanic Embers, Sky Sparkles!)
      const ambCount = 220;
      const ambPos = new Float32Array(ambCount * 3);
      for (let i = 0; i < ambCount; i++) {
        ambPos[i * 3] = (Math.random() - 0.5) * 80;
        ambPos[i * 3 + 1] = 1 + Math.random() * 24;
        ambPos[i * 3 + 2] = (Math.random() - 0.5) * 80;
      }
      const ambGeo = new THREE.BufferGeometry();
      ambGeo.setAttribute('position', new THREE.BufferAttribute(ambPos, 3));
      const ambMat = new THREE.PointsMaterial({ color: '#ffffff', size: 0.22, transparent: true, opacity: 0.55 });
      const ambPoints = new THREE.Points(ambGeo, ambMat);
      scene.add(ambPoints);

      // --- PLAYER 3D RIG & STATE ---
      const startX = GEO.DEN_POS.x - 6;
      const startZ = GEO.DEN_POS.z - 8;
      const playerRig = M3.createAnimalRig(sp.id, {
        bodyCol: (tint && tint.body) || sp.baseCoat,
        bellyCol: (tint && tint.belly) || sp.belly,
        earCol: sp.earCol,
        scale: sp.id === 'bear' ? 1.32 : sp.id === 'lion' ? 1.2 : sp.id === 'hamster' ? 0.92 : 1.08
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

      const player = {
        x: startX,
        y: GEO.getHeight(startX, startZ) + (isBird ? 1.2 : 0),
        z: startZ,
        vy: 0,
        zHeight: isBird ? 1.2 : 0,
        yaw: Math.PI * 0.85,
        speed: 0,
        hp: sp.stats.hp,
        maxHp: sp.stats.hp,
        energy: 100,
        maxEnergy: 100,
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
        inSkyBannerShown: false,
        cds: { m1: 0, m2: 0, m3: 0, m4: 0, m5: 0 }
      };

      let camYaw = player.yaw;
      let camPitch = 0.34;
      let camDist = 14.5;
      let camTarget = new THREE.Vector3(player.x, player.y + 1.8, player.z);
      let dayPhase = 0;
      const timeLabels = ['☀️ Day', '🌇 Sunset', '🌙 Night'];

      let bannerTimer = 4.6;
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

      // --- 3D MEAT PICKUPS (Ground & Floating Sky Islands!) ---
      const meats = [];
      function spawnMeat(x, y, z, healAmt) {
        const mesh = M3.createMeatMesh();
        mesh.position.set(x, y, z);
        scene.add(mesh);
        meats.push({ x, y, z, heal: healAmt, life: 55, mesh });
      }

      // --- BALANCED WILD NPC ANIMALS ACROSS 7 BIOMES + SKY KINGDOM BIRDS + 4 ALPHA BOSSES ---
      const wilds = [];
      const biomePools = {
        meadow:  ['bunny', 'bunny', 'raccoon'],
        jungle:  ['croc', 'viper', 'boar'],
        arctic:  ['icewolf', 'grizzly', 'penguin'],
        desert:  ['scorpion', 'coyote', 'komodo'],
        sakura:  ['sakura_fox', 'sakura_stag'],
        volcano: ['lava_drake', 'ember_lion'],
        swamp:   ['swamp_gator', 'viper']
      };

      function spawnWild(specKey, x, z, isBoss = false, customY = null) {
        const spec = AN.WILD_SPECIES[specKey];
        if (!spec) return;
        const y = customY !== null ? customY : Math.max(GEO.WATER_Y, GEO.getHeight(x, z));
        const rig = M3.createAnimalRig(spec.shape, {
          bodyCol: spec.col,
          bellyCol: spec.belly,
          earCol: spec.col,
          scale: isBoss ? 2.15 : (spec.r / 20),
          boss: isBoss,
          angry: spec.hostile
        });
        rig.root.position.set(x, y, z);
        scene.add(rig.root);

        const bar = M3.createHealthBarSprite(spec.name, isBoss);
        bar.sprite.position.set(0, isBoss ? 4.8 : 2.6, 0);
        bar.sprite.visible = isBoss;
        rig.root.add(bar.sprite);

        const maxHp = Math.round(spec.hp * (isWildDiff ? 1.0 : 0.78));
        wilds.push({
          key: specKey, spec, isBoss, flying: !!spec.flying, rig, bar,
          x, y, z, homeX: x, homeY: y, homeZ: z,
          yaw: Math.random() * Math.PI * 2,
          hp: maxHp, maxHp,
          dmg: Math.round(spec.dmg * (isWildDiff ? 1.0 : 0.72)),
          spd: (spec.spd / 16) * (isWildDiff ? 1.0 : 0.88),
          hitCd: 0, stun: 0, atkAnim: 0,
          wanderA: Math.random() * Math.PI * 2,
          wanderT: 1 + Math.random() * 3,
          alive: true, respawnT: 0
        });
      }

      // 3 Ground Alpha Bosses + 1 Floating Sky Kingdom Sovereign Boss!
      spawnWild('boss_jungle', GEO.LANDMARKS[0].x + 26, GEO.LANDMARKS[0].z + 24, true);
      spawnWild('boss_arctic', GEO.LANDMARKS[1].x + 22, GEO.LANDMARKS[1].z - 18, true);
      spawnWild('boss_desert', GEO.LANDMARKS[2].x + 28, GEO.LANDMARKS[2].z - 22, true);
      spawnWild('boss_sky',    GEO.SKY_ISLANDS[0].x, GEO.SKY_ISLANDS[0].z - 28, true, GEO.SKY_ISLANDS[0].y + 8);

      // 6 Soaring Sky Kingdom Birds patrolling the 7 Floating Sky Islands!
      GEO.SKY_ISLANDS.slice(1).forEach((isl, idx) => {
        spawnWild(idx % 2 === 0 ? 'sky_hawk' : 'sky_owl', isl.x, isl.z, false, isl.y + 4.5);
      });

      // 46 Well-Spaced Ground Wild Animals across all 7 ground biomes (Never crowded!)
      for (let i = 0; i < 46; i++) {
        let wx = 0, wz = 0, ok = false;
        for (let tries = 0; tries < 25; tries++) {
          wx = (Math.random() - 0.5) * (GEO.HALF_W * 2 - 68);
          wz = (Math.random() - 0.5) * (GEO.HALF_D * 2 - 62);
          if (GEO.isInRiver(wx, wz)) continue;
          if (Math.hypot(wx - startX, wz - startZ) < 28) continue;
          let inCity = false;
          for (const c of GEO.CITIES) {
            if (Math.hypot(wx - c.x, wz - c.z) < 30) inCity = true;
          }
          if (!inCity) { ok = true; break; }
        }
        if (!ok) continue;
        const b = GEO.getBiome(wx, wz);
        const pool = biomePools[b] || biomePools.meadow;
        spawnWild(pool[i % pool.length], wx, wz, false);
      }

      // 2 nearby Meadow prey for instant combat & Meat healing test!
      spawnWild('raccoon', startX + 20, startZ + 12, false);
      spawnWild('bunny', startX + 14, startZ + 20, false);

      // --- 3D CITY HUMANS (Citizens & Protective City Guards!) ---
      const humans = [];
      const shirtCols = ['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#ea580c', '#0891b2'];
      GEO.CITIES.forEach((c, ci) => {
        for (let i = 0; i < 5; i++) {
          const isGuard = i >= 3;
          const hx = c.x + (Math.random() - 0.5) * (c.rx * 1.1);
          const hz = c.z + (Math.random() - 0.5) * (c.rz * 1.1);
          const hy = GEO.getHeight(hx, hz);
          const rig = M3.createHumanRig(isGuard, shirtCols[(ci * 3 + i) % shirtCols.length]);
          rig.root.position.set(hx, hy, hz);
          scene.add(rig.root);

          const bar = M3.createHealthBarSprite(isGuard ? '🛡️ City Guard' : '🧑 Citizen', false);
          bar.sprite.position.set(0, 2.9, 0);
          bar.sprite.visible = false;
          rig.root.add(bar.sprite);

          humans.push({
            city: c, isGuard, rig, bar,
            x: hx, y: hy, z: hz, yaw: Math.random() * Math.PI * 2,
            tx: c.x, tz: c.z, waitT: 1 + Math.random() * 2,
            angryTimer: 0, hitCd: 0, atkAnim: 0, stun: 0,
            hp: isGuard ? 90 : 50, maxHp: isGuard ? 90 : 50
          });
        }
      });

      // =====================================================================
      // MULTI-TOUCH JOYSTICK, FLY/DIVE/JUMP/ATTACK PAD & KEYBOARD INPUTS!
      // =====================================================================
      const keys = {};
      const touchState = {
        joyPtrId: null,
        joyX: 0,
        joyY: 0,
        flyUp: false,
        flyDown: false,
        camPtrId: null,
        lastCamX: 0,
        lastCamY: 0,
        visible: true
      };

      const joyWrap = document.getElementById('ww-touch-joy-wrap');
      const joyEl = document.getElementById('ww-touch-joy');
      const joyKnob = document.getElementById('ww-joy-knob');
      const touchActs = document.getElementById('ww-touch-acts');
      const touchToggleBtn = document.getElementById('btn-ww-touch-toggle');

      function updateJoyFromPointer(e) {
        const rect = joyEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const maxR = rect.width * 0.36;
        let dx = e.clientX - cx;
        let dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > maxR) {
          dx = (dx / dist) * maxR;
          dy = (dy / dist) * maxR;
        }
        joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
        touchState.joyX = dx / maxR;
        touchState.joyY = -dy / maxR; // Pushing stick UP = move forward!
      }

      joyEl.addEventListener('pointerdown', e => {
        e.stopPropagation();
        e.preventDefault();
        A.unlock();
        touchState.joyPtrId = e.pointerId;
        joyEl.setPointerCapture?.(e.pointerId);
        updateJoyFromPointer(e);
      });
      joyEl.addEventListener('pointermove', e => {
        if (e.pointerId !== touchState.joyPtrId) return;
        e.stopPropagation();
        updateJoyFromPointer(e);
      });
      const resetJoy = e => {
        if (touchState.joyPtrId !== null && e.pointerId !== undefined && e.pointerId !== touchState.joyPtrId) return;
        touchState.joyPtrId = null;
        touchState.joyX = 0;
        touchState.joyY = 0;
        joyKnob.style.transform = 'translate(0px, 0px)';
      };
      joyEl.addEventListener('pointerup', resetJoy);
      joyEl.addEventListener('pointercancel', resetJoy);

      // Right-Side Multi-Touch Action Buttons
      function wireHoldBtn(id, onSet) {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); A.unlock(); onSet(true); });
        const stop = e => { e.stopPropagation(); onSet(false); };
        el.addEventListener('pointerup', stop);
        el.addEventListener('pointerleave', stop);
        el.addEventListener('pointercancel', stop);
      }
      wireHoldBtn('touch-fly-up', v => { touchState.flyUp = v; });
      wireHoldBtn('touch-fly-down', v => { touchState.flyDown = v; });
      document.getElementById('touch-jump')?.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); A.unlock(); doJump(); });
      document.getElementById('touch-atk')?.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); A.unlock(); triggerMove('m1'); });

      touchToggleBtn?.addEventListener('click', () => {
        A.click();
        touchState.visible = !touchState.visible;
        joyWrap.classList.toggle('hidden', !touchState.visible);
        touchActs.classList.toggle('hidden', !touchState.visible);
        touchToggleBtn.textContent = touchState.visible ? '🕹️ Touch: ON' : '🕹️ Touch: OFF';
      });

      // Multi-Touch Safe 3D Camera Orbit on Canvas
      canvas.addEventListener('pointerdown', e => {
        A.unlock();
        if (e.pointerId === touchState.joyPtrId) return;
        touchState.camPtrId = e.pointerId;
        touchState.lastCamX = e.clientX;
        touchState.lastCamY = e.clientY;
      });
      const onPM = e => {
        if (e.pointerId !== touchState.camPtrId) return;
        const dx = e.clientX - touchState.lastCamX;
        const dy = e.clientY - touchState.lastCamY;
        touchState.lastCamX = e.clientX;
        touchState.lastCamY = e.clientY;
        camYaw -= dx * 0.0075;
        camPitch = Math.max(0.08, Math.min(1.08, camPitch + dy * 0.0055));
      };
      const onPU = e => {
        if (e.pointerId === touchState.camPtrId) touchState.camPtrId = null;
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
        camDist = Math.max(8, Math.min(30, camDist + e.deltaY * 0.01));
      }, { passive: false });

      let atlasOpen = false;
      function doJump() {
        if (isBird) {
          player.vy = 14.5;
          A.whoosh();
        } else if (player.zHeight <= 0.1) {
          player.vy = (sp.id === 'cat' || sp.id === 'redpanda' || sp.id === 'stag') ? 13.8 : 11.4;
          A.hop();
        }
      }

      function gainXp(amt) {
        const mult = sp.id === 'hamster' ? 1.25 : 1.0;
        player.xp += Math.round(amt * mult);
        while (player.xp >= player.nextXp && player.lvl < 5) {
          player.xp -= player.nextXp;
          player.lvl++;
          player.nextXp = Math.round(player.nextXp * 1.55);
          player.maxHp += 15;
          player.hp = Math.min(player.maxHp, player.hp + 30);
          A.levelup();
          const unlocked = playerMoves.find(m => m.unlockLvl === player.lvl);
          spawnRingVfx(player.x, player.y, player.z, '#facc15', 1.2, 7.5, 0.7);
          showBanner(`⭐ LEVEL ${player.lvl}! UNLOCKED ${unlocked ? unlocked.icon + ' ' + unlocked.label.toUpperCase() : 'POWER UP'}!`, 4.0);
          renderMoveButtons();
        }
      }

      function damagePlayer(dmg, attackerName) {
        if (player.invuln > 0 || player.spinTimer > 0) return;
        const dmgMult = player.surgeTimer > 0 ? 0.55 : 1.0;
        const taken = Math.max(4, Math.round(dmg * dmgMult));
        player.hp = Math.max(0, player.hp - taken);
        player.invuln = 0.65;
        A.bonk();
        dmgFlashEl.style.backgroundColor = 'rgba(220, 38, 38, 0.32)';
        setTimeout(() => { if (dmgFlashEl) dmgFlashEl.style.backgroundColor = 'rgba(220, 38, 38, 0)'; }, 180);
        showBanner(`💥 ${attackerName} hit you (-${taken} HP)! Hunt prey for 🍖 Meat to heal!`, 2.6);

        if (player.hp <= 0) {
          A.ko();
          player.hp = player.maxHp;
          player.energy = player.maxEnergy;
          player.x = startX; player.z = startZ;
          player.y = GEO.getHeight(startX, startZ) + (isBird ? 1.2 : 0);
          player.zHeight = isBird ? 1.2 : 0; player.vy = 0;
          humans.forEach(h => { h.angryTimer = 0; });
          showBanner('🏠 Knocked out! Woke up healed at your Home Den!', 3.8);
        }
      }

      function hitWild(w, dmg, knock) {
        if (!w.alive) return;
        w.hp -= dmg;
        w.stun = Math.max(w.stun, 0.25);
        w.bar.sprite.visible = true;
        w.bar.update(w.hp, w.maxHp, w.isBoss ? '#facc15' : '#ef4444');
        const dx = w.x - player.x, dz = w.z - player.z;
        const d = Math.hypot(dx, dz) || 1;
        w.x += (dx / d) * knock;
        w.z += (dz / d) * knock;
        spawnBurstVfx(w.x, w.y + 0.6, w.z, '#facc15', 7);
        A.pop(2);

        if (w.hp <= 0) {
          w.alive = false;
          w.rig.root.visible = false;
          w.respawnT = w.isBoss ? 75 : 28;
          player.kos++;
          A.boom();
          spawnBurstVfx(w.x, w.y + 1, w.z, '#4ade80', 14);
          const dropY = w.flying ? Math.max(GEO.getSkyFloorAt(w.x, w.y, w.z) || w.y, w.y - 1.5) : Math.max(GEO.WATER_Y, GEO.getHeight(w.x, w.z));
          spawnMeat(w.x, dropY, w.z, w.isBoss ? 55 : 35);
          gainXp(w.spec.xp);
          if (w.isBoss) {
            player.bossesDefeated.add(w.key);
            A.crown();
            showBanner(`👑 DEFEATED ${w.spec.name}! Eat the 🍖 Boss Meat for +55 HP!`, 4.4);
          } else {
            showBanner(`🍖 Defeated ${w.spec.name}! Collect the 3D Meat to heal!`, 2.4);
          }
        }
      }

      function hitHuman(h, dmg) {
        h.angryTimer = 14;
        h.stun = 0.35;
        h.hp = Math.max(10, h.hp - dmg);
        h.bar.sprite.visible = true;
        h.bar.update(h.hp, h.maxHp, '#f97316');
        spawnBurstVfx(h.x, h.y + 1, h.z, '#fb923c', 6);
        humans.forEach(other => {
          if (other.city === h.city && other.isGuard) {
            other.angryTimer = 16;
            other.bar.sprite.visible = true;
            other.bar.update(other.hp, other.maxHp, '#ef4444');
          }
        });
        showBanner('🚨 You provoked a City Human! City Guards are chasing you!', 3.0);
      }

      function dist3D(ax, ay, az, bx, by, bz) {
        return Math.hypot(ax - bx, (ay - by) * 0.8, az - bz);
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

        const fx = Math.sin(player.yaw);
        const fz = Math.cos(player.yaw);

        if (mv.kind === 'melee') {
          A.sword();
          spawnRingVfx(player.x + fx * 2.4, player.y, player.z + fz * 2.4, mv.color, 0.8, 3.8, 0.25);
          wilds.forEach(w => {
            if (!w.alive) return;
            if (dist3D(w.x, w.y, w.z, player.x + fx * 2.2, player.y, player.z + fz * 2.2) < 5.0 + (w.isBoss ? 1.8 : 0)) hitWild(w, dmg, 1.8);
          });
          humans.forEach(h => {
            if (dist3D(h.x, h.y, h.z, player.x + fx * 2.2, player.y, player.z + fz * 2.2) < 4.5) hitHuman(h, dmg);
          });
        } else if (mv.kind === 'lunge') {
          A.dash();
          const spd = isBird || sp.id === 'jaguar' ? 34 : 26;
          player.lungeTimer = 0.36;
          player.lungeVx = fx * spd;
          player.lungeVz = fz * spd;
          if (!isBird) player.vy = Math.max(player.vy, 9.2);
          spawnBurstVfx(player.x, player.y, player.z, mv.color, 10);
          wilds.forEach(w => {
            if (!w.alive) return;
            if (dist3D(w.x, w.y, w.z, player.x + fx * 4.5, player.y, player.z + fz * 4.5) < 6.8) hitWild(w, dmg, 3.0);
          });
        } else if (mv.kind === 'nova') {
          A.boom();
          const rad = (mv.rad || 225) / 14;
          spawnRingVfx(player.x, player.y, player.z, mv.color, 1.2, rad, 0.55);
          wilds.forEach(w => {
            if (!w.alive) return;
            if (dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < rad) {
              w.stun = 1.6;
              hitWild(w, dmg, 4.2);
            }
          });
          humans.forEach(h => {
            if (dist3D(h.x, h.y, h.z, player.x, player.y, player.z) < rad * 0.85) hitHuman(h, dmg);
          });
        } else if (mv.kind === 'spin') {
          A.whoosh();
          player.spinTimer = 1.1;
          spawnRingVfx(player.x, player.y + 0.5, player.z, mv.color, 1.0, 6.2, 0.9);
          wilds.forEach(w => {
            if (!w.alive) return;
            if (dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < 6.8) hitWild(w, dmg, 2.5);
          });
        } else if (mv.kind === 'surge') {
          A.star();
          player.surgeTimer = 7.0;
          surgeAura.visible = true;
          spawnRingVfx(player.x, player.y, player.z, mv.color, 1.5, 17, 0.75);
          spawnBurstVfx(player.x, player.y + 1.2, player.z, '#facc15', 18);
          wilds.forEach(w => {
            if (!w.alive) return;
            if (dist3D(w.x, w.y, w.z, player.x, player.y, player.z) < 17) hitWild(w, dmg, 5.5);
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

      // --- 7-BIOME + SKY KINGDOM SATELLITE MAP & LIVE MINI-RADAR ---
      function renderSatelliteMap(ctx, w, h, full) {
        const step = full ? 5 : 4;
        for (let py = 0; py < h; py += step) {
          for (let px = 0; px < w; px += step) {
            const wx = (px / w - 0.5) * GEO.HALF_W * 2;
            const wz = (py / h - 0.5) * GEO.HALF_D * 2;
            if (GEO.isInRiver(wx, wz) || Math.hypot(wx - 144, wz - 168) < 12) {
              ctx.fillStyle = '#0ea5e9';
            } else {
              const b = GEO.getBiome(wx, wz);
              const elev = GEO.getHeight(wx, wz);
              if (b === 'jungle') ctx.fillStyle = elev > 9 ? '#166534' : '#1e7a3d';
              else if (b === 'arctic') ctx.fillStyle = elev > 14 ? '#f1f5f9' : '#cbd5e1';
              else if (b === 'desert') ctx.fillStyle = elev > 6 ? '#c27a38' : '#d99a4e';
              else if (b === 'sakura') ctx.fillStyle = '#e890b4';
              else if (b === 'volcano') ctx.fillStyle = elev > 9 ? '#b91c1c' : '#3f3b45';
              else if (b === 'swamp') ctx.fillStyle = '#2d4f33';
              else ctx.fillStyle = '#4d8b35';
            }
            ctx.fillRect(px, py, step, step);
          }
        }
        const toX = x => ((x + GEO.HALF_W) / (GEO.HALF_W * 2)) * w;
        const toY = z => ((z + GEO.HALF_D) / (GEO.HALF_D * 2)) * h;

        // Floating Sky Kingdom dashed cloud halo on map!
        ctx.save();
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
        ctx.lineWidth = full ? 2.5 : 1.5;
        ctx.setLineDash(full ? [6, 4] : [3, 2]);
        ctx.beginPath();
        ctx.arc(toX(0), toY(-26), full ? 56 : 15, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        GEO.CITIES.forEach(c => {
          const cx = toX(c.x), cy = toY(c.z);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(cx - (full ? 7 : 3), cy - (full ? 5 : 2.5), full ? 14 : 6, full ? 10 : 5);
          if (full) {
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5;
            ctx.strokeRect(cx - 7, cy - 5, 14, 10);
            ctx.fillStyle = '#ffffff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText('🏘️ ' + c.name, cx, cy - 9);
          }
        });

        if (full) {
          ctx.font = '900 12px sans-serif'; ctx.textAlign = 'center';
          ctx.fillStyle = '#bbf7d0'; ctx.fillText('🌴 JUNGLE', w * 0.24, h * 0.14);
          ctx.fillStyle = '#1e293b'; ctx.fillText('❄️ ARCTIC', w * 0.78, h * 0.36);
          ctx.fillStyle = '#831843'; ctx.fillText('🌸 SAKURA', w * 0.14, h * 0.56);
          ctx.fillStyle = '#fed7aa'; ctx.fillText('🌋 VOLCANO', w * 0.86, h * 0.58);
          ctx.fillStyle = '#a7f3d0'; ctx.fillText('🌿 SWAMP', w * 0.14, h * 0.86);
          ctx.fillStyle = '#451a03'; ctx.fillText('🏜️ DESERT', w * 0.50, h * 0.89);
          ctx.fillStyle = '#fef08a'; ctx.fillText('☁️ SKY KINGDOM (ABOVE)', toX(0), toY(-26) - 62);
        }

        wilds.forEach(wk => {
          if (!wk.alive) return;
          const x = toX(wk.x), y = toY(wk.z);
          if (wk.isBoss) {
            ctx.fillStyle = wk.flying ? '#38bdf8' : '#ef4444';
            ctx.beginPath(); ctx.arc(x, y, full ? 6.2 : 3.0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.8; ctx.stroke();
          }
        });

        meats.forEach(m => {
          ctx.fillStyle = '#4ade80';
          ctx.beginPath(); ctx.arc(toX(m.x), toY(m.z), full ? 4 : 2.5, 0, Math.PI * 2); ctx.fill();
        });

        const px = toX(player.x), py = toY(player.z);
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.arc(px, py, full ? 6.5 : 3.6, 0, Math.PI * 2); ctx.fill();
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
          radarCtx.fillStyle = wk.isBoss ? (wk.flying ? '#38bdf8' : '#ef4444') : '#fb923c';
          radarCtx.beginPath(); radarCtx.arc(toX(wk.x), toY(wk.z), wk.isBoss ? 3.0 : 1.4, 0, Math.PI * 2); radarCtx.fill();
        });
        meats.forEach(m => {
          radarCtx.fillStyle = '#4ade80';
          radarCtx.beginPath(); radarCtx.arc(toX(m.x), toY(m.z), 2.4, 0, Math.PI * 2); radarCtx.fill();
        });
        const px = toX(player.x), py = toY(player.z);
        radarCtx.save();
        radarCtx.translate(px, py);
        radarCtx.rotate(Math.atan2(Math.sin(player.yaw), Math.cos(player.yaw)));
        radarCtx.fillStyle = isBird && player.y > 32 ? '#38bdf8' : '#22c55e';
        radarCtx.strokeStyle = '#ffffff';
        radarCtx.lineWidth = 1.5;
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
          if (st) st.textContent = `LV ${player.lvl} · Meat: ${player.meatEaten} · KOs: ${player.kos} · Bosses: ${player.bossesDefeated.size}/4`;
        }
      }

      // Keyboard Events
      const onKD = e => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
        keys[e.code] = true;
        if (e.repeat) return;
        if (e.code === 'KeyM') toggleAtlas();
        else if (!isBird && (e.code === 'ShiftLeft' || e.code === 'ShiftRight')) doJump();
        else if (e.code === 'Space' || e.code === 'Digit1') triggerMove('m1');
        else if (e.code === 'KeyQ' || e.code === 'Digit2') triggerMove('m2');
        else if (e.code === 'KeyE' || e.code === 'Digit3') triggerMove('m3');
        else if (e.code === 'KeyR' || e.code === 'Digit4') triggerMove('m4');
        else if (e.code === 'KeyF' || e.code === 'Digit5') triggerMove('m5');
      };
      const onKU = e => { keys[e.code] = false; };
      window.addEventListener('keydown', onKD);
      window.addEventListener('keyup', onKU);
      addCleanup(() => { window.removeEventListener('keydown', onKD); window.removeEventListener('keyup', onKU); });

      // Bottom Dock & Header Action Buttons
      document.getElementById('btn-ww-map')?.addEventListener('click', () => { A.click(); toggleAtlas(); });
      document.getElementById('ww-radar-box')?.addEventListener('click', () => { A.click(); toggleAtlas(); });
      document.getElementById('btn-atlas-close')?.addEventListener('click', () => { A.click(); toggleAtlas(); });
      document.getElementById('btn-ww-jump')?.addEventListener('pointerdown', e => { e.preventDefault(); doJump(); });
      document.getElementById('btn-cam-l')?.addEventListener('click', () => { camYaw += 0.55; });
      document.getElementById('btn-cam-r')?.addEventListener('click', () => { camYaw -= 0.55; });
      document.getElementById('btn-ww-time')?.addEventListener('click', () => {
        A.click();
        dayPhase = (dayPhase + 1) % 3;
        document.getElementById('btn-ww-time').textContent = timeLabels[dayPhase];
      });
      document.getElementById('btn-ww-sky')?.addEventListener('click', () => {
        if (!isBird) return;
        A.warp();
        const pal = GEO.SKY_ISLANDS[0];
        player.x = pal.x;
        player.z = pal.z + 24;
        player.y = pal.y + 6.5;
        player.zHeight = 6.5;
        player.vy = 0;
        player.yaw = Math.PI;
        camYaw = Math.PI;
        camPitch = 0.22;
        camTarget.set(player.x, player.y + 1.8, player.z);
        showBanner('☁️ WELCOME TO THE FLOATING SKY KINGDOM! Soar around the Grand Sky Palace!', 4.2);
      });
      document.getElementById('btn-ww-home')?.addEventListener('click', () => {
        A.warp();
        player.x = startX; player.z = startZ;
        player.y = GEO.getHeight(startX, startZ) + (isBird ? 1.2 : 0);
        player.zHeight = isBird ? 1.2 : 0; player.vy = 0;
        camTarget.set(player.x, player.y + 1.8, player.z);
        showBanner('🏠 Fast-traveled back to your Home Den!', 2.2);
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
      const elXpBar = document.getElementById('hud-xp-bar');
      const elStats = document.getElementById('hud-stats');

      const biomeNames = {
        meadow: '🌿 MEADOW', jungle: '🌴 JUNGLE', arctic: '❄️ ARCTIC', desert: '🏜️ DESERT',
        sakura: '🌸 SAKURA', volcano: '🌋 VOLCANO', swamp: '🌿 SWAMP', sky: '☁️ SKY KINGDOM'
      };

      function resolveWorldCollisions(ent, radius, skipGroundCols = false) {
        ent.x = Math.max(-GEO.HALF_W + 18, Math.min(GEO.HALF_W - 18, ent.x));
        ent.z = Math.max(-GEO.HALF_D + 18, Math.min(GEO.HALF_D - 18, ent.z));
        if (skipGroundCols) return;
        for (let i = 0; i < world.colliders.length; i++) {
          const c = world.colliders[i];
          const dx = ent.x - c.x, dz = ent.z - c.z;
          const minD = c.r + radius;
          const d2 = dx * dx + dz * dz;
          if (d2 < minD * minD && d2 > 0.0001) {
            const d = Math.sqrt(d2);
            ent.x = c.x + (dx / d) * minD;
            ent.z = c.z + (dz / d) * minD;
          }
        }
      }

      // =====================================================================
      // MAIN 60FPS REAL-TIME 3D GAME LOOP (Flight + Sky Kingdom + Multi-Touch)
      // =====================================================================
      let rafId = null;
      let lastTs = performance.now();
      let hudTick = 0;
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
        if (player.surgeTimer > 0) {
          player.surgeTimer -= dt;
          surgeAura.rotation.z = t * 4;
          if (player.surgeTimer <= 0) surgeAura.visible = false;
        }
        let cdChanged = false;
        for (const k of Object.keys(player.cds)) {
          if (player.cds[k] > 0) {
            player.cds[k] = Math.max(0, player.cds[k] - dt);
            cdChanged = true;
          }
        }
        const enRegen = sp.id === 'toucan' ? 12.5 : 9.5;
        player.energy = Math.min(player.maxEnergy, player.energy + dt * enRegen);

        if (bannerTimer > 0) {
          bannerTimer -= dt;
          if (bannerTimer <= 0) bannerEl.style.opacity = '0';
        }

        // Combined Keyboard + Analog Touch Joystick Movement!
        let inFwd = touchState.joyY;
        let inRight = touchState.joyX;
        if (keys['KeyW'] || keys['ArrowUp']) inFwd += 1;
        if (keys['KeyS'] || keys['ArrowDown']) inFwd -= 1;
        if (keys['KeyD'] || keys['ArrowRight']) inRight += 1;
        if (keys['KeyA'] || keys['ArrowLeft']) inRight -= 1;

        const inputMag = Math.min(1, Math.hypot(inFwd, inRight));
        const inWater = GEO.isInRiver(player.x, player.z) && player.y < GEO.WATER_Y + 0.8;
        const waterMult = inWater ? ((sp.id === 'otter' || sp.id === 'croc' || isBird) ? 1.25 : 0.68) : 1.0;
        const airBoost = (isBird && player.zHeight > 1.5) ? 1.48 : 1.0;
        const baseMoveSpd = 15.5 * sp.stats.speed * airBoost * (player.surgeTimer > 0 ? 1.28 : 1.0) * waterMult;

        let yawRate = 0;
        if (player.lungeTimer > 0) {
          player.lungeTimer -= dt;
          player.x += player.lungeVx * dt;
          player.z += player.lungeVz * dt;
          player.speed = 28;
        } else if (inputMag > 0.08) {
          const normFwd = inFwd / Math.hypot(inFwd, inRight);
          const normRight = inRight / Math.hypot(inFwd, inRight);
          const cfX = Math.sin(camYaw), cfZ = Math.cos(camYaw);
          const crX = -Math.cos(camYaw), crZ = Math.sin(camYaw);
          const spdNow = baseMoveSpd * inputMag;
          const vx = (cfX * normFwd + crX * normRight) * spdNow;
          const vz = (cfZ * normFwd + crZ * normRight) * spdNow;
          player.x += vx * dt;
          player.z += vz * dt;
          player.speed = spdNow;
          const targetYaw = Math.atan2(vx, vz);
          let diff = targetYaw - player.yaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          yawRate = diff;
          player.yaw += diff * Math.min(1, dt * 11);
        } else {
          player.speed = 0;
        }

        // Ground & Sky Kingdom Floor Detection
        const terrainY = Math.max(GEO.WATER_Y + (isBird ? 0.45 : -0.15), GEO.getHeight(player.x, player.z));
        const skyFloor = isBird ? GEO.getSkyFloorAt(player.x, player.y, player.z) : null;
        const floorY = skyFloor !== null ? Math.max(terrainY, skyFloor) : terrainY;

        // Skip ground tree/house collisions while flying high over them!
        const flyingHigh = isBird && player.y > terrainY + 7.5;
        resolveWorldCollisions(player, 1.05, flyingHigh);

        // TRUE 3D BIRD FLIGHT vs GROUND JUMP PHYSICS!
        let flyPitch = 0;
        let climbing = false;
        if (isBird) {
          const wantUp = !!(keys['ShiftLeft'] || keys['ShiftRight'] || keys['KeyV'] || touchState.flyUp);
          const wantDown = !!(keys['ControlLeft'] || keys['ControlRight'] || keys['KeyX'] || touchState.flyDown);

          // Check Thermal Wind Updraft Boost!
          let inUpdraft = false;
          for (let i = 0; i < GEO.UPDRAFTS.length; i++) {
            const u = GEO.UPDRAFTS[i];
            if (Math.hypot(player.x - u.x, player.z - u.z) < u.r && player.y < u.topY) {
              inUpdraft = true; break;
            }
          }

          if (inUpdraft) {
            player.vy = Math.max(player.vy, 28);
            climbing = true;
            flyPitch = -0.38;
          } else if (wantUp) {
            player.vy = 20.5;
            climbing = true;
            flyPitch = -0.32;
          } else if (wantDown) {
            player.vy = -21.0;
            flyPitch = 0.38;
          } else if (player.y > floorY + 0.4) {
            // Smooth majestic bird glide (very gentle descent, easy cruising!)
            const targetVy = player.speed > 2 ? -0.45 : -0.15;
            player.vy += (targetVy - player.vy) * Math.min(1, dt * 6);
            flyPitch = 0.04;
          } else {
            player.vy = 0;
          }

          player.y = Math.min(92, player.y + player.vy * dt);
          if (player.y <= floorY) {
            player.y = floorY;
            if (player.vy < 0) player.vy = 0;
          }
          player.zHeight = Math.max(0, player.y - floorY);

          if (GEO.isInSkyKingdom(player.x, player.y, player.z) && !player.inSkyBannerShown) {
            player.inSkyBannerShown = true;
            A.crown();
            showBanner('☁️ ENTERED THE FLOATING SKY KINGDOM! Explore the Grand Sky Palace!', 4.2);
          } else if (!GEO.isInSkyKingdom(player.x, player.y, player.z)) {
            player.inSkyBannerShown = false;
          }
        } else {
          if (player.zHeight > 0 || player.vy > 0) {
            player.zHeight += player.vy * dt;
            player.vy -= 28.0 * dt;
            if (player.zHeight <= 0) { player.zHeight = 0; player.vy = 0; }
          }
          player.y = terrainY + player.zHeight;
        }

        // Position & Animate 3D Player Rig (with banking in turns for birds!)
        const flyBank = isBird && player.zHeight > 0.6 ? Math.max(-0.55, Math.min(0.55, -yawRate * 0.7)) : 0;
        playerRig.root.position.set(player.x, player.y, player.z);
        playerRig.root.rotation.y = player.spinTimer > 0 ? player.yaw + t * 22 : player.yaw;
        M3.animateRig(playerRig, dt, player.speed, player.zHeight, player.atkAnim, t, flyPitch, flyBank, climbing);

        // Wild Berry Bushes (Energy)
        for (let i = 0; i < world.berries.length; i++) {
          const b = world.berries[i];
          if (b.cooldown > 0) {
            b.cooldown -= dt;
            if (b.cooldown <= 0) b.berryMeshes.forEach(m => { m.visible = true; });
          } else if (dist3D(player.x, player.y, player.z, b.x, b.y, b.z) < 2.6) {
            b.cooldown = 24;
            b.berryMeshes.forEach(m => { m.visible = false; });
            player.energy = Math.min(player.maxEnergy, player.energy + 28);
            A.coin();
            spawnBurstVfx(b.x, b.y + 0.6, b.z, '#38bdf8', 7);
          }
        }

        // Spinning 3D Meat Pickups (Heals Health Bar!)
        for (let i = meats.length - 1; i >= 0; i--) {
          const m = meats[i];
          m.life -= dt;
          m.mesh.rotation.y = t * 2.2;
          m.mesh.position.y = m.y + Math.sin(t * 4 + i) * 0.14;
          if (dist3D(player.x, player.y, player.z, m.x, m.y, m.z) < 3.0) {
            const heal = Math.round(m.heal * (sp.id === 'otter' ? 1.3 : 1.0));
            player.hp = Math.min(player.maxHp, player.hp + heal);
            player.meatEaten++;
            A.perfect();
            spawnBurstVfx(m.x, m.y + 0.8, m.z, '#4ade80', 12);
            showBanner(`🍖 Ate Fresh 3D Meat! +${heal} Health Restored!`, 2.2);
            scene.remove(m.mesh);
            meats.splice(i, 1);
            continue;
          }
          if (m.life <= 0) {
            scene.remove(m.mesh);
            meats.splice(i, 1);
          }
        }

        // Wild NPC Animals, Sky Kingdom Birds & 4 Alpha Bosses
        for (let i = 0; i < wilds.length; i++) {
          const w = wilds[i];
          if (!w.alive) {
            w.respawnT -= dt;
            if (w.respawnT <= 0) {
              w.alive = true; w.hp = w.maxHp;
              w.x = w.homeX; w.y = w.homeY; w.z = w.homeZ;
              w.rig.root.visible = true;
              w.bar.sprite.visible = w.isBoss;
              w.bar.update(w.hp, w.maxHp, w.isBoss ? '#facc15' : '#ef4444');
            }
            continue;
          }

          if (w.hitCd > 0) w.hitCd -= dt;
          if (w.atkAnim > 0) w.atkAnim -= dt;
          if (w.stun > 0) { w.stun -= dt; continue; }

          const dx = player.x - w.x, dy = player.y - w.y, dz = player.z - w.z;
          const dist = Math.hypot(dx, dy, dz);
          const aggroRange = w.isBoss ? 36 : 24;
          let spdNow = 0;

          if (w.spec.hostile && dist < aggroRange && dist > 2.0 && (w.flying || Math.abs(dy) < 8)) {
            const mx = (dx / dist) * w.spd * dt;
            const mz = (dz / dist) * w.spd * dt;
            w.x += mx; w.z += mz;
            if (w.flying) w.y += (dy / dist) * w.spd * 0.75 * dt;
            w.yaw = Math.atan2(mx, mz);
            spdNow = w.spd;
          } else if (!w.spec.hostile && dist < 14 && (w.flying || Math.abs(dy) < 6)) {
            const mx = -(dx / (dist || 1)) * w.spd * 1.15 * dt;
            const mz = -(dz / (dist || 1)) * w.spd * 1.15 * dt;
            w.x += mx; w.z += mz;
            w.yaw = Math.atan2(mx, mz);
            spdNow = w.spd;
          } else {
            w.wanderT -= dt;
            if (w.wanderT <= 0) {
              w.wanderT = 2 + Math.random() * 3.5;
              const hd = Math.hypot(w.homeX - w.x, w.homeZ - w.z);
              w.wanderA = hd > 22 ? Math.atan2(w.homeX - w.x, w.homeZ - w.z) : Math.random() * Math.PI * 2;
            }
            const factor = w.flying ? 0.65 : 0.35;
            const mx = Math.sin(w.wanderA) * w.spd * factor * dt;
            const mz = Math.cos(w.wanderA) * w.spd * factor * dt;
            w.x += mx; w.z += mz;
            if (w.flying) w.y += (w.homeY + Math.sin(t * 2 + i) * 2.2 - w.y) * Math.min(1, dt * 2.5);
            w.yaw = w.wanderA;
            spdNow = w.spd * factor;
          }

          if (w.spec.hostile && dist < (w.isBoss ? 3.8 : 2.5) && w.hitCd <= 0) {
            w.hitCd = w.isBoss ? 1.05 : 1.25;
            w.atkAnim = 0.35;
            damagePlayer(w.dmg, w.spec.name);
          }

          if (!w.flying) {
            resolveWorldCollisions(w, w.isBoss ? 1.8 : 0.9);
            w.y = Math.max(GEO.WATER_Y, GEO.getHeight(w.x, w.z));
          }
          w.rig.root.position.set(w.x, w.y, w.z);
          w.rig.root.rotation.y = w.yaw;
          M3.animateRig(w.rig, dt, spdNow, w.flying ? 5 : 0, w.atkAnim, t);
        }

        // 3D City Citizens & Guards
        for (let i = 0; i < humans.length; i++) {
          const h = humans[i];
          if (h.hitCd > 0) h.hitCd -= dt;
          if (h.atkAnim > 0) h.atkAnim -= dt;
          if (h.stun > 0) { h.stun -= dt; continue; }
          if (h.angryTimer > 0) {
            h.angryTimer -= dt;
            if (h.angryTimer <= 0) h.bar.sprite.visible = false;
          }

          const dx = player.x - h.x, dz = player.z - h.z;
          const dist = Math.hypot(dx, dz);
          const lowEnough = Math.abs(player.y - h.y) < 5;
          const inTown = Math.hypot(player.x - h.city.x, player.z - h.city.z) < 26 && lowEnough;

          if (h.isGuard && inTown && dist < 13 && h.angryTimer <= 0) {
            h.angryTimer = 6;
            h.bar.sprite.visible = true;
            h.bar.update(h.hp, h.maxHp, '#ef4444');
          }

          let spdNow = 0;
          if (h.angryTimer > 0 && dist < 28 && dist > 1.8 && lowEnough) {
            const chaseSpd = h.isGuard ? 10.8 : 8.2;
            h.x += (dx / dist) * chaseSpd * dt;
            h.z += (dz / dist) * chaseSpd * dt;
            h.yaw = Math.atan2(dx, dz);
            spdNow = chaseSpd;
          } else {
            const tdx = h.tx - h.x, tdz = h.tz - h.z;
            const td = Math.hypot(tdx, tdz);
            if (td < 1.2) {
              h.waitT -= dt;
              if (h.waitT <= 0) {
                h.waitT = 1.5 + Math.random() * 2.5;
                h.tx = h.city.x + (Math.random() - 0.5) * (h.city.rx * 1.15);
                h.tz = h.city.z + (Math.random() - 0.5) * (h.city.rz * 1.15);
              }
            } else {
              const walkSpd = 3.8;
              h.x += (tdx / td) * walkSpd * dt;
              h.z += (tdz / td) * walkSpd * dt;
              h.yaw = Math.atan2(tdx, tdz);
              spdNow = walkSpd;
            }
          }

          if (h.angryTimer > 0 && dist < 2.4 && lowEnough && h.hitCd <= 0) {
            h.hitCd = 1.15; h.atkAnim = 0.4;
            damagePlayer(h.isGuard ? 15 : 9, h.isGuard ? 'City Guard' : 'Angry Human');
          }

          resolveWorldCollisions(h, 0.7);
          h.y = GEO.getHeight(h.x, h.z);
          h.rig.root.position.set(h.x, h.y, h.z);
          h.rig.root.rotation.y = h.yaw;
          M3.animateRig(h.rig, dt, spdNow, 0, h.atkAnim, t);
        }

        // Update 3D VFX
        for (let i = vfxList.length - 1; i >= 0; i--) {
          const v = vfxList[i];
          v.t += dt;
          const p = v.t / v.dur;
          if (p >= 1) {
            scene.remove(v.mesh);
            v.mesh.geometry?.dispose?.();
            v.mesh.material?.dispose?.();
            vfxList.splice(i, 1);
            continue;
          }
          if (v.kind === 'ring') {
            v.mesh.scale.setScalar(v.startR + (v.endR - v.startR) * p);
            v.mesh.material.opacity = (1 - p) * 0.9;
          } else if (v.kind === 'spark') {
            v.mesh.position.x += v.vx * dt;
            v.mesh.position.y += v.vy * dt;
            v.mesh.position.z += v.vz * dt;
            v.vy -= 14 * dt;
            v.mesh.material.opacity = 1 - p;
          }
        }

        // Smooth Third-Person 3D Camera (Clears Ground & Soars Gracefully With Birds!)
        const desiredTarget = new THREE.Vector3(player.x, player.y + 1.8, player.z);
        camTarget.lerp(desiredTarget, Math.min(1, dt * 10));
        const horizDist = Math.cos(camPitch) * camDist;
        const camX = camTarget.x - Math.sin(camYaw) * horizDist;
        const camZ = camTarget.z - Math.cos(camYaw) * horizDist;
        const camTerrainY = GEO.getHeight(camX, camZ) + 1.2;
        const camY = Math.max(camTerrainY, camTarget.y + Math.sin(camPitch) * camDist);
        camera.position.set(camX, camY, camZ);
        camera.lookAt(camTarget);

        // Biome & Sky Kingdom Atmosphere + Weather Particles
        const curBiome = GEO.isInSkyKingdom(player.x, player.y, player.z) ? 'sky' : GEO.getBiome(player.x, player.z);
        world.updateEnvironment(t, dt, dayPhase, curBiome, player, sunLight, hemiLight, fog);

        ambPoints.position.set(player.x, player.y, player.z);
        ambMat.color.set(
          curBiome === 'sky' ? '#fef08a'
          : curBiome === 'sakura' ? '#fbcfe8'
          : curBiome === 'volcano' ? '#fb923c'
          : curBiome === 'arctic' ? '#ffffff'
          : curBiome === 'desert' ? '#fde68a'
          : '#86efac'
        );
        const ap = ambGeo.attributes.position;
        for (let i = 0; i < ambCount; i++) {
          let py = ap.getY(i) + (curBiome === 'volcano' ? 2.4 : -(curBiome === 'arctic' ? 3.5 : 1.1)) * dt;
          if (py < 0) py = 24;
          if (py > 24) py = 0;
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
          elXpBar.style.width = (player.lvl >= 5 ? 100 : Math.min(100, (player.xp / player.nextXp) * 100)) + '%';
          elStats.innerHTML = `<span>XP ${player.lvl >= 5 ? 'MAX' : `${player.xp}/${player.nextXp}`}</span><span class="text-rose-300">🍖 ${player.meatEaten}</span><span>KOs ${player.kos}</span><span class="text-amber-300">👑 ${player.bossesDefeated.size}/4</span>${isBird ? `<span class="text-sky-300">🪽 ${Math.round(player.y)}m</span>` : ''}`;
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
