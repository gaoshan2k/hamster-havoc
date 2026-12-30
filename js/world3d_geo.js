// 5× EVEN BIGGER REAL-WORLD 3D CONTINENT (5400m × 4000m · 10 Ground Biomes + Crystal Canyon + 6 Lakes + Coral Ocean + High Sky Kingdom!)
// 10× BIGGER PAWVILLE METROPOLIS (440m × 380m!) with Downtown Skyscrapers, 14 Neon Shops, Pawville Grand Zoo & Paw Palace Pet Store!
// Ultra-Fast Instanced 3D Nature + 360 Stealth Hiding Bushes (Player, Predators & Humans can hide inside!)
window.HH = window.HH || {};

window.HH.WORLD3D_GEO = (() => {
  const HALF_W = 2700;  // 5,400m wide (-2700 .. +2700) — 5× BIGGER MAP AREA!
  const HALF_D = 2000;  // 4,000m deep (-2000 .. +2000)
  const WATER_Y = -0.35;

  // 10× BIGGER Pawville Metropolis (440m × 380m = 167,200 m²!) + Expanded Frostport & Oasis Cities!
  const CITIES = [
    { id: 'pawville',  name: 'Pawville Metropolis', biome: 'meadow', x: 160,  z: -40,  rx: 220, rz: 190, baseH: 2.2 },
    { id: 'frostport', name: 'Frostport City',      biome: 'arctic', x: 1120, z: -840, rx: 95,  rz: 80,  baseH: 3.6 },
    { id: 'oasis',     name: 'Oasis City',          biome: 'desert', x: 340,  z: 820,  rx: 95,  rz: 80,  baseH: 2.4 }
  ];

  // Key Pawville Metropolis Districts (Zoo, Pet Store & Shopping Strip!)
  const ZOO_POS      = { x: 292, z: -145, rx: 74, rz: 66 };
  const PETSTORE_POS = { x: 292, z: 66,   rx: 68, rz: 54 };
  const SHOPS_POS    = { x: 75,  z: 32 };

  // 6 Deep Scenic 3D Lakes across the 5× continent (including Sapphire Crystal Lake!)
  const LAKES = [
    { id: 'emerald_lake', name: 'Crystal Emerald Lake',  x: -940,  z: -80,   r: 120, depth: -14.5 },
    { id: 'glacial_lake', name: 'Frozen Glacial Lake',   x: 1420,  z: -480,  r: 110, depth: -13.5 },
    { id: 'koi_lake',     name: 'Bamboo Koi Lake',       x: 960,   z: 720,   r: 100, depth: -12.5 },
    { id: 'oasis_pond',   name: 'Desert Oasis Lake',     x: 540,   z: 820,   r: 52,  depth: -9.5  },
    { id: 'crystal_lake', name: 'Sapphire Crystal Lake', x: -1820, z: -1280, r: 115, depth: -15.0 },
    { id: 'bayou_lake',   name: 'Emerald Bayou Lake',    x: -1180, z: 660,   r: 95,  depth: -12.0 }
  ];

  const LANDMARKS = [
    { id: 'temple',  name: 'Ancient Jungle Ziggurat', biome: 'jungle',  x: -1120, z: -620,  r: 30 },
    { id: 'spire',   name: 'Arctic Aurora Citadel',   biome: 'arctic',  x: 1620,  z: -1120, r: 28 },
    { id: 'pyramid', name: 'Great Golden Pyramid',    biome: 'desert',  x: -540,  z: 880,   r: 34 },
    { id: 'crystal', name: 'Grand Amethyst Citadel',  biome: 'crystal', x: -1560, z: -1020, r: 30 }
  ];

  // Underwater Ocean & Dive Lagoon Landmarks
  const OCEAN_SITES = {
    lagoon:    { x: -290, z: -40,  y: -12 }, // Deep dive lagoon right west of Pawville Metropolis!
    shipwreck: { x: 260,  z: 1440, y: -15 },
    atlantis:  { x: -210, z: 1580, y: -18 }
  };

  // BIGGER & HIGHER FLOATING 3D SKY KINGDOM (11 Huge Floating Islands at Y = 112m–142m!)
  const SKY_ISLANDS = [
    { id: 'palace',  name: 'Grand Sky Palace',     x: 160, z: -40,  y: 118, r: 58, palace: true },
    { id: 'east_g',  name: 'Sunbeam Terrace',      x: 260, z: -30,  y: 116, r: 32, tree: 'gold' },
    { id: 'west_g',  name: 'Sakura Cloud Isle',    x: 60,  z: -28,  y: 116, r: 32, tree: 'sakura' },
    { id: 'north_s', name: 'Aurora Aerie',         x: 162, z: -144, y: 126, r: 34, tree: 'gold' },
    { id: 'south_s', name: 'Cloudwatch Roost',     x: 158, z: 62,   y: 112, r: 30, tree: 'gold' },
    { id: 'ne_isle', name: 'Starlight Spire',      x: 256, z: -128, y: 132, r: 28, tree: 'sakura' },
    { id: 'nw_isle', name: 'Windcrest Sanctuary',  x: 64,  z: -122, y: 130, r: 28, tree: 'gold' },
    { id: 'se_isle', name: 'Sky Lake Gardens',     x: 250, z: 54,   y: 120, r: 30, tree: 'gold', hasLake: true },
    { id: 'sw_isle', name: 'Zephyr Citadel',       x: 68,  z: 52,   y: 122, r: 28, tree: 'sakura' },
    { id: 'high_n',  name: 'Celestial Crown Peak', x: 160, z: -215, y: 142, r: 26, tree: 'gold' },
    { id: 'far_e',   name: 'Golden Griffin Perch', x: 332, z: -72,  y: 136, r: 24, tree: 'sakura' }
  ];

  // 8 Giant Swirling Thermal Wind Updraft Columns reaching up to the 118m+ Sky Kingdom!
  const UPDRAFTS = [
    { x: 435,   z: 18,    r: 10.5, topY: 138 },
    { x: -1450, z: 120,   r: 10.5, topY: 138 },
    { x: 1450,  z: 140,   r: 10.5, topY: 138 },
    { x: 160,   z: -980,  r: 10.5, topY: 138 },
    { x: 820,   z: 540,   r: 10.5, topY: 138 },
    { x: -1520, z: -980,  r: 10.5, topY: 138 },
    { x: -620,  z: 880,   r: 10.5, topY: 138 },
    { x: 1580,  z: -1020, r: 10.5, topY: 138 }
  ];

  // Scenic Animal Den on the lush meadow ridge overlooking Pawville Metropolis, Pet Store & Skyscrapers!
  const DEN_POS = { x: 428, z: 82 };

  function riverX(z) {
    return -355 + Math.sin(z * 0.0032) * 125 + Math.cos(z * 0.0017) * 65;
  }

  function riverHalfWidth(z) {
    const lagoonBoost = Math.exp(-Math.pow((z + 40) / 95, 2)) * 34;
    const mouthBoost = smoothstep(860, 1260, z) * 95;
    return 28 + Math.sin(z * 0.007) * 6 + lagoonBoost + mouthBoost;
  }

  function jungleTribZ(x) {
    return -380 + (x + 360) * 0.22 + Math.sin(x * 0.007) * 65;
  }

  function isInJungleBranch(x, z) {
    if (x < -2250 || x > riverX(z) + 20) return false;
    return Math.abs(z - jungleTribZ(x)) < 22;
  }

  function oceanCoastZ(x) {
    return 1160 + Math.sin(x * 0.0026) * 95 + Math.cos(x * 0.0054) * 48;
  }

  function isInOcean(x, z) {
    return z > oceanCoastZ(x);
  }

  function isInRiver(x, z) {
    return (Math.abs(x - riverX(z)) < riverHalfWidth(z) && z < oceanCoastZ(x) + 45) || isInJungleBranch(x, z);
  }

  function isInLake(x, z) {
    for (let i = 0; i < LAKES.length; i++) {
      const lk = LAKES[i];
      if (Math.hypot(x - lk.x, z - lk.z) < lk.r) return true;
    }
    return false;
  }

  function isWaterAt(x, z) {
    return isInOcean(x, z) || isInRiver(x, z) || isInLake(x, z);
  }

  function smoothstep(e0, e1, v) {
    const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  }

  // 10 Distinct Ground Biomes (+ NEW 💎 Crystal Canyon!) + Deep Coral Ocean!
  function getBiome(x, z) {
    if (isInOcean(x, z)) return 'ocean';

    const md = Math.hypot((x - 160) * 0.88, (z + 40) * 1.02) + Math.sin(x * 0.009) * 28 + Math.cos(z * 0.009) * 28;
    if (md < 470) return 'meadow';

    const wWave = Math.sin(z * 0.0052) * 85;
    const zWave = Math.cos(x * 0.0052) * 70;

    // NEW BIOME: 💎 CRYSTAL CANYON (Dramatic Far Northwest Geode Highlands!)
    if (x < -1080 + wWave && z < -540 + zWave) return 'crystal';

    if (z < -520 + zWave && x > -560 + wWave && x < 620 + wWave) return 'mushroom';
    if (x > 520 + wWave && x < 1460 + wWave && z > 270 + zWave && z < 1120 + zWave) return 'bamboo';
    if (x < -1260 + wWave && z > -540 + zWave && z < 560 + zWave) return 'sakura';
    if (x > 1320 + wWave && z > -480 + zWave && z < 620 + zWave) return 'volcano';
    if (x < -1060 + wWave && z >= 560 + zWave) return 'swamp';
    if (z > 460 + Math.sin(x * 0.0038) * 75) return 'desert';
    if (x < -60 + Math.sin(z * 0.0035) * 90) return 'jungle';
    return 'arctic';
  }

  function biomeWeights(x, z) {
    const md = Math.hypot((x - 160) * 0.88, (z + 40) * 1.02);
    const wMeadow = 1 - smoothstep(420, 540, md);

    const wCrystal = (1 - wMeadow) * (1 - smoothstep(-1180, -980, x)) * (1 - smoothstep(-640, -440, z));
    const wMushroom = (1 - wMeadow) * (1 - wCrystal) * (1 - smoothstep(-620, -440, z)) * smoothstep(-660, -460, x) * (1 - smoothstep(520, 720, x));
    const wBamboo = (1 - wMeadow) * smoothstep(440, 620, x) * (1 - smoothstep(1360, 1560, x)) * smoothstep(200, 360, z) * (1 - smoothstep(1040, 1200, z));
    const wSakura = (1 - wMeadow) * (1 - wCrystal) * (1 - smoothstep(-1360, -1160, x)) * smoothstep(-620, -440, z) * (1 - smoothstep(480, 640, z));
    const wVolcano = (1 - wMeadow) * smoothstep(1220, 1420, x) * smoothstep(-560, -380, z) * (1 - smoothstep(540, 700, z));
    const wSwamp = (1 - wMeadow) * (1 - smoothstep(-1160, -960, x)) * smoothstep(480, 640, z);

    const specialSum = Math.min(1, wMeadow + wCrystal + wMushroom + wBamboo + wSakura + wVolcano + wSwamp);
    const rem = Math.max(0, 1 - specialSum);

    const desertLine = 460 + Math.sin(x * 0.0038) * 75;
    const wDesertRaw = smoothstep(desertLine - 110, desertLine + 110, z);
    const jungleLine = -60 + Math.sin(z * 0.0035) * 90;
    const wJungleRaw = 1 - smoothstep(jungleLine - 110, jungleLine + 110, x);

    const wDesert = rem * wDesertRaw;
    const remNorth = rem * (1 - wDesertRaw);
    const wJungle = remNorth * wJungleRaw;
    const wArctic = remNorth * (1 - wJungleRaw);

    const total = wMeadow + wCrystal + wMushroom + wBamboo + wSakura + wVolcano + wSwamp + wDesert + wJungle + wArctic || 1;
    return {
      meadow: wMeadow / total,
      crystal: wCrystal / total,
      mushroom: wMushroom / total,
      bamboo: wBamboo / total,
      sakura: wSakura / total,
      volcano: wVolcano / total,
      swamp: wSwamp / total,
      desert: wDesert / total,
      jungle: wJungle / total,
      arctic: wArctic / total
    };
  }

  // Continuous 3D Elevation (Land Peaks up to +44m, Crystal Canyon Ridges, Underwater Ocean, Rivers & 6 Deep Lakes down to -21m!)
  function getHeight(x, z) {
    const bw = biomeWeights(x, z);

    const n1 = Math.sin(x * 0.0046) * Math.cos(z * 0.0045) * 7.5;
    const n2 = Math.sin(x * 0.013 + 1.4) * Math.sin(z * 0.012 - 0.8) * 3.2;
    const n3 = Math.cos((x + z) * 0.032) * 1.1;

    const hMeadow = 2.4 + n1 * 0.32 + n2 * 0.38 + n3 * 0.25;
    const hJungle = 3.8 + Math.abs(Math.sin(x * 0.0045 + z * 0.0038)) * 11.5 + n2 * 1.1 + n3 * 0.8;
    const hArctic = 5.2 + Math.pow(Math.max(0, Math.sin(x * 0.0045 - 0.6) * Math.cos(z * 0.0048 + 0.5)), 1.4) * 28.0 + n1 * 0.75 + n2 * 0.9;
    const dune = Math.sin(x * 0.011 + z * 0.007 + Math.sin(z * 0.005) * 1.8) * 5.2;
    const hDesert = 3.0 + dune + Math.abs(n1) * 0.45 + n3 * 0.4;
    const hSakura = 4.2 + Math.sin(x * 0.006) * Math.sin(z * 0.006) * 7.8 + n2 * 0.75;
    const hVolcano = 5.8 + Math.pow(Math.abs(Math.sin(x * 0.0058 - 0.5) * Math.cos(z * 0.0062)), 1.2) * 22.0 + n3 * 1.2;
    const hSwamp = 0.85 + n2 * 0.42 + n3 * 0.25;
    const hMushroom = 4.5 + Math.sin(x * 0.007 + z * 0.006) * 6.2 + n2 * 0.9;
    const hBamboo = 3.5 + Math.abs(Math.cos(x * 0.006 - z * 0.005)) * 8.2 + n2 * 0.7;
    // Dramatic Stepped Crystal Canyon Mesas & Shimmering Gorges!
    const canyonRaw = Math.abs(Math.sin(x * 0.0055 - z * 0.0048)) * 18.0 + Math.cos(x * 0.014) * 3.5;
    const hCrystal = 4.6 + Math.floor(canyonRaw / 4.2) * 3.2 + (canyonRaw % 4.2) * 0.55 + n3 * 0.6;

    let h = hMeadow * bw.meadow + hJungle * bw.jungle + hArctic * bw.arctic + hDesert * bw.desert
          + hSakura * bw.sakura + hVolcano * bw.volcano + hSwamp * bw.swamp
          + hMushroom * bw.mushroom + hBamboo * bw.bamboo + hCrystal * bw.crystal;

    // Outer perimeter mountains (except Southern Open Coral Ocean coast!)
    const edgeX = Math.max(0, Math.abs(x) - (HALF_W - 140)) / 140;
    const edgeNorth = Math.max(0, -z - (HALF_D - 130)) / 130;
    const edge = Math.max(edgeX, edgeNorth);
    if (edge > 0) {
      const ridge = 1 + 0.45 * Math.sin(x * 0.024 + z * 0.022);
      h += edge * edge * 42 * ridge;
    }

    // Flatten expanded City pads cleanly (including 10× Pawville Metropolis!)
    for (let i = 0; i < CITIES.length; i++) {
      const c = CITIES[i];
      const dx = Math.max(0, Math.abs(x - c.x) - c.rx * 0.92);
      const dz = Math.max(0, Math.abs(z - c.z) - c.rz * 0.92);
      const d = Math.hypot(dx, dz);
      if (d < 55) {
        const blend = 1 - smoothstep(0, 55, d);
        h = h * (1 - blend) + c.baseH * blend;
      }
    }

    // Flatten Den clearing
    const denD = Math.hypot(x - DEN_POS.x, z - DEN_POS.z);
    if (denD < 26) {
      const blend = 1 - smoothstep(12, 26, denD);
      h = h * (1 - blend) + 2.2 * blend;
    }

    // Flatten landmark foundations
    for (let i = 0; i < LANDMARKS.length; i++) {
      const lm = LANDMARKS[i];
      const d = Math.hypot(x - lm.x, z - lm.z);
      if (d < lm.r + 30) {
        const blend = 1 - smoothstep(lm.r * 0.85, lm.r + 30, d);
        h = h * (1 - blend) + (lm.id === 'spire' ? 5.6 : lm.id === 'crystal' ? 6.2 : 3.4) * blend;
      }
    }

    // Carve Deep Winding 3D River & Pawville Dive Lagoon
    const rDist = Math.abs(x - riverX(z));
    const rW = riverHalfWidth(z);
    if (rDist < rW + 26) {
      const t = 1 - smoothstep(rW * 0.55, rW + 26, rDist);
      const bedY = -13.8 + Math.sin(z * 0.015) * 2.2 + Math.cos(x * 0.04) * 1.1;
      h = h * (1 - t) + bedY * t;
    }

    // Carve Jungle River Tributary branching west through Rainforest & Crystal border!
    if (x > -2300 && x < riverX(z) + 32) {
      const tbDist = Math.abs(z - jungleTribZ(x));
      if (tbDist < 40) {
        const endFade = smoothstep(-2300, -2140, x);
        const t = (1 - smoothstep(14, 40, tbDist)) * endFade;
        const bedY = -11.5 + Math.sin(x * 0.018) * 1.6;
        h = h * (1 - t) + bedY * t;
      }
    }

    // Carve 6 Deep Scenic Lakes!
    for (let i = 0; i < LAKES.length; i++) {
      const lk = LAKES[i];
      const ld = Math.hypot(x - lk.x, z - lk.z);
      if (ld < lk.r + 26) {
        const t = 1 - smoothstep(lk.r * 0.55, lk.r + 26, ld);
        const bed = lk.depth + Math.sin(x * 0.03) * Math.cos(z * 0.03) * 1.5;
        h = h * (1 - t) + bed * t;
      }
    }

    // Carve MASSIVE DEEP CORAL OCEAN along the Southern Coast (down to -21m depth!)
    const coast = oceanCoastZ(x);
    if (z > coast - 48) {
      const oT = smoothstep(coast - 48, coast + 110, z);
      const seaFloor = -17.8 + Math.sin(x * 0.008) * Math.cos(z * 0.008) * 3.6 + Math.sin(x * 0.025) * 1.2;
      h = h * (1 - oT) + seaFloor * oT;
    }

    return h;
  }

  function getSkyFloorAt(x, y, z) {
    let best = null;
    for (let i = 0; i < SKY_ISLANDS.length; i++) {
      const isl = SKY_ISLANDS[i];
      if (Math.hypot(x - isl.x, z - isl.z) <= isl.r * 0.96 && y >= isl.y - 3.5) {
        if (best === null || isl.y > best) best = isl.y;
      }
    }
    return best;
  }

  function isInSkyKingdom(x, y, z) {
    return y >= 98 && Math.hypot(x - 160, z + 45) < 255;
  }

  function makeRng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // =========================================================================
  // PROCEDURAL PBR CANVAS TEXTURES
  // =========================================================================
  function makeCanvasTex(size, drawFn, repX = 1, repY = 1) {
    const cv = document.createElement('canvas');
    cv.width = size; cv.height = size;
    const ctx = cv.getContext('2d');
    drawFn(ctx, size);
    const tex = new THREE.CanvasTexture(cv);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repX, repY);
    tex.anisotropy = 4;
    return tex;
  }

  function createTextures() {
    const rng = makeRng(42077);

    const terrainDetail = makeCanvasTex(256, (ctx, s) => {
      ctx.fillStyle = '#e8e8e8'; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 3200; i++) {
        const v = 212 + Math.floor(rng() * 44);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(rng() * s, rng() * s, 2 + rng() * 3, 2 + rng() * 3);
      }
      for (let i = 0; i < 450; i++) {
        ctx.fillStyle = rng() < 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.09)';
        ctx.beginPath(); ctx.arc(rng() * s, rng() * s, 1.5 + rng() * 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }, 175, 130);

    const bark = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#5c3c24'; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = rng() < 0.5 ? '#3f2614' : '#734d30';
        ctx.fillRect(rng() * s, 0, 2 + rng() * 5, s);
      }
    }, 1, 2);

    const brick = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#b7b0a6'; ctx.fillRect(0, 0, s, s);
      const rh = s / 8, cw = s / 4;
      for (let r = 0; r < 8; r++) {
        const off = (r % 2) * (cw * 0.5);
        for (let c = -1; c <= 4; c++) {
          const shade = 155 + Math.floor(rng() * 35);
          ctx.fillStyle = `rgb(${shade},${Math.floor(shade * 0.48)},${Math.floor(shade * 0.36)})`;
          ctx.fillRect(c * cw + off + 1.5, r * rh + 1.5, cw - 3, rh - 3);
        }
      }
    }, 2, 2);

    const planks = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#7c4f2b'; ctx.fillRect(0, 0, s, s);
      for (let r = 0; r < 8; r++) {
        const y = r * (s / 8);
        ctx.fillStyle = r % 2 ? '#8a5a33' : '#734826'; ctx.fillRect(0, y, s, s / 8 - 2);
        ctx.fillStyle = '#4a2d15'; ctx.fillRect(0, y + s / 8 - 2, s, 2);
      }
    }, 2, 2);

    const adobe = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#d9b589'; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 600; i++) {
        ctx.fillStyle = rng() < 0.5 ? 'rgba(130,85,45,0.09)' : 'rgba(255,244,220,0.12)';
        ctx.fillRect(rng() * s, rng() * s, 4 + rng() * 8, 3 + rng() * 5);
      }
    }, 2, 2);

    const shingles = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#3c4552'; ctx.fillRect(0, 0, s, s);
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 6; c++) {
          ctx.fillStyle = rng() < 0.5 ? '#4a5565' : '#313a47';
          ctx.fillRect(c * 22 + (r % 2) * 11, r * 16, 20, 14);
        }
      }
    }, 3, 2);

    const asphalt = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#2d333d'; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 900; i++) {
        const v = 36 + Math.floor(rng() * 34);
        ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`; ctx.fillRect(rng() * s, rng() * s, 2, 2);
      }
    }, 4, 4);

    const stone = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#8b8578'; ctx.fillRect(0, 0, s, s);
      for (let r = 0; r < 4; r++) {
        for (let c = -1; c <= 4; c++) {
          const v = 135 + Math.floor(rng() * 34);
          ctx.fillStyle = `rgb(${v},${v - 4},${v - 14})`;
          ctx.fillRect(c * 42 + (r % 2) * 24 + 2, r * 32 + 2, 38, 28);
        }
      }
    }, 4, 4);

    const marble = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(203,213,225,0.6)'; ctx.lineWidth = 2;
      for (let i = 0; i < 18; i++) {
        ctx.beginPath(); ctx.moveTo(rng() * s, rng() * s);
        ctx.quadraticCurveTo(rng() * s, rng() * s, rng() * s, rng() * s); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(250,204,21,0.32)'; ctx.lineWidth = 1.5; ctx.strokeRect(4, 4, s - 8, s - 8);
    }, 3, 3);

    const water = makeCanvasTex(256, (ctx, s) => {
      ctx.fillStyle = '#147eb0'; ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(186, 238, 255, 0.34)'; ctx.lineWidth = 3;
      for (let i = 0; i < 40; i++) {
        const r = 10 + rng() * 24;
        ctx.beginPath(); ctx.ellipse(rng() * s, rng() * s, r, r * 0.45, rng() * Math.PI, 0, Math.PI * 2); ctx.stroke();
      }
      for (let i = 0; i < 160; i++) {
        ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(rng() * s, rng() * s, 6 + rng() * 14, 2);
      }
    }, 58, 44);

    const skyscraper = makeCanvasTex(256, (ctx, s) => {
      ctx.fillStyle = '#334155'; ctx.fillRect(0, 0, s, s);
      const rows = 8, cols = 6;
      const rw = s / cols, rh = s / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const lit = rng() < 0.72;
          ctx.fillStyle = lit ? (rng() < 0.25 ? '#fde68a' : '#7dd3fc') : '#1e293b';
          ctx.fillRect(c * rw + 5, r * rh + 5, rw - 10, rh - 9);
          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          ctx.fillRect(c * rw + 5, r * rh + 5, rw - 10, 4);
        }
      }
      ctx.fillStyle = '#475569';
      for (let r = 0; r <= rows; r++) ctx.fillRect(0, r * rh - 2, s, 4);
    }, 1, 2);

    const sidewalk = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
      for (let i = 0; i <= 4; i++) {
        const p = (i * s) / 4;
        ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, s); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(s, p); ctx.stroke();
      }
      for (let i = 0; i < 350; i++) {
        const v = 185 + Math.floor(rng() * 35);
        ctx.fillStyle = `rgb(${v},${v + 2},${v + 6})`;
        ctx.fillRect(rng() * s, rng() * s, 2, 2);
      }
    }, 14, 12);

    return { terrainDetail, bark, brick, planks, adobe, shingles, asphalt, stone, marble, water, skyscraper, sidewalk };
  }

  // =========================================================================
  // BUILD FULL 10× MASSIVE 3D WORLD + SPATIAL HASH COLLIDER GRID
  // =========================================================================
  function buildWorld(scene) {
    const tex = createTextures();
    const rng = makeRng(20261230);
    const cityLights = [];
    const cityCars = [];
    const berries = [];
    const shopFoods = [];
    const hidingBushes = [];
    const updraftRings = [];
    const skyWaterfalls = [];

    // Fast O(1) Spatial Hash Grid for 7,000+ Solid Colliders across 5400×4000m!
    const CELL = 55;
    const grid = new Map();
    function addCollider(x, z, r) {
      const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
      const key = cx + ',' + cz;
      let arr = grid.get(key);
      if (!arr) { arr = []; grid.set(key, arr); }
      arr.push({ x, z, r });
    }
    function resolveCollisions(ent, radius) {
      ent.x = Math.max(-HALF_W + 28, Math.min(HALF_W - 28, ent.x));
      ent.z = Math.max(-HALF_D + 28, Math.min(HALF_D - 28, ent.z));
      const cx = Math.floor(ent.x / CELL), cz = Math.floor(ent.z / CELL);
      for (let ox = -1; ox <= 1; ox++) {
        for (let oz = -1; oz <= 1; oz++) {
          const arr = grid.get((cx + ox) + ',' + (cz + oz));
          if (!arr) continue;
          for (let i = 0; i < arr.length; i++) {
            const c = arr[i];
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
      }
    }

    // 1. SCULPTED 5400m × 4000m 3D TERRAIN + UNDERWATER OCEAN FLOOR
    const segX = 210, segZ = 160;
    const tGeo = new THREE.PlaneGeometry(HALF_W * 2, HALF_D * 2, segX, segZ);
    tGeo.rotateX(-Math.PI / 2);

    const pos = tGeo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cMeadow = new THREE.Color('#4f8f38');
    const cMeadowHi = new THREE.Color('#6ba644');
    const cJungle = new THREE.Color('#235c2f');
    const cArctic = new THREE.Color('#dce8f2');
    const cArcticRock = new THREE.Color('#7f94a8');
    const cDesert = new THREE.Color('#dca958');
    const cDesertRed = new THREE.Color('#ba6a38');
    const cSakura = new THREE.Color('#5a9e48');
    const cSakuraPetal = new THREE.Color('#eba6c2');
    const cVolcano = new THREE.Color('#28262e');
    const cVolcanoLava = new THREE.Color('#c2410c');
    const cSwamp = new THREE.Color('#325236');
    const cMushroom = new THREE.Color('#53417a');
    const cMushroomMoss = new THREE.Color('#2f856e');
    const cBamboo = new THREE.Color('#3a8c44');
    const cBambooJade = new THREE.Color('#22704a');
    const cCrystal = new THREE.Color('#4338ca');
    const cCrystalGlow = new THREE.Color('#06b6d4');
    const cSand = new THREE.Color('#d2bc88');
    const cSeaFloor = new THREE.Color('#19647e');
    const cDeepSea = new THREE.Color('#0c3852');
    const cRock = new THREE.Color('#636870');
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = getHeight(x, z);
      pos.setY(i, h);

      const bw = biomeWeights(x, z);
      const varN = Math.sin(x * 0.022) * Math.cos(z * 0.022) * 0.5 + 0.5;
      const mCol = cMeadow.clone().lerp(cMeadowHi, varN * 0.55);
      const dCol = cDesert.clone().lerp(cDesertRed, smoothstep(5.5, 15, h) * 0.65);
      const aCol = cArctic.clone().lerp(cArcticRock, smoothstep(16, 30, h) * 0.4);
      const sCol = cSakura.clone().lerp(cSakuraPetal, varN * 0.45);
      const vCol = cVolcano.clone().lerp(cVolcanoLava, smoothstep(8, 20, h) * 0.35);
      const muCol = cMushroom.clone().lerp(cMushroomMoss, varN * 0.6);
      const baCol = cBamboo.clone().lerp(cBambooJade, varN * 0.55);
      const crCol = cCrystal.clone().lerp(cCrystalGlow, smoothstep(5, 18, h) * 0.72 + varN * 0.2);

      tmp.setRGB(
        mCol.r * bw.meadow + cJungle.r * bw.jungle + aCol.r * bw.arctic + dCol.r * bw.desert + sCol.r * bw.sakura + vCol.r * bw.volcano + cSwamp.r * bw.swamp + muCol.r * bw.mushroom + baCol.r * bw.bamboo + crCol.r * bw.crystal,
        mCol.g * bw.meadow + cJungle.g * bw.jungle + aCol.g * bw.arctic + dCol.g * bw.desert + sCol.g * bw.sakura + vCol.g * bw.volcano + cSwamp.g * bw.swamp + muCol.g * bw.mushroom + baCol.g * bw.bamboo + crCol.g * bw.crystal,
        mCol.b * bw.meadow + cJungle.b * bw.jungle + aCol.b * bw.arctic + dCol.b * bw.desert + sCol.b * bw.sakura + vCol.b * bw.volcano + cSwamp.b * bw.swamp + muCol.b * bw.mushroom + baCol.b * bw.bamboo + crCol.b * bw.crystal
      );

      // Sandy beach & underwater reef/ocean seafloor coloring!
      if (h < WATER_Y + 1.5) {
        const shoreT = 1 - smoothstep(WATER_Y - 1.5, WATER_Y + 1.5, h);
        tmp.lerp(cSand, shoreT * 0.82);
      }
      if (h < WATER_Y - 2.0) {
        const seaT = smoothstep(WATER_Y - 2.0, WATER_Y - 12.0, h);
        tmp.lerp(cSeaFloor, seaT * 0.78);
      }
      if (h < WATER_Y - 12.0) {
        tmp.lerp(cDeepSea, smoothstep(WATER_Y - 12.0, WATER_Y - 20.0, h) * 0.75);
      }
      if (h > 22 && bw.volcano < 0.5 && bw.crystal < 0.5) tmp.lerp(cRock, smoothstep(22, 32, h) * 0.6);
      if (h > 32 && bw.volcano < 0.5 && bw.crystal < 0.5) tmp.lerp(cArctic, smoothstep(32, 42, h) * 0.85);

      colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
    }

    tGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    tGeo.computeVertexNormals();
    const terrain = new THREE.Mesh(tGeo, new THREE.MeshStandardMaterial({
      vertexColors: true, map: tex.terrainDetail, roughness: 0.92, metalness: 0.02
    }));
    terrain.receiveShadow = true;
    scene.add(terrain);

    // 2. DOUBLE-SIDED SHIMMERING 3D OCEAN & RIVER SURFACE (Visible looking down AND looking up from underwater!)
    const waterGeo = new THREE.PlaneGeometry(HALF_W * 2, HALF_D * 2, 1, 1);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshStandardMaterial({
      color: '#1b95cc', map: tex.water, roughness: 0.12, metalness: 0.32,
      transparent: true, opacity: 0.80, side: THREE.DoubleSide
    });
    const water = new THREE.Mesh(waterGeo, waterMat);
    water.position.y = WATER_Y;
    water.receiveShadow = true;
    scene.add(water);

    // 3. SKY DOME + SUN + MOON + STARS + DRIFTING 3D CLOUDS
    const skyCv = document.createElement('canvas');
    skyCv.width = 16; skyCv.height = 256;
    const skyCtx = skyCv.getContext('2d');
    const skyTex = new THREE.CanvasTexture(skyCv);
    function paintSkyGrad(top, mid, horizon) {
      const g = skyCtx.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, top); g.addColorStop(0.48, mid); g.addColorStop(0.75, horizon); g.addColorStop(1, horizon);
      skyCtx.fillStyle = g; skyCtx.fillRect(0, 0, 16, 256);
      skyTex.needsUpdate = true;
    }
    paintSkyGrad('#1d4ed8', '#60a5fa', '#dbeafe');

    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(980, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false })
    );
    scene.add(skyDome);

    const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(24, 16, 16), new THREE.MeshBasicMaterial({ color: '#fff6c2', fog: false }));
    scene.add(sunMesh);
    const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(15, 16, 16), new THREE.MeshBasicMaterial({ color: '#e2e8f0', fog: false }));
    scene.add(moonMesh);

    const starPts = [];
    for (let i = 0; i < 420; i++) {
      const th = rng() * Math.PI * 2, ph = Math.acos(0.15 + rng() * 0.85);
      starPts.push(820 * Math.sin(ph) * Math.cos(th), 820 * Math.cos(ph), 820 * Math.sin(ph) * Math.sin(th));
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPts, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: '#ffffff', size: 2.8, transparent: true, opacity: 0, fog: false }));
    scene.add(stars);

    const clouds = [];
    const cloudMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, metalness: 0, transparent: true, opacity: 0.9 });
    const puffGeo = new THREE.SphereGeometry(1, 10, 8);
    for (let i = 0; i < 92; i++) {
      const cg = new THREE.Group();
      const puffs = 3 + Math.floor(rng() * 3);
      for (let p = 0; p < puffs; p++) {
        const m = new THREE.Mesh(puffGeo, cloudMat);
        const s = 12 + rng() * 14;
        m.scale.set(s * 1.45, s * 0.62, s);
        m.position.set((p - puffs * 0.5) * 12 + rng() * 4, rng() * 3, (rng() - 0.5) * 9);
        cg.add(m);
      }
      if (i < 18) {
        const a = (i / 18) * Math.PI * 2;
        const rad = 60 + rng() * 175;
        cg.position.set(160 + Math.cos(a) * rad, 84 + rng() * 16, -40 + Math.sin(a) * rad);
      } else {
        cg.position.set((rng() - 0.5) * (HALF_W * 1.9), 84 + rng() * 28, (rng() - 0.5) * (HALF_D * 1.9));
      }
      cg.userData.speed = 2.0 + rng() * 3.0;
      scene.add(cg); clouds.push(cg);
    }

    // 4. SHARED MATERIALS
    const matBark = new THREE.MeshStandardMaterial({ map: tex.bark, roughness: 0.92 });
    const matBrick = new THREE.MeshStandardMaterial({ map: tex.brick, roughness: 0.85 });
    const matPlanks = new THREE.MeshStandardMaterial({ map: tex.planks, roughness: 0.86 });
    const matAdobe = new THREE.MeshStandardMaterial({ map: tex.adobe, roughness: 0.9 });
    const matRoofSlate = new THREE.MeshStandardMaterial({ map: tex.shingles, roughness: 0.8 });
    const matRoofRed = new THREE.MeshStandardMaterial({ map: tex.shingles, color: '#c45b45', roughness: 0.8 });
    const matRoofSnow = new THREE.MeshStandardMaterial({ color: '#edf4fa', roughness: 0.72 });
    const matAsphalt = new THREE.MeshStandardMaterial({ map: tex.asphalt, roughness: 0.95 });
    const matSidewalk = new THREE.MeshStandardMaterial({ map: tex.sidewalk, roughness: 0.9 });
    const matStone = new THREE.MeshStandardMaterial({ map: tex.stone, roughness: 0.88 });
    const matMarble = new THREE.MeshStandardMaterial({ map: tex.marble, roughness: 0.35, metalness: 0.08 });
    const matGold = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.22, metalness: 0.78 });
    const matSandstone = new THREE.MeshStandardMaterial({ map: tex.stone, color: '#dfb46a', roughness: 0.9 });
    const matIce = new THREE.MeshStandardMaterial({ color: '#8ee4ff', roughness: 0.18, metalness: 0.15, transparent: true, opacity: 0.86 });
    const matLava = new THREE.MeshStandardMaterial({ color: '#f97316', emissive: '#ea580c', emissiveIntensity: 1.1, roughness: 0.25 });
    const matObsidian = new THREE.MeshStandardMaterial({ color: '#1e1b26', roughness: 0.25, metalness: 0.4 });
    const matDarkMetal = new THREE.MeshStandardMaterial({ color: '#272c35', roughness: 0.5, metalness: 0.65 });
    const matDoor = new THREE.MeshStandardMaterial({ color: '#5b341b', roughness: 0.85 });
    const matWindow = new THREE.MeshStandardMaterial({ color: '#93c5fd', emissive: '#f59e0b', emissiveIntensity: 0.18, roughness: 0.2, metalness: 0.3 });
    const matLampBulb = new THREE.MeshStandardMaterial({ color: '#fef08a', emissive: '#fbbf24', emissiveIntensity: 0.6, roughness: 0.2 });
    const matYellowLine = new THREE.MeshBasicMaterial({ color: '#facc15' });
    const matWhiteStripe = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
    const matParkGrass = new THREE.MeshStandardMaterial({ color: '#3f9c42', roughness: 0.9 });
    const matSkyscraperList = [
      new THREE.MeshStandardMaterial({ map: tex.skyscraper, color: '#bae6fd', emissive: '#1d4ed8', emissiveIntensity: 0.12, roughness: 0.22, metalness: 0.55 }),
      new THREE.MeshStandardMaterial({ map: tex.skyscraper, color: '#e2e8f0', emissive: '#0284c7', emissiveIntensity: 0.10, roughness: 0.25, metalness: 0.50 }),
      new THREE.MeshStandardMaterial({ map: tex.skyscraper, color: '#a7f3d0', emissive: '#0f766e', emissiveIntensity: 0.10, roughness: 0.24, metalness: 0.52 }),
      new THREE.MeshStandardMaterial({ map: tex.skyscraper, color: '#fde68a', emissive: '#b45309', emissiveIntensity: 0.12, roughness: 0.28, metalness: 0.48 })
    ];

    // 5. BUILD 3 BIG REALISTIC 3D CITIES (Multi-Block Pawville Metropolis + Expanded Frostport & Oasis!)
    function buildHouse(x, z, style, rotY, scale = 1, baseY = null) {
      const h = baseY !== null ? baseY : getHeight(x, z);
      const grp = new THREE.Group(); grp.position.set(x, h, z); grp.rotation.y = rotY; grp.scale.setScalar(scale);
      const w = style === 'adobe' ? 6.2 : 6.8, d = style === 'adobe' ? 5.6 : 5.8;
      const wallH = style === 'cabin' ? 4.2 : style === 'adobe' ? 4.2 : 4.8;
      const wallMat = style === 'cabin' ? matPlanks : style === 'adobe' ? matAdobe : matBrick;

      const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.7, d + 0.5), matStone);
      base.position.y = 0.25; base.receiveShadow = true; base.castShadow = true; grp.add(base);
      const walls = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), wallMat);
      walls.position.y = 0.5 + wallH / 2; walls.castShadow = true; walls.receiveShadow = true; grp.add(walls);

      if (style === 'adobe') {
        const par = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.55, d + 0.3), matAdobe);
        par.position.y = 0.5 + wallH + 0.2; par.castShadow = true; grp.add(par);
      } else {
        const roofH = style === 'cabin' ? 3.4 : 2.7;
        const roofMat = style === 'cabin' ? matRoofSnow : (rng() < 0.55 ? matRoofRed : matRoofSlate);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.78, roofH, 4), roofMat);
        roof.rotation.y = Math.PI / 4; roof.position.y = 0.5 + wallH + roofH / 2 - 0.1; roof.castShadow = true; grp.add(roof);
        const chim = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.2, 0.95), matStone);
        chim.position.set(w * 0.28, 0.5 + wallH + roofH * 0.45, -d * 0.18); grp.add(chim);
      }
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.25, 0.16), matDoor);
      door.position.set(0, 1.6, d / 2 + 0.04); grp.add(door);
      const winGeo = new THREE.BoxGeometry(1.15, 1.15, 0.16);
      [[-w * 0.28, 2.9, d / 2 + 0.04, 0], [w * 0.28, 2.9, d / 2 + 0.04, 0], [w / 2 + 0.04, 2.9, 0, Math.PI / 2], [-w / 2 - 0.04, 2.9, 0, Math.PI / 2]]
        .forEach(([wx, wy, wz, ry]) => {
          const win = new THREE.Mesh(winGeo, matWindow); win.position.set(wx, wy, wz); win.rotation.y = ry; grp.add(win);
        });
      scene.add(grp); addCollider(x, z, Math.max(w, d) * 0.54 * scale);
    }

    // Modern Glass & Steel Downtown Skyscraper (18m–34m tall!)
    function buildSkyscraper(x, z, w, d, hTower, matIdx, baseY, hasSpire = true) {
      const grp = new THREE.Group(); grp.position.set(x, baseY, z);
      // Granite street-level lobby base
      const lobby = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 3.6, d + 0.8), matStone);
      lobby.position.y = 1.8; lobby.castShadow = true; lobby.receiveShadow = true; grp.add(lobby);
      // Glowing glass lobby entrance doors
      const entry = new THREE.Mesh(new THREE.BoxGeometry(w * 0.42, 2.6, d + 1.0), matWindow);
      entry.position.y = 1.4; grp.add(entry);
      // Main reflective glass skyscraper shaft
      const shaft = new THREE.Mesh(new THREE.BoxGeometry(w, hTower, d), matSkyscraperList[matIdx % matSkyscraperList.length]);
      shaft.position.y = 3.6 + hTower / 2; shaft.castShadow = true; shaft.receiveShadow = true; grp.add(shaft);
      // Upper stepped setback & rooftop penthouse
      const stepH = 2.6 + (matIdx % 2) * 1.4;
      const topBox = new THREE.Mesh(new THREE.BoxGeometry(w * 0.68, stepH, d * 0.68), matDarkMetal);
      topBox.position.y = 3.6 + hTower + stepH / 2; topBox.castShadow = true; grp.add(topBox);
      if (hasSpire) {
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.28, 7.2, 6), matDarkMetal);
        ant.position.y = 3.6 + hTower + stepH + 3.6; grp.add(ant);
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 8), new THREE.MeshBasicMaterial({ color: '#ef4444' }));
        beacon.position.y = 3.6 + hTower + stepH + 7.2; grp.add(beacon);
      }
      scene.add(grp);
      addCollider(x, z, Math.max(w, d) * 0.56);
    }

    // Brick Apartment Block / Storefront Café with Striped Awning!
    function buildApartmentShop(x, z, w, d, hBlock, awningCol, rotY, baseY) {
      const grp = new THREE.Group(); grp.position.set(x, baseY, z); grp.rotation.y = rotY;
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, hBlock, d), matBrick);
      body.position.y = hBlock / 2; body.castShadow = true; body.receiveShadow = true; grp.add(body);
      const ledge = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.55, d + 0.5), matStone);
      ledge.position.y = hBlock + 0.25; grp.add(ledge);
      // Colorful Shop Awning + Lit Storefront Window
      const shopWin = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 2.3, 0.2), matWindow);
      shopWin.position.set(0, 1.5, d / 2 + 0.08); grp.add(shopWin);
      const awning = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.84, 0.35, 1.7),
        new THREE.MeshStandardMaterial({ color: awningCol, roughness: 0.7 })
      );
      awning.position.set(0, 3.05, d / 2 + 0.75); awning.rotation.x = 0.25; awning.castShadow = true; grp.add(awning);
      // Upper apartment windows
      const floors = Math.max(2, Math.floor((hBlock - 3.5) / 2.8));
      const winGeo = new THREE.BoxGeometry(1.3, 1.35, 0.16);
      for (let fl = 0; fl < floors; fl++) {
        const wy = 4.6 + fl * 2.7;
        [-w * 0.28, 0, w * 0.28].forEach(wx => {
          const fw = new THREE.Mesh(winGeo, matWindow); fw.position.set(wx, wy, d / 2 + 0.06); grp.add(fw);
          const bw = new THREE.Mesh(winGeo, matWindow); bw.position.set(wx, wy, -d / 2 - 0.06); grp.add(bw);
        });
      }
      scene.add(grp);
      addCollider(x, z, Math.max(w, d) * 0.54);
    }

    function buildTrafficLight(x, z, baseY) {
      const grp = new THREE.Group(); grp.position.set(x, baseY, z);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 6.2, 8), matDarkMetal);
      pole.position.y = 3.1; grp.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 0.16), matDarkMetal);
      arm.position.set(1.5, 6.0, 0); grp.add(arm);
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.65, 0.55), matDarkMetal);
      box.position.set(2.6, 5.4, 0); grp.add(box);
      const cols = ['#ef4444', '#facc15', '#22c55e'];
      cols.forEach((hex, idx) => {
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), new THREE.MeshBasicMaterial({ color: hex }));
        bulb.position.set(2.6, 5.85 - idx * 0.45, 0.28); grp.add(bulb);
      });
      scene.add(grp);
      addCollider(x, z, 0.45);
    }

    function buildStreetLamp(x, z, baseY = null) {
      const grp = new THREE.Group(); grp.position.set(x, baseY !== null ? baseY : getHeight(x, z), z);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 5.4, 8), matDarkMetal);
      pole.position.y = 2.7; pole.castShadow = true; grp.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.12, 0.12), matDarkMetal);
      arm.position.set(0.55, 5.3, 0); grp.add(arm);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 8), matLampBulb);
      bulb.position.set(1.1, 5.15, 0); grp.add(bulb);
      scene.add(grp); addCollider(x, z, 0.45);
    }

    function buildCityCar(colorHex, baseY, loopWaypoints, startT, speed) {
      const car = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.35, metalness: 0.45 });
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 4.4), bodyMat);
      chassis.position.y = 0.72; chassis.castShadow = true; car.add(chassis);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.85, 2.3), bodyMat);
      cabin.position.set(0, 1.5, -0.15); cabin.castShadow = true; car.add(cabin);
      const wind = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.62, 1.95), matWindow);
      wind.position.set(0, 1.52, -0.15); car.add(wind);
      const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.32, 10);
      wheelGeo.rotateZ(Math.PI / 2);
      [[-1.12, 0.42, 1.35], [1.12, 0.42, 1.35], [-1.12, 0.42, -1.35], [1.12, 0.42, -1.35]].forEach(([wx, wy, wz]) => {
        const w = new THREE.Mesh(wheelGeo, matDarkMetal); w.position.set(wx, wy, wz); car.add(w);
      });
      const hlMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
      const tlMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
      [-0.72, 0.72].forEach(lx => {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.22, 0.1), hlMat); hl.position.set(lx, 0.78, 2.22); car.add(hl);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.22, 0.1), tlMat); tl.position.set(lx, 0.78, -2.22); car.add(tl);
      });
      car.position.y = baseY + 0.22;
      scene.add(car);
      cityCars.push({ mesh: car, pts: loopWaypoints, seg: startT, speed, baseY: baseY + 0.22 });
    }

    // Floating 3D Neon Signboard Helper for Shops, Pawville Grand Zoo & Paw Palace Pet Store!
    function makeSignMesh(text, bgHex, borderHex, w = 8.5, h = 2.4) {
      const cv = document.createElement('canvas');
      cv.width = 512; cv.height = 144;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, 512, 144);
      ctx.strokeStyle = borderHex; ctx.lineWidth = 14;
      ctx.strokeRect(7, 7, 498, 130);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 54px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, 256, 74);
      const tx = new THREE.CanvasTexture(cv);
      return new THREE.Mesh(
        new THREE.BoxGeometry(w, h, 0.35),
        new THREE.MeshBasicMaterial({ map: tx })
      );
    }

    // Walkable Storefront Shop with Glowing Neon Sign & Collectible Snack Crate Out Front!
    function buildNamedShop(x, z, w, d, hBlock, awningCol, signLabel, rotY, baseY) {
      buildApartmentShop(x, z, w, d, hBlock, awningCol, rotY, baseY);
      const sign = makeSignMesh(signLabel, '#0f172a', awningCol, w * 0.92, 2.2);
      const fx = Math.sin(rotY), fz = Math.cos(rotY);
      sign.position.set(x + fx * (d / 2 + 0.55), baseY + 4.35, z + fz * (d / 2 + 0.55));
      sign.rotation.y = rotY;
      scene.add(sign);

      // Collectible Glowing Shop Treat out front (heals HP & restores Energy!)
      const tx = x + fx * (d / 2 + 3.2), tz = z + fz * (d / 2 + 3.2);
      const treatGrp = new THREE.Group();
      treatGrp.position.set(tx, baseY + 0.65, tz);
      const crate = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.9, 1.15),
        new THREE.MeshStandardMaterial({ color: awningCol, emissive: awningCol, emissiveIntensity: 0.35, roughness: 0.35 })
      );
      treatGrp.add(crate);
      const ribbon = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), matGold);
      ribbon.position.y = 0.85; treatGrp.add(ribbon);
      scene.add(treatGrp);
      shopFoods.push({ x: tx, y: baseY + 0.65, z: tz, label: signLabel, mesh: treatGrp, cooldown: 0 });
    }

    // Low Jumpable Rail Fence Helper for Zoo Enclosures & Pet Store Adoption Yard!
    function buildFenceSegment(x1, z1, x2, z2, baseY, col = '#78522d', isMetal = false) {
      const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
      if (len < 1) return;
      const midX = (x1 + x2) / 2, midZ = (z1 + z2) / 2;
      const ang = Math.atan2(dx, dz);
      const mat = isMetal ? matDarkMetal : new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 });
      const rail1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, len), mat);
      rail1.position.set(midX, baseY + 1.35, midZ); rail1.rotation.y = ang; scene.add(rail1);
      const rail2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.20, len), mat);
      rail2.position.set(midX, baseY + 0.68, midZ); rail2.rotation.y = ang; scene.add(rail2);
      const posts = Math.max(2, Math.floor(len / 5.5));
      for (let i = 0; i <= posts; i++) {
        const f = i / posts;
        const px = x1 + dx * f, pz = z1 + dz * f;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 1.75, 6), mat);
        post.position.set(px, baseY + 0.88, pz); scene.add(post);
      }
    }

    CITIES.forEach(c => {
      const y = c.baseH;
      if (c.id === 'pawville') {
        // --- 10× MASSIVE PAWVILLE METROPOLIS (440m × 380m = 167,200 m²!) ---
        const pad = new THREE.Mesh(new THREE.BoxGeometry(c.rx * 1.98, 0.24, c.rz * 1.98), matSidewalk);
        pad.position.set(c.x, y + 0.08, c.z); pad.receiveShadow = true; scene.add(pad);

        // 4×4 Multi-Lane Paved Asphalt Avenue Grid (dx = -130, -45, +45, +130 | dz = -110, -35, +35, +110)
        const aveXs = [-130, -45, 45, 130];
        const aveZs = [-110, -35, 35, 110];
        aveZs.forEach(oz => {
          const ave = new THREE.Mesh(new THREE.BoxGeometry(c.rx * 1.98, 0.12, 12.0), matAsphalt);
          ave.position.set(c.x, y + 0.20, c.z + oz); ave.receiveShadow = true; scene.add(ave);
          for (let lx = -c.rx + 12; lx <= c.rx - 12; lx += 12) {
            if (aveXs.some(ax => Math.abs(lx - ax) < 8)) continue;
            const dash = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.03, 0.32), matYellowLine);
            dash.position.set(c.x + lx, y + 0.27, c.z + oz); scene.add(dash);
          }
        });
        aveXs.forEach(ox => {
          const ave = new THREE.Mesh(new THREE.BoxGeometry(12.0, 0.12, c.rz * 1.98), matAsphalt);
          ave.position.set(c.x + ox, y + 0.20, c.z); ave.receiveShadow = true; scene.add(ave);
          for (let lz = -c.rz + 12; lz <= c.rz - 12; lz += 12) {
            if (aveZs.some(az => Math.abs(lz - az) < 8)) continue;
            const dash = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 5.5), matYellowLine);
            dash.position.set(c.x + ox, y + 0.27, c.z + lz); scene.add(dash);
          }
        });

        // Traffic Lights & Zebra Crosswalks at Key Downtown Intersections!
        [[-130, -35], [-45, -35], [45, -35], [-45, 35], [45, 35], [130, 35], [-45, -110], [45, 110]].forEach(([ix, iz]) => {
          for (let k = -3; k <= 3; k++) {
            const cwN = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.03, 2.5), matWhiteStripe);
            cwN.position.set(c.x + ix + k * 1.5, y + 0.28, c.z + iz - 7.2); scene.add(cwN);
            const cwS = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.03, 2.5), matWhiteStripe);
            cwS.position.set(c.x + ix + k * 1.5, y + 0.28, c.z + iz + 7.2); scene.add(cwS);
          }
          buildTrafficLight(c.x + ix - 6.8, c.z + iz - 6.8, y + 0.18);
        });

        // 1) GRAND CENTRAL PARK PLAZA (Center Block: dx -38..+38, dz -28..+28)
        const parkLawn = new THREE.Mesh(new THREE.BoxGeometry(74, 0.14, 54), matParkGrass);
        parkLawn.position.set(c.x, y + 0.22, c.z); parkLawn.receiveShadow = true; scene.add(parkLawn);
        const walk1 = new THREE.Mesh(new THREE.BoxGeometry(74, 0.16, 5.2), matMarble);
        walk1.position.set(c.x, y + 0.23, c.z); scene.add(walk1);
        const walk2 = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.16, 54), matMarble);
        walk2.position.set(c.x, y + 0.23, c.z); scene.add(walk2);

        const fg = new THREE.Group(); fg.position.set(c.x, y + 0.25, c.z);
        const basin = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 6.4, 1.2, 16), matMarble);
        basin.position.y = 0.6; basin.castShadow = true; fg.add(basin);
        const fw = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 0.15, 16), waterMat);
        fw.position.y = 1.15; fg.add(fw);
        const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.6, 1.8, 12), matMarble);
        tier1.position.y = 1.8; fg.add(tier1);
        const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.1, 2.8, 10), matMarble);
        tier2.position.y = 3.8; fg.add(tier2);
        const topJet = new THREE.Mesh(new THREE.SphereGeometry(0.85, 10, 10), matGold);
        topJet.position.y = 5.4; fg.add(topJet);
        scene.add(fg); addCollider(c.x, c.z, 6.5);

        [[-22, -16], [22, -16], [-22, 16], [22, 16], [-26, 0], [26, 0]].forEach(([bx, bz]) => {
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.58, 6.5, 7), matBark);
          trunk.position.set(c.x + bx, y + 3.4, c.z + bz); trunk.castShadow = true; scene.add(trunk);
          const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(3.8, 1), new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.85 }));
          crown.position.set(c.x + bx, y + 7.8, c.z + bz); crown.castShadow = true; scene.add(crown);
          addCollider(c.x + bx, c.z + bz, 0.9);
        });

        // 2) 22 TOWERING GLASS & STEEL DOWNTOWN SKYSCRAPERS (22m–48m TALL!)
        const towers = [
          [-18, -72, 16, 14, 44, 0, true],  [ 18, -72, 16, 14, 48, 1, true],
          [-18, -148, 15, 14, 38, 2, true], [ 18, -148, 16, 14, 42, 3, true],
          [-88, -72, 16, 15, 36, 1, true],  [-88, -148, 16, 15, 32, 0, true],
          [-172, -72, 16, 14, 34, 3, true], [-172, -148, 15, 14, 28, 2, false],
          [-172,  0,  16, 15, 40, 0, true], [-88,   -12, 15, 14, 35, 2, true],
          [-172, 72,  16, 14, 30, 1, true], [-172, 148, 15, 14, 26, 3, false],
          [-88,  148, 16, 14, 33, 0, true], [-18,  148, 16, 14, 36, 1, true],
          [ 18,  148, 15, 14, 29, 2, true], [-185, -35, 14, 13, 25, 3, false],
          [-185,  35, 14, 13, 27, 0, true], [ -55, -148, 14, 13, 30, 1, false],
          [  0,  -150, 15, 14, 45, 0, true], [-115, -148, 14, 13, 29, 2, false],
          [-115,  148, 14, 13, 28, 3, false], [ -55, 148, 14, 13, 31, 0, true]
        ];
        towers.forEach(([ox, oz, w, d, ht, mi, sp]) => buildSkyscraper(c.x + ox, c.z + oz, w, d, ht, mi, y + 0.18, sp));

        // 3) BUSTLING SHOPPING DISTRICT — 14 COLORFUL NEON-SIGNED SHOPS + COLLECTIBLE TREATS!
        const namedShops = [
          [-88,   14, 13, 11, 13.5, '#ef4444', '🍕 PAW PIZZA',    0],
          [-68,   14, 13, 11, 12.0, '#f59e0b', '🍔 BURGER BARN',  0],
          [-108,  14, 13, 11, 12.5, '#ec4899', '🧁 SWEET BAKERY', 0],
          [-88,   72, 13, 11, 13.0, '#06b6d4', '🍦 ICE CREAM',    Math.PI],
          [-68,   72, 13, 11, 12.5, '#a855f7', '🧸 TOY WORLD',    Math.PI],
          [-108,  72, 13, 11, 14.0, '#3b82f6', '🎮 ARCADE MART',  Math.PI],
          [-18,   72, 13, 11, 12.5, '#10b981', '☕ BEAN CAFE',    Math.PI],
          [  0,   72, 13, 11, 13.5, '#f97316', '🥩 MEAT MARKET',  Math.PI],
          [ 18,   72, 13, 11, 12.0, '#0ea5e9', '🐟 FISH MARKET',  Math.PI],
          [  0,  -72, 14, 11, 14.0, '#22c55e', '👟 GEAR SHOP',    0],
          [-68,  -72, 13, 11, 13.0, '#eab308', '🏦 PAW BANK',     0],
          [-108, -72, 13, 11, 12.5, '#8b5cf6', '🎸 MUSIC BOX',    0],
          [-152,  72, 13, 11, 12.0, '#14b8a6', '🏥 VET CLINIC',   Math.PI],
          [-152, -72, 13, 11, 12.5, '#f43f5e', '📚 BOOK DEN',     0]
        ];
        namedShops.forEach(([ox, oz, w, d, hb, col, label, rot]) =>
          buildNamedShop(c.x + ox, c.z + oz, w, d, hb, col, label, rot, y + 0.18)
        );

        // 4) 🦁 PAWVILLE GRAND ZOO (Northeast Quadrant: around ZOO_POS = 292, -145!)
        {
          const zx = ZOO_POS.x, zz = ZOO_POS.z;
          // Zoo Lush Park Ground & Stone Paths
          const zooGround = new THREE.Mesh(new THREE.BoxGeometry(144, 0.16, 126), matParkGrass);
          zooGround.position.set(zx, y + 0.22, zz); zooGround.receiveShadow = true; scene.add(zooGround);
          const zooPathX = new THREE.Mesh(new THREE.BoxGeometry(140, 0.18, 8.5), matStone);
          zooPathX.position.set(zx, y + 0.24, zz); scene.add(zooPathX);
          const zooPathZ = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.18, 122), matStone);
          zooPathZ.position.set(zx, y + 0.24, zz); scene.add(zooPathZ);

          // Iconic Grand Arched "🦁 PAWVILLE ZOO" Entrance Gate (West & South Gates!)
          const gateG = new THREE.Group(); gateG.position.set(zx - 68, y + 0.22, zz);
          [-5.2, 5.2].forEach(gz => {
            const pil = new THREE.Mesh(new THREE.BoxGeometry(2.2, 9.2, 2.2), matStone);
            pil.position.set(0, 4.6, gz); pil.castShadow = true; gateG.add(pil);
            const cap = new THREE.Mesh(new THREE.SphereGeometry(1.3, 8, 8), matGold);
            cap.position.set(0, 9.6, gz); gateG.add(cap);
          });
          const archSign = makeSignMesh('🦁 PAWVILLE GRAND ZOO', '#14532d', '#facc15', 14.5, 3.2);
          archSign.position.set(0, 8.8, 0); archSign.rotation.y = Math.PI / 2; gateG.add(archSign);
          scene.add(gateG);

          // 6 Themed Fenced Zoo Enclosures (Savanna, Jungle, Polar Ice, Outback, Bamboo Panda, Reptile Pond!)
          const habitats = [
            { ox: -36, oz: -34, w: 50, d: 42, floorCol: '#d9a959', label: '🦁 SAVANNA' },
            { ox:  36, oz: -34, w: 50, d: 42, floorCol: '#1b6e35', label: '🐯 JUNGLE' },
            { ox: -36, oz:  34, w: 50, d: 42, floorCol: '#dbeafe', label: '🐧 POLAR' },
            { ox:  36, oz:  34, w: 50, d: 42, floorCol: '#65a30d', label: '🐼 BAMBOO & OUTBACK' }
          ];
          habitats.forEach(hb => {
            const hx = zx + hb.ox, hz = zz + hb.oz;
            const hPad = new THREE.Mesh(
              new THREE.BoxGeometry(hb.w, 0.14, hb.d),
              new THREE.MeshStandardMaterial({ color: hb.floorCol, roughness: 0.9 })
            );
            hPad.position.set(hx, y + 0.25, hz); hPad.receiveShadow = true; scene.add(hPad);
            // Low jumpable perimeter fences with small open viewing gate gaps!
            const hw = hb.w / 2, hd = hb.d / 2;
            buildFenceSegment(hx - hw, hz - hd, hx + hw, hz - hd, y + 0.22, '#78522d', false);
            buildFenceSegment(hx - hw, hz + hd, hx - 4, hz + hd, y + 0.22, '#78522d', false);
            buildFenceSegment(hx + 4, hz + hd, hx + hw, hz + hd, y + 0.22, '#78522d', false);
            buildFenceSegment(hx - hw, hz - hd, hx - hw, hz + hd, y + 0.22, '#78522d', false);
            buildFenceSegment(hx + hw, hz - hd, hx + hw, hz + hd, y + 0.22, '#78522d', false);
            // Habitat label plaque
            const plaque = makeSignMesh(hb.label, '#1e293b', '#4ade80', 9.2, 2.0);
            plaque.position.set(hx, y + 3.2, hz + hd + 0.4); scene.add(plaque);
            // Habitat centerpiece prop (Pond / Iceberg / Tree)
            if (hb.label.includes('POLAR')) {
              const berg = new THREE.Mesh(new THREE.DodecahedronGeometry(4.8, 0), matIce);
              berg.position.set(hx, y + 3.2, hz); scene.add(berg);
            } else {
              const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 7.0, 7), matBark);
              tr.position.set(hx - 10, y + 3.7, hz - 6); scene.add(tr);
              const cr = new THREE.Mesh(new THREE.IcosahedronGeometry(4.2, 1), new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.85 }));
              cr.position.set(hx - 10, y + 8.0, hz - 6); scene.add(cr);
              const pond = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.8, 0.25, 14), waterMat);
              pond.position.set(hx + 10, y + 0.35, hz + 5); scene.add(pond);
            }
          });
        }

        // 5) 🐾 PAW PALACE PET STORE & ADOPTION PARK (Southeast Quadrant: around PETSTORE_POS = 292, 66!)
        {
          const px = PETSTORE_POS.x, pz = PETSTORE_POS.z;
          // Bright Flagship Pet Store Building
          const petBldg = new THREE.Group(); petBldg.position.set(px, y + 0.20, pz - 28);
          const wall = new THREE.Mesh(new THREE.BoxGeometry(36, 11.5, 18), new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.72 }));
          wall.position.y = 5.75; wall.castShadow = true; wall.receiveShadow = true; petBldg.add(wall);
          const glass = new THREE.Mesh(new THREE.BoxGeometry(28, 4.8, 0.4), matWindow);
          glass.position.set(0, 3.0, 9.1); petBldg.add(glass);
          const awn = new THREE.Mesh(new THREE.BoxGeometry(34, 0.55, 4.2), new THREE.MeshStandardMaterial({ color: '#0ea5e9', roughness: 0.6 }));
          awn.position.set(0, 6.2, 10.8); awn.rotation.x = 0.24; petBldg.add(awn);
          const petSign = makeSignMesh('🐾 PAW PALACE PET STORE', '#0284c7', '#facc15', 22, 3.8);
          petSign.position.set(0, 12.8, 9.2); petBldg.add(petSign);
          // Giant Golden Rooftop Bone Emblem!
          const boneBar = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 12, 8), matGold);
          boneBar.rotation.z = Math.PI / 2; boneBar.position.set(0, 16.5, 0); petBldg.add(boneBar);
          [[-6, 17.4], [-6, 15.6], [6, 17.4], [6, 15.6]].forEach(([bx, by]) => {
            const kn = new THREE.Mesh(new THREE.SphereGeometry(1.5, 8, 8), matGold);
            kn.position.set(bx, by, 0); petBldg.add(kn);
          });
          scene.add(petBldg); addCollider(px, pz - 28, 17.5);

          // Outdoor Fenced Pet Adoption & Play Yard right in front of the Pet Store!
          const yardLawn = new THREE.Mesh(new THREE.BoxGeometry(92, 0.16, 56), matParkGrass);
          yardLawn.position.set(px, y + 0.24, pz + 16); yardLawn.receiveShadow = true; scene.add(yardLawn);
          buildFenceSegment(px - 46, pz - 12, px + 46, pz - 12, y + 0.22, '#f59e0b', false);
          buildFenceSegment(px - 46, pz + 44, px - 6,  pz + 44, y + 0.22, '#f59e0b', false);
          buildFenceSegment(px + 6,  pz + 44, px + 46, pz + 44, y + 0.22, '#f59e0b', false);
          buildFenceSegment(px - 46, pz - 12, px - 46, pz + 44, y + 0.22, '#f59e0b', false);
          buildFenceSegment(px + 46, pz - 12, px + 46, pz + 44, y + 0.22, '#f59e0b', false);
          // Cute colorful pet playhouses inside the Adoption Yard!
          [[-24, 14, '#ef4444'], [0, 22, '#38bdf8'], [24, 14, '#22c55e']].forEach(([hx, hz, hc]) => {
            const dh = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.0, 3.8), new THREE.MeshStandardMaterial({ color: hc, roughness: 0.7 }));
            dh.position.set(px + hx, y + 1.75, pz + hz); dh.castShadow = true; scene.add(dh);
            const dr = new THREE.Mesh(new THREE.ConeGeometry(3.4, 2.2, 4), matGold);
            dr.rotation.y = Math.PI / 4; dr.position.set(px + hx, y + 4.3, pz + hz); scene.add(dr);
          });
        }

        // 6) Suburban Houses lining the sunny Western & Southern Metropolis Perimeter
        [[-202, -110, Math.PI / 2], [-202, -35, Math.PI / 2], [-202, 35, Math.PI / 2], [-202, 110, Math.PI / 2],
         [-130, 174, Math.PI], [-45, 174, Math.PI], [45, 174, Math.PI], [130, 174, Math.PI]]
          .forEach(([ox, oz, rot]) => buildHouse(c.x + ox, c.z + oz, 'brick', rot, 1.15, y + 0.18));

        // 7) Streetlamps & Warm Metropolis Evening Lights
        [[-45, -72], [45, -72], [-45, 0], [45, 0], [-45, 72], [45, 72], [-130, 0], [130, 0], [130, -72], [130, 72]]
          .forEach(([lx, lz]) => buildStreetLamp(c.x + lx - 7.5, c.z + lz, y + 0.18));
        [[-130, -35], [0, 0], [130, -105], [130, 66], [-45, 72], [45, -72]].forEach(([lx, lz]) => {
          const pt = new THREE.PointLight('#fbbf24', 0.28, 125, 1.3);
          pt.position.set(c.x + lx, y + 18, c.z + lz); scene.add(pt); cityLights.push(pt);
        });

        // 8) 14 MOVING 3D CITY CARS, TAXIS & HUNTER RANGER TRUCKS cruising Pawville Metropolis!
        const innerLoop = [
          { x: c.x - 42, z: c.z - 32 }, { x: c.x + 42, z: c.z - 32 },
          { x: c.x + 42, z: c.z + 32 }, { x: c.x - 42, z: c.z + 32 }
        ];
        const midLoop = [
          { x: c.x - 127, z: c.z - 107 }, { x: c.x + 48, z: c.z - 107 },
          { x: c.x + 48, z: c.z + 107 },  { x: c.x - 127, z: c.z + 107 }
        ];
        const outerLoop = [
          { x: c.x - 133, z: c.z + 113 }, { x: c.x + 133, z: c.z + 113 },
          { x: c.x + 133, z: c.z - 113 }, { x: c.x - 133, z: c.z - 113 }
        ];
        ['#ef4444', '#facc15', '#38bdf8', '#22c55e'].forEach((col, i) => buildCityCar(col, y, innerLoop, i * 0.95, 12.5 + i * 0.5));
        ['#a855f7', '#f97316', '#facc15', '#0ea5e9', '#4d5d32'].forEach((col, i) => buildCityCar(col, y, midLoop, i * 0.78, 13.5 + i * 0.4));
        ['#ef4444', '#facc15', '#10b981', '#6366f1', '#4d5d32'].forEach((col, i) => buildCityCar(col, y, outerLoop, i * 0.78, 14.5 + i * 0.4));
      } else {
        // --- EXPANDED FROSTPORT CITY & OASIS CITY (92m × 76m!) ---
        const padMat = c.biome === 'desert' ? matSandstone : matSidewalk;
        const pad = new THREE.Mesh(new THREE.BoxGeometry(c.rx * 1.9, 0.2, c.rz * 1.9), padMat);
        pad.position.set(c.x, y + 0.06, c.z); pad.receiveShadow = true; scene.add(pad);

        const roadMat = c.biome === 'desert' ? matSandstone : matAsphalt;
        const r1 = new THREE.Mesh(new THREE.BoxGeometry(c.rx * 1.92, 0.14, 9.0), roadMat);
        r1.position.set(c.x, y + 0.18, c.z); r1.receiveShadow = true; scene.add(r1);
        const r2 = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.14, c.rz * 1.92), roadMat);
        r2.position.set(c.x, y + 0.18, c.z); r2.receiveShadow = true; scene.add(r2);

        const style = c.biome === 'arctic' ? 'cabin' : 'adobe';
        // Downtown mid-rise towers & shops around the crossroads
        [[-16, -15, 0], [16, -15, 0], [-16, 15, Math.PI], [16, 15, Math.PI],
         [-31, -15, 0], [31, -15, 0], [-31, 15, Math.PI], [31, 15, Math.PI],
         [-16, -28, 0], [16, -28, 0], [-16, 28, Math.PI], [16, 28, Math.PI]]
          .forEach(([ox, oz, rot], idx) => {
            if (idx < 4) {
              buildSkyscraper(c.x + ox, c.z + oz, 9.5, 9.0, 14 + (idx % 2) * 5, c.biome === 'arctic' ? 0 : 3, y + 0.16, idx === 0);
            } else {
              buildHouse(c.x + ox, c.z + oz, style, rot, 1.05 + (idx % 2) * 0.14, y + 0.16);
            }
          });
        [[-7, -7], [7, -7], [-7, 7], [7, 7]].forEach(([lx, lz]) => buildStreetLamp(c.x + lx, c.z + lz, y + 0.16));
        const pt = new THREE.PointLight('#fbbf24', 0.22, 65, 1.4);
        pt.position.set(c.x, y + 10, c.z); scene.add(pt); cityLights.push(pt);
      }
    });

    // 6. PLAYER'S COZY 3D ANIMAL DEN
    {
      const dg = new THREE.Group(); dg.position.set(DEN_POS.x, getHeight(DEN_POS.x, DEN_POS.z), DEN_POS.z);
      const mound = new THREE.Mesh(new THREE.SphereGeometry(3.4, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), matStone);
      mound.scale.set(1.2, 0.88, 1.1); mound.castShadow = true; dg.add(mound);
      const mossCap = new THREE.Mesh(
        new THREE.SphereGeometry(3.25, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.34),
        new THREE.MeshStandardMaterial({ color: '#3b8234', roughness: 0.95 })
      );
      mossCap.scale.set(1.22, 0.9, 1.12); mossCap.position.y = 0.2; dg.add(mossCap);
      const arch = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.0, 1.2), new THREE.MeshBasicMaterial({ color: '#111827' }));
      arch.position.set(0, 1.0, 2.8); dg.add(arch);
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), matLampBulb);
      lantern.position.set(1.5, 2.1, 3.2); dg.add(lantern);
      scene.add(dg); addCollider(DEN_POS.x, DEN_POS.z, 3.4);
    }

    // 7. GROUND LANDMARKS + SAKURA TORII + BAMBOO ZEN GATE + VOLCANO LAVA POOLS + ARCTIC AURORA
    // 7a. Jungle Ziggurat
    {
      const lm = LANDMARKS[0], tg = new THREE.Group(); tg.position.set(lm.x, getHeight(lm.x, lm.z), lm.z);
      const mossStone = new THREE.MeshStandardMaterial({ map: tex.stone, color: '#6b7d64', roughness: 0.92 });
      for (let tier = 0; tier < 5; tier++) {
        const s = 28 - tier * 4.6;
        const m = new THREE.Mesh(new THREE.BoxGeometry(s, 3.0, s), mossStone);
        m.position.y = 1.5 + tier * 3.0; m.castShadow = true; tg.add(m);
      }
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(2.4, 0), new THREE.MeshStandardMaterial({ color: '#34d399', emissive: '#10b981', emissiveIntensity: 0.9 }));
      crystal.position.y = 18.5; tg.add(crystal);
      scene.add(tg); addCollider(lm.x, lm.z, 14.5);
    }

    // 7b. Arctic Aurora Citadel + Aurora Ribbons
    let aurora = null;
    {
      const lm = LANDMARKS[1], sg = new THREE.Group(); sg.position.set(lm.x, getHeight(lm.x, lm.z), lm.z);
      const mainSpire = new THREE.Mesh(new THREE.ConeGeometry(7.2, 32, 6), matIce);
      mainSpire.position.y = 16; mainSpire.castShadow = true; sg.add(mainSpire);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const sub = new THREE.Mesh(new THREE.ConeGeometry(3.4, 16 + (i % 2) * 5, 5), matIce);
        sub.position.set(Math.cos(a) * 9.0, 8, Math.sin(a) * 9.0); sg.add(sub);
      }
      scene.add(sg); addCollider(lm.x, lm.z, 10.5);

      const aGeo = new THREE.PlaneGeometry(520, 62, 36, 4);
      const aMat = new THREE.MeshBasicMaterial({ color: '#2dd4bf', transparent: true, opacity: 0.34, side: THREE.DoubleSide, fog: false, depthWrite: false });
      aurora = new THREE.Mesh(aGeo, aMat);
      aurora.position.set(420, 118, -520); aurora.rotation.y = -0.35;
      scene.add(aurora);
    }

    // 7c. Great Golden Pyramid
    {
      const lm = LANDMARKS[2], pg = new THREE.Group(); pg.position.set(lm.x, getHeight(lm.x, lm.z), lm.z);
      const pyr = new THREE.Mesh(new THREE.ConeGeometry(26, 32, 4), matSandstone);
      pyr.rotation.y = Math.PI / 4; pyr.position.y = 16; pyr.castShadow = true; pg.add(pyr);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(5.0, 6.2, 4), matGold);
      cap.rotation.y = Math.PI / 4; cap.position.y = 29; pg.add(cap);
      scene.add(pg); addCollider(lm.x, lm.z, 18);
    }

    // 7d. Sakura Torii Shrine + Volcanic Lava Pools + NEW 💎 Grand Amethyst Citadel (Crystal Canyon!)
    {
      const tx = -1680, tz = 95, sg = new THREE.Group(); sg.position.set(tx, getHeight(tx, tz), tz);
      const matRedWood = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.6 });
      [-4.6, 4.6].forEach(px => {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.75, 11.5, 10), matRedWood);
        p.position.set(px, 5.75, 0); sg.add(p);
      });
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(14, 0.95, 1.2), matRedWood); b1.position.y = 11.4; sg.add(b1);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.7, 0.8), matRedWood); b2.position.y = 8.9; sg.add(b2);
      scene.add(sg);
    }
    [[1680, 90, 26], [1920, 260, 22], [1560, 380, 20], [2080, -110, 24]].forEach(([lx, lz, lr]) => {
      const ly = getHeight(lx, lz);
      const pool = new THREE.Mesh(new THREE.CylinderGeometry(lr, lr * 1.05, 0.45, 16), matLava);
      pool.position.set(lx, ly + 0.15, lz); scene.add(pool);
    });
    // 7e. NEW BIOME LANDMARK: 💎 Grand Amethyst Crystal Citadel (Guarded by 👑 Crystal T-Rex Titan!)
    {
      const lm = LANDMARKS[3], cg = new THREE.Group(); cg.position.set(lm.x, getHeight(lm.x, lm.z), lm.z);
      const matAmethyst = new THREE.MeshStandardMaterial({ color: '#a855f7', emissive: '#7c3aed', emissiveIntensity: 0.55, roughness: 0.18, metalness: 0.3 });
      const matCyanCry = new THREE.MeshStandardMaterial({ color: '#22d3ee', emissive: '#06b6d4', emissiveIntensity: 0.65, roughness: 0.15, metalness: 0.35 });
      const dais = new THREE.Mesh(new THREE.CylinderGeometry(22, 25, 2.2, 8), matStone);
      dais.position.y = 1.1; cg.add(dais);
      const mainCry = new THREE.Mesh(new THREE.OctahedronGeometry(9.5, 0), matCyanCry);
      mainCry.scale.set(0.85, 2.6, 0.85); mainCry.position.y = 22; mainCry.castShadow = true; cg.add(mainCry);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const sub = new THREE.Mesh(new THREE.ConeGeometry(3.4, 16 + (i % 3) * 6, 6), i % 2 ? matAmethyst : matCyanCry);
        sub.position.set(Math.cos(a) * 14.5, 9, Math.sin(a) * 14.5); sub.rotation.z = Math.cos(a) * -0.18; sub.rotation.x = Math.sin(a) * 0.18;
        cg.add(sub);
      }
      const cLight = new THREE.PointLight('#22d3ee', 2.0, 95, 1.3);
      cLight.position.set(0, 24, 0); cg.add(cLight);
      scene.add(cg); addCollider(lm.x, lm.z, 16);
    }

    // =========================================================================
    // 8. UNDERWATER OCEAN LANDMARKS: SUNKEN PIRATE SHIPWRECK & ATLANTIS RUINS!
    // =========================================================================
    // 8a. Sunken 3D Pirate Shipwreck resting on seafloor!
    {
      const sw = OCEAN_SITES.shipwreck;
      const sy = getHeight(sw.x, sw.z);
      const shg = new THREE.Group();
      shg.position.set(sw.x, sy + 1.5, sw.z);
      shg.rotation.set(0.18, 0.65, 0.24);
      const hull = new THREE.Mesh(new THREE.BoxGeometry(6.5, 3.6, 18.0), matPlanks);
      hull.castShadow = true; shg.add(hull);
      const prow = new THREE.Mesh(new THREE.ConeGeometry(4.2, 6.0, 4), matPlanks);
      prow.rotation.x = Math.PI / 2; prow.rotation.y = Math.PI / 4; prow.position.set(0, 0.2, 11.5); shg.add(prow);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.45, 11.5, 8), matBark);
      mast.position.set(0, 6.8, -1.0); mast.rotation.z = 0.22; shg.add(mast);
      // Glowing Sunken Gold Treasure Chest!
      const chest = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 1.5), matGold);
      chest.position.set(4.5, -1.2, 3.0); shg.add(chest);
      scene.add(shg);
    }

    // 8b. Underwater Atlantis Ruined Marble Temple (Guarded by 👑 Kraken Leviathan!)
    {
      const at = OCEAN_SITES.atlantis;
      const ay = getHeight(at.x, at.z);
      const ag = new THREE.Group();
      ag.position.set(at.x, ay, at.z);
      const floor = new THREE.Mesh(new THREE.CylinderGeometry(20, 22, 1.6, 14), matMarble);
      floor.position.y = 0.8; ag.add(floor);
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const hCol = i % 3 === 0 ? 7.5 : 13.0; // Some broken ancient columns!
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.05, hCol, 10), matMarble);
        col.position.set(Math.cos(a) * 15, hCol / 2 + 1.2, Math.sin(a) * 15);
        ag.add(col);
      }
      const core = new THREE.Mesh(
        new THREE.OctahedronGeometry(3.2, 0),
        new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0ea5e9', emissiveIntensity: 1.2, roughness: 0.1 })
      );
      core.position.y = 7.5; ag.add(core);
      const aLight = new THREE.PointLight('#38bdf8', 2.2, 68, 1.3);
      aLight.position.set(0, 10, 0); ag.add(aLight);
      scene.add(ag);
    }

    // =========================================================================
    // 9. BIGGER & HIGHER FLOATING 3D SKY KINGDOM! (11 Huge Islands at Y = 112–142m!)
    // =========================================================================
    const matSkyGrass = new THREE.MeshStandardMaterial({ color: '#4ade80', roughness: 0.85 });
    const matSkyRock = new THREE.MeshStandardMaterial({ color: '#94a3b8', map: tex.stone, roughness: 0.9 });
    const matSkyLeafGold = new THREE.MeshStandardMaterial({ color: '#facc15', emissive: '#ca8a04', emissiveIntensity: 0.22, roughness: 0.68 });
    const matSkyLeafPink = new THREE.MeshStandardMaterial({ color: '#f472b6', emissive: '#db2777', emissiveIntensity: 0.18, roughness: 0.72 });
    const matSkyWater = new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.42, transparent: true, opacity: 0.76, roughness: 0.14 });
    const matBannerBlue = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.6, side: THREE.DoubleSide });
    const matBannerGold = new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.5, side: THREE.DoubleSide });

    SKY_ISLANDS.forEach(isl => {
      const ig = new THREE.Group(); ig.position.set(isl.x, isl.y, isl.z);
      const under = new THREE.Mesh(new THREE.ConeGeometry(isl.r, isl.r * 1.12, 12), matSkyRock);
      under.rotation.x = Math.PI; under.position.y = -isl.r * 0.56; ig.add(under);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(isl.r, isl.r * 0.94, 2.2, 18), matSkyGrass);
      top.position.y = -1.1; top.receiveShadow = true; ig.add(top);
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(isl.r * 0.18, 0), new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0ea5e9', emissiveIntensity: 1.0 }));
      core.position.y = -isl.r * 1.24; ig.add(core);

      // Ring of clouds hugging each floating island's rocky underside
      for (let c = 0; c < 8; c++) {
        const a = (c / 8) * Math.PI * 2;
        const puff = new THREE.Mesh(puffGeo, cloudMat);
        const s = (isl.palace ? 6.5 : 4.2) + (c % 2) * 2.2;
        puff.scale.set(s * 1.6, s * 0.55, s);
        puff.position.set(Math.cos(a) * (isl.r * 0.94), -4.2, Math.sin(a) * (isl.r * 0.94));
        ig.add(puff);
      }

      if (isl.palace) {
        // MONUMENTAL GRAND SKY PALACE (r = 56m island, 38m tall golden cathedral!)
        const plaza = new THREE.Mesh(new THREE.CylinderGeometry(44, 46, 0.7, 24), matMarble);
        plaza.position.y = 0.35; plaza.receiveShadow = true; ig.add(plaza);
        const dais = new THREE.Mesh(new THREE.CylinderGeometry(24, 26, 1.4, 20), matMarble);
        dais.position.set(0, 1.3, -10); ig.add(dais);
        const hall = new THREE.Mesh(new THREE.CylinderGeometry(16, 17.5, 16, 16), matMarble);
        hall.position.set(0, 9.8, -10); ig.add(hall);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(15.5, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), matGold);
        dome.position.set(0, 17.4, -10); ig.add(dome);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(1.8, 13.5, 8), matGold);
        spire.position.set(0, 38.5, -10); ig.add(spire);

        // 8 Royal Marble Watchtowers with Golden Spires & Banners
        for (let ti = 0; ti < 8; ti++) {
          const a = (ti / 8) * Math.PI * 2 + Math.PI / 8;
          const tx = Math.cos(a) * 30, tz = Math.sin(a) * 30 - 6;
          const tw = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.3, 21, 10), matMarble);
          tw.position.set(tx, 10.5, tz); ig.add(tw);
          const roof = new THREE.Mesh(new THREE.ConeGeometry(4.0, 8.0, 8), matGold);
          roof.position.set(tx, 24.8, tz); ig.add(roof);
          const ban = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 8.0), ti % 2 === 0 ? matBannerBlue : matBannerGold);
          ban.position.set(tx, 14.0, tz + 3.1); ig.add(ban);
        }

        // Grand South Colonnade Gateway
        for (let i = -5; i <= 5; i++) {
          if (Math.abs(i) <= 1) continue;
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.95, 10.5, 8), matMarble);
          col.position.set(i * 4.2, 5.6, 26); ig.add(col);
        }
        const archTop = new THREE.Mesh(new THREE.BoxGeometry(44, 1.8, 2.4), matGold);
        archTop.position.set(0, 11.4, 26); ig.add(archTop);

        // Courtyard Celestial Sky Fountain
        const sfBasin = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 6.0, 1.3, 16), matMarble);
        sfBasin.position.set(0, 1.1, 13); ig.add(sfBasin);
        const sfWater = new THREE.Mesh(new THREE.CylinderGeometry(4.9, 4.9, 0.2, 16), matSkyWater);
        sfWater.position.set(0, 1.75, 13); ig.add(sfWater);

        // 4 Massive 110m-tall Cascading Sky Waterfalls plunging into the clouds below!
        [[-41, 20], [41, 20], [-42, -24], [42, -24]].forEach(([wx, wz]) => {
          const wf = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3.8, 110, 10, 1, true), matSkyWater);
          wf.position.set(wx, -55, wz); ig.add(wf); skyWaterfalls.push(wf);
        });
      } else {
        if (isl.hasLake) {
          // Glowing Floating Sky Lake on Sky Lake Gardens!
          const rim = new THREE.Mesh(new THREE.TorusGeometry(13.5, 1.4, 8, 20), matMarble);
          rim.rotation.x = Math.PI / 2; rim.position.y = 0.5; ig.add(rim);
          const sl = new THREE.Mesh(new THREE.CylinderGeometry(13.0, 13.0, 0.4, 20), matSkyWater);
          sl.position.y = 0.35; ig.add(sl);
        } else {
          const gb = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.8, 0.7, 12), matMarble); gb.position.y = 0.35; ig.add(gb);
          const gd = new THREE.Mesh(new THREE.ConeGeometry(8.0, 5.5, 8), matGold); gd.position.y = 10.2; ig.add(gd);
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 7.4, 7), matMarble);
            col.position.set(Math.cos(a) * 5.8, 4.0, Math.sin(a) * 5.8); ig.add(col);
          }
        }
        // Tall Golden & Sakura Cloud Trees on every satellite island!
        const leafM = isl.tree === 'sakura' ? matSkyLeafPink : matSkyLeafGold;
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2 + 0.5;
          const distR = isl.r * 0.68;
          const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.72, 8.8, 7), matBark);
          tr.position.set(Math.cos(a) * distR, 4.4, Math.sin(a) * distR); ig.add(tr);
          const lf = new THREE.Mesh(new THREE.IcosahedronGeometry(4.2, 1), leafM);
          lf.scale.set(1.15, 0.82, 1.15); lf.position.set(Math.cos(a) * distR, 9.8, Math.sin(a) * distR); ig.add(lf);
        }
      }
      scene.add(ig);
    });

    // Wide Marble Sky Bridges connecting the Grand Sky Palace & surrounding Floating Islands!
    [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 6], [1, 7], [2, 8], [3, 9], [1, 10]].forEach(([ia, ib]) => {
      const a = SKY_ISLANDS[ia], b = SKY_ISLANDS[ib];
      const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
      const len = Math.max(8, Math.hypot(dx, dz) - a.r * 0.72 - b.r * 0.72);
      const br = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.8, len), matMarble);
      br.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 - 0.4, (a.z + b.z) / 2);
      br.rotation.y = Math.atan2(dx, dz);
      br.rotation.x = -Math.atan2(dy, Math.hypot(dx, dz));
      scene.add(br);
    });

    // Tall Swirling Wind Updraft Columns reaching up to Y = 138m!
    const updraftMat = new THREE.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.44, side: THREE.DoubleSide });
    UPDRAFTS.forEach(u => {
      const baseH = getHeight(u.x, u.z);
      for (let k = 0; k < 10; k++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(u.r * (0.65 + (k % 2) * 0.22), 0.28, 6, 20), updraftMat);
        ring.rotation.x = Math.PI / 2; ring.position.set(u.x, baseH + 3 + k * 13.2, u.z); scene.add(ring);
        updraftRings.push({ mesh: ring, baseY: baseH + 2, topY: u.topY, speed: 20 + (k % 3) * 3 });
      }
    });

    // =========================================================================
    // 10. TOWERING 3D TREES + LUSH GRASS, FERNS, FLOWERS & REEDS (INSTANCED!)
    // =========================================================================
    const dummy = new THREE.Object3D();
    const colTmp = new THREE.Color();

    function isClearLand(x, z, minPad = 5) {
      if (Math.abs(x) > HALF_W - 36 || Math.abs(z) > HALF_D - 36) return false;
      if (isWaterAt(x, z)) return false;
      if (Math.hypot(x - DEN_POS.x, z - DEN_POS.z) < 13) return false;
      for (const c of CITIES) {
        if (Math.abs(x - c.x) < c.rx + minPad && Math.abs(z - c.z) < c.rz + minPad) return false;
      }
      for (const lm of LANDMARKS) {
        if (Math.hypot(x - lm.x, z - lm.z) < lm.r + 10) return false;
      }
      return getHeight(x, z) > WATER_Y + 0.55;
    }

    // A) 1,750+ TOWERING FOREST TREES (14–29m tall! Walk beneath lofty canopies!)
    const maxDecid = 1750;
    const decTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.46, 0.88, 11.2, 7), matBark, maxDecid);
    const decCrown1 = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(4.5, 1), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.86 }), maxDecid);
    const decCrown2 = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(3.6, 1), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.86 }), maxDecid);
    decTrunks.castShadow = true; decCrown1.castShadow = true;
    let dIdx = 0;

    function addDecidTree(x, z, b, scMult = 1.0) {
      if (dIdx >= maxDecid) return;
      const y = getHeight(x, z);
      const sc = ((b === 'jungle' ? 1.38 : 1.0) + rng() * 0.72) * scMult;
      const tallFactor = b === 'jungle' ? 1.36 : 1.05;
      const trunkH = 11.2 * sc * tallFactor;
      dummy.position.set(x, y + trunkH * 0.48, z);
      dummy.rotation.set(0, rng() * 6.28, 0);
      dummy.scale.set(sc, sc * tallFactor, sc);
      dummy.updateMatrix();
      decTrunks.setMatrixAt(dIdx, dummy.matrix);

      const topY = y + trunkH * 0.96;
      dummy.position.set(x, topY, z);
      dummy.scale.set(sc * 1.24, sc * 0.88, sc * 1.24);
      dummy.updateMatrix();
      decCrown1.setMatrixAt(dIdx, dummy.matrix);

      dummy.position.set(x + (rng() - 0.5) * 3.0 * sc, topY + 2.4 * sc, z + (rng() - 0.5) * 3.0 * sc);
      dummy.scale.set(sc * 0.98, sc * 0.80, sc * 0.98);
      dummy.updateMatrix();
      decCrown2.setMatrixAt(dIdx, dummy.matrix);

      const cHex = b === 'sakura' ? (rng() < 0.5 ? '#f472b6' : '#fbcfe8')
        : b === 'jungle' ? (rng() < 0.5 ? '#15803d' : '#1b6e35')
        : b === 'swamp' ? '#3f6212'
        : (rng() < 0.16 ? '#ca8a04' : '#3a8c32');
      colTmp.set(cHex);
      decCrown1.setColorAt(dIdx, colTmp);
      colTmp.offsetHSL(0, 0, 0.06);
      decCrown2.setColorAt(dIdx, colTmp);
      addCollider(x, z, 1.15 * sc);
      dIdx++;
    }

    // B) 900+ TOWERING SNOWY ARCTIC PINE CONIFERS (15–24m tall!)
    const maxPine = 900;
    const pineTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.40, 0.72, 7.2, 6), matBark, maxPine);
    const pineBody = new THREE.InstancedMesh(new THREE.ConeGeometry(4.0, 12.2, 7), new THREE.MeshStandardMaterial({ color: '#1d4d3a', roughness: 0.88 }), maxPine);
    const pineSnow = new THREE.InstancedMesh(new THREE.ConeGeometry(2.8, 5.8, 7), matRoofSnow, maxPine);
    pineBody.castShadow = true;
    let pIdx = 0;

    // C) 850+ TALL DESERT SAGUARO CACTI WITH ARMS (8–14m tall!)
    const maxCacti = 850;
    const matCactus = new THREE.MeshStandardMaterial({ color: '#2c7a3e', roughness: 0.82 });
    const cacMain = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.56, 0.64, 9.2, 8), matCactus, maxCacti);
    const cacArmL = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.36, 0.40, 4.0, 7), matCactus, maxCacti);
    const cacArmR = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.36, 0.40, 3.6, 7), matCactus, maxCacti);
    cacMain.castShadow = true;
    let cIdx = 0;

    // D) 1,150+ TOWERING BAMBOO VALLEY STALKS (18–28m tall!)
    const maxBam = 1500;
    const matBamboo = new THREE.MeshStandardMaterial({ color: '#3ca346', roughness: 0.52 });
    const bamMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.28, 0.36, 21.0, 6), matBamboo, maxBam);
    bamMesh.castShadow = true;
    let bIdx = 0;

    // E) 520+ GIANT GLOWING MUSHROOM FOREST TOADSTOOLS (14–25m tall!)
    const maxMush = 520;
    const mushStems = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.85, 1.35, 13.5, 8), new THREE.MeshStandardMaterial({ color: '#f3e8d2', roughness: 0.85 }), maxMush);
    const mushCaps = new THREE.InstancedMesh(new THREE.SphereGeometry(5.6, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.52), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.5 }), maxMush);
    mushCaps.castShadow = true;
    let mIdx = 0;

    // F) 340+ VOLCANIC OBSIDIAN SPIRES + 320+ GLOWING CRYSTAL CANYON SPIRES + 320 SCENIC BOULDERS!
    const maxSpire = 340;
    const spireMesh = new THREE.InstancedMesh(new THREE.ConeGeometry(2.3, 14.5, 6), matObsidian, maxSpire);
    spireMesh.castShadow = true;
    let sIdx = 0;

    const maxCrystal = 320;
    const crystalMesh = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(2.6, 0),
      new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#3b82f6', emissiveIntensity: 0.42, roughness: 0.16, metalness: 0.35 }),
      maxCrystal
    );
    crystalMesh.castShadow = true;
    let crIdx = 0;

    const maxBoulder = 320;
    const boulderMesh = new THREE.InstancedMesh(
      new THREE.DodecahedronGeometry(2.5, 0),
      new THREE.MeshStandardMaterial({ color: '#78716c', roughness: 0.92 }),
      maxBoulder
    );
    let boIdx = 0;

    // Scenic Ring of Towering Meadow Trees framing the 10× Pawville Metropolis & Player Den!
    for (let i = 0; i < 110 && dIdx < maxDecid; i++) {
      const a = (i / 110) * Math.PI * 2 + rng() * 0.06;
      const rx = 236 + rng() * 115, rz = 204 + rng() * 105;
      const tx = CITIES[0].x + Math.cos(a) * rx;
      const tz = CITIES[0].z + Math.sin(a) * rz;
      if (!isClearLand(tx, tz, 6)) continue;
      addDecidTree(tx, tz, 'meadow', 1.18);
    }

    // Scatter dense towering biome-authentic flora across the 5× continent (5400m × 4000m!)
    for (let tries = 0; tries < 13500; tries++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 90);
      const z = (rng() - 0.5) * (HALF_D * 2 - 90);
      if (!isClearLand(x, z, 5)) continue;
      const b = getBiome(x, z);
      const y = getHeight(x, z);

      if (b === 'arctic' && pIdx < maxPine) {
        const sc = 0.92 + rng() * 0.95;
        dummy.position.set(x, y + 3.4 * sc, z); dummy.rotation.set(0, rng() * 6.28, 0); dummy.scale.setScalar(sc); dummy.updateMatrix();
        pineTrunks.setMatrixAt(pIdx, dummy.matrix);
        dummy.position.set(x, y + 9.6 * sc, z); dummy.updateMatrix(); pineBody.setMatrixAt(pIdx, dummy.matrix);
        dummy.position.set(x, y + 13.6 * sc, z); dummy.updateMatrix(); pineSnow.setMatrixAt(pIdx, dummy.matrix);
        addCollider(x, z, 1.15 * sc); pIdx++;
      } else if (b === 'desert' && cIdx < maxCacti) {
        const sc = 0.85 + rng() * 0.85;
        const rot = rng() * Math.PI * 2;
        dummy.position.set(x, y + 4.4 * sc, z); dummy.rotation.set(0, rot, 0); dummy.scale.setScalar(sc); dummy.updateMatrix();
        cacMain.setMatrixAt(cIdx, dummy.matrix);
        dummy.position.set(x + Math.cos(rot) * 1.25 * sc, y + 5.6 * sc, z - Math.sin(rot) * 1.25 * sc);
        dummy.rotation.set(0, rot, -0.32); dummy.updateMatrix(); cacArmL.setMatrixAt(cIdx, dummy.matrix);
        dummy.position.set(x - Math.cos(rot) * 1.2 * sc, y + 6.4 * sc, z + Math.sin(rot) * 1.2 * sc);
        dummy.rotation.set(0, rot, 0.34); dummy.updateMatrix(); cacArmR.setMatrixAt(cIdx, dummy.matrix);
        addCollider(x, z, 0.95 * sc); cIdx++;
      } else if (b === 'bamboo' && bIdx < maxBam) {
        const sc = 0.82 + rng() * 0.72;
        dummy.position.set(x, y + 10.0 * sc, z);
        dummy.rotation.set((rng() - 0.5) * 0.14, rng() * 6.28, (rng() - 0.5) * 0.14);
        dummy.scale.set(sc, sc * (0.95 + rng() * 0.45), sc); dummy.updateMatrix();
        bamMesh.setMatrixAt(bIdx, dummy.matrix);
        if (bIdx % 2 === 0) addCollider(x, z, 0.55 * sc);
        bIdx++;
      } else if (b === 'mushroom' && mIdx < maxMush) {
        const sc = 0.82 + rng() * 1.15;
        dummy.position.set(x, y + 6.4 * sc, z); dummy.rotation.set(0, rng() * 6.28, 0); dummy.scale.setScalar(sc); dummy.updateMatrix();
        mushStems.setMatrixAt(mIdx, dummy.matrix);
        dummy.position.set(x, y + 12.6 * sc, z); dummy.scale.set(sc * 1.16, sc * 0.78, sc * 1.16); dummy.updateMatrix();
        mushCaps.setMatrixAt(mIdx, dummy.matrix);
        const mCols = ['#ef4444', '#a855f7', '#06b6d4', '#ec4899', '#f59e0b'];
        colTmp.set(mCols[mIdx % mCols.length]); mushCaps.setColorAt(mIdx, colTmp);
        addCollider(x, z, 1.5 * sc); mIdx++;
      } else if (b === 'volcano' && sIdx < maxSpire) {
        const sc = 0.85 + rng() * 1.2;
        dummy.position.set(x, y + 6.8 * sc, z); dummy.rotation.set((rng() - 0.5) * 0.25, rng() * 6.28, (rng() - 0.5) * 0.25);
        dummy.scale.setScalar(sc); dummy.updateMatrix();
        spireMesh.setMatrixAt(sIdx, dummy.matrix); addCollider(x, z, 1.8 * sc); sIdx++;
      } else if (b === 'crystal' && crIdx < maxCrystal) {
        const sc = 0.9 + rng() * 1.8;
        dummy.position.set(x, y + 3.4 * sc, z);
        dummy.rotation.set((rng() - 0.5) * 0.35, rng() * 6.28, (rng() - 0.5) * 0.35);
        dummy.scale.set(sc * 0.72, sc * 2.55, sc * 0.72); dummy.updateMatrix();
        crystalMesh.setMatrixAt(crIdx, dummy.matrix);
        colTmp.set(['#22d3ee', '#a855f7', '#ec4899', '#38bdf8', '#c084fc'][crIdx % 5]);
        crystalMesh.setColorAt(crIdx, colTmp);
        addCollider(x, z, 1.75 * sc); crIdx++;
      } else if ((b === 'jungle' || b === 'meadow' || b === 'sakura' || b === 'swamp') && dIdx < maxDecid) {
        addDecidTree(x, z, b, 1.0);
      } else if (boIdx < maxBoulder && rng() < 0.08) {
        const sc = 0.8 + rng() * 1.5;
        dummy.position.set(x, y + 1.2 * sc, z); dummy.rotation.set(rng(), rng() * 6.28, rng());
        dummy.scale.set(sc * 1.3, sc * 0.85, sc); dummy.updateMatrix();
        boulderMesh.setMatrixAt(boIdx, dummy.matrix); addCollider(x, z, 2.2 * sc); boIdx++;
      }
    }

    // Extra dense Crystal Canyon Spires, Cactus, Bamboo & Giant Mushroom boosts inside their dedicated 5× biomes!
    for (let i = 0; i < 420 && crIdx < maxCrystal; i++) {
      const x = -2550 + rng() * 1420, z = -1880 + rng() * 1300;
      if (!isClearLand(x, z, 5) || getBiome(x, z) !== 'crystal') continue;
      const y = getHeight(x, z), sc = 0.95 + rng() * 1.95;
      dummy.position.set(x, y + 3.6 * sc, z);
      dummy.rotation.set((rng() - 0.5) * 0.35, rng() * 6.28, (rng() - 0.5) * 0.35);
      dummy.scale.set(sc * 0.72, sc * 2.75, sc * 0.72); dummy.updateMatrix();
      crystalMesh.setMatrixAt(crIdx, dummy.matrix);
      colTmp.set(['#22d3ee', '#a855f7', '#ec4899', '#38bdf8', '#c084fc'][crIdx % 5]);
      crystalMesh.setColorAt(crIdx, colTmp);
      addCollider(x, z, 1.8 * sc); crIdx++;
    }
    for (let i = 0; i < 520 && cIdx < maxCacti; i++) {
      const x = -1050 + rng() * 1950, z = 490 + rng() * 620;
      if (!isClearLand(x, z, 4) || getBiome(x, z) !== 'desert') continue;
      const y = getHeight(x, z), sc = 0.88 + rng() * 0.85, rot = rng() * 6.28;
      dummy.position.set(x, y + 4.4 * sc, z); dummy.rotation.set(0, rot, 0); dummy.scale.setScalar(sc); dummy.updateMatrix();
      cacMain.setMatrixAt(cIdx, dummy.matrix);
      dummy.position.set(x + Math.cos(rot) * 1.25 * sc, y + 5.6 * sc, z - Math.sin(rot) * 1.25 * sc);
      dummy.rotation.set(0, rot, -0.32); dummy.updateMatrix(); cacArmL.setMatrixAt(cIdx, dummy.matrix);
      dummy.position.set(x - Math.cos(rot) * 1.2 * sc, y + 6.4 * sc, z + Math.sin(rot) * 1.2 * sc);
      dummy.rotation.set(0, rot, 0.34); dummy.updateMatrix(); cacArmR.setMatrixAt(cIdx, dummy.matrix);
      addCollider(x, z, 0.95 * sc); cIdx++;
    }
    for (let i = 0; i < 720 && bIdx < maxBam; i++) {
      const x = 520 + rng() * 920, z = 290 + rng() * 800;
      if (!isClearLand(x, z, 3) || getBiome(x, z) !== 'bamboo') continue;
      const y = getHeight(x, z), sc = 0.82 + rng() * 0.78;
      dummy.position.set(x, y + 10.0 * sc, z); dummy.rotation.set((rng() - 0.5) * 0.14, rng() * 6.28, (rng() - 0.5) * 0.14);
      dummy.scale.set(sc, sc * 1.15, sc); dummy.updateMatrix(); bamMesh.setMatrixAt(bIdx, dummy.matrix);
      bIdx++;
    }
    for (let i = 0; i < 320 && mIdx < maxMush; i++) {
      const x = -540 + rng() * 1120, z = -1880 + rng() * 1300;
      if (!isClearLand(x, z, 4) || getBiome(x, z) !== 'mushroom') continue;
      const y = getHeight(x, z), sc = 0.88 + rng() * 1.2;
      dummy.position.set(x, y + 6.4 * sc, z); dummy.rotation.set(0, rng() * 6.28, 0); dummy.scale.setScalar(sc); dummy.updateMatrix();
      mushStems.setMatrixAt(mIdx, dummy.matrix);
      dummy.position.set(x, y + 12.6 * sc, z); dummy.scale.set(sc * 1.18, sc * 0.78, sc * 1.18); dummy.updateMatrix();
      mushCaps.setMatrixAt(mIdx, dummy.matrix);
      colTmp.set(['#ef4444', '#a855f7', '#06b6d4', '#ec4899', '#f59e0b'][mIdx % 5]); mushCaps.setColorAt(mIdx, colTmp);
      addCollider(x, z, 1.5 * sc); mIdx++;
    }

    [
      [decTrunks, dIdx], [decCrown1, dIdx], [decCrown2, dIdx],
      [pineTrunks, pIdx], [pineBody, pIdx], [pineSnow, pIdx],
      [cacMain, cIdx], [cacArmL, cIdx], [cacArmR, cIdx],
      [bamMesh, bIdx], [mushStems, mIdx], [mushCaps, mIdx], [spireMesh, sIdx],
      [crystalMesh, crIdx], [boulderMesh, boIdx]
    ].forEach(([mesh, count]) => {
      mesh.count = count;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      scene.add(mesh);
    });

    // G) DESERT RED-ROCK MESAS & ARCTIC CRYSTAL ICEBERGS (Instanced!)
    const mesaCount = 95;
    const mesaMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(4.2, 5.8, 10.5, 7), new THREE.MeshStandardMaterial({ color: '#b45a36', roughness: 0.92 }), mesaCount);
    let meIdx = 0;
    for (let i = 0; i < 400 && meIdx < mesaCount; i++) {
      const x = -500 + rng() * 980, z = 200 + rng() * 290;
      if (!isClearLand(x, z, 8) || getBiome(x, z) !== 'desert') continue;
      const sc = 0.9 + rng() * 1.5;
      dummy.position.set(x, getHeight(x, z) + 4.8 * sc, z); dummy.rotation.set(0, rng() * 6.28, 0); dummy.scale.set(sc, sc * (0.8 + rng() * 0.7), sc); dummy.updateMatrix();
      mesaMesh.setMatrixAt(meIdx, dummy.matrix); addCollider(x, z, 5.2 * sc); meIdx++;
    }
    mesaMesh.count = meIdx; mesaMesh.instanceMatrix.needsUpdate = true; scene.add(mesaMesh);

    const iceCount = 90;
    const iceMesh = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(3.8, 0), matIce, iceCount);
    let icIdx = 0;
    for (let i = 0; i < 360 && icIdx < iceCount; i++) {
      const x = 220 + rng() * 900, z = -820 + rng() * 920;
      if (!isClearLand(x, z, 7) || getBiome(x, z) !== 'arctic') continue;
      const sc = 0.9 + rng() * 1.6;
      dummy.position.set(x, getHeight(x, z) + 2.8 * sc, z); dummy.rotation.set(rng() * 0.3, rng() * 6.28, rng() * 0.3); dummy.scale.set(sc, sc * 1.4, sc); dummy.updateMatrix();
      iceMesh.setMatrixAt(icIdx, dummy.matrix); addCollider(x, z, 3.0 * sc); icIdx++;
    }
    iceMesh.count = icIdx; iceMesh.instanceMatrix.needsUpdate = true; scene.add(iceMesh);

    // H) 4,200+ CROSSED-BLADE 3D GRASS CLUMPS + 1,400+ BROADLEAF FERNS/PLANTS + 1,400+ WILDFLOWERS + 400+ SHORELINE REEDS!
    // Build a custom 3-blade crossed grass clump geometry (6 crisp tapered blades in 1 single draw call!)
    function makeGrassClumpGeo() {
      const verts = [], norms = [];
      const angles = [0, Math.PI / 3, (2 * Math.PI) / 3];
      for (const a of angles) {
        const ca = Math.cos(a), sa = Math.sin(a);
        const w = 0.52, h = 1.65;
        // Tapered pointed grass blade triangle
        verts.push(-w * ca, 0, -w * sa,  w * ca, 0, w * sa,  0, h, 0);
        norms.push(0, 1, 0,  0, 1, 0,  0, 1, 0);
        // Side mini-blade sprouting out
        const w2 = 0.32, h2 = 1.15;
        verts.push(-w2 * ca + 0.25 * sa, 0, -w2 * sa - 0.25 * ca,  w2 * ca + 0.25 * sa, 0, w2 * sa - 0.25 * ca,  0.42 * sa, h2, -0.42 * ca);
        norms.push(0, 1, 0,  0, 1, 0,  0, 1, 0);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(norms, 3));
      return g;
    }

    // Build a custom 5-frond broadleaf tropical fern/plant rosette geometry (1 draw call for 1,400+ plants!)
    function makeFernPlantGeo() {
      const verts = [], norms = [];
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        const px = -sa, pz = ca;
        const len = 1.55, w = 0.52, hMid = 0.72, hTip = 0.48;
        // Base to mid-frond (2 triangles forming a diamond leaf frond!)
        verts.push(0, 0.08, 0,  ca * len * 0.52 + px * w, hMid, sa * len * 0.52 + pz * w,  ca * len, hTip, sa * len);
        norms.push(0, 1, 0,  0, 1, 0,  0, 1, 0);
        verts.push(0, 0.08, 0,  ca * len, hTip, sa * len,  ca * len * 0.52 - px * w, hMid, sa * len * 0.52 - pz * w);
        norms.push(0, 1, 0,  0, 1, 0,  0, 1, 0);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(norms, 3));
      return g;
    }

    const grassCount = 4200;
    const grassMesh = new THREE.InstancedMesh(
      makeGrassClumpGeo(),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.88, side: THREE.DoubleSide }),
      grassCount
    );
    let gIdx = 0;
    // Extra dense lush grass right around Pawville City outskirts & Player Den!
    for (let i = 0; i < 650 && gIdx < grassCount; i++) {
      const a = rng() * Math.PI * 2;
      const rad = 72 + rng() * 115;
      const x = CITIES[0].x + Math.cos(a) * rad, z = CITIES[0].z + Math.sin(a) * rad;
      if (!isClearLand(x, z, 2)) continue;
      const s = 0.85 + rng() * 1.15;
      dummy.position.set(x, getHeight(x, z) - 0.05, z);
      dummy.rotation.set(0, rng() * 6.28, 0);
      dummy.scale.set(s * 1.2, s, s * 1.2); dummy.updateMatrix();
      grassMesh.setMatrixAt(gIdx, dummy.matrix);
      colTmp.set(rng() < 0.4 ? '#4ade80' : '#3f9c38');
      grassMesh.setColorAt(gIdx, colTmp); gIdx++;
    }
    for (let i = 0; i < 6800 && gIdx < grassCount; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 80), z = (rng() - 0.5) * (HALF_D * 2 - 80);
      if (!isClearLand(x, z, 2)) continue;
      const b = getBiome(x, z);
      if (b === 'desert' || b === 'arctic' || b === 'volcano') continue;
      const s = 0.78 + rng() * 1.25;
      dummy.position.set(x, getHeight(x, z) - 0.05, z);
      dummy.rotation.set((rng() - 0.5) * 0.14, rng() * 6.28, (rng() - 0.5) * 0.14);
      dummy.scale.set(s * 1.25, s, s * 1.25); dummy.updateMatrix();
      grassMesh.setMatrixAt(gIdx, dummy.matrix);
      colTmp.set(b === 'jungle' ? '#15803d' : b === 'bamboo' ? '#22c55e' : b === 'mushroom' ? '#2dd4bf' : b === 'swamp' ? '#4d7c0f' : '#55a638');
      grassMesh.setColorAt(gIdx, colTmp); gIdx++;
    }
    grassMesh.count = gIdx; grassMesh.instanceMatrix.needsUpdate = true;
    if (grassMesh.instanceColor) grassMesh.instanceColor.needsUpdate = true;
    scene.add(grassMesh);

    // 1,400+ Broadleaf 3D Ferns & Leafy Understory Plants!
    const fernCount = 1400;
    const fernMesh = new THREE.InstancedMesh(
      makeFernPlantGeo(),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.78, side: THREE.DoubleSide }),
      fernCount
    );
    let feIdx = 0;
    for (let i = 0; i < 280 && feIdx < fernCount; i++) {
      const a = rng() * Math.PI * 2;
      const rad = 76 + rng() * 105;
      const x = CITIES[0].x + Math.cos(a) * rad, z = CITIES[0].z + Math.sin(a) * rad;
      if (!isClearLand(x, z, 2.5)) continue;
      const s = 0.9 + rng() * 1.1;
      dummy.position.set(x, getHeight(x, z), z);
      dummy.rotation.set(0, rng() * 6.28, 0);
      dummy.scale.set(s, s, s); dummy.updateMatrix();
      fernMesh.setMatrixAt(feIdx, dummy.matrix);
      colTmp.set(rng() < 0.5 ? '#16a34a' : '#22c55e');
      fernMesh.setColorAt(feIdx, colTmp); feIdx++;
    }
    for (let i = 0; i < 2600 && feIdx < fernCount; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 80), z = (rng() - 0.5) * (HALF_D * 2 - 80);
      if (!isClearLand(x, z, 2)) continue;
      const b = getBiome(x, z);
      if (b === 'arctic' || b === 'volcano') continue;
      const s = (b === 'jungle' ? 1.25 : 0.85) + rng() * 1.15;
      dummy.position.set(x, getHeight(x, z), z);
      dummy.rotation.set(0, rng() * 6.28, 0);
      dummy.scale.set(s, s, s); dummy.updateMatrix();
      fernMesh.setMatrixAt(feIdx, dummy.matrix);
      colTmp.set(b === 'desert' ? '#65a30d' : b === 'jungle' ? '#15803d' : b === 'sakura' ? '#4ade80' : b === 'mushroom' ? '#14b8a6' : '#16a34a');
      fernMesh.setColorAt(feIdx, colTmp); feIdx++;
    }
    fernMesh.count = feIdx; fernMesh.instanceMatrix.needsUpdate = true;
    if (fernMesh.instanceColor) fernMesh.instanceColor.needsUpdate = true;
    scene.add(fernMesh);

    // 1,400+ Vibrant Wildflowers & Glowing Spores
    const flwCount = 1400;
    const flwMesh = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.46, 0), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.45 }), flwCount);
    const flwPal = ['#facc15', '#f472b6', '#fb7185', '#a78bfa', '#ffffff', '#38bdf8'];
    let fIdx = 0;
    for (let i = 0; i < 280 && fIdx < flwCount; i++) {
      const a = rng() * Math.PI * 2;
      const rad = 74 + rng() * 100;
      const x = CITIES[0].x + Math.cos(a) * rad, z = CITIES[0].z + Math.sin(a) * rad;
      if (!isClearLand(x, z, 2)) continue;
      const s = 0.8 + rng() * 0.9;
      dummy.position.set(x, getHeight(x, z) + 0.45 * s, z); dummy.rotation.set(0, rng() * 6.28, 0); dummy.scale.set(s, s * 0.72, s); dummy.updateMatrix();
      flwMesh.setMatrixAt(fIdx, dummy.matrix);
      colTmp.set(flwPal[fIdx % flwPal.length]); flwMesh.setColorAt(fIdx, colTmp); fIdx++;
    }
    for (let i = 0; i < 2600 && fIdx < flwCount; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 80), z = (rng() - 0.5) * (HALF_D * 2 - 80);
      if (!isClearLand(x, z, 1.5)) continue;
      const b = getBiome(x, z);
      if (b === 'arctic' || b === 'desert') continue;
      const s = 0.75 + rng() * 1.0;
      dummy.position.set(x, getHeight(x, z) + 0.4 * s, z); dummy.rotation.set(0, rng() * 6.28, 0); dummy.scale.set(s, s * 0.72, s); dummy.updateMatrix();
      flwMesh.setMatrixAt(fIdx, dummy.matrix);
      colTmp.set(b === 'sakura' ? '#f472b6' : b === 'volcano' ? '#f97316' : b === 'mushroom' ? '#2dd4bf' : flwPal[fIdx % flwPal.length]);
      flwMesh.setColorAt(fIdx, colTmp); fIdx++;
    }
    flwMesh.count = fIdx; flwMesh.instanceMatrix.needsUpdate = true;
    if (flwMesh.instanceColor) flwMesh.instanceColor.needsUpdate = true;
    scene.add(flwMesh);

    // 400+ Tall Shoreline Cattail Reeds bordering the River, Jungle Tributary & 4 Lakes!
    const reedCount = 400;
    const reedStems = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.08, 0.12, 3.2, 5), new THREE.MeshStandardMaterial({ color: '#4d7c0f', roughness: 0.8 }), reedCount);
    const reedHeads = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.18, 0.65, 6), new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.9 }), reedCount);
    let rIdx = 0;
    LAKES.forEach(lk => {
      for (let k = 0; k < 46 && rIdx < reedCount; k++) {
        const a = (k / 46) * Math.PI * 2 + rng() * 0.12;
        const rad = lk.r * (0.94 + rng() * 0.14);
        const rx = lk.x + Math.cos(a) * rad, rz = lk.z + Math.sin(a) * rad;
        const ry = getHeight(rx, rz);
        if (ry < WATER_Y - 0.8 || ry > WATER_Y + 2.2) continue;
        const s = 0.85 + rng() * 0.7;
        dummy.position.set(rx, ry + 1.5 * s, rz); dummy.rotation.set((rng() - 0.5) * 0.2, rng() * 6.28, (rng() - 0.5) * 0.2); dummy.scale.setScalar(s); dummy.updateMatrix();
        reedStems.setMatrixAt(rIdx, dummy.matrix);
        dummy.position.set(rx, ry + 2.65 * s, rz); dummy.updateMatrix();
        reedHeads.setMatrixAt(rIdx, dummy.matrix);
        rIdx++;
      }
    });
    for (let i = 0; i < 240 && rIdx < reedCount; i++) {
      const rz = -750 + rng() * 1200;
      const side = rng() < 0.5 ? -1 : 1;
      const rx = riverX(rz) + side * (riverHalfWidth(rz) + 1.5 + rng() * 4.5);
      const ry = getHeight(rx, rz);
      if (ry < WATER_Y - 0.6 || ry > WATER_Y + 2.4) continue;
      const s = 0.85 + rng() * 0.7;
      dummy.position.set(rx, ry + 1.5 * s, rz); dummy.rotation.set((rng() - 0.5) * 0.2, rng() * 6.28, (rng() - 0.5) * 0.2); dummy.scale.setScalar(s); dummy.updateMatrix();
      reedStems.setMatrixAt(rIdx, dummy.matrix);
      dummy.position.set(rx, ry + 2.65 * s, rz); dummy.updateMatrix();
      reedHeads.setMatrixAt(rIdx, dummy.matrix);
      rIdx++;
    }
    reedStems.count = rIdx; reedStems.instanceMatrix.needsUpdate = true; scene.add(reedStems);
    reedHeads.count = rIdx; reedHeads.instanceMatrix.needsUpdate = true; scene.add(reedHeads);

    // 420+ Lily Pads floating on the River, Jungle Tributary, Crystal Emerald Lake & Bamboo Koi Lake!
    const padCount = 420;
    const padMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.15, 1.15, 0.08, 10), new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.75 }), padCount);
    for (let i = 0; i < padCount; i++) {
      let rx, rz;
      if (i < 240) {
        rz = -800 + rng() * 1260;
        rx = riverX(rz) + (rng() - 0.5) * (riverHalfWidth(rz) * 1.35);
      } else if (i < 310) {
        rx = -920 + rng() * 720;
        rz = jungleTribZ(rx) + (rng() - 0.5) * 24;
      } else {
        const lk = LAKES[i % 2 === 0 ? 0 : 2];
        const a = rng() * Math.PI * 2, rad = rng() * lk.r * 0.82;
        rx = lk.x + Math.cos(a) * rad; rz = lk.z + Math.sin(a) * rad;
      }
      const s = 0.7 + rng() * 0.95;
      dummy.position.set(rx, WATER_Y + 0.06, rz); dummy.rotation.set(0, rng() * 6.28, 0); dummy.scale.set(s, 1, s); dummy.updateMatrix();
      padMesh.setMatrixAt(i, dummy.matrix);
    }
    padMesh.instanceMatrix.needsUpdate = true; scene.add(padMesh);

    // =========================================================================
    // 11. UNDERWATER 3D CORAL REEFS & GIANT KELP FORESTS (OCEAN + LAKES + LAGOON!)
    // =========================================================================
    const coralCount = 960;
    const coralMesh = new THREE.InstancedMesh(
      new THREE.DodecahedronGeometry(1.3, 0),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.55 }),
      coralCount
    );
    const coralPal = ['#f43f5e', '#f97316', '#facc15', '#ec4899', '#2dd4bf', '#a855f7', '#38bdf8'];
    let coIdx = 0;

    const kelpCount = 1020;
    const kelpMesh = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.18, 0.28, 8.5, 5),
      new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.7 }),
      kelpCount
    );
    let keIdx = 0;

    for (let i = 0; i < 3600 && (coIdx < coralCount || keIdx < kelpCount); i++) {
      let x, z;
      if (i < 520) {
        // Dense Reef & Kelp inside Pawville Dive Lagoon & River!
        z = -140 + rng() * 260;
        x = riverX(z) + (rng() - 0.5) * (riverHalfWidth(z) * 1.45);
      } else if (i < 1050) {
        // Underwater Corals & Kelp inside all 4 Deep Scenic Lakes!
        const lk = LAKES[i % LAKES.length];
        const a = rng() * Math.PI * 2, rad = rng() * lk.r * 0.78;
        x = lk.x + Math.cos(a) * rad; z = lk.z + Math.sin(a) * rad;
      } else {
        // Vast Southern Deep Coral Ocean!
        x = (rng() - 0.5) * (HALF_W * 2 - 120);
        z = 525 + rng() * 340;
      }
      const y = getHeight(x, z);
      if (y > WATER_Y - 3.2) continue;

      if (coIdx < coralCount && rng() < 0.52) {
        const s = 0.7 + rng() * 1.6;
        dummy.position.set(x, y + 0.7 * s, z);
        dummy.rotation.set(rng(), rng() * 6.28, rng());
        dummy.scale.set(s * 1.2, s * (0.8 + rng() * 0.9), s);
        dummy.updateMatrix();
        coralMesh.setMatrixAt(coIdx, dummy.matrix);
        colTmp.set(coralPal[coIdx % coralPal.length]);
        coralMesh.setColorAt(coIdx, colTmp);
        coIdx++;
      } else if (keIdx < kelpCount) {
        const s = 0.65 + rng() * 1.3;
        const maxH = Math.max(2.5, (WATER_Y - y) - 1.8);
        const sy = Math.min(s, maxH / 8.5);
        dummy.position.set(x, y + 4.1 * sy, z);
        dummy.rotation.set((rng() - 0.5) * 0.22, rng() * 6.28, (rng() - 0.5) * 0.22);
        dummy.scale.set(s, sy, s);
        dummy.updateMatrix();
        kelpMesh.setMatrixAt(keIdx, dummy.matrix);
        keIdx++;
      }
    }
    coralMesh.count = coIdx; coralMesh.instanceMatrix.needsUpdate = true;
    if (coralMesh.instanceColor) coralMesh.instanceColor.needsUpdate = true;
    scene.add(coralMesh);
    kelpMesh.count = keIdx; kelpMesh.instanceMatrix.needsUpdate = true;
    scene.add(kelpMesh);

    // 12. WILD BERRY BUSHES (140 Energy Forage Bushes across the 5× continent!)
    const matBerry = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#991b1b', emissiveIntensity: 0.35, roughness: 0.35 });
    const matBush = new THREE.MeshStandardMaterial({ color: '#1b6e35', roughness: 0.86 });
    const sphereGeo = new THREE.IcosahedronGeometry(1, 1);
    for (let i = 0; i < 140; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 140), z = (rng() - 0.5) * (HALF_D * 2 - 140);
      if (!isClearLand(x, z, 4)) continue;
      const y = getHeight(x, z);
      const bg = new THREE.Group(); bg.position.set(x, y, z);
      const bush = new THREE.Mesh(sphereGeo, matBush);
      bush.scale.set(1.15, 0.85, 1.15); bush.position.y = 0.6; bg.add(bush);
      const berryMeshes = [];
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        const bm = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), matBerry);
        bm.position.set(Math.cos(a) * 0.85, 0.75 + (k % 2) * 0.25, Math.sin(a) * 0.85);
        bg.add(bm); berryMeshes.push(bm);
      }
      scene.add(bg);
      berries.push({ x, y, z, mesh: bg, berryMeshes, cooldown: 0 });
    }

    // 12b. 360+ STEALTH HIDING BUSHES (Walk inside to become INVISIBLE to Predators, Guards & Tranquilizer Hunters — AND Predators & Humans hide in them too!)
    const maxHideBush = 360;
    const hideBushOuter = new THREE.InstancedMesh(
      new THREE.IcosahedronGeometry(2.55, 1),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.88, transparent: true, opacity: 0.86 }),
      maxHideBush
    );
    const hideBushTop = new THREE.InstancedMesh(
      new THREE.IcosahedronGeometry(1.75, 1),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.82, transparent: true, opacity: 0.88 }),
      maxHideBush
    );
    let hbIdx = 0;
    function placeHideBush(x, z, isCity = false, customY = null) {
      if (hbIdx >= maxHideBush) return;
      const y = customY !== null ? customY : getHeight(x, z);
      const sc = isCity ? (0.95 + rng() * 0.25) : (1.0 + rng() * 0.42);
      const b = isCity ? 'meadow' : getBiome(x, z);
      dummy.position.set(x, y + 1.35 * sc, z);
      dummy.rotation.set(0, rng() * 6.28, 0);
      dummy.scale.set(sc * 1.18, sc * 0.88, sc * 1.18);
      dummy.updateMatrix();
      hideBushOuter.setMatrixAt(hbIdx, dummy.matrix);

      dummy.position.set(x + (rng() - 0.5) * 0.6, y + 2.1 * sc, z + (rng() - 0.5) * 0.6);
      dummy.scale.set(sc * 0.92, sc * 0.78, sc * 0.92);
      dummy.updateMatrix();
      hideBushTop.setMatrixAt(hbIdx, dummy.matrix);

      const outerHex = b === 'crystal' ? '#312e81' : b === 'sakura' ? '#be185d' : b === 'arctic' ? '#334155' : b === 'desert' ? '#4d7c0f' : b === 'mushroom' ? '#4c1d95' : '#14532d';
      const topHex   = b === 'crystal' ? '#22d3ee' : b === 'sakura' ? '#f472b6' : b === 'arctic' ? '#94a3b8' : b === 'desert' ? '#84cc16' : b === 'mushroom' ? '#2dd4bf' : '#22c55e';
      colTmp.set(outerHex); hideBushOuter.setColorAt(hbIdx, colTmp);
      colTmp.set(topHex);   hideBushTop.setColorAt(hbIdx, colTmp);

      hidingBushes.push({ x, y, z, r: 2.85 * sc, isCity, occupant: null });
      hbIdx++;
    }

    // 1) Pawville Metropolis Stealth Hiding Bushes (Central Park, Shopping Streets, Zoo & Pet Store!)
    const pc = CITIES[0];
    [
      [-16, -12], [16, -12], [-16, 12], [16, 12], [0, -18], [0, 18], [-28, -14], [28, 14],
      [-58, 0], [-98, -22], [-78, 48], [-118, 48], [-32, 54], [32, 54], [-32, -54], [32, -54],
      [62, -102], [132, -62], [182, -105], [76, 62], [176, 52], [122, 118], [-148, 0], [-148, 98],
      [-88, -118], [88, -18], [88, 18], [0, 118]
    ].forEach(([ox, oz]) => placeHideBush(pc.x + ox, pc.z + oz, true, pc.baseH + 0.2));

    // 2) Nearby Stealth Bushes right around Player Den for instant hiding & ambush gameplay!
    [[-16, 10], [16, -14], [-22, -18], [26, 18], [-36, 4], [12, 30], [-14, -36], [34, -22]]
      .forEach(([ox, oz]) => placeHideBush(DEN_POS.x + ox, DEN_POS.z + oz, false));

    // 3) 310+ Stealth Hiding Bushes scattered across all 10 Biomes!
    for (let i = 0; i < 1600 && hbIdx < maxHideBush; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 140), z = (rng() - 0.5) * (HALF_D * 2 - 140);
      if (!isClearLand(x, z, 5)) continue;
      placeHideBush(x, z, false);
    }
    hideBushOuter.count = hbIdx; hideBushOuter.instanceMatrix.needsUpdate = true;
    if (hideBushOuter.instanceColor) hideBushOuter.instanceColor.needsUpdate = true;
    scene.add(hideBushOuter);
    hideBushTop.count = hbIdx; hideBushTop.instanceMatrix.needsUpdate = true;
    if (hideBushTop.instanceColor) hideBushTop.instanceColor.needsUpdate = true;
    scene.add(hideBushTop);

    // 13. REAL-TIME ATMOSPHERE, MOVING CITY CARS & UNDERWATER VISION UPDATER
    const fogDayColors = {
      meadow: new THREE.Color('#9ecdf2'),
      jungle: new THREE.Color('#7db59b'),
      arctic: new THREE.Color('#d2e4f5'),
      desert: new THREE.Color('#e6c997'),
      sakura: new THREE.Color('#f0c9dc'),
      volcano: new THREE.Color('#6b483d'),
      swamp: new THREE.Color('#6b8778'),
      mushroom: new THREE.Color('#9d86c9'),
      bamboo: new THREE.Color('#8cd1a4'),
      crystal: new THREE.Color('#8ab4f8'),
      ocean: new THREE.Color('#7cc4e8'),
      sky: new THREE.Color('#bae6fd')
    };
    const fogUnderwater = new THREE.Color('#095880');
    const fogSunset = new THREE.Color('#d9845b');
    const fogNight = new THREE.Color('#0c1528');
    let lastSkyKey = '';

    function updateEnvironment(t, dt, dayPhase, playerBiome, playerPos, sunLight, hemiLight, fog, isUnderwater = false) {
      tex.water.offset.y = (t * 0.14) % 1;
      tex.water.offset.x = Math.sin(t * 0.22) * 0.08;

      // Animate Moving 3D City Cars smoothly along Pawville Metropolis's avenues!
      for (let i = 0; i < cityCars.length; i++) {
        const car = cityCars[i];
        const pts = car.pts;
        const idx = Math.floor(car.seg) % pts.length;
        const nextIdx = (idx + 1) % pts.length;
        const a = pts[idx], b = pts[nextIdx];
        const segLen = Math.hypot(b.x - a.x, b.z - a.z) || 1;
        car.seg = (car.seg + (car.speed * dt) / segLen) % pts.length;
        const f = car.seg - Math.floor(car.seg);
        const curA = pts[Math.floor(car.seg) % pts.length];
        const curB = pts[(Math.floor(car.seg) + 1) % pts.length];
        car.mesh.position.set(curA.x + (curB.x - curA.x) * f, car.baseY, curA.z + (curB.z - curA.z) * f);
        car.mesh.rotation.y = Math.atan2(curB.x - curA.x, curB.z - curA.z);
      }

      for (let i = 0; i < clouds.length; i++) {
        const cl = clouds[i];
        cl.position.x += cl.userData.speed * dt;
        if (cl.position.x > HALF_W) cl.position.x = -HALF_W;
      }

      for (let i = 0; i < updraftRings.length; i++) {
        const u = updraftRings[i];
        u.mesh.position.y += u.speed * dt;
        u.mesh.rotation.z = t * 2.5;
        if (u.mesh.position.y > u.topY) u.mesh.position.y = u.baseY;
      }

      for (let i = 0; i < skyWaterfalls.length; i++) skyWaterfalls[i].rotation.y = t * 1.4;

      if (aurora) {
        const p = aurora.geometry.attributes.position;
        for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 0.03 + t * 1.4) * 18);
        p.needsUpdate = true;
      }

      if (isUnderwater) {
        fog.color.lerp(fogUnderwater, Math.min(1, dt * 8));
        fog.density += (0.0145 - fog.density) * Math.min(1, dt * 8);
        sunLight.color.set('#38bdf8');
        sunLight.intensity = 1.05;
        hemiLight.color.set('#38bdf8');
        hemiLight.groundColor.set('#082f49');
        hemiLight.intensity = 0.85;
        skyDome.position.set(playerPos.x, 0, playerPos.z);
        return;
      }

      let sunElev = 0.88, sunAzim = 0.55, sunInt = 1.35, hemiInt = 0.72;
      let sunCol = '#fff7e0', hemiSky = '#93c5fd', hemiGnd = '#4b5e3c', nightFactor = 0;
      let skyColors = ['#1d56c4', '#65acf5', '#d4ecff'];

      if (dayPhase === 1) {
        sunElev = 0.24; sunAzim = -0.85; sunInt = 1.18; hemiInt = 0.55;
        sunCol = '#ff9a52'; hemiSky = '#fb923c'; hemiGnd = '#3b2b38'; nightFactor = 0.45;
        skyColors = ['#1e1b4b', '#c2410c', '#fde08d'];
      } else if (dayPhase === 2) {
        sunElev = 0.55; sunAzim = 2.3; sunInt = 0.48; hemiInt = 0.34;
        sunCol = '#93c5fd'; hemiSky = '#1e3a8a'; hemiGnd = '#0f172a'; nightFactor = 1.0;
        skyColors = ['#040712', '#0d1b36', '#1e2f4f'];
      }

      const skyKey = skyColors.join('|') + '|' + playerBiome;
      if (skyKey !== lastSkyKey) {
        lastSkyKey = skyKey;
        const horiz = dayPhase === 0
          ? (playerBiome === 'crystal' ? '#c4b5fd' : playerBiome === 'desert' ? '#f5dca8' : playerBiome === 'sakura' ? '#fce7f3' : playerBiome === 'mushroom' ? '#ddd6fe' : playerBiome === 'volcano' ? '#9a5b47' : '#d4ecff')
          : skyColors[2];
        paintSkyGrad(skyColors[0], skyColors[1], horiz);
      }

      skyDome.position.set(playerPos.x, 0, playerPos.z);
      const sd = 660;
      const sx = Math.cos(sunAzim) * Math.cos(sunElev) * sd;
      const sy = Math.sin(sunElev) * sd;
      const sz = Math.sin(sunAzim) * Math.cos(sunElev) * sd;

      sunMesh.visible = dayPhase !== 2; moonMesh.visible = dayPhase === 2;
      sunMesh.position.set(playerPos.x + sx, sy, playerPos.z + sz);
      moonMesh.position.set(playerPos.x + sx, sy, playerPos.z + sz);
      stars.position.set(playerPos.x, 0, playerPos.z);
      stars.material.opacity = nightFactor * 0.92;
      if (aurora) aurora.material.opacity = 0.22 + nightFactor * 0.52;

      sunLight.position.set(playerPos.x + sx * 0.18, Math.max(28, playerPos.y + sy * 0.2), playerPos.z + sz * 0.18);
      sunLight.target.position.set(playerPos.x, playerPos.y, playerPos.z);
      sunLight.target.updateMatrixWorld();
      sunLight.intensity = sunInt; sunLight.color.set(sunCol);

      hemiLight.intensity = hemiInt; hemiLight.color.set(hemiSky); hemiLight.groundColor.set(hemiGnd);

      const targetFog = dayPhase === 2 ? fogNight : dayPhase === 1 ? fogSunset : (fogDayColors[playerBiome] || fogDayColors.meadow);
      fog.color.lerp(targetFog, Math.min(1, dt * 3.0));
      const targetDens = playerBiome === 'sky' ? 0.00095 : dayPhase === 2 ? 0.0038 : (playerBiome === 'swamp' || playerBiome === 'jungle' ? 0.0032 : 0.0019);
      fog.density += (targetDens - fog.density) * Math.min(1, dt * 4);

      matWindow.emissiveIntensity = 0.14 + nightFactor * 1.1;
      matSkyscraperList.forEach(m => { m.emissiveIntensity = 0.12 + nightFactor * 0.95; });
      matLampBulb.emissiveIntensity = 0.4 + nightFactor * 1.5;
      cityLights.forEach(pt => { pt.intensity = 0.22 + nightFactor * 2.2; });
      cloudMat.color.set(dayPhase === 2 ? '#334155' : dayPhase === 1 ? '#fed7aa' : '#ffffff');
    }

    return {
      HALF_W, HALF_D, WATER_Y, CITIES, ZOO_POS, PETSTORE_POS, SHOPS_POS, LAKES, LANDMARKS, OCEAN_SITES, SKY_ISLANDS, UPDRAFTS, DEN_POS,
      terrain, water, clouds, aurora, berries, shopFoods, hidingBushes, cityCars, resolveCollisions,
      getHeight, getSkyFloorAt, isInSkyKingdom, getBiome, riverX, riverHalfWidth, jungleTribZ, isInJungleBranch, isInRiver, isInLake, isInOcean, isWaterAt, updateEnvironment
    };
  }

  return {
    HALF_W, HALF_D, WATER_Y, CITIES, ZOO_POS, PETSTORE_POS, SHOPS_POS, LAKES, LANDMARKS, OCEAN_SITES, SKY_ISLANDS, UPDRAFTS, DEN_POS,
    getHeight, getSkyFloorAt, isInSkyKingdom, getBiome, riverX, riverHalfWidth, jungleTribZ, isInJungleBranch, isInRiver, isInLake, isInOcean, isWaterAt, buildWorld
  };
})();
