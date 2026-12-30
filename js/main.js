// Hamster Havoc — Main Game Shell, Animated Title Screen, Squad Lobby, Shop Modal & Match State Machine
window.HH = window.HH || {};

(() => {
  const D = window.HH.DATA;
  const G = window.HH.GFX;
  const A = window.HH.Audio;

  let activeCleanups = [];
  function registerCleanup(fn) {
    if (typeof fn === 'function') activeCleanups.push(fn);
  }
  function runCleanups() {
    while (activeCleanups.length) {
      try { activeCleanups.pop()(); } catch (_) {}
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Persistent Squad Template & Match State
  const state = {
    screen: 'title',       // 'title' | 'lobby' | 'board' | 'cutscene' | 'handoff' | 'play' | 'bot_sim' | 'round_result' | 'cup_shop' | 'podium'
    mode: 'party',         // 'party' (Island Board + Mini-Games) | 'cup' (Quick Arcade Cup) | 'freeplay' (Single Mini-Game)
    difficulty: 'normal',  // 'chill' | 'normal' | 'insane'
    playerCount: 4,
    totalRounds: 4,
    freeplayGameId: 'laserfloor',
    round: 1,
    playlist: [],          // array of game IDs for current match
    turnIdx: 0,            // player index inside current mini-game turn loop
    activeItem: null,      // mini-game item chosen during handoff
    roundResults: [],      // [{ idx, score, baseScore, doubled, detail }]
    board: {
      crownTile: null,
      turnIdx: 0
    },
    players: D.DEFAULT_ROSTER.map((r, i) => ({
      id: i,
      name: r.name,
      classIdx: r.classIdx,
      ctrlIdx: i < 2 ? 0 : (i % 2 === 0 ? 2 : 1), // P1 & P2 Human, P3–P8 mix of Pro/Chill NPCs
      furIdx: r.furIdx,
      gearIdx: r.gearIdx,
      // Per-match stats (reset on match launch)
      crowns: 0,
      points: 0,
      coins: 25,
      tile: 0,
      items: [],
      wins: 0,
      fails: 0,
      totalScore: 0
    }))
  };

  const rootEl = document.getElementById('app-stage');
  const hudEl = document.getElementById('hud-strip');
  const badgeEl = document.getElementById('header-status');
  const modalHost = document.getElementById('modal-host');
  const toastHost = document.getElementById('toast-host');

  // Persistent High Scores & Trophy Room Storage
  const SAVE_KEY = 'hamster_havoc_dx_v1';
  let saveData = { bestScores: {}, trophies: [] };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        saveData.bestScores = parsed.bestScores || {};
        saveData.trophies = Array.isArray(parsed.trophies) ? parsed.trophies : [];
      }
    }
  } catch (_) {}

  function persistSave() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(saveData)); } catch (_) {}
  }

  function showToast(title, sub, accent = '#facc15') {
    if (!toastHost) return;
    const div = document.createElement('div');
    div.className = 'px-4 py-2.5 rounded-xl bg-[#131826]/95 border-2 shadow-2xl text-white max-w-xs transition-all';
    div.style.borderColor = accent;
    div.innerHTML = `<div class="text-xs font-black" style="color:${accent}">${escapeHtml(title)}</div><div class="text-[11px] font-bold text-slate-200">${escapeHtml(sub)}</div>`;
    toastHost.appendChild(div);
    setTimeout(() => { div.style.opacity = '0'; div.style.transform = 'translateY(8px)'; }, 2900);
    setTimeout(() => { div.remove(); }, 3400);
  }

  function unlockTrophy(id) {
    if (saveData.trophies.includes(id)) return;
    const tr = D.TROPHIES.find(t => t.id === id);
    if (!tr) return;
    saveData.trophies.push(id);
    persistSave();
    syncHeaderButtons();
    A.trophy();
    showToast(`🏆 TROPHY UNLOCKED: ${tr.icon} ${tr.name}`, tr.desc, '#facc15');
  }

  function recordHighScore(gameId, score) {
    const prev = saveData.bestScores[gameId] || 0;
    if (score > prev) {
      saveData.bestScores[gameId] = score;
      persistSave();
      return true;
    }
    return false;
  }

  function openTrophyModal() {
    if (!modalHost) return;
    modalHost.classList.remove('hidden');
    modalHost.innerHTML = `
      <div class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto">
        <div class="w-full max-w-2xl rounded-2xl bg-[var(--card)] border-2 border-[#facc15] p-4 sm:p-5 shadow-2xl space-y-4 my-auto max-h-[88vh] overflow-y-auto">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-[11px] font-black uppercase tracking-wider text-amber-400">HALL OF FAME &amp; MEDALS</div>
              <h3 class="text-xl font-black">🏆 Trophy Room (${saveData.trophies.length}/${D.TROPHIES.length})</h3>
            </div>
            <button id="btn-close-tr" type="button" class="act-btn h-8 px-3.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-xs font-black cursor-pointer">✕ Close</button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${D.TROPHIES.map(tr => {
              const got = saveData.trophies.includes(tr.id);
              return `
                <div class="p-2.5 rounded-xl border flex items-center gap-2.5 ${got ? 'bg-amber-500/10 border-amber-400/50' : 'bg-[var(--muted)]/50 border-[var(--border)] opacity-60'}">
                  <span class="text-2xl shrink-0">${got ? tr.icon : '🔒'}</span>
                  <div class="min-w-0">
                    <div class="text-xs font-black truncate ${got ? 'text-amber-300' : 'text-[var(--foreground)]'}">${tr.name}</div>
                    <div class="text-[11px] font-semibold text-[var(--muted-foreground)] leading-snug">${tr.desc}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="space-y-2 pt-2 border-t border-[var(--border)]">
            <div class="text-xs font-black uppercase tracking-wider text-[var(--muted-foreground)]">40-Game All-Time High Scores</div>
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-1.5">
              ${D.GAMES.map(gm => `
                <div class="p-2 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-center">
                  <div class="text-[10px] font-extrabold truncate" title="${gm.name}">${gm.name}</div>
                  <div class="text-xs font-mono font-black text-amber-400 mt-0.5">${saveData.bestScores[gm.id] || 0} pts</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
    document.getElementById('btn-close-tr')?.addEventListener('click', () => { A.click(); closeModal(); });
  }

  // Top Chrome Buttons
  function syncHeaderButtons() {
    const trBtn = document.getElementById('btn-trophies');
    const fsBtn = document.getElementById('btn-fullscreen');
    const mBtn = document.getElementById('btn-music');
    const sBtn = document.getElementById('btn-sfx');
    const tBtn = document.getElementById('btn-theme');
    if (trBtn) trBtn.textContent = `🏆 ${saveData.trophies.length}/${D.TROPHIES.length}`;
    if (fsBtn) fsBtn.textContent = document.fullscreenElement ? '🗗 Exit Full' : '⛶ Fullscreen';
    if (mBtn) {
      const on = A.isMusicOn();
      mBtn.textContent = on ? '🎵 Music: ON' : '🔇 Music: OFF';
      mBtn.style.opacity = on ? '1' : '0.68';
    }
    if (sBtn) {
      const on = A.isSfxOn();
      sBtn.textContent = on ? '🔊 SFX' : '🔈 Mute';
      sBtn.style.opacity = on ? '1' : '0.68';
    }
    if (tBtn) {
      const isLight = document.documentElement.classList.contains('light');
      tBtn.textContent = isLight ? '🌙 Dark' : '☀️ Light';
    }
  }

  function wireGlobalChrome() {
    document.getElementById('btn-trophies')?.addEventListener('click', () => {
      A.unlock(); A.click(); openTrophyModal();
    });
    document.getElementById('btn-fullscreen')?.addEventListener('click', () => {
      A.unlock(); A.click();
      const target = document.getElementById('mg-shell') || document.documentElement;
      if (!document.fullscreenElement) target.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });
    document.addEventListener('fullscreenchange', syncHeaderButtons);
    document.getElementById('btn-music')?.addEventListener('click', () => {
      A.unlock(); A.toggleMusic(); syncHeaderButtons();
    });
    document.getElementById('btn-sfx')?.addEventListener('click', () => {
      A.unlock(); A.toggleSfx(); syncHeaderButtons();
    });
    document.getElementById('btn-theme')?.addEventListener('click', () => {
      A.unlock(); A.click();
      document.documentElement.classList.toggle('light');
      syncHeaderButtons();
    });
    document.getElementById('btn-home')?.addEventListener('click', () => {
      A.unlock(); A.click();
      closeModal();
      goScreen('title');
    });
    window.addEventListener('pointerdown', () => A.unlock(), { once: false, passive: true });
    syncHeaderButtons();
  }

  function closeModal() {
    if (modalHost) {
      modalHost.innerHTML = '';
      modalHost.classList.add('hidden');
    }
  }

  // Live 2–8P Scoreboard HUD Strip
  function renderHud(highlightIdx = -1) {
    if (!hudEl) return;
    if (state.screen === 'title' || state.screen === 'lobby' || state.screen === 'wildworld') {
      hudEl.classList.add('hidden');
      hudEl.innerHTML = '';
      if (badgeEl) badgeEl.textContent = state.screen === 'wildworld' ? '🌍 5× 3D WILD WORLD · 90 ANIMALS' : '90 ANIMALS · 5× WORLD · 40 GAMES';
      return;
    }

    hudEl.classList.remove('hidden');
    const activeCount = state.playerCount;
    const modeLabel = state.mode === 'party'
      ? `ISLAND PARTY · R${state.round}/${state.totalRounds}`
      : state.mode === 'cup'
      ? `ARCADE CUP · G${state.round}/${state.totalRounds}`
      : `FREE PLAY`;
    if (badgeEl) badgeEl.textContent = modeLabel;

    const colsClass = activeCount <= 2 ? 'grid-cols-2' : activeCount === 3 ? 'grid-cols-3' : activeCount === 4 ? 'grid-cols-2 sm:grid-cols-4' : activeCount === 5 ? 'grid-cols-2 sm:grid-cols-5' : 'grid-cols-2 sm:grid-cols-4';
    hudEl.innerHTML = `
      <div class="grid ${colsClass} gap-2">
        ${state.players.slice(0, activeCount).map((p, i) => {
          const sc = D.SLOT_COLORS[i];
          const cls = D.CLASSES[p.classIdx];
          const ctrl = D.CONTROLLERS[p.ctrlIdx];
          const isActive = i === highlightIdx;
          const itemsStr = p.items.map(id => D.SHOP_ITEMS[id]?.icon || '').join('');
          return `
            <div class="rounded-xl px-2.5 py-2 bg-[var(--card)] border transition-all flex items-center gap-2 min-w-0"
              style="border-color:${isActive ? sc.hex : 'var(--border)'}; box-shadow:${isActive ? `0 0 0 2px ${sc.soft}` : 'none'}">
              <canvas data-hud-av="${i}" class="w-9 h-9 rounded-lg shrink-0"></canvas>
              <div class="min-w-0 flex-1 leading-tight">
                <div class="flex items-center gap-1 min-w-0">
                  <span class="font-extrabold text-xs truncate" style="color:${sc.hex}">${escapeHtml(p.name)}</span>
                  ${ctrl.isBot ? `<span class="text-[9px] font-black px-1 py-0.5 rounded bg-[var(--muted)] text-[var(--muted-foreground)] shrink-0">NPC</span>` : ''}
                </div>
                <div class="flex items-center gap-2 mt-0.5 text-[11px] font-extrabold font-mono">
                  ${state.mode === 'party'
                    ? `<span class="text-amber-400">👑${p.crowns}</span>`
                    : `<span class="text-amber-400">★${p.points}</span>`}
                  <span class="text-emerald-400">🪙${p.coins}</span>
                  ${itemsStr ? `<span class="truncate text-[11px]" title="Equipped Items">${itemsStr}</span>` : `<span class="text-[10px] text-[var(--muted-foreground)] font-sans truncate">${cls.short}</span>`}
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    hudEl.querySelectorAll('[data-hud-av]').forEach(cv => {
      const idx = Number(cv.getAttribute('data-hud-av'));
      G.drawAvatarCanvas(cv, state.players[idx], idx);
    });
  }

  function currentGame() {
    const id = state.playlist[(state.round - 1) % state.playlist.length] || D.GAMES[0].id;
    return D.GAME_BY_ID[id] || D.GAMES[0];
  }

  function resetMatchState() {
    state.round = 1;
    state.turnIdx = 0;
    state.activeItem = null;
    state.roundResults = [];
    state.board.crownTile = window.HH.BOARD.pickNewCrownTile(-1);
    state.board.turnIdx = 0;

    // Build shuffled playlist of mini-games (put the 10 Simultaneous 2–8P All-Move-At-Once Games FIRST!)
    if (state.mode === 'freeplay') {
      state.playlist = [state.freeplayGameId];
      state.totalRounds = 1;
    } else {
      const simulIds = D.GAMES.filter(g => g.simultaneous).map(g => g.id);
      const otherIds = D.GAMES.filter(g => !g.simultaneous).map(g => g.id);
      for (const arr of [simulIds, otherIds]) {
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
      }
      state.playlist = [...simulIds, ...otherIds];
    }

    const startItemsPool = ['turbo_dice', 'shield', 'magnet', 'double'];
    state.players.forEach((p, i) => {
      p.crowns = 0;
      p.points = 0;
      p.coins = state.mode === 'party' ? 25 : 30;
      p.tile = 0;
      p.wins = 0;
      p.fails = 0;
      p.totalScore = 0;
      p.items = [];
      // Arcade NPC class perk: Starts with 2 free Tactical Items!
      if (D.CLASSES[p.classIdx].id === 'npc') {
        p.items.push(state.mode === 'party' ? 'turbo_dice' : 'magnet');
        p.items.push('shield');
      } else if (state.mode === 'party' && i < state.playerCount) {
        // Give everyone 1 starter item only if Arcade NPC; regular hamsters earn via board/shop
        void startItemsPool;
      }
    });
  }

  function goScreen(screenName) {
    runCleanups();
    closeModal();
    state.screen = screenName;

    switch (screenName) {
      case 'title':        renderTitleScreen(); break;
      case 'lobby':        renderLobbyScreen(); break;
      case 'board':        renderBoardScreen(); break;
      case 'cutscene':     renderCutsceneScreen(); break;
      case 'handoff':      renderHandoffScreen(); break;
      case 'play':         renderPlayScreen(); break;
      case 'bot_sim':      renderBotSimScreen(); break;
      case 'round_result': renderRoundResultScreen(); break;
      case 'cup_shop':     renderCupShopScreen(); break;
      case 'podium':       renderPodiumScreen(); break;
      case 'wildworld':    renderWildWorldScreen(); break;
    }
  }

  function renderWildWorldScreen() {
    renderHud(-1);
    if (badgeEl) badgeEl.textContent = '🌍 3D WILD WORLD';
    window.HH.WILDWORLD.mount({
      container: rootEl,
      registerCleanup,
      onExitToTitle: () => goScreen('title')
    });
  }

  // =========================================================================
  // 1. ANIMATED TITLE SCREEN (Full 900x520 Arcade Attract Canvas)
  // =========================================================================
  function renderTitleScreen() {
    A.setMusicMode('lobby');
    renderHud(-1);

    rootEl.innerHTML = `
      <div class="space-y-4">
        <div class="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0b1020] shadow-2xl">
          <canvas id="title-cv" width="900" height="440" class="w-full h-auto block"></canvas>
          <div class="absolute inset-0 pointer-events-none flex flex-col justify-between p-2.5 sm:p-6">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-black/55 border border-white/15 text-[#facc15] text-[9px] sm:text-[11px] font-black tracking-wider uppercase backdrop-blur-sm">
                90 ANIMALS · 5× MEGA 3D WORLD + 40 MINI-GAMES
              </span>
              <span class="hidden sm:inline-flex px-3 py-1 rounded-full bg-black/55 border border-white/15 text-cyan-300 text-[11px] font-black tracking-wider uppercase backdrop-blur-sm">
                🏙️ 10× CITY · 🦁 ZOO &amp; PET STORE · 💎 CRYSTAL CANYON · 🎯 TRANQ HUNTERS · 🌿 STEALTH BUSHES
              </span>
            </div>
            <div class="text-center my-auto pb-5 sm:pb-10">
              <div class="hidden sm:inline-block px-3 py-0.5 rounded-md bg-[#22c55e] text-[#052e16] text-[11px] font-black tracking-widest uppercase mb-1.5 shadow">
                90 PLAYABLE 3D ANIMALS · 5× MEGA MAP · 10× PAWVILLE METROPOLIS · 40 MINI-GAMES
              </div>
              <h1 class="text-2xl sm:text-6xl font-black tracking-tight text-white drop-shadow-[0_4px_0_rgba(0,0,0,0.8)]">
                HAMSTER <span class="text-[#facc15]">HAVOC 3D</span>
              </h1>
              <p class="hidden sm:block mt-1.5 text-sm font-bold text-slate-200 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] max-w-2xl mx-auto">
                Survive a 5× Bigger 3D Wild World as 90 animals with Prey vs Predator hunting, a 10× City (14 shops, Zoo &amp; Pet Store), Tranquilizer Hunters, Stealth Bushes &amp; Crystal Canyon — or battle in 40 2–8P Mini-Games!
              </p>
            </div>
            <div></div>
          </div>
        </div>

        <!-- FEATURED MODE: REAL-WORLD 3D WILD WORLD SURVIVAL -->
        <button id="go-wildworld" type="button" class="act-btn w-full text-left p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#15803d] via-[#0f766e] to-[#4c1d95] text-white border-2 border-[#4ade80]/70 shadow-xl cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-2xl">🌍</span>
              <span class="text-lg sm:text-xl font-black tracking-tight">5× MEGA 3D SURVIVAL · 🏙️ 10× CITY + 🦁 ZOO &amp; PET STORE + 💎 CRYSTAL CANYON</span>
              <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-[#facc15] text-[#18181b]">★ 90 ANIMALS · 450 MOVES · 🎯 HUNTERS · 🌿 BUSHES</span>
            </div>
            <p class="text-xs sm:text-sm text-white/95 font-semibold leading-snug max-w-3xl">
              Play as <strong>90 articulated 3D animals</strong> across a <strong>5× bigger 5400m×4000m world</strong> with <strong>10 ground biomes + Sky Kingdom + Coral Ocean</strong>! Hunt in a live <strong>Prey vs Predator</strong> ecosystem, raid the <strong>10× bigger Pawville Metropolis</strong> (14 shops, <strong>Grand Zoo</strong> &amp; <strong>Pet Store</strong>), fight <strong>stronger killable Humans</strong>, dodge <strong>City Tranquilizer Hunters</strong>, and hide (or get ambushed!) inside <strong>360+ Stealth Bushes</strong>!
            </p>
          </div>
          <span class="shrink-0 h-10 px-5 rounded-xl bg-[#facc15] text-[#18181b] text-xs sm:text-sm font-black inline-flex items-center justify-center shadow">
            🐾 PLAY 90-ANIMAL 3D →
          </span>
        </button>

        <!-- MINI-GAME PARTY MODES -->
        <div class="space-y-2">
          <div class="flex items-center justify-between px-1">
            <span class="text-[11px] font-black uppercase tracking-widest text-[var(--muted-foreground)]">🎮 MINI-GAME PARTY MODE (2–8 PLAYERS · 40 UPGRADED ARENAS)</span>
            <span class="text-[11px] font-bold text-cyan-300">★ 10 NEW Simultaneous 2–8P Live Games · 🔥 Chaos Events + Enriched Cutscenes!</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button id="go-party" type="button" class="act-btn group text-left p-4 rounded-2xl bg-[#f05228] text-white border-2 border-[#fb923c]/60 shadow-lg cursor-pointer">
              <div class="flex items-center justify-between">
                <span class="text-2xl">🏝️</span>
                <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-black/25">2–8 PLAYERS</span>
              </div>
              <div class="mt-2 text-lg font-black tracking-tight">ISLAND PARTY</div>
              <p class="mt-0.5 text-xs text-white/90 font-semibold leading-snug">
                20-tile Volcano Board with Warp Cannons, Duel tiles, Black Market traps, Crown hunts &amp; 40 upgraded mini-games!
              </p>
            </button>

            <button id="go-cup" type="button" class="act-btn group text-left p-4 rounded-2xl bg-[var(--card)] hover:border-[#0fa39f] border-2 border-[var(--border)] shadow-md cursor-pointer">
              <div class="flex items-center justify-between">
                <span class="text-2xl">🏆</span>
                <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-[#0fa39f]/20 text-[#2dd4bf]">3–40 GAMES</span>
              </div>
              <div class="mt-2 text-lg font-black tracking-tight text-[var(--foreground)]">QUICK ARCADE CUP</div>
              <p class="mt-0.5 text-xs text-[var(--muted-foreground)] font-semibold leading-snug">
                Blast through 3–40 mini-games back-to-back including 10 simultaneous 2–8P battles, Chaos Events &amp; Fever Mode!
              </p>
            </button>

            <button id="go-freeplay" type="button" class="act-btn group text-left p-4 rounded-2xl bg-[var(--card)] hover:border-[#e8a80c] border-2 border-[var(--border)] shadow-md cursor-pointer">
              <div class="flex items-center justify-between">
                <span class="text-2xl">🎮</span>
                <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-[#0ea5e9]/20 text-[#38bdf8]">40 ARENAS · 2–8P LIVE</span>
              </div>
              <div class="mt-2 text-lg font-black tracking-tight text-[var(--foreground)]">FREE PLAY ARENA</div>
              <p class="mt-0.5 text-xs text-[var(--muted-foreground)] font-semibold leading-snug">
                Pick any of the 40 arenas — including 10 brand-new Simultaneous 2–8P Live Battles: Laser Grid, Bomb Tag, Crown Hill, Dodgeball &amp; more!
              </p>
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('go-wildworld').addEventListener('click', () => {
      A.unlock(); A.click(); goScreen('wildworld');
    });
    document.getElementById('go-party').addEventListener('click', () => {
      A.unlock(); A.click(); state.mode = 'party'; state.totalRounds = 4; goScreen('lobby');
    });
    document.getElementById('go-cup').addEventListener('click', () => {
      A.unlock(); A.click(); state.mode = 'cup'; state.totalRounds = 5; goScreen('lobby');
    });
    document.getElementById('go-freeplay').addEventListener('click', () => {
      A.unlock(); A.click(); state.mode = 'freeplay'; state.totalRounds = 1; goScreen('lobby');
    });

    // Live animated attract backdrop on title canvas
    const cv = document.getElementById('title-cv');
    const ctx = cv.getContext('2d');
    const W = 900, H = 440;
    const stars = Array.from({ length: 48 }, (_, i) => ({
      x: (i * 97) % W, y: (i * 53) % 240, r: 1 + (i % 3) * 0.6, sp: 14 + (i % 5) * 6
    }));
    let rafId = null;

    function drawTitle(now) {
      const t = now / 1000;
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#0f172a');
      sky.addColorStop(0.55, '#1e1b4b');
      sky.addColorStop(1, '#31102f');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Scrolling synth stars
      stars.forEach(s => {
        const sx = ((s.x - t * s.sp) % W + W) % W;
        ctx.fillStyle = `rgba(255,255,255,${0.35 + Math.sin(t * 3 + s.x) * 0.25})`;
        ctx.beginPath(); ctx.arc(sx, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      });

      // Glowing Volcano Silhouette in Distance
      ctx.fillStyle = '#1f1535';
      ctx.beginPath(); ctx.moveTo(0, 360); ctx.lineTo(190, 210); ctx.lineTo(350, 340); ctx.lineTo(540, 175); ctx.lineTo(680, 175); ctx.lineTo(900, 355); ctx.lineTo(900, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      // Lava glow at peak
      const glow = ctx.createRadialGradient(610, 175, 10, 610, 175, 130);
      glow.addColorStop(0, 'rgba(249,115,22,0.55)'); glow.addColorStop(1, 'rgba(249,115,22,0)');
      ctx.fillStyle = glow; ctx.fillRect(460, 45, 300, 220);

      // Hovering UFO + Beam on left
      const ux = 140 + Math.sin(t * 1.4) * 45, uy = 95 + Math.cos(t * 2.1) * 10;
      ctx.fillStyle = 'rgba(56,189,248,0.14)';
      ctx.beginPath(); ctx.moveTo(ux - 26, uy + 10); ctx.lineTo(ux - 65, 350); ctx.lineTo(ux + 65, 350); ctx.lineTo(ux + 26, uy + 10); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(ux, uy - 6, 18, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.ellipse(ux, uy + 4, 42, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#facc15';
      for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.arc(ux + i * 14, uy + 5, 3.2, 0, Math.PI * 2); ctx.fill(); }

      // Neon Arcade Floor Grid
      ctx.fillStyle = '#111827'; ctx.fillRect(0, 342, W, 98);
      ctx.strokeStyle = 'rgba(240,82,40,0.45)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 342); ctx.lineTo(W, 342); ctx.stroke();
      ctx.strokeStyle = 'rgba(56,189,248,0.18)'; ctx.lineWidth = 1.2;
      const offset = (t * 70) % 60;
      for (let x = -60; x < W + 120; x += 60) {
        ctx.beginPath(); ctx.moveTo(x - offset, 342); ctx.lineTo(x - offset - 90, H); ctx.stroke();
      }

      // Parade of all 8 Squad Hamsters & NPC dashing across the foreground!
      state.players.forEach((p, i) => {
        const px = 68 + i * 109 + Math.sin(t * 1.9 + i * 1.1) * 10;
        const hop = Math.abs(Math.sin(t * 4.5 + i * 0.85)) * 14;
        G.drawFighter(ctx, px, 386 - hop, p, i, {
          scale: 0.96,
          facing: i < 4 ? 1 : -1,
          runCycle: t * 14 + i * 2,
          expression: 'excited',
          inBall: i === 0,
          onSkateboard: i === 2,
          shield: i === 1 || i === 6,
          crown: i === 0,
          nameplate: true
        });
      });

      rafId = requestAnimationFrame(drawTitle);
    }
    rafId = requestAnimationFrame(drawTitle);
    registerCleanup(() => cancelAnimationFrame(rafId));
  }

  // =========================================================================
  // 2. SQUAD SELECT LOBBY (2–8P, 8 Hamster Classes + Arcade NPC, Difficulty)
  // =========================================================================
  function renderLobbyScreen() {
    A.setMusicMode('lobby');
    renderHud(-1);

    const modeTabs = [
      { id: 'party', label: '🏝️ Island Party' },
      { id: 'cup', label: '🏆 Arcade Cup' },
      { id: 'freeplay', label: '🎮 Free Play' }
    ];
    const diffs = [
      { id: 'chill', label: 'Chill' },
      { id: 'normal', label: 'Normal' },
      { id: 'insane', label: '🔥 Insane' }
    ];

    rootEl.innerHTML = `
      <div class="space-y-3.5">
        <!-- Match Settings Bar -->
        <div class="p-3 sm:p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-wrap items-center justify-between gap-2.5">
          <div class="flex flex-wrap items-center gap-1.5">
            ${modeTabs.map(m => `
              <button type="button" data-mode="${m.id}" class="act-btn h-9 px-3 rounded-xl text-xs font-extrabold cursor-pointer border ${state.mode === m.id ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent' : 'bg-[var(--muted)] text-[var(--foreground)] border-[var(--border)]'}">
                ${m.label}
              </button>
            `).join('')}
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <div class="flex items-center gap-1 bg-[var(--muted)] p-1 rounded-xl border border-[var(--border)] flex-wrap">
              <span class="text-[11px] font-bold text-[var(--muted-foreground)] px-1.5">Players:</span>
              ${[2, 3, 4, 5, 6, 7, 8].map(n => `
                <button type="button" data-pcount="${n}" class="h-7 w-8 rounded-lg text-xs font-black cursor-pointer ${state.playerCount === n ? 'bg-[var(--primary)] text-[var(--primary-foreground)]' : 'text-[var(--foreground)] hover:bg-[var(--card)]'}">
                  ${n}P
                </button>
              `).join('')}
            </div>

            <div class="flex items-center gap-1 bg-[var(--muted)] p-1 rounded-xl border border-[var(--border)]">
              <span class="text-[11px] font-bold text-[var(--muted-foreground)] px-1.5">Mode:</span>
              ${diffs.map(df => `
                <button type="button" data-diff="${df.id}" class="h-7 px-2 rounded-lg text-[11px] font-black cursor-pointer ${state.difficulty === df.id ? (df.id === 'insane' ? 'bg-[#e11d48] text-white' : 'bg-[#3b82f6] text-white') : 'text-[var(--foreground)] hover:bg-[var(--card)]'}">
                  ${df.label}
                </button>
              `).join('')}
            </div>

            ${state.mode !== 'freeplay' ? `
              <div class="flex items-center gap-1 bg-[var(--muted)] p-1 rounded-xl border border-[var(--border)]">
                <span class="text-[11px] font-bold text-[var(--muted-foreground)] px-1.5">${state.mode === 'party' ? 'Turns:' : 'Games:'}</span>
                ${(state.mode === 'party' ? [3, 4, 5, 6] : [3, 5, 10, 40]).map(r => `
                  <button type="button" data-rounds="${r}" class="h-7 w-8 rounded-lg text-xs font-black cursor-pointer ${state.totalRounds === r ? 'bg-[#0fa39f] text-white' : 'text-[var(--foreground)] hover:bg-[var(--card)]'}">
                    ${r}
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        ${state.mode === 'freeplay' ? `
          <div class="p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            <div class="flex flex-wrap items-center justify-between gap-1 mb-2">
              <div class="text-xs font-black uppercase tracking-wider text-[var(--muted-foreground)]">Pick Any of the 40 Upgraded Mini-Game Arenas</div>
              <span class="text-[11px] font-bold text-cyan-300">⚡ 10 NEW Simultaneous 2–8P Live Battles · 🔥 Chaos Events + Fever Mode in ALL 40!</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2">
              ${[...D.GAMES.filter(g => g.simultaneous), ...D.GAMES.filter(g => !g.simultaneous)].map(g => {
                const best = saveData.bestScores[g.id] || 0;
                const isSimul = !!g.simultaneous;
                const isGiant = ['tanks', 'zombies', 'derby', 'dogfight', 'mechbrawl', 'cyberdrift'].includes(g.id);
                const isV30 = ['hoverboard', 'wrestling', 'glider', 'paintball', 'treasuresub'].includes(g.id);
                const isNewest = ['surf', 'brawler', 'sub', 'snowboard', 'spaceball'].includes(g.id);
                const isBrandNew = ['ninjadojo', 'mechbrawl', 'lavafloor', 'bomber', 'cyberdrift', 'dragonclimb'].includes(g.id);
                const isRevamped = ['wheel', 'ufo'].includes(g.id);
                return `
                  <button type="button" data-fpgame="${g.id}" class="act-btn text-left p-2.5 rounded-xl border-2 cursor-pointer transition-all ${state.freeplayGameId === g.id ? 'bg-[#f05228]/15 border-[#f05228]' : isSimul ? 'bg-cyan-500/12 border-cyan-400/65' : isV30 ? 'bg-amber-500/10 border-amber-400/45' : isNewest ? 'bg-emerald-500/10 border-emerald-400/35' : 'bg-[var(--muted)] border-[var(--border)]'}">
                    <div class="flex items-center justify-between gap-1">
                      <span class="text-[11px] font-black text-[var(--foreground)] leading-tight">${g.name}</span>
                    </div>
                    <div class="text-[10px] font-semibold ${isSimul ? 'text-[#38bdf8]' : isV30 ? 'text-[#facc15]' : isNewest ? 'text-[#4ade80]' : isBrandNew ? 'text-[#fb923c]' : isGiant ? 'text-[#7dd3fc]' : 'text-[var(--muted-foreground)]'} mt-0.5 leading-tight">${g.tagline}</div>
                    <div class="mt-1.5 text-[10px] font-mono font-black ${best > 0 ? 'text-amber-400' : isSimul ? 'text-[#38bdf8]' : isV30 ? 'text-[#facc15]' : isNewest ? 'text-[#4ade80]' : isBrandNew ? 'text-[#fb923c]' : isRevamped ? 'text-[#f97316]' : isGiant ? 'text-[#7dd3fc]' : 'text-[#93c5fd]'}">
                      ${best > 0 ? `BEST: ${best}` : isSimul ? '⚡ 2–8P LIVE NEW' : isV30 ? '★ v30 FEVER+' : isNewest ? '🔥 FEVER+' : isBrandNew ? (isGiant ? '★ GIANT' : '★ MEGA') : isRevamped ? '🔥 REVAMPED' : isGiant ? '★ GIANT' : '🔥 FEVER+'}
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Fighter Customization Grid (Scales cleanly up to 8 Players!) -->
        <div id="lobby-fighters" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          ${state.players.slice(0, state.playerCount).map((p, i) => renderFighterCardHtml(p, i)).join('')}
        </div>

        <!-- Launch Footer -->
        <div class="p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <button id="btn-rand-squad" type="button" class="act-btn h-10 px-4 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-xs font-extrabold cursor-pointer">
              🎲 Randomize Gear
            </button>
            <span class="hidden sm:inline text-xs font-semibold text-[var(--muted-foreground)]">
              Tip: Click ⛶ Fullscreen inside any arena for maximum theater mode!
            </span>
          </div>
          <button id="btn-start-match" type="button" class="act-btn h-11 px-7 rounded-xl bg-[#f05228] text-white text-sm sm:text-base font-black tracking-wide shadow-lg cursor-pointer">
            ${state.mode === 'party' ? '🏝️ LAUNCH ISLAND PARTY →' : state.mode === 'cup' ? '🏆 START ARCADE CUP →' : '🎮 PLAY MINI-GAME →'}
          </button>
        </div>
      </div>
    `;

    // Wire mode / count / diff / rounds / freeplay game pickers
    rootEl.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
      A.click();
      state.mode = b.getAttribute('data-mode');
      if (state.mode === 'party' && (state.totalRounds === 1 || state.totalRounds > 6)) state.totalRounds = 4;
      if (state.mode === 'cup' && state.totalRounds === 1) state.totalRounds = 5;
      renderLobbyScreen();
    }));
    rootEl.querySelectorAll('[data-pcount]').forEach(b => b.addEventListener('click', () => {
      A.click(); state.playerCount = Number(b.getAttribute('data-pcount')); renderLobbyScreen();
    }));
    rootEl.querySelectorAll('[data-diff]').forEach(b => b.addEventListener('click', () => {
      A.click(); state.difficulty = b.getAttribute('data-diff'); renderLobbyScreen();
    }));
    rootEl.querySelectorAll('[data-rounds]').forEach(b => b.addEventListener('click', () => {
      A.click(); state.totalRounds = Number(b.getAttribute('data-rounds')); renderLobbyScreen();
    }));
    rootEl.querySelectorAll('[data-fpgame]').forEach(b => b.addEventListener('click', () => {
      A.click(); state.freeplayGameId = b.getAttribute('data-fpgame'); renderLobbyScreen();
    }));

    // Wire per-player customization controls
    for (let i = 0; i < state.playerCount; i++) {
      wireFighterCard(i);
    }

    document.getElementById('btn-rand-squad').addEventListener('click', () => {
      A.squeak();
      for (let i = 0; i < state.playerCount; i++) {
        state.players[i].classIdx = Math.floor(Math.random() * D.CLASSES.length);
        state.players[i].furIdx = Math.floor(Math.random() * D.FUR_COATS.length);
        state.players[i].gearIdx = Math.floor(Math.random() * D.GEAR.length);
      }
      renderLobbyScreen();
    });

    document.getElementById('btn-start-match').addEventListener('click', () => {
      A.unlock();
      A.finish();
      if (state.playerCount >= 5) unlockTrophy('squad_five');
      if (state.playerCount === 8) unlockTrophy('squad_eight');
      resetMatchState();
      if (state.mode === 'party') {
        goScreen('board');
      } else {
        goScreen('cutscene');
      }
    });
  }

  function renderFighterCardHtml(p, i) {
    const sc = D.SLOT_COLORS[i];
    const cls = D.CLASSES[p.classIdx];
    const ctrl = D.CONTROLLERS[p.ctrlIdx];
    const gear = D.GEAR[p.gearIdx];
    return `
      <div class="p-3 rounded-2xl bg-[var(--card)] border-2 space-y-2.5" style="border-color:${sc.border}">
        <div class="flex items-center gap-2.5">
          <canvas id="lob-av-${i}" class="w-16 h-16 rounded-xl shrink-0 border border-[var(--border)]"></canvas>
          <div class="flex-1 min-w-0 space-y-1.5">
            <div class="flex items-center gap-1.5">
              <span class="px-1.5 py-0.5 rounded text-[10px] font-black text-white shrink-0" style="background:${sc.hex}">P${i + 1}</span>
              <input id="lob-name-${i}" type="text" maxlength="12" value="${escapeHtml(p.name)}" aria-label="Player ${i + 1} name"
                class="w-full h-7 px-2 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-xs font-extrabold text-[var(--foreground)] focus:outline-none focus:border-[var(--primary)]" />
            </div>
            <div class="flex gap-1">
              ${D.CONTROLLERS.map((c, ci) => `
                <button type="button" data-ctrl="${i}:${ci}" class="flex-1 h-6 rounded-md text-[10px] font-black cursor-pointer border ${p.ctrlIdx === ci ? 'bg-[var(--foreground)] text-[var(--background)] border-transparent' : 'bg-[var(--muted)] text-[var(--muted-foreground)] border-[var(--border)]'}">
                  ${c.label}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Class Picker -->
        <div class="space-y-1">
          <div class="flex items-center justify-between gap-1">
            <button type="button" data-cls-dir="${i}:-1" class="h-7 w-7 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-xs font-black cursor-pointer">‹</button>
            <div class="text-center flex-1 min-w-0">
              <div class="text-xs font-black truncate" style="color:${sc.hex}">${cls.label}</div>
              <div class="text-[10px] font-semibold text-[var(--muted-foreground)] truncate">${cls.perk}</div>
            </div>
            <button type="button" data-cls-dir="${i}:1" class="h-7 w-7 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-xs font-black cursor-pointer">›</button>
          </div>
        </div>

        <!-- Fur Swatches + Gear Cycle -->
        <div class="flex items-center justify-between gap-2 pt-1 border-t border-[var(--border)]">
          <div class="flex items-center gap-1 flex-wrap">
            ${D.FUR_COATS.map((f, fi) => `
              <button type="button" data-fur="${i}:${fi}" title="${f.name}"
                class="w-4 h-4 rounded-full cursor-pointer border ${p.furIdx === fi ? 'ring-2 ring-white scale-110' : 'border-black/30'}"
                style="background:${f.body}"></button>
            `).join('')}
          </div>
          <button type="button" data-gear-next="${i}" class="h-7 px-2 rounded-lg bg-[var(--muted)] border border-[var(--border)] text-[10px] font-extrabold cursor-pointer shrink-0">
            🎩 ${gear.name} ›
          </button>
        </div>
      </div>
    `;
  }

  function wireFighterCard(i) {
    const p = state.players[i];
    G.drawAvatarCanvas(document.getElementById(`lob-av-${i}`), p, i);

    const nameIn = document.getElementById(`lob-name-${i}`);
    nameIn?.addEventListener('input', () => {
      p.name = nameIn.value.trim() || `Player ${i + 1}`;
    });

    rootEl.querySelectorAll(`[data-ctrl^="${i}:"]`).forEach(b => b.addEventListener('click', () => {
      A.click();
      p.ctrlIdx = Number(b.getAttribute('data-ctrl').split(':')[1]);
      renderLobbyScreen();
    }));

    rootEl.querySelectorAll(`[data-cls-dir^="${i}:"]`).forEach(b => b.addEventListener('click', () => {
      A.squeak();
      const dir = Number(b.getAttribute('data-cls-dir').split(':')[1]);
      p.classIdx = (p.classIdx + dir + D.CLASSES.length) % D.CLASSES.length;
      renderLobbyScreen();
    }));

    rootEl.querySelectorAll(`[data-fur^="${i}:"]`).forEach(b => b.addEventListener('click', () => {
      A.click();
      p.furIdx = Number(b.getAttribute('data-fur').split(':')[1]);
      renderLobbyScreen();
    }));

    rootEl.querySelector(`[data-gear-next="${i}"]`)?.addEventListener('click', () => {
      A.click();
      p.gearIdx = (p.gearIdx + 1) % D.GEAR.length;
      renderLobbyScreen();
    });
  }

  // =========================================================================
  // 3. ISLAND PARTY BOARD SCREEN + INLINE BLACK MARKET SHOP MODAL
  // =========================================================================
  function renderBoardScreen() {
    renderHud(state.board.turnIdx || 0);
    window.HH.BOARD.mount({
      container: rootEl,
      state,
      registerCleanup,
      onUpdateHud: () => renderHud(state.board.turnIdx || 0),
      onCrownClaimed: () => unlockTrophy('first_crown'),
      onOpenShop: (playerIdx, onDone) => openShopModal(playerIdx, onDone),
      onRoundComplete: () => {
        goScreen('cutscene');
      }
    });
  }

  function openShopModal(playerIdx, onDone) {
    const p = state.players[playerIdx];
    const sc = D.SLOT_COLORS[playerIdx];
    const items = Object.values(D.SHOP_ITEMS);

    function drawModal() {
      modalHost.classList.remove('hidden');
      modalHost.innerHTML = `
        <div class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto">
          <div class="w-full max-w-xl rounded-2xl bg-[var(--card)] border-2 p-4 sm:p-5 shadow-2xl space-y-3 my-auto" style="border-color:${sc.hex}">
            <div class="flex items-center justify-between gap-2">
              <div>
                <div class="text-[11px] font-black uppercase tracking-wider text-[#2dd4bf]">BLACK MARKET GEAR STALL</div>
                <h3 class="text-lg font-black" style="color:${sc.hex}">${escapeHtml(p.name)}'s Shop</h3>
              </div>
              <div class="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 font-black font-mono text-sm">
                🪙 ${p.coins} Coins
              </div>
            </div>

            <div class="text-xs font-semibold text-[var(--muted-foreground)]">
              Carry up to 3 tactical items (${p.items.length}/3 slots used).
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${items.map(it => {
                const canAfford = p.coins >= it.cost && p.items.length < 3;
                return `
                  <button type="button" data-buy-modal="${it.id}" ${canAfford ? '' : 'disabled'}
                    class="act-btn text-left p-2.5 rounded-xl border transition-all ${canAfford ? 'bg-[var(--muted)] border-[var(--border)] hover:border-[#facc15] cursor-pointer' : 'bg-[var(--muted)]/40 border-[var(--border)] opacity-45 cursor-not-allowed'}">
                    <div class="flex items-center justify-between gap-1">
                      <span class="text-xs sm:text-sm font-black">${it.icon} ${it.name}</span>
                      <span class="text-xs font-mono font-black text-amber-400">${it.cost}c</span>
                    </div>
                    <div class="mt-0.5 text-[11px] font-semibold text-[var(--muted-foreground)] leading-snug">${it.short}</div>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="flex items-center justify-between pt-2 border-t border-[var(--border)]">
              <div class="text-xs font-bold text-[var(--muted-foreground)]">
                Bag: ${p.items.length ? p.items.map(id => D.SHOP_ITEMS[id].icon + ' ' + D.SHOP_ITEMS[id].name).join(' · ') : 'Empty'}
              </div>
              <button id="btn-shop-done" type="button" class="act-btn h-9 px-5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-black cursor-pointer">
                Done Shopping →
              </button>
            </div>
          </div>
        </div>
      `;

      modalHost.querySelectorAll('[data-buy-modal]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-buy-modal');
          const it = D.SHOP_ITEMS[id];
          if (!it || p.coins < it.cost || p.items.length >= 3) return;
          p.coins -= it.cost;
          p.items.push(id);
          A.buy();
          unlockTrophy('shopaholic');
          renderHud(playerIdx);
          drawModal();
        });
      });

      document.getElementById('btn-shop-done').addEventListener('click', () => {
        A.click();
        closeModal();
        renderHud(playerIdx);
        onDone();
      });
    }

    drawModal();
  }

  // =========================================================================
  // 4. 3-ACT STORY CUTSCENE SCREEN
  // =========================================================================
  function renderCutsceneScreen() {
    const game = currentGame();
    state.turnIdx = 0;
    state.roundResults = [];
    renderHud(-1);

    window.HH.CUTSCENE.mount({
      container: rootEl,
      state,
      game,
      registerCleanup,
      onFinish: () => {
        advanceToCurrentPlayerTurn();
      }
    });
  }

  function advanceToCurrentPlayerTurn() {
    const game = currentGame();
    if (game && game.simultaneous) {
      if (state.roundResults.length >= state.playerCount) {
        goScreen('round_result');
        return;
      }
      state.turnIdx = 0;
      state.activeItem = null;
      goScreen('handoff');
      return;
    }
    if (state.turnIdx >= state.playerCount) {
      goScreen('round_result');
      return;
    }
    const p = state.players[state.turnIdx];
    const ctrl = D.CONTROLLERS[p.ctrlIdx];
    state.activeItem = null;
    if (ctrl.isBot) {
      goScreen('bot_sim');
    } else {
      goScreen('handoff');
    }
  }

  // =========================================================================
  // 5. HUMAN TURN HANDOFF + SIMULTANEOUS 2–8P READY SCREEN
  // =========================================================================
  function renderHandoffScreen() {
    const game = currentGame();
    if (game && game.simultaneous) {
      renderHud(-1);
      const activePlayers = state.players.slice(0, state.playerCount);
      let hIdx = 0;
      const keyGuides = ['WASD + Space / E', 'Arrows + Enter / RShift', 'IJKL + U / O', 'TFGH + R / Y', 'Auto-Steer + Key 5 / Tap', 'Auto-Steer + Key 6 / Tap', 'Auto-Steer + Key 7 / Tap', 'Auto-Steer + Key 8 / Tap'];
      rootEl.innerHTML = `
        <div class="rounded-2xl bg-[var(--card)] border-2 border-[#38bdf8] p-5 sm:p-6 shadow-xl space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="space-y-1">
              <span class="inline-block px-2.5 py-0.5 rounded-md bg-[#38bdf8] text-[#082f49] text-xs font-black">
                ⚡ SIMULTANEOUS ${state.playerCount}-PLAYER LIVE BATTLE!
              </span>
              <h2 class="text-2xl sm:text-3xl font-black tracking-tight">ALL ${state.playerCount} PLAYERS PLAY AT ONCE!</h2>
              <p class="text-xs sm:text-sm font-semibold text-[var(--muted-foreground)]">
                <strong class="text-[var(--foreground)]">${game.name}:</strong> ${game.shortRule}
              </p>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            ${activePlayers.map((pl, idx) => {
              const sc = D.SLOT_COLORS[idx];
              const isBot = D.CONTROLLERS[pl.ctrlIdx].isBot;
              const guide = isBot ? `🤖 ${D.CONTROLLERS[pl.ctrlIdx].label} (Live AI)` : `🎮 ${keyGuides[hIdx++] || 'Touch Buttons'}`;
              return `
                <div class="p-2.5 rounded-xl bg-[var(--muted)] border-2 space-y-1" style="border-color:${sc.hex}">
                  <div class="flex items-center justify-between gap-1">
                    <span class="text-xs font-black text-white px-1.5 py-0.5 rounded" style="background:${sc.hex}">P${idx + 1}</span>
                    <span class="text-xs font-black text-[var(--foreground)] truncate">${escapeHtml(pl.name)}</span>
                  </div>
                  <div class="text-[10px] font-mono font-bold text-[#7dd3fc]">${guide}</div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="flex justify-center pt-1">
            <button id="btn-launch-run" type="button" class="act-btn h-12 px-8 rounded-2xl bg-gradient-to-r from-[#0ea5e9] to-[#22c55e] text-white text-base font-black shadow-lg cursor-pointer flex items-center gap-2.5">
              <span>⚡ START ${state.playerCount}-PLAYER LIVE MATCH!</span>
              <span class="kbd-chip hidden sm:inline-flex" style="background:transparent;border-color:currentColor;color:inherit;opacity:0.85">Space</span>
            </button>
          </div>
        </div>
      `;
      const launch = () => { A.unlock(); A.click(); goScreen('play'); };
      document.getElementById('btn-launch-run').addEventListener('click', launch);
      const onKey = e => { if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) { e.preventDefault(); launch(); } };
      window.addEventListener('keydown', onKey);
      registerCleanup(() => window.removeEventListener('keydown', onKey));
      return;
    }

    const p = state.players[state.turnIdx];
    const sc = D.SLOT_COLORS[state.turnIdx];
    const cls = D.CLASSES[p.classIdx];
    renderHud(state.turnIdx);

    const bestSoFar = state.roundResults.length
      ? Math.max(...state.roundResults.map(r => r.score))
      : 0;

    // Filter owned mini-game items
    const miniItems = p.items
      .map((id, slotIdx) => ({ id, slotIdx, item: D.SHOP_ITEMS[id] }))
      .filter(x => x.item && x.item.scope === 'mini');

    rootEl.innerHTML = `
      <div class="rounded-2xl bg-[var(--card)] border-2 p-5 sm:p-6 shadow-xl space-y-5" style="border-color:${sc.hex}">
        <div class="flex flex-col sm:flex-row items-center gap-4">
          <canvas id="ho-av" class="w-24 h-24 rounded-2xl shrink-0 border-2" style="border-color:${sc.hex}"></canvas>
          <div class="flex-1 text-center sm:text-left space-y-1">
            <div class="inline-flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-md text-xs font-black text-white" style="background:${sc.hex}">
                PLAYER ${state.turnIdx + 1} UP NEXT
              </span>
              <span class="text-xs font-bold text-[var(--muted-foreground)]">${cls.label} · ${cls.perk}</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-black tracking-tight">${escapeHtml(p.name)}'s Turn!</h2>
            <p class="text-xs sm:text-sm font-semibold text-[var(--muted-foreground)]">
              <strong class="text-[var(--foreground)]">${game.name}:</strong> ${game.shortRule}
            </p>
          </div>
          ${bestSoFar > 0 ? `
            <div class="px-4 py-2.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-center shrink-0">
              <div class="text-[10px] font-black uppercase text-amber-400">Score to Beat</div>
              <div class="text-2xl font-black font-mono text-amber-300">${bestSoFar}</div>
            </div>
          ` : ''}
        </div>

        <div class="p-3 rounded-xl bg-[var(--muted)] border border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-extrabold text-[var(--foreground)]">🎮 Controls: ${game.controls}</span>
          <span class="text-[var(--muted-foreground)] font-bold">Pass the keyboard/mouse to ${escapeHtml(p.name)}!</span>
        </div>

        ${miniItems.length ? `
          <div class="space-y-2">
            <div class="text-xs font-black uppercase tracking-wider text-[var(--muted-foreground)]">
              Optional: Activate 1 Tactical Item for this Run
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" data-eq-slot="-1" class="act-btn h-9 px-3 rounded-xl text-xs font-extrabold cursor-pointer border ${state.activeItem === null ? 'bg-[var(--foreground)] text-[var(--background)] border-transparent' : 'bg-[var(--muted)] border-[var(--border)]'}">
                Save Items
              </button>
              ${miniItems.map(mi => `
                <button type="button" data-eq-slot="${mi.slotIdx}" class="act-btn h-9 px-3 rounded-xl text-xs font-extrabold cursor-pointer border ${state._equipSlot === mi.slotIdx ? 'text-white border-transparent' : 'bg-[var(--muted)] border-[var(--border)]'}"
                  style="${state._equipSlot === mi.slotIdx ? `background:${mi.item.color}` : ''}">
                  ${mi.item.icon} ${mi.item.name}
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="flex justify-center pt-1">
          <button id="btn-launch-run" type="button" class="act-btn h-12 px-8 rounded-2xl text-base font-black text-white shadow-lg cursor-pointer flex items-center gap-2.5"
            style="background:${sc.hex}">
            <span>⚡ START ${game.name.toUpperCase()}!</span>
            <span class="kbd-chip hidden sm:inline-flex" style="background:transparent;border-color:currentColor;color:inherit;opacity:0.8">Space</span>
          </button>
        </div>
      </div>
    `;

    G.drawAvatarCanvas(document.getElementById('ho-av'), p, state.turnIdx);

    rootEl.querySelectorAll('[data-eq-slot]').forEach(btn => {
      btn.addEventListener('click', () => {
        A.click();
        const sl = Number(btn.getAttribute('data-eq-slot'));
        if (sl < 0) {
          state._equipSlot = null;
          state.activeItem = null;
        } else {
          state._equipSlot = sl;
          state.activeItem = p.items[sl];
        }
        renderHandoffScreen();
      });
    });

    const launch = () => {
      A.unlock();
      A.click();
      if (state._equipSlot !== null && state._equipSlot !== undefined && p.items[state._equipSlot]) {
        state.activeItem = p.items.splice(state._equipSlot, 1)[0];
      } else {
        state.activeItem = null;
      }
      state._equipSlot = null;
      goScreen('play');
    };

    document.getElementById('btn-launch-run').addEventListener('click', launch);
    const onKey = e => {
      if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) {
        e.preventDefault(); launch();
      }
    };
    window.addEventListener('keydown', onKey);
    registerCleanup(() => window.removeEventListener('keydown', onKey));
  }

  // =========================================================================
  // 6. HUMAN REAL-TIME MINI-GAME RUN (SINGLE OR SIMULTANEOUS 2–8P!)
  // =========================================================================
  function renderPlayScreen() {
    const game = currentGame();
    const pIdx = state.turnIdx;
    const p = state.players[pIdx];
    renderHud(game.simultaneous ? -1 : pIdx);

    const bestSoFar = state.roundResults.length
      ? Math.max(...state.roundResults.map(r => r.score))
      : 0;

    function checkGameTrophies(finalScore) {
      unlockTrophy('first_match');
      if (finalScore >= 350) unlockTrophy('high_roller');
      if (finalScore >= 500) unlockTrophy('mega_legend');
      if (game.id === 'boss' && finalScore >= 200) unlockTrophy('boss_buster');
      if (game.id === 'pirate' && finalScore >= 200) unlockTrophy('kraken_tamer');
      if (game.id === 'gladiator' && finalScore >= 200) unlockTrophy('blade_master');
      if (game.id === 'dungeon' && finalScore >= 250) unlockTrophy('pinball_wiz');
      if (game.id === 'tanks' && finalScore >= 250) unlockTrophy('tank_ace');
      if (game.id === 'zombies' && finalScore >= 250) unlockTrophy('zombie_slayer');
      if (game.id === 'dogfight' && finalScore >= 250) unlockTrophy('sky_ace');
      if (game.id === 'ninjadojo' && finalScore >= 250) unlockTrophy('shogun_slayer');
      if (game.id === 'mechbrawl' && finalScore >= 250) unlockTrophy('kaiju_king');
      if (game.id === 'lavafloor' && finalScore >= 250) unlockTrophy('hex_survivor');
      if (game.id === 'bomber' && finalScore >= 250) unlockTrophy('bomb_master');
      if (game.id === 'cyberdrift' && finalScore >= 250) unlockTrophy('drift_champ');
      if (game.id === 'dragonclimb' && finalScore >= 250) unlockTrophy('tower_hero');
      if (game.id === 'surf' && finalScore >= 250) unlockTrophy('surf_king');
      if (game.id === 'brawler' && finalScore >= 250) unlockTrophy('brawl_champ');
      if (game.id === 'sub' && finalScore >= 250) unlockTrophy('sub_captain');
      if (game.id === 'snowboard' && finalScore >= 250) unlockTrophy('snow_ace');
      if (game.id === 'spaceball' && finalScore >= 250) unlockTrophy('soccer_star');
      if (game.id === 'hoverboard' && finalScore >= 250) unlockTrophy('hover_pro');
      if (game.id === 'wrestling' && finalScore >= 250) unlockTrophy('cage_champ');
      if (game.id === 'glider' && finalScore >= 250) unlockTrophy('glider_ace');
      if (game.id === 'paintball' && finalScore >= 250) unlockTrophy('paint_boss');
      if (game.id === 'treasuresub' && finalScore >= 250) unlockTrophy('kraken_raider');
      if (game.id === 'laserfloor' && finalScore >= 220) unlockTrophy('laser_ace');
      if (game.id === 'hotpotato' && finalScore >= 220) unlockTrophy('bomb_dodger');
      if (game.id === 'kinghill' && finalScore >= 220) unlockTrophy('volcano_king');
      if (game.id === 'meteors' && finalScore >= 220) unlockTrophy('meteor_hero');
      if (game.id === 'goldrush' && finalScore >= 220) unlockTrophy('diamond_baron');
      if (game.id === 'dodgeball' && finalScore >= 220) unlockTrophy('dodge_ace');
      if (game.id === 'iceknock' && finalScore >= 220) unlockTrophy('arctic_crush');
      if (game.id === 'ghosttag' && finalScore >= 220) unlockTrophy('ghost_buster');
      if (game.id === 'sumotrain' && finalScore >= 220) unlockTrophy('train_brawler');
      if (game.id === 'stargrab' && finalScore >= 220) unlockTrophy('star_captain');
    }

    window.HH.MINIGAMES.mount({
      container: rootEl,
      state,
      game,
      playerIdx: pIdx,
      activeItem: state.activeItem,
      scoreToBeat: bestSoFar,
      registerCleanup,
      onAbort: () => goScreen('lobby'),
      onRetry: state.mode === 'freeplay' ? () => goScreen('play') : null,
      onFinish: (payload) => {
        if (payload && Array.isArray(payload.multiResults)) {
          // Simultaneous 2–8P Live Match Completion — score ALL players at once!
          let topHumanScore = 0;
          payload.multiResults.forEach(mr => {
            const pl = state.players[mr.idx];
            if (!pl) return;
            const scVal = Math.max(0, Math.floor(mr.value || 0));
            const isBot = D.CONTROLLERS[pl.ctrlIdx].isBot;
            const isNewRecord = !isBot && recordHighScore(game.id, scVal);
            if (!isBot && scVal > topHumanScore) topHumanScore = scVal;
            pl.totalScore += scVal;
            state.roundResults.push({
              idx: mr.idx,
              score: scVal,
              baseScore: scVal,
              doubled: false,
              isNewRecord,
              detail: mr.detail || `${scVal} pts`
            });
          });
          checkGameTrophies(topHumanScore);
          state.turnIdx = state.playerCount;
          goScreen('round_result');
          return;
        }

        const baseScore = Math.max(0, Math.floor(payload.value || 0));
        const doubled = state.activeItem === 'double';
        const finalScore = doubled ? baseScore * 2 : baseScore;
        const isNewRecord = recordHighScore(game.id, finalScore);

        checkGameTrophies(finalScore);
        if (isNewRecord && finalScore > 0) {
          showToast(`🔥 NEW RECORD: ${finalScore} PTS!`, `${p.name} set a new ${game.name} high score!`, '#4ade80');
        }

        p.totalScore += finalScore;
        state.roundResults.push({
          idx: pIdx,
          score: finalScore,
          baseScore,
          doubled,
          isNewRecord,
          detail: payload.detail || `${finalScore} pts`
        });
        state.turnIdx++;
        advanceToCurrentPlayerTurn();
      }
    });
  }

  // =========================================================================
  // 7. LIVE ANIMATED AI NPC HIGHLIGHT RUN (Fast & Skippable!)
  // =========================================================================
  function renderBotSimScreen() {
    const game = currentGame();
    const pIdx = state.turnIdx;
    const p = state.players[pIdx];
    const sc = D.SLOT_COLORS[pIdx];
    const ctrl = D.CONTROLLERS[p.ctrlIdx];
    const cls = D.CLASSES[p.classIdx];
    renderHud(pIdx);

    // Bot optionally consumes a mini-game item
    let usedItem = null;
    const mIdx = p.items.findIndex(id => D.SHOP_ITEMS[id]?.scope === 'mini');
    if (mIdx >= 0 && Math.random() < 0.72) {
      usedItem = p.items.splice(mIdx, 1)[0];
    }

    // Compute balanced arcade target score across all 40 games & bot skill
    const baseByGame = {
      smash: 230, boss: 280, obby: 240, wheel: 290, heist: 260, ufo: 275,
      pirate: 290, gladiator: 280, jetpack: 270, dungeon: 310,
      tanks: 320, zombies: 310, derby: 300, dogfight: 320,
      ninjadojo: 300, mechbrawl: 320, lavafloor: 280, bomber: 290, cyberdrift: 310, dragonclimb: 300,
      surf: 300, brawler: 310, sub: 305, snowboard: 295, spaceball: 310,
      hoverboard: 315, wrestling: 305, glider: 310, paintball: 300, treasuresub: 315,
      laserfloor: 260, hotpotato: 260, kinghill: 260, meteors: 260, goldrush: 260,
      dodgeball: 260, iceknock: 260, ghosttag: 260, sumotrain: 260, stargrab: 260
    };
    const mean = baseByGame[game.id] || 250;
    const skillFactor = 0.65 + ctrl.skill * 0.58 + (Math.random() - 0.5) * 0.36;
    const classBonus = (cls.id === 'wizard' ? 1.12 : cls.id === 'street' || cls.id === 'ninja' ? 1.07 : 1.0);
    const itemBonus = usedItem === 'hyper_star' ? 1.24 : usedItem === 'shield' ? 1.12 : usedItem === 'magnet' ? 1.15 : 1.0;
    const baseScore = Math.max(45, Math.round(mean * skillFactor * classBonus * itemBonus));
    const doubled = usedItem === 'double';
    const targetScore = doubled ? baseScore * 2 : baseScore;

    rootEl.innerHTML = `
      <div class="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0b1020] shadow-xl">
        <div class="flex items-center justify-between gap-2 px-4 py-2 bg-[#141620] border-b border-white/10">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded text-[11px] font-black text-white" style="background:${sc.hex}">LIVE NPC RUN</span>
            <span class="text-xs sm:text-sm font-extrabold text-white">${escapeHtml(p.name)} (${ctrl.label}) — ${game.name}</span>
          </div>
          <button id="btn-skip-bot" type="button" class="act-btn h-7 px-3 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold cursor-pointer">
            Skip ›
          </button>
        </div>
        <canvas id="bot-cv" width="900" height="360" class="w-full h-auto block"></canvas>
      </div>
    `;

    const cv = document.getElementById('bot-cv');
    const ctx = cv.getContext('2d');
    const particles = G.createParticles();
    const W = 900, H = 360;
    const DUR = 2.0;
    const start = performance.now();
    let lastTs = start;
    let done = false;
    let rafId = null;

    function finishBot() {
      if (done) return;
      done = true;
      p.totalScore += targetScore;
      state.roundResults.push({
        idx: pIdx,
        score: targetScore,
        baseScore,
        doubled,
        detail: `${ctrl.label}${usedItem ? ` · Used ${D.SHOP_ITEMS[usedItem].name}` : ''}`
      });
      state.turnIdx++;
      advanceToCurrentPlayerTurn();
    }

    document.getElementById('btn-skip-bot').addEventListener('click', () => { A.click(); finishBot(); });
    const onKey = e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); finishBot(); } };
    window.addEventListener('keydown', onKey);
    registerCleanup(() => { window.removeEventListener('keydown', onKey); cancelAnimationFrame(rafId); });

    let nextPop = 0.25;
    function tick(now) {
      if (done) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const el = (now - start) / 1000;
      const prog = Math.min(1, el / DUR);

      if (el >= nextPop && prog < 0.92) {
        nextPop += 0.34;
        const bx = 180 + prog * 540;
        const by = 225 - Math.abs(Math.sin(el * 7)) * 55;
        particles.burst(bx, by, sc.hex, 10, 170);
        particles.text(bx, by - 34, `+${Math.round(targetScore / 5)}`, '#facc15', 18);
        A.pop(Math.floor(prog * 5));
      }

      particles.update(dt);
      ctx.clearRect(0, 0, W, H);
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#101628'); bg.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      // Action speed lines
      ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2;
      for (let i = 0; i < 10; i++) {
        const lx = ((i * 110 - el * 480) % W + W) % W;
        ctx.beginPath(); ctx.moveTo(lx, 55 + i * 24); ctx.lineTo(lx + 70, 55 + i * 24); ctx.stroke();
      }

      // Track floor
      ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 275, W, 85);
      ctx.fillStyle = sc.hex; ctx.fillRect(0, 273, W, 4);

      // Bot hamster dashing dynamically
      const bx = 130 + prog * 620;
      const hop = Math.abs(Math.sin(el * 8)) * 42;
      G.drawFighter(ctx, bx, 250 - hop, p, pIdx, {
        scale: 1.4, facing: 1, runCycle: el * 18, expression: 'excited',
        inBall: game.id === 'smash',
        onSkateboard: game.id === 'ufo',
        shield: usedItem === 'shield',
        magnet: usedItem === 'magnet'
      });

      particles.draw(ctx);

      // Live Score Ticker
      const shownScore = Math.round(targetScore * prog);
      ctx.fillStyle = 'rgba(0,0,0,0.6)'; G.roundRect(ctx, W / 2 - 155, 22, 310, 74, 16); ctx.fill();
      ctx.strokeStyle = sc.hex; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(usedItem ? `ACTIVATED ${D.SHOP_ITEMS[usedItem].icon} ${D.SHOP_ITEMS[usedItem].name.toUpperCase()}!` : `${cls.label.toUpperCase()} IN ACTION`, W / 2, 44);
      ctx.fillStyle = '#facc15'; ctx.font = '900 32px ui-monospace, monospace';
      ctx.fillText(`${shownScore} PTS`, W / 2, 78);

      // Progress Bar
      ctx.fillStyle = 'rgba(255,255,255,0.14)'; G.roundRect(ctx, 180, 314, 540, 14, 7); ctx.fill();
      ctx.fillStyle = sc.hex; G.roundRect(ctx, 180, 314, 540 * prog, 14, 7); ctx.fill();

      if (el >= DUR) {
        finishBot();
        return;
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  // =========================================================================
  // 8. ROUND RESULTS PODIUM & REWARDS
  // =========================================================================
  function renderRoundResultScreen() {
    A.setMusicMode('lobby');
    A.finish();

    const game = currentGame();
    const sorted = [...state.roundResults].sort((a, b) => b.score - a.score);
    const maxScore = Math.max(1, sorted[0]?.score || 1);
    const coinPrizes = [40, 30, 24, 18, 14, 10, 8, 6];
    const pointPrizes = [4, 3, 2, 1, 1, 0, 0, 0];
    const isFinalRound = state.round >= state.totalRounds;

    // Award coins, wins, and cup points (or final-round bonus crown in Party Mode)
    const awarded = sorted.map((res, rank) => {
      const p = state.players[res.idx];
      const pirateMult = D.CLASSES[p.classIdx].id === 'pirate' ? 1.3 : 1;
      const coinsWon = Math.round((coinPrizes[rank] || 8) * pirateMult);
      p.coins += coinsWon;
      let bonusTag = `+${coinsWon} 🪙`;

      if (rank === 0) p.wins++;
      if (state.mode === 'cup') {
        const pts = pointPrizes[rank] || 0;
        p.points += pts;
        if (pts > 0) bonusTag = `+${pts} ★ · +${coinsWon} 🪙`;
      } else if (state.mode === 'party' && rank === 0 && isFinalRound) {
        p.crowns++;
        bonusTag = `+1 BONUS 👑 · +${coinsWon} 🪙`;
      }
      return { ...res, rank, coinsWon, bonusTag };
    });

    renderHud(-1);

    rootEl.innerHTML = `
      <div class="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-5 sm:p-6 shadow-xl space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs font-black uppercase tracking-wider text-[#facc15]">
              ${state.mode === 'freeplay' ? 'FREE PLAY RESULTS' : `ROUND ${state.round} OF ${state.totalRounds} COMPLETE`}
            </div>
            <h2 class="text-2xl sm:text-3xl font-black tracking-tight">${game.name} Standings</h2>
          </div>
          <span class="px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-400 text-xs font-black">
            🏆 ${game.award}: ${escapeHtml(state.players[awarded[0].idx].name)}
          </span>
        </div>

        <div class="space-y-2.5">
          ${awarded.map((r, rank) => {
            const p = state.players[r.idx];
            const sc = D.SLOT_COLORS[r.idx];
            const pct = Math.max(8, Math.round((r.score / maxScore) * 100));
            const medal = rank === 0 ? '🥇' : rank === 1 ? '🥈' : rank === 2 ? '🥉' : `#${rank + 1}`;
            return `
              <div class="p-3 rounded-xl bg-[var(--muted)] border flex items-center gap-3"
                style="border-color:${rank === 0 ? sc.hex : 'var(--border)'}">
                <div class="text-xl font-black w-8 text-center shrink-0">${medal}</div>
                <canvas data-res-av="${r.idx}" class="w-11 h-11 rounded-lg shrink-0"></canvas>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5 min-w-0">
                      <span class="font-black text-sm truncate" style="color:${sc.hex}">${escapeHtml(p.name)}</span>
                      ${r.doubled ? `<span class="text-[10px] font-black px-1.5 py-0.5 rounded bg-amber-500 text-black">⚡2×</span>` : ''}
                      <span class="hidden sm:inline text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(r.detail)}</span>
                    </div>
                    <div class="font-mono font-black text-base text-[var(--foreground)] shrink-0">${r.score} pts</div>
                  </div>
                  <div class="mt-1.5 h-2 rounded-full bg-black/25 overflow-hidden">
                    <div class="h-full rounded-full transition-all" style="width:${pct}%; background:${sc.hex}"></div>
                  </div>
                </div>
                <div class="px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-black text-emerald-400 shrink-0">
                  ${r.bonusTag}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[var(--border)]">
          ${state.mode === 'freeplay' ? `
            <button id="btn-fp-pick" type="button" class="act-btn h-10 px-4 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-xs font-extrabold cursor-pointer">
              🎮 Pick Another Game
            </button>
            <button id="btn-fp-replay" type="button" class="act-btn h-11 px-6 rounded-xl bg-[#f05228] text-white text-sm font-black cursor-pointer">
              🔁 Play ${game.name} Again
            </button>
          ` : `
            <button id="btn-next-phase" type="button" class="act-btn h-11 px-7 rounded-xl bg-[#f05228] text-white text-sm sm:text-base font-black shadow-lg cursor-pointer">
              ${isFinalRound
                ? '👑 GO TO CHAMPION PODIUM →'
                : state.mode === 'party'
                ? `🏝️ NEXT BOARD TURN (ROUND ${state.round + 1}) →`
                : '🛒 BLACK MARKET SHOP →'}
            </button>
          `}
        </div>
      </div>
    `;

    rootEl.querySelectorAll('[data-res-av]').forEach(cv => {
      const idx = Number(cv.getAttribute('data-res-av'));
      G.drawAvatarCanvas(cv, state.players[idx], idx);
    });

    if (state.mode === 'freeplay') {
      document.getElementById('btn-fp-pick').addEventListener('click', () => { A.click(); goScreen('lobby'); });
      document.getElementById('btn-fp-replay').addEventListener('click', () => { A.click(); resetMatchState(); goScreen('cutscene'); });
    } else {
      document.getElementById('btn-next-phase').addEventListener('click', () => {
        A.click();
        if (isFinalRound) {
          goScreen('podium');
        } else if (state.mode === 'party') {
          state.round++;
          goScreen('board');
        } else {
          goScreen('cup_shop');
        }
      });
    }
  }

  // =========================================================================
  // 9. QUICK ARCADE CUP — BETWEEN-ROUNDS BLACK MARKET SHOP
  // =========================================================================
  function renderCupShopScreen() {
    renderHud(-1);
    const cupItems = Object.values(D.SHOP_ITEMS).filter(it => it.scope === 'mini');

    // NPCs automatically shop once
    for (let i = 0; i < state.playerCount; i++) {
      const p = state.players[i];
      if (D.CONTROLLERS[p.ctrlIdx].isBot && p.items.length < 3) {
        const buyable = cupItems.filter(it => it.cost <= p.coins);
        if (buyable.length && Math.random() < 0.7) {
          const pick = buyable[Math.floor(Math.random() * buyable.length)];
          p.coins -= pick.cost;
          p.items.push(pick.id);
        }
      }
    }

    let selectedP = state.players.slice(0, state.playerCount).findIndex(p => !D.CONTROLLERS[p.ctrlIdx].isBot);
    if (selectedP < 0) selectedP = 0;

    function drawShop() {
      renderHud(selectedP);
      const p = state.players[selectedP];
      const sc = D.SLOT_COLORS[selectedP];
      const nextGame = D.GAME_BY_ID[state.playlist[state.round % state.playlist.length]] || D.GAMES[0];

      rootEl.innerHTML = `
        <div class="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-5 shadow-xl space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-xs font-black uppercase tracking-wider text-[#2dd4bf]">BETWEEN-ROUNDS BLACK MARKET</div>
              <h2 class="text-2xl font-black">Gear Up for ${nextGame.name}!</h2>
            </div>
            <button id="btn-shop-continue" type="button" class="act-btn h-10 px-6 rounded-xl bg-[#f05228] text-white text-sm font-black cursor-pointer">
              NEXT GAME: ${nextGame.name.toUpperCase()} →
            </button>
          </div>

          <!-- Human Player Switcher -->
          <div class="flex flex-wrap gap-2">
            ${state.players.slice(0, state.playerCount).map((pl, idx) => {
              const isBot = D.CONTROLLERS[pl.ctrlIdx].isBot;
              const col = D.SLOT_COLORS[idx];
              return `
                <button type="button" data-shop-p="${idx}" ${isBot ? 'disabled' : ''}
                  class="h-9 px-3 rounded-xl text-xs font-black border flex items-center gap-2 ${idx === selectedP ? 'text-white border-transparent' : 'bg-[var(--muted)] border-[var(--border)]'} ${isBot ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer'}"
                  style="${idx === selectedP ? `background:${col.hex}` : ''}">
                  <span>${escapeHtml(pl.name)}</span>
                  <span class="font-mono">🪙${pl.coins}</span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            ${cupItems.map(it => {
              const canBuy = !D.CONTROLLERS[p.ctrlIdx].isBot && p.coins >= it.cost && p.items.length < 3;
              return `
                <button type="button" data-cup-buy="${it.id}" ${canBuy ? '' : 'disabled'}
                  class="act-btn text-left p-4 rounded-2xl border-2 transition-all ${canBuy ? 'bg-[var(--muted)] border-[var(--border)] hover:border-[#facc15] cursor-pointer' : 'bg-[var(--muted)]/40 border-[var(--border)] opacity-50 cursor-not-allowed'}">
                  <div class="flex items-center justify-between">
                    <span class="text-2xl">${it.icon}</span>
                    <span class="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-400 font-mono text-xs font-black">${it.cost} Coins</span>
                  </div>
                  <div class="mt-2 font-black text-base">${it.name}</div>
                  <p class="mt-0.5 text-xs text-[var(--muted-foreground)] font-semibold">${it.short}</p>
                </button>
              `;
            }).join('')}
          </div>

          <div class="text-xs font-bold text-[var(--muted-foreground)]">
            <span style="color:${sc.hex}">${escapeHtml(p.name)}'s Bag (${p.items.length}/3):</span>
            ${p.items.length ? p.items.map(id => D.SHOP_ITEMS[id].icon + ' ' + D.SHOP_ITEMS[id].name).join(' · ') : 'Empty'}
          </div>
        </div>
      `;

      rootEl.querySelectorAll('[data-shop-p]').forEach(b => b.addEventListener('click', () => {
        A.click(); selectedP = Number(b.getAttribute('data-shop-p')); drawShop();
      }));

      rootEl.querySelectorAll('[data-cup-buy]').forEach(b => b.addEventListener('click', () => {
        const id = b.getAttribute('data-cup-buy');
        const it = D.SHOP_ITEMS[id];
        if (!it || p.coins < it.cost || p.items.length >= 3) return;
        p.coins -= it.cost;
        p.items.push(id);
        A.buy();
        unlockTrophy('shopaholic');
        drawShop();
      }));

      document.getElementById('btn-shop-continue').addEventListener('click', () => {
        A.click();
        state.round++;
        goScreen('cutscene');
      });
    }

    drawShop();
  }

  // =========================================================================
  // 10. GRAND CHAMPION PODIUM + CONFETTI CANVAS
  // =========================================================================
  function renderPodiumScreen() {
    A.setMusicMode('lobby');
    A.crown();
    renderHud(-1);

    const active = state.players.slice(0, state.playerCount).map((p, idx) => ({ p, idx }));
    active.sort((a, b) => {
      if (state.mode === 'party') {
        if (b.p.crowns !== a.p.crowns) return b.p.crowns - a.p.crowns;
        if (b.p.coins !== a.p.coins) return b.p.coins - a.p.coins;
        return b.p.totalScore - a.p.totalScore;
      } else {
        if (b.p.points !== a.p.points) return b.p.points - a.p.points;
        if (b.p.totalScore !== a.p.totalScore) return b.p.totalScore - a.p.totalScore;
        return b.p.coins - a.p.coins;
      }
    });

    const champ = active[0];
    const richest = [...active].sort((a, b) => b.p.coins - a.p.coins)[0];
    const highScorer = [...active].sort((a, b) => b.p.totalScore - a.p.totalScore)[0];
    const chaotic = [...active].sort((a, b) => b.p.fails - a.p.fails)[0];

    rootEl.innerHTML = `
      <div class="space-y-4">
        <div class="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0b1020] shadow-2xl">
          <canvas id="pod-cv" width="900" height="360" class="w-full h-auto block"></canvas>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="p-3 rounded-xl bg-[var(--card)] border border-[var(--border)]">
            <div class="text-[10px] font-black uppercase text-amber-400">🪙 COIN TYCOON</div>
            <div class="text-sm font-black mt-0.5">${escapeHtml(richest.p.name)} (${richest.p.coins} Coins)</div>
          </div>
          <div class="p-3 rounded-xl bg-[var(--card)] border border-[var(--border)]">
            <div class="text-[10px] font-black uppercase text-[#2dd4bf]">⚡ ARCADE MVP</div>
            <div class="text-sm font-black mt-0.5">${escapeHtml(highScorer.p.name)} (${highScorer.p.totalScore} Total Pts)</div>
          </div>
          <div class="p-3 rounded-xl bg-[var(--card)] border border-[var(--border)]">
            <div class="text-[10px] font-black uppercase text-[#fb7185]">💥 DAREDEVIL AWARD</div>
            <div class="text-sm font-black mt-0.5">${escapeHtml(chaotic.p.name)} (${chaotic.p.fails} Wild Bonks)</div>
          </div>
        </div>

        <div class="p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-2">
          <div class="text-xs font-black uppercase tracking-wider text-[var(--muted-foreground)]">Final Squad Rankings</div>
          ${active.map((entry, rank) => {
            const sc = D.SLOT_COLORS[entry.idx];
            return `
              <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-xs sm:text-sm font-extrabold">
                <div class="flex items-center gap-2">
                  <span class="w-6 text-center">${rank === 0 ? '👑' : `#${rank + 1}`}</span>
                  <span style="color:${sc.hex}">${escapeHtml(entry.p.name)}</span>
                  <span class="text-[11px] font-semibold text-[var(--muted-foreground)]">(${D.CLASSES[entry.p.classIdx].short})</span>
                </div>
                <div class="font-mono flex items-center gap-3">
                  ${state.mode === 'party'
                    ? `<span class="text-amber-400">👑 ${entry.p.crowns}</span>`
                    : `<span class="text-amber-400">★ ${entry.p.points}</span>`}
                  <span class="text-emerald-400">🪙 ${entry.p.coins}</span>
                  <span class="text-[var(--muted-foreground)]">${entry.p.totalScore} pts</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3">
          <button id="btn-pod-rematch" type="button" class="act-btn h-11 px-7 rounded-xl bg-[#f05228] text-white text-sm font-black shadow-lg cursor-pointer">
            🔁 REMATCH (SAME SQUAD)
          </button>
          <button id="btn-pod-lobby" type="button" class="act-btn h-11 px-6 rounded-xl bg-[var(--card)] border border-[var(--border)] text-sm font-extrabold cursor-pointer">
            ⚙️ Change Squad / Mode
          </button>
        </div>
      </div>
    `;

    document.getElementById('btn-pod-rematch').addEventListener('click', () => {
      A.click(); resetMatchState(); goScreen(state.mode === 'party' ? 'board' : 'cutscene');
    });
    document.getElementById('btn-pod-lobby').addEventListener('click', () => {
      A.click(); goScreen('lobby');
    });

    // Animated Podium Celebration Canvas
    const cv = document.getElementById('pod-cv');
    const ctx = cv.getContext('2d');
    const W = 900, H = 360;
    const confetti = Array.from({ length: 75 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 60, vy: 60 + Math.random() * 110,
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8,
      c: ['#facc15', '#f05228', '#38bdf8', '#22c55e', '#a855f7'][Math.floor(Math.random() * 5)],
      w: 6 + Math.random() * 6, h: 4 + Math.random() * 4
    }));

    let rafId = null;
    let lastTs = performance.now();
    function drawPod(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const t = now / 1000;

      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#0f172a'); bg.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      // Rotating Spotlight Beams
      ctx.save();
      ctx.globalAlpha = 0.14;
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = i === 1 ? '#facc15' : '#38bdf8';
        ctx.beginPath();
        const sx = 220 + i * 230;
        const sway = Math.sin(t * 1.4 + i) * 65;
        ctx.moveTo(sx, 0); ctx.lineTo(sx - 90 + sway, H); ctx.lineTo(sx + 90 + sway, H); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // Champion Headline
      ctx.fillStyle = '#facc15'; ctx.font = '900 32px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(`👑 ${champ.p.name.toUpperCase()} WINS! 👑`, W / 2, 46);
      ctx.fillStyle = '#cbd5e1'; ctx.font = '800 14px -apple-system, sans-serif';
      ctx.fillText(state.mode === 'party'
        ? `HAMSTER ISLAND CHAMPION · ${champ.p.crowns} CROWNS · ${champ.p.coins} COINS`
        : `ARCADE CUP CHAMPION · ${champ.p.points} MATCH PTS · ${champ.p.totalScore} TOTAL SCORE`, W / 2, 72);

      // Podium blocks (2nd on left, 1st center, 3rd on right)
      const slots = [
        { rank: 1, x: 250, y: 245, h: 115, col: '#94a3b8', lbl: '2ND' },
        { rank: 0, x: 450, y: 205, h: 155, col: '#facc15', lbl: '1ST' },
        { rank: 2, x: 650, y: 270, h: 90,  col: '#d97706', lbl: '3RD' }
      ];
      slots.forEach(s => {
        const entry = active[s.rank];
        if (!entry) return;
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = s.col; ctx.lineWidth = 3;
        G.roundRect(ctx, s.x - 72, s.y, 144, s.h, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = s.col; ctx.font = '900 22px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(s.lbl, s.x, s.y + 34);
        ctx.fillStyle = '#ffffff'; ctx.font = '800 14px -apple-system, sans-serif';
        ctx.fillText(entry.p.name, s.x, s.y + 60);

        const bounce = s.rank === 0 ? Math.abs(Math.sin(t * 5.2)) * 20 : Math.abs(Math.sin(t * 3.5 + s.rank)) * 7;
        G.drawFighter(ctx, s.x, s.y - 24 - bounce, entry.p, entry.idx, {
          scale: s.rank === 0 ? 1.35 : 1.1,
          facing: s.rank === 2 ? -1 : 1,
          runCycle: s.rank === 0 ? t * 14 : 0,
          expression: s.rank === 0 ? 'excited' : 'normal',
          crown: s.rank === 0
        });
      });

      // Confetti Particles
      confetti.forEach(c => {
        c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vr * dt;
        if (c.y > H + 10) { c.y = -10; c.x = Math.random() * W; }
        ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot);
        ctx.fillStyle = c.c; ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      });

      rafId = requestAnimationFrame(drawPod);
    }
    rafId = requestAnimationFrame(drawPod);
    registerCleanup(() => cancelAnimationFrame(rafId));
  }

  // Expose minimal debug hooks for automated playtesting if needed
  window.HH.APP = { state, goScreen, resetMatchState };

  // Boot!
  wireGlobalChrome();
  goScreen('title');
})();
