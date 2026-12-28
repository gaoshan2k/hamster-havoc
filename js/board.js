// Full 900x520 Interactive 20-Tile Hamster Island Party Board (Mario-Party Style!)
window.HH = window.HH || {};

window.HH.BOARD = (() => {
  const W = 900, H = 520;

  // 20-tile scenic looping island track around a central volcano/arena lagoon
  const TILES = [
    { x: 130, y: 420, type: 'start',  label: 'HQ' },
    { x: 245, y: 432, type: 'coin',   label: '+15' },
    { x: 365, y: 432, type: 'coin',   label: '+15' },
    { x: 485, y: 432, type: 'chaos',  label: '?' },
    { x: 605, y: 432, type: 'coin',   label: '+15' },
    { x: 725, y: 420, type: 'shop',   label: 'SHOP' },
    { x: 808, y: 348, type: 'gold',   label: '+25' },
    { x: 818, y: 256, type: 'trap',   label: '!' },
    { x: 800, y: 162, type: 'coin',   label: '+15' },
    { x: 720, y: 98,  type: 'chaos',  label: '?' },
    { x: 602, y: 84,  type: 'coin',   label: '+15' },
    { x: 482, y: 84,  type: 'gold',   label: '+25' },
    { x: 362, y: 84,  type: 'trap',   label: '!' },
    { x: 242, y: 98,  type: 'coin',   label: '+15' },
    { x: 140, y: 122, type: 'shop',   label: 'SHOP' },
    { x: 84,  y: 204, type: 'coin',   label: '+15' },
    { x: 84,  y: 294, type: 'chaos',  label: '?' },
    { x: 102, y: 364, type: 'gold',   label: '+25' },
    { x: 215, y: 345, type: 'coin',   label: '+15' },
    { x: 168, y: 260, type: 'trap',   label: '!' }
  ];

  // Clean outer loop of 20 well-spaced tiles (no crossing paths!)
  const LOOP = [
    { x: 118, y: 430, type: 'start', label: 'HQ' },
    { x: 226, y: 442, type: 'coin',  label: '+15' },
    { x: 336, y: 442, type: 'coin',  label: '+15' },
    { x: 448, y: 442, type: 'chaos', label: '?' },
    { x: 560, y: 442, type: 'coin',  label: '+15' },
    { x: 670, y: 442, type: 'shop',  label: 'SHOP' },
    { x: 778, y: 424, type: 'gold',  label: '+25' },
    { x: 822, y: 342, type: 'trap',  label: '!' },
    { x: 822, y: 254, type: 'warp',  label: '🚀' },
    { x: 814, y: 164, type: 'chaos', label: '?' },
    { x: 750, y: 96,  type: 'gold',  label: '+25' },
    { x: 642, y: 84,  type: 'coin',  label: '+15' },
    { x: 532, y: 84,  type: 'trap',  label: '!' },
    { x: 420, y: 84,  type: 'coin',  label: '+15' },
    { x: 310, y: 84,  type: 'shop',  label: 'SHOP' },
    { x: 200, y: 96,  type: 'coin',  label: '+15' },
    { x: 106, y: 144, type: 'chaos', label: '?' },
    { x: 78,  y: 232, type: 'gold',  label: '+25' },
    { x: 78,  y: 320, type: 'duel',  label: '⚔️' },
    { x: 92,  y: 382, type: 'coin',  label: '+15' }
  ];

  const TILE_STYLE = {
    start: { fill: '#334155', stroke: '#f8fafc', txt: '#ffffff' },
    coin:  { fill: '#1d4ed8', stroke: '#60a5fa', txt: '#ffffff' },
    gold:  { fill: '#ca8a04', stroke: '#fef08a', txt: '#18181b' },
    chaos: { fill: '#7e22ce', stroke: '#e879f9', txt: '#ffffff' },
    shop:  { fill: '#0f766e', stroke: '#5eead4', txt: '#ffffff' },
    trap:  { fill: '#b91c1c', stroke: '#fca5a5', txt: '#ffffff' },
    warp:  { fill: '#0284c7', stroke: '#7dd3fc', txt: '#ffffff' },
    duel:  { fill: '#c2410c', stroke: '#fdba74', txt: '#ffffff' }
  };

  function pickNewCrownTile(excludeIdx) {
    const candidates = [3, 6, 9, 10, 13, 16, 17].filter(i => i !== excludeIdx);
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function mount(opts) {
    const { container, state, onRoundComplete, onOpenShop, onUpdateHud, onCrownClaimed, registerCleanup } = opts;
    const D = window.HH.DATA;
    const G = window.HH.GFX;
    const A = window.HH.Audio;
    A.setMusicMode('board');

    container.innerHTML = `
      <div class="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0c1a2e] shadow-xl">
        <canvas id="board-cv" width="${W}" height="${H}" class="w-full h-auto block"></canvas>

        <!-- Bottom Action Overlay Bar -->
        <div id="board-controls" class="p-3 bg-[var(--card)] border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
          <div id="board-status" class="text-xs sm:text-sm font-extrabold truncate flex-1 min-w-[180px]"></div>
          <div id="board-actions" class="flex flex-wrap items-center gap-2"></div>
        </div>
      </div>
    `;

    const cv = document.getElementById('board-cv');
    const ctx = cv.getContext('2d');
    const statusEl = document.getElementById('board-status');
    const actionsEl = document.getElementById('board-actions');
    const particles = G.createParticles();

    // Ensure board positions exist on players
    const players = state.players.slice(0, state.playerCount);
    if (state.board.crownTile === undefined || state.board.crownTile === null) {
      state.board.crownTile = pickNewCrownTile(-1);
    }

    // Visual token positions for smooth hopping
    const vis = players.map((p, i) => {
      const tile = LOOP[p.tile % LOOP.length];
      return { x: tile.x, y: tile.y, hopY: 0, facing: 1 };
    });

    let phase = 'ready'; // 'ready' | 'dice_bonk' | 'hopping' | 'event' | 'done'
    let curTurnIdx = state.board.turnIdx || 0;
    let diceVal = 1;
    let diceMax = 6;
    let diceAnimT = 0;
    let stepsLeft = 0;
    let hopProgress = 0;
    let hopFrom = 0;
    let hopTo = 0;
    let eventBanner = null; // { title, sub, color, timer }
    let shake = 0;
    let lastTs = performance.now();
    let rafId = null;

    function curPlayer() { return players[curTurnIdx]; }
    function isBotTurn() { return D.CONTROLLERS[curPlayer().ctrlIdx].isBot; }

    function showBanner(title, sub, color = '#facc15', dur = 1.6) {
      eventBanner = { title, sub, color, timer: dur, max: dur };
    }

    function renderActionBar() {
      if (phase === 'done') {
        statusEl.textContent = 'All players rolled — MINI-GAME TIME!!';
        actionsEl.innerHTML = '';
        return;
      }
      const p = curPlayer();
      const sc = D.SLOT_COLORS[curTurnIdx];
      const bot = isBotTurn();
      const boardItems = p.items.map((id, idx) => ({ id, idx })).filter(x => D.SHOP_ITEMS[x.id].scope === 'board');

      if (phase === 'ready') {
        statusEl.innerHTML = `<span style="color:${sc.hex}">● ${escapeHtml(p.name)}'s Board Turn</span> · ${p.crowns} 👑 · ${p.coins} Coins`;
        if (bot) {
          actionsEl.innerHTML = `<span class="text-xs font-bold text-[var(--muted-foreground)] px-2">NPC rolling dice...</span>`;
        } else {
          actionsEl.innerHTML = `
            ${boardItems.map(bi => {
              const it = D.SHOP_ITEMS[bi.id];
              return `<button type="button" data-use-bitem="${bi.idx}" class="act-btn h-9 px-3 rounded-lg text-xs font-extrabold text-white cursor-pointer" style="background:${it.color}">${it.icon} ${it.name}</button>`;
            }).join('')}
            <button id="btn-roll-dice" type="button" class="act-btn h-10 px-5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-extrabold cursor-pointer flex items-center gap-2">
              <span>🎲 ROLL DICE!</span>
              <span class="kbd-chip hidden sm:inline-flex" style="background:transparent;border-color:currentColor;color:inherit;opacity:0.75">Space</span>
            </button>
          `;
          actionsEl.querySelectorAll('[data-use-bitem]').forEach(b => {
            b.addEventListener('click', () => useBoardItem(Number(b.getAttribute('data-use-bitem'))));
          });
          const rollBtn = document.getElementById('btn-roll-dice');
          if (rollBtn) rollBtn.addEventListener('click', triggerRoll);
        }
      } else if (phase === 'hopping') {
        statusEl.innerHTML = `<span style="color:${sc.hex}">${escapeHtml(p.name)}</span> rolled a <strong class="font-mono">${diceVal}</strong>! (${stepsLeft} left)`;
        actionsEl.innerHTML = '';
      } else {
        actionsEl.innerHTML = '';
      }
    }

    function escapeHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

    function useBoardItem(slotIdx) {
      if (phase !== 'ready') return;
      const p = curPlayer();
      const id = p.items[slotIdx];
      p.items.splice(slotIdx, 1);
      if (id === 'turbo_dice') {
        diceMax = 10;
        A.perfect();
        particles.burst(vis[curTurnIdx].x, vis[curTurnIdx].y, '#facc15', 18, 180);
        particles.text(vis[curTurnIdx].x, vis[curTurnIdx].y - 36, 'TURBO DICE (2–10)!', '#facc15', 16);
      } else if (id === 'coin_boost') {
        p._coinDouble = true;
        A.coin();
        particles.burst(vis[curTurnIdx].x, vis[curTurnIdx].y, '#10b981', 18, 180);
        particles.text(vis[curTurnIdx].x, vis[curTurnIdx].y - 36, '2× COIN BOOST!', '#10b981', 16);
      } else if (id === 'swap_remote') {
        // Swap spots with the rival closest to the Golden Crown!
        const crownIdx = state.board.crownTile;
        const distToCrown = (t) => (crownIdx - t + LOOP.length) % LOOP.length;
        const rivals = players.map((rp, idx) => ({ idx, d: distToCrown(rp.tile) })).filter(r => r.idx !== curTurnIdx).sort((a, b) => a.d - b.d);
        if (rivals.length) {
          const rIdx = rivals[0].idx;
          const tmp = p.tile;
          p.tile = players[rIdx].tile;
          players[rIdx].tile = tmp;
          vis[curTurnIdx].x = LOOP[p.tile].x; vis[curTurnIdx].y = LOOP[p.tile].y;
          vis[rIdx].x = LOOP[players[rIdx].tile].x; vis[rIdx].y = LOOP[players[rIdx].tile].y;
          A.warp(); shake = 0.22;
          particles.ring(vis[curTurnIdx].x, vis[curTurnIdx].y, '#a855f7', 80, 0.45);
          particles.ring(vis[rIdx].x, vis[rIdx].y, '#a855f7', 80, 0.45);
          particles.text(vis[curTurnIdx].x, vis[curTurnIdx].y - 36, `SWAPPED WITH ${players[rIdx].name}!`, '#c084fc', 16);
        }
      } else if (id === 'trap') {
        // Blast the current richest rival!
        const rivals = players.map((rp, idx) => ({ idx, coins: rp.coins })).filter(r => r.idx !== curTurnIdx).sort((a, b) => b.coins - a.coins);
        if (rivals.length) {
          const target = players[rivals[0].idx];
          const lost = Math.min(target.coins, 15);
          target.coins -= lost;
          A.boom(); shake = 0.25;
          particles.burst(vis[rivals[0].idx].x, vis[rivals[0].idx].y, '#ef4444', 22, 220);
          particles.text(vis[rivals[0].idx].x, vis[rivals[0].idx].y - 30, `BOMB! -${lost}c`, '#ef4444', 17);
        }
      }
      onUpdateHud();
      renderActionBar();
    }

    function triggerRoll() {
      if (phase !== 'ready') return;
      A.unlock();
      diceVal = diceMax === 10 ? (2 + Math.floor(Math.random() * 9)) : (1 + Math.floor(Math.random() * 6));
      diceMax = 6;
      phase = 'dice_bonk';
      diceAnimT = 0;
      A.boing();
      renderActionBar();
    }

    function beginHopStep() {
      const p = curPlayer();
      hopFrom = p.tile;
      hopTo = (p.tile + 1) % LOOP.length;
      hopProgress = 0;
      const a = LOOP[hopFrom], b = LOOP[hopTo];
      vis[curTurnIdx].facing = b.x >= a.x ? 1 : -1;
      A.hop(diceVal - stepsLeft);
    }

    function checkCrownClaim(tileIdx) {
      const p = curPlayer();
      if (tileIdx !== state.board.crownTile) return false;
      if (p.coins >= 40) {
        p.coins -= 40;
        p.crowns += 1;
        A.crown();
        shake = 0.28;
        const t = LOOP[tileIdx];
        particles.burst(t.x, t.y, '#facc15', 32, 240, 6, 0.8);
        particles.ring(t.x, t.y, '#facc15', 95, 0.55);
        particles.text(t.x, t.y - 44, '+1 GOLDEN CROWN!!', '#facc15', 22, 1.3);
        state.board.crownTile = pickNewCrownTile(tileIdx);
        if (typeof onCrownClaimed === 'function') onCrownClaimed(curTurnIdx);
        onUpdateHud();
        return true;
      } else {
        const t = LOOP[tileIdx];
        particles.text(t.x, t.y - 34, `Need 40c for Crown! (${p.coins}c)`, '#cbd5e1', 14, 1.0);
        return false;
      }
    }

    function resolveTileLanding() {
      const p = curPlayer();
      const tile = LOOP[p.tile];
      const pirateMult = (D.CLASSES[p.classIdx].id === 'pirate' ? 1.3 : 1) * (p._coinDouble ? 2 : 1);
      p._coinDouble = false;
      phase = 'event';
      let openShopAfter = false;

      if (tile.type === 'coin' || tile.type === 'start') {
        const amt = Math.round((tile.type === 'start' ? 20 : 15) * pirateMult);
        p.coins += amt; A.coin();
        particles.burst(tile.x, tile.y, '#facc15', 16, 160);
        particles.text(tile.x, tile.y - 34, `+${amt} COINS!`, '#facc15', 18);
        showBanner(`+${amt} COINS!`, `${p.name} scoops up island loot!`, '#3b82f6', 1.25);
      } else if (tile.type === 'gold') {
        const amt = Math.round(25 * pirateMult);
        p.coins += amt; A.perfect();
        particles.burst(tile.x, tile.y, '#fde047', 24, 200);
        particles.text(tile.x, tile.y - 36, `JACKPOT +${amt}c!`, '#fde047', 20);
        showBanner(`GOLD JACKPOT +${amt}c!`, `${p.name} hit the shiny stash!`, '#eab308', 1.35);
      } else if (tile.type === 'warp') {
        const dest = (state.board.crownTile - 2 + LOOP.length) % LOOP.length;
        p.tile = dest;
        vis[curTurnIdx].x = LOOP[dest].x; vis[curTurnIdx].y = LOOP[dest].y;
        p.coins += 10; A.warp(); shake = 0.22;
        particles.ring(LOOP[dest].x, LOOP[dest].y, '#38bdf8', 90, 0.5);
        particles.burst(LOOP[dest].x, LOOP[dest].y, '#38bdf8', 22, 200);
        showBanner('🚀 WARP CANNON BLAST!', `${p.name} rocketed right next to the Golden Crown (+10c)!`, '#0284c7', 1.5);
      } else if (tile.type === 'duel') {
        const rivals = players.map((rp, idx) => ({ idx, coins: rp.coins })).filter(r => r.idx !== curTurnIdx).sort((a, b) => b.coins - a.coins);
        if (rivals.length) {
          const rIdx = rivals[0].idx;
          const r1 = 1 + Math.floor(Math.random() * 6), r2 = 1 + Math.floor(Math.random() * 6);
          if (r1 >= r2) {
            const win = Math.min(20, Math.max(10, players[rIdx].coins));
            players[rIdx].coins = Math.max(0, players[rIdx].coins - win);
            p.coins += win; A.parry();
            particles.burst(tile.x, tile.y, '#facc15', 22, 200);
            showBanner(`⚔️ DUEL WIN (${r1} vs ${r2})!`, `${p.name} bested ${players[rIdx].name} and took +${win} Coins!`, '#ea580c', 1.55);
          } else {
            const lose = Math.min(10, p.coins);
            p.coins -= lose; players[rIdx].coins += lose; A.bonk();
            showBanner(`⚔️ DUEL UPSET (${r1} vs ${r2})!`, `${players[rIdx].name} won the clash for ${lose} Coins!`, '#dc2626', 1.55);
          }
        }
      } else if (tile.type === 'trap') {
        const lost = Math.min(p.coins, D.CLASSES[p.classIdx].id === 'tank' ? 8 : 12);
        p.coins -= lost; A.boom(); shake = 0.25;
        particles.burst(tile.x, tile.y, '#ef4444', 22, 210);
        particles.text(tile.x, tile.y - 34, `TRAP! -${lost}c`, '#ef4444', 18);
        showBanner(`TRAP TILE! -${lost} Coins`, `${p.name} stepped on a sneaky spring bomb!`, '#dc2626', 1.35);
      } else if (tile.type === 'chaos') {
        const roll = Math.random();
        A.zap();
        if (roll < 0.34) {
          players.forEach((pl, i) => { pl.coins += 12; particles.burst(vis[i].x, vis[i].y, '#facc15', 10, 140); });
          showBanner('CHAOS: COIN SHOWER!', 'Every player on the island gets +12 Coins!', '#a855f7', 1.5);
        } else if (roll < 0.67) {
          const itemIds = Object.keys(D.SHOP_ITEMS);
          const gift = itemIds[Math.floor(Math.random() * itemIds.length)];
          if (p.items.length < 3) p.items.push(gift);
          else p.coins += 20;
          showBanner('MYSTERY CRATE!', `${p.name} found a free ${D.SHOP_ITEMS[gift].icon} ${D.SHOP_ITEMS[gift].name}!`, '#a855f7', 1.5);
        } else {
          // Steal 12 coins from richest rival
          const rivals = players.map((rp, idx) => ({ idx, coins: rp.coins })).filter(r => r.idx !== curTurnIdx).sort((a, b) => b.coins - a.coins);
          if (rivals.length && rivals[0].coins > 0) {
            const amt = Math.min(12, rivals[0].coins);
            players[rivals[0].idx].coins -= amt;
            p.coins += amt;
            showBanner('CHAOS: BANDIT STEAL!', `${p.name} swiped ${amt} Coins from ${players[rivals[0].idx].name}!`, '#ec4899', 1.5);
          } else {
            p.coins += 18;
            showBanner('LUCKY FIND!', `${p.name} dug up +18 buried Coins!`, '#a855f7', 1.4);
          }
        }
      } else if (tile.type === 'shop') {
        if (!isBotTurn()) {
          openShopAfter = true;
          showBanner('BLACK MARKET SHOP!', `${p.name} entered the tactical gear stall!`, '#0fa39f', 1.0);
        } else {
          // Bot buys an item if affordable
          const buyable = Object.values(D.SHOP_ITEMS).filter(it => it.cost <= p.coins && it.id !== 'trap');
          if (buyable.length && p.items.length < 3) {
            const pick = buyable[Math.floor(Math.random() * buyable.length)];
            p.coins -= pick.cost; p.items.push(pick.id); A.buy();
            showBanner('NPC SHOPPED!', `${p.name} bought ${pick.icon} ${pick.name}!`, '#0fa39f', 1.25);
          } else {
            p.coins += 10;
            showBanner('SHOP BONUS!', `${p.name} got +10c cashback!`, '#0fa39f', 1.1);
          }
        }
      }

      onUpdateHud();
      const waitMs = openShopAfter ? 950 : 1450;
      const tid = setTimeout(() => {
        if (openShopAfter) {
          onOpenShop(curTurnIdx, () => finishPlayerBoardTurn());
        } else {
          finishPlayerBoardTurn();
        }
      }, waitMs);
      registerCleanup(() => clearTimeout(tid));
    }

    function finishPlayerBoardTurn() {
      curTurnIdx++;
      state.board.turnIdx = curTurnIdx;
      if (curTurnIdx >= state.playerCount) {
        state.board.turnIdx = 0;
        phase = 'done';
        A.finish();
        showBanner('MINI-GAME TIME!!', 'All players moved — get ready for the Arena Clash!', '#f05228', 1.8);
        renderActionBar();
        const tid = setTimeout(() => onRoundComplete(), 1650);
        registerCleanup(() => clearTimeout(tid));
      } else {
        phase = 'ready';
        renderActionBar();
        maybeAutoBotRoll();
      }
    }

    function maybeAutoBotRoll() {
      if (phase === 'ready' && isBotTurn()) {
        const tid = setTimeout(() => {
          if (phase !== 'ready') return;
          const p = curPlayer();
          const tdIdx = p.items.indexOf('turbo_dice');
          if (tdIdx >= 0 && Math.random() < 0.6) useBoardItem(tdIdx);
          triggerRoll();
        }, 700);
        registerCleanup(() => clearTimeout(tid));
      }
    }

    function drawBoard(now) {
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      if (shake > 0) ctx.translate((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 7);

      // Rich Ocean Background with animated water ripples
      const ocean = ctx.createLinearGradient(0, 0, 0, H);
      ocean.addColorStop(0, '#0c2745');
      ocean.addColorStop(1, '#081b33');
      ctx.fillStyle = ocean;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(56,189,248,0.14)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const wy = 40 + i * 62;
        const wx = ((now * 0.025 + i * 130) % (W + 120)) - 60;
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 30, wy - 6, wx + 60, wy); ctx.stroke();
      }

      // Main Island Landmass (layered tropical + volcanic arena island!)
      ctx.fillStyle = '#d97706'; // warm sandy beach rim
      G.roundRect(ctx, 42, 46, W - 84, H - 92, 68); ctx.fill();
      ctx.fillStyle = '#15803d'; // lush grass interior
      G.roundRect(ctx, 56, 60, W - 112, H - 120, 56); ctx.fill();
      ctx.fillStyle = '#166534'; // inner valley shadow
      G.roundRect(ctx, 165, 148, W - 330, H - 296, 40); ctx.fill();

      // Centerpiece Landmark: Mini Hamster Arena Stadium + Volcano Peak + Palm Trees!
      const cx = W / 2, cy = H / 2;
      const sway = Math.sin(now / 700) * 5;
      // Swaying tropical palm trees in the 4 inner corners
      [[205, 192], [695, 192], [205, 336], [695, 336]].forEach(([tx, ty], i) => {
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(tx, ty + 14); ctx.quadraticCurveTo(tx + sway * 0.4, ty, tx + sway * 0.6, ty - 14); ctx.stroke();
        ctx.fillStyle = '#22c55e';
        for (let a = 0; a < 5; a++) {
          const ang = (a / 5) * Math.PI * 2 + sway * 0.04 + i;
          ctx.beginPath(); ctx.ellipse(tx + sway * 0.6 + Math.cos(ang) * 11, ty - 14 + Math.sin(ang) * 7, 10, 4, ang, 0, Math.PI * 2); ctx.fill();
        }
      });
      // Mini volcano on left of center with lava flow & rising smoke puffs
      ctx.fillStyle = '#44403c';
      ctx.beginPath(); ctx.moveTo(cx - 175, cy + 56); ctx.lineTo(cx - 125, cy - 32); ctx.lineTo(cx - 85, cy - 32); ctx.lineTo(cx - 35, cy + 56); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ea580c';
      ctx.beginPath(); ctx.moveTo(cx - 114, cy - 30); ctx.lineTo(cx - 98, cy - 30); ctx.lineTo(cx - 90, cy + 12); ctx.lineTo(cx - 108, cy + 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fb923c';
      ctx.beginPath(); ctx.ellipse(cx - 105, cy - 31, 20 + Math.sin(now / 260) * 2, 6, 0, 0, Math.PI * 2); ctx.fill();
      for (let s = 0; s < 3; s++) {
        const sp = ((now / 1800) + s / 3) % 1;
        ctx.fillStyle = `rgba(226,232,240,${(1 - sp) * 0.32})`;
        ctx.beginPath(); ctx.arc(cx - 105 + Math.sin(sp * 5 + s) * 10, cy - 42 - sp * 46, 7 + sp * 10, 0, Math.PI * 2); ctx.fill();
      }
      // Center Emblem Banner
      ctx.fillStyle = 'rgba(15,23,42,0.82)';
      G.roundRect(ctx, cx - 15, cy - 52, 200, 104, 18); ctx.fill();
      ctx.strokeStyle = 'rgba(250,204,21,0.5)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#facc15'; ctx.font = '900 13px -apple-system, sans-serif'; ctx.textAlign = 'center';
      const roundNum = state.round ?? ((state.roundIdx ?? 0) + 1);
      ctx.fillText(`ROUND ${roundNum} / ${state.totalRounds}`, cx + 85, cy - 26);
      ctx.fillStyle = '#ffffff'; ctx.font = '800 17px -apple-system, sans-serif';
      ctx.fillText('HAMSTER ISLAND', cx + 85, cy + 2);
      ctx.fillStyle = '#94a3b8'; ctx.font = '700 12px -apple-system, sans-serif';
      ctx.fillText('40 Coins = 1 Golden Crown 👑', cx + 85, cy + 28);

      // Connecting glowing track road between tiles
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 10;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      LOOP.forEach((t, i) => i === 0 ? ctx.moveTo(t.x, t.y) : ctx.lineTo(t.x, t.y));
      ctx.closePath();
      ctx.stroke();

      // Draw all 20 Tiles
      LOOP.forEach((t, idx) => {
        const st = TILE_STYLE[t.type];
        const isCrown = idx === state.board.crownTile;
        ctx.save();
        // Tile shadow
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.beginPath(); ctx.ellipse(t.x, t.y + 5, 25, 19, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = isCrown ? '#facc15' : st.fill;
        ctx.strokeStyle = isCrown ? '#ffffff' : st.stroke;
        ctx.lineWidth = isCrown ? 3.5 : 2.5;
        ctx.beginPath(); ctx.ellipse(t.x, t.y, 24, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.fillStyle = isCrown ? '#18181b' : st.txt;
        ctx.font = '900 11px ui-monospace, monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(isCrown ? '40c' : t.label, t.x, t.y + 1);

        // Floating Golden Crown above the Crown Tile!
        if (isCrown) {
          const bob = Math.sin(now / 240) * 6;
          G.drawCrownIcon(ctx, t.x, t.y - 30 + bob, 1.15);
        }
        ctx.restore();
      });

      // Draw All 2–8 Fighters on the Board (fanned cleanly in a ring if sharing a tile!)
      const tileCounts = {};
      players.forEach((p, idx) => {
        const key = `${Math.round(vis[idx].x)},${Math.round(vis[idx].y)}`;
        const slot = tileCounts[key] || 0;
        tileCounts[key] = slot + 1;
        const ringAng = slot * 1.15;
        const ringRad = slot === 0 ? 0 : (slot <= 4 ? 16 : 26);
        const ox = Math.cos(ringAng) * ringRad;
        const oy = Math.sin(ringAng) * (ringRad * 0.6);
        const isCur = idx === curTurnIdx && phase !== 'done';
        const idleBob = isCur && phase === 'ready' ? Math.abs(Math.sin(now / 260)) * 6 : 0;

        G.drawFighter(ctx, vis[idx].x + ox, vis[idx].y - 16 - vis[idx].hopY - idleBob + oy, p, idx, {
          scale: isCur ? 0.9 : (players.length > 5 ? 0.68 : 0.78),
          facing: vis[idx].facing,
          runCycle: phase === 'hopping' && isCur ? now / 50 : now / 260,
          expression: isCur ? 'excited' : 'happy',
          nameTag: p.name
        });

        // Floating Spinning Arcade Dice Block above the active player!
        if (isCur && (phase === 'ready' || phase === 'dice_bonk')) {
          const dy = vis[idx].y - 84 + Math.sin(now / 180) * 5 - (phase === 'dice_bonk' ? Math.sin(diceAnimT * Math.PI) * 26 : 0);
          const shownNum = phase === 'ready' ? (1 + Math.floor(now / 110) % diceMax) : diceVal;
          ctx.save();
          ctx.translate(vis[idx].x + ox, dy);
          if (phase === 'ready') ctx.rotate(Math.sin(now / 220) * 0.12);
          ctx.fillStyle = diceMax === 10 ? '#facc15' : '#ffffff';
          ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
          G.roundRect(ctx, -20, -20, 40, 40, 9); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#18181b'; ctx.font = '900 22px ui-monospace, monospace';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(String(shownNum), 0, 1);
          ctx.restore();
        }
      });

      particles.draw(ctx);

      // Event Banner Overlay
      if (eventBanner && eventBanner.timer > 0) {
        const k = Math.min(1, eventBanner.timer / 0.25);
        ctx.save();
        ctx.globalAlpha = k;
        ctx.fillStyle = 'rgba(10,12,18,0.9)';
        G.roundRect(ctx, W / 2 - 220, 14, 440, 62, 16); ctx.fill();
        ctx.strokeStyle = eventBanner.color; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = eventBanner.color; ctx.font = '900 18px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(eventBanner.title, W / 2, 37);
        ctx.fillStyle = '#f8fafc'; ctx.font = '700 13px -apple-system, sans-serif';
        ctx.fillText(eventBanner.sub, W / 2, 58);
        ctx.restore();
      }

      ctx.restore();
    }

    function tick(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (shake > 0) shake -= dt;
      if (eventBanner && eventBanner.timer > 0) eventBanner.timer -= dt;
      particles.update(dt);

      if (phase === 'dice_bonk') {
        diceAnimT += dt * 3.2;
        vis[curTurnIdx].hopY = Math.sin(Math.min(1, diceAnimT) * Math.PI) * 34;
        if (diceAnimT >= 1) {
          vis[curTurnIdx].hopY = 0;
          A.diceHit();
          particles.burst(vis[curTurnIdx].x, vis[curTurnIdx].y - 68, '#facc15', 18, 190);
          particles.text(vis[curTurnIdx].x, vis[curTurnIdx].y - 78, `ROLLED ${diceVal}!`, '#facc15', 22);
          stepsLeft = diceVal;
          phase = 'hopping';
          renderActionBar();
          beginHopStep();
        }
      } else if (phase === 'hopping') {
        hopProgress += dt * 4.4;
        const a = LOOP[hopFrom], b = LOOP[hopTo];
        const t = Math.min(1, hopProgress);
        vis[curTurnIdx].x = a.x + (b.x - a.x) * t;
        vis[curTurnIdx].y = a.y + (b.y - a.y) * t;
        vis[curTurnIdx].hopY = Math.sin(t * Math.PI) * 26;

        if (hopProgress >= 1) {
          curPlayer().tile = hopTo;
          vis[curTurnIdx].x = b.x; vis[curTurnIdx].y = b.y; vis[curTurnIdx].hopY = 0;
          stepsLeft--;
          checkCrownClaim(hopTo);
          renderActionBar();
          if (stepsLeft > 0) {
            beginHopStep();
          } else {
            resolveTileLanding();
          }
        }
      }

      drawBoard(now);
      rafId = requestAnimationFrame(tick);
    }

    const onKey = e => {
      if (e.code === 'Space' && !e.repeat && phase === 'ready' && !isBotTurn()) {
        e.preventDefault();
        triggerRoll();
      }
    };
    window.addEventListener('keydown', onKey);
    registerCleanup(() => { window.removeEventListener('keydown', onKey); cancelAnimationFrame(rafId); });

    renderActionBar();
    maybeAutoBotRoll();
    rafId = requestAnimationFrame(tick);
  }

  return { mount, pickNewCrownTile };
})();
