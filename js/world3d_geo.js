// 3× EVEN BIGGER REAL-WORLD 3D CONTINENT (9360m × 6920m = 64.8 km² · 11 Ground Biomes incl. Golden African Savanna + Deep Coral Ocean + Remote Lost Extinct Island + High Sky Kingdom!)
// 10× BIGGER PAWVILLE METROPOLIS (440m × 380m!) with Downtown Skyscrapers, 14 Neon Shops, Pawville Grand Zoo & Paw Palace Pet Store!
// Ultra-Fast Instanced 3D Climbable Trees (incl. Flat-Topped Savanna Acacias!) + 1,650+ Stealth Hiding Bushes!
window.HH = window.HH || {};

window.HH.WORLD3D_GEO = (() => {
  const HALF_W = 4680;  // 9,360m wide (-4680 .. +4680) — 3× BIGGER MAP AREA (64.8 km²)!
  const HALF_D = 3460;  // 6,920m deep (-3460 .. +3460)
  const WATER_Y = -0.35;

  // 10× BIGGER Pawville Metropolis (440m × 380m!) + Expanded Frostport & Oasis Cities!
  const CITIES = [
    { id: 'pawville',  name: 'Pawville Metropolis', biome: 'meadow', x: 160,  z: -40,   rx: 220, rz: 190, baseH: 2.2 },
    { id: 'frostport', name: 'Frostport City',      biome: 'arctic', x: 1940, z: -1450, rx: 105, rz: 88,  baseH: 3.6 },
    { id: 'oasis',     name: 'Oasis City',          biome: 'desert', x: 580,  z: 1220,  rx: 105, rz: 88,  baseH: 2.4 }
  ];

  // Key Pawville Metropolis Districts (Zoo, Pet Store, Shopping Strip & ⛓️ Pawville Animal Pound!)
  const ZOO_POS      = { x: 292, z: -145, rx: 74, rz: 66 };
  const PETSTORE_POS = { x: 292, z: 66,   rx: 68, rz: 54 };
  const SHOPS_POS    = { x: 75,  z: 32 };
  const POUND_POS    = { x: 160, z: 204,  rx: 44, rz: 34, baseH: 2.2 };
  const PETSTORE_PEN = { x: PETSTORE_POS.x, z: PETSTORE_POS.z - 4, hw: 6.8, hd: 4.8, baseH: 2.2 };
  const CITY_PLAZA_POS = { x: 292, z: -34 };
  // 🏡 Adopter's Enterable Owner House in Pawville's Cozy South-East Neighborhood (Open Doorway for Adoption Escape!)
  const OWNER_HOUSE_POS = { x: 205, z: 134, baseH: 2.2, doorZ: 134 - 5.2, exitZ: 134 - 8.2 };
  // 🏥🐾 5 Adjacent Animal Adoption Center Cages inside Paw Palace Pet Store (Cage 2 = Player Showcase Pen, Cages 0,1,3,4 = Other Live Shelter Animals!)
  const ADOPTION_CAGES = [
    { idx: 0, cx: PETSTORE_POS.x - 21.0, cz: PETSTORE_POS.z - 4, hw: 4.6, hd: 4.6, animal: { shape: 'dog',     name: 'Buddy Puppy',     col: '#c27a3a', belly: '#fef3c7', sc: 0.94 } },
    { idx: 1, cx: PETSTORE_POS.x - 11.4, cz: PETSTORE_POS.z - 4, hw: 4.6, hd: 4.6, animal: { shape: 'cat',     name: 'Whiskers Cat',    col: '#f97316', belly: '#ffedd5', sc: 0.90 } },
    { idx: 2, cx: PETSTORE_POS.x,        cz: PETSTORE_POS.z - 4, hw: 6.6, hd: 4.6, isPlayerPen: true },
    { idx: 3, cx: PETSTORE_POS.x + 11.4, cz: PETSTORE_POS.z - 4, hw: 4.6, hd: 4.6, animal: { shape: 'rabbit',  name: 'Cotton Bunny',    col: '#f8fafc', belly: '#ffffff', sc: 0.88 } },
    { idx: 4, cx: PETSTORE_POS.x + 21.0, cz: PETSTORE_POS.z - 4, hw: 4.6, hd: 4.6, animal: { shape: 'hamster', name: 'Nibbles Hamster', col: '#f59e0b', belly: '#fef3c7', sc: 0.86 } }
  ];

  // 🌲 GIANT SHADOWPINE MEGA-FOREST (Far Northeast, 10×+ Bigger Than the City!) & 🧪 MASSIVE SECRET EVIL SCIENTIST BIO-LAB (>4,190m from Pawville!)
  const DEEP_FOREST_POS = { x: 3740, z: -2220, rx: 860, rz: 1050 };
  const SECRET_LAB_POS  = { x: 3740, z: -2220, rx: 64, rz: 54, baseH: 5.2 };
  const LAB_CELLS = [
    { idx: 0, cx: SECRET_LAB_POS.x - 24, cz: SECRET_LAB_POS.z - 14, hw: 3.4, hd: 3.4, animal: { shape: 'wolf',   name: 'Test Wolf #1',  col: '#64748b', belly: '#e2e8f0', sc: 0.92 } },
    { idx: 1, cx: SECRET_LAB_POS.x - 16, cz: SECRET_LAB_POS.z - 14, hw: 3.4, hd: 3.4, animal: { shape: 'fox',    name: 'Test Fox #2',   col: '#ea580c', belly: '#fef3c7', sc: 0.90 } },
    { idx: 2, cx: SECRET_LAB_POS.x - 8,  cz: SECRET_LAB_POS.z - 14, hw: 3.8, hd: 3.6, isPlayerCell: true },
    { idx: 3, cx: SECRET_LAB_POS.x + 0,  cz: SECRET_LAB_POS.z - 14, hw: 3.4, hd: 3.4, animal: { shape: 'deer',   name: 'Test Deer #4',  col: '#a16207', belly: '#fef3c7', sc: 0.88 } },
    { idx: 4, cx: SECRET_LAB_POS.x + 8,  cz: SECRET_LAB_POS.z - 14, hw: 3.4, hd: 3.4, animal: { shape: 'rabbit', name: 'Test Bunny #5', col: '#f8fafc', belly: '#ffffff', sc: 0.86 } }
  ];
  const LAB_CHAMBER_POS  = { x: SECRET_LAB_POS.x + 20, z: SECRET_LAB_POS.z - 6, r: 6.2, baseH: SECRET_LAB_POS.baseH };
  const LAB_ANTIDOTE_POS = { x: SECRET_LAB_POS.x + 20, z: SECRET_LAB_POS.z + 12, r: 4.5, baseH: SECRET_LAB_POS.baseH };

  // 🏔️ 7 TOWERING 3D GEOLOGICAL MOUNTAINS across the 3× Continent!
  const MOUNTAINS = [
    { id: 'mt_frost',   name: 'Mount Frostpeak',      biome: 'arctic',  x: 1320,  z: -1680, r: 210, h: 66 },
    { id: 'mt_emerald', name: 'Emerald Jungle Peak',  biome: 'jungle',  x: -1480, z: -1380, r: 195, h: 56 },
    { id: 'mt_kilima',  name: 'Savanna Kilima Peak',  biome: 'savanna', x: 1860,  z: -480,  r: 185, h: 52 },
    { id: 'mt_redrock', name: 'Redrock Mesa Peak',    biome: 'desert',  x: -360,  z: 1420,  r: 180, h: 48 },
    { id: 'mt_sakura',  name: 'Sakura Blossom Mount', biome: 'sakura',  x: -2680, z: -220,  r: 190, h: 54 },
    { id: 'mt_volcano', name: 'Obsidian Fire Peak',   biome: 'volcano', x: 2820,  z: 220,   r: 220, h: 68 },
    { id: 'mt_crystal', name: 'Amethyst Spire Mount', biome: 'crystal', x: -2420, z: -2150, r: 205, h: 62 }
  ];

  // 🕳️ 6 CARVED GEOLOGICAL DITCHES, RAVINES & GORGES!
  const DITCHES = [
    { id: 'meadow_ditch',  name: 'Meadow Trail Ditch',  x1: 520,   z1: -220,  x2: 670,   z2: -140,  w: 16, depth: 8.5 },
    { id: 'savanna_gorge', name: 'Savanna Red Gorge',   x1: 1120,  z1: 120,   x2: 1360,  z2: 240,   w: 22, depth: 11.5 },
    { id: 'desert_trench', name: 'Sunburst Canyon',     x1: -220,  z1: 960,   x2: 140,   z2: 1080,  w: 24, depth: 12.5 },
    { id: 'jungle_ravine', name: 'Mossy Jungle Ravine', x1: -1280, z1: -660,  x2: -980,  z2: -740,  w: 20, depth: 10.0 },
    { id: 'arctic_crev',   name: 'Glacial Ice Crevasse',x1: 1520,  z1: -1120, x2: 1780,  z2: -960,  w: 18, depth: 11.0 },
    { id: 'crystal_fault', name: 'Crystal Fault Trench',x1: -2240, z1: -1460, x2: -2020, z2: -1260, w: 20, depth: 12.0 }
  ];

  // 💦 5 SCENIC ANIMATED 3D CASCADING WATERFALLS!
  const WATERFALLS = [
    { id: 'wf_jungle',  name: 'Jungle Emerald Falls',   x: -1020, z: -870,  rotY: 0.4,  h: 22, w: 9.5, col: '#22d3ee' },
    { id: 'wf_savanna', name: 'Savanna Oasis Falls',    x: 1555,  z: -160,  rotY: -1.4, h: 18, w: 8.5, col: '#38bdf8' },
    { id: 'wf_meadow',  name: 'Pawville Ridge Falls',   x: 560,   z: 145,   rotY: -2.2, h: 16, w: 7.5, col: '#60a5fa' },
    { id: 'wf_sakura',  name: 'Sakura Blossom Cascade', x: -2480, z: -120,  rotY: 1.2,  h: 20, w: 8.0, col: '#7dd3fc' },
    { id: 'wf_crystal', name: 'Prism Crystal Falls',    x: -2460, z: -1820, rotY: 0.8,  h: 24, w: 9.0, col: '#a5f3fc' }
  ];

  // Intercity roads removed per user request (wild natural terrain connects all regions)
  const INTERCITY_ROADS = [];

  // 7 Deep Scenic 3D Lakes across the 3× continent (including the Golden Savanna Watering Hole!)
  const LAKES = [
    { id: 'emerald_lake', name: 'Crystal Emerald Lake',  x: -1480, z: -120,  r: 145, depth: -14.5 },
    { id: 'glacial_lake', name: 'Frozen Glacial Lake',   x: 2420,  z: -820,  r: 135, depth: -13.5 },
    { id: 'koi_lake',     name: 'Bamboo Koi Lake',       x: 1620,  z: 1060,  r: 125, depth: -12.5 },
    { id: 'oasis_pond',   name: 'Desert Oasis Lake',     x: 820,   z: 1220,  r: 64,  depth: -9.5  },
    { id: 'crystal_lake', name: 'Sapphire Crystal Lake', x: -3100, z: -2150, r: 140, depth: -15.0 },
    { id: 'bayou_lake',   name: 'Emerald Bayou Lake',    x: -2020, z: 1080,  r: 118, depth: -12.0 },
    { id: 'savanna_hole', name: 'Savanna Watering Hole', x: 1460,  z: -140,  r: 92,  depth: -7.5  }
  ];

  const LANDMARKS = [
    { id: 'temple',     name: 'Ancient Jungle Ziggurat', biome: 'jungle',  x: -1880, z: -1020, r: 30 },
    { id: 'spire',      name: 'Arctic Aurora Citadel',   biome: 'arctic',  x: 2780,  z: -1880, r: 28 },
    { id: 'pyramid',    name: 'Great Golden Pyramid',    biome: 'desert',  x: -920,  z: 1280,  r: 34 },
    { id: 'crystal',    name: 'Grand Amethyst Citadel',  biome: 'crystal', x: -2680, z: -1720, r: 30 },
    { id: 'pride_rock', name: 'Pride Rock Kopje',        biome: 'savanna', x: 1680,  z: -280,  r: 34 }
  ];
  const JUNGLE_CANOPY_POS = { x: -1100, z: -980 };

  // Deeper Underwater Ocean & Dive Lagoon Landmarks (Ocean floor now plunges to -42m..-54m!)
  const OCEAN_SITES = {
    lagoon:    { x: -290, z: -40,  y: -15 }, // Deep dive lagoon right west of Pawville Metropolis!
    shipwreck: { x: 340,  z: 1900, y: -32 },
    atlantis:  { x: -210, z: 2040, y: -38 }
  };

  // REMOTE LOST EXTINCT ISLAND — Far south in the middle of the deep ocean (~1,055m off the mainland coast!)
  const EXTINCT_ISLAND = {
    id: 'extinct_island',
    name: 'Lost Extinct Island',
    x: -120,
    z: 2920,
    r: 245
  };

  // HIGHER FLOATING 3D SKY KINGDOM (11 Huge Floating Islands soaring at Y = 232m–276m — Double Altitude!)
  const SKY_ISLANDS = [
    { id: 'palace',  name: 'Grand Sky Palace',     x: 160, z: -40,  y: 242, r: 58, palace: true },
    { id: 'east_g',  name: 'Sunbeam Terrace',      x: 260, z: -30,  y: 238, r: 32, tree: 'gold' },
    { id: 'west_g',  name: 'Sakura Cloud Isle',    x: 60,  z: -28,  y: 238, r: 32, tree: 'sakura' },
    { id: 'north_s', name: 'Aurora Aerie',         x: 162, z: -144, y: 252, r: 34, tree: 'gold' },
    { id: 'south_s', name: 'Cloudwatch Roost',     x: 158, z: 62,   y: 232, r: 30, tree: 'gold' },
    { id: 'ne_isle', name: 'Starlight Spire',      x: 256, z: -128, y: 260, r: 28, tree: 'sakura' },
    { id: 'nw_isle', name: 'Windcrest Sanctuary',  x: 64,  z: -122, y: 258, r: 28, tree: 'gold' },
    { id: 'se_isle', name: 'Sky Lake Gardens',     x: 250, z: 54,   y: 246, r: 30, tree: 'gold', hasLake: true },
    { id: 'sw_isle', name: 'Zephyr Citadel',       x: 68,  z: 52,   y: 248, r: 28, tree: 'sakura' },
    { id: 'high_n',  name: 'Celestial Crown Peak', x: 160, z: -215, y: 276, r: 26, tree: 'gold' },
    { id: 'far_e',   name: 'Golden Griffin Perch', x: 332, z: -72,  y: 268, r: 24, tree: 'sakura' }
  ];

  // 10 Giant Swirling Thermal Wind Updraft Columns reaching up to the 242m+ Sky Kingdom!
  const UPDRAFTS = [
    { x: 435,   z: 18,    r: 11.5, topY: 268 },
    { x: -2450, z: 180,   r: 11.5, topY: 268 },
    { x: 2450,  z: 220,   r: 11.5, topY: 268 },
    { x: 160,   z: -1620, r: 11.5, topY: 268 },
    { x: 1380,  z: 880,   r: 11.5, topY: 268 },
    { x: -2620, z: -1640, r: 11.5, topY: 268 },
    { x: -1020, z: 1260,  r: 11.5, topY: 268 },
    { x: 2720,  z: -1720, r: 11.5, topY: 268 },
    { x: 180,   z: 1460,  r: 11.5, topY: 268 },
    { x: -120,  z: 2740,  r: 11.5, topY: 268 }
  ];

  // Scenic Animal Den on the lush meadow ridge overlooking Pawville Metropolis, Pet Store & Skyscrapers!
  const DEN_POS = { x: 428, z: 82 };

  function riverX(z) {
    return -355 + Math.sin(z * 0.0024) * 145 + Math.cos(z * 0.0013) * 75;
  }

  function riverHalfWidth(z) {
    const lagoonBoost = Math.exp(-Math.pow((z + 40) / 95, 2)) * 36;
    const mouthBoost = smoothstep(1200, 1680, z) * 112;
    return 34 + Math.sin(z * 0.006) * 5 + lagoonBoost + mouthBoost;
  }

  function jungleTribZ(x) {
    return -440 + (x + 360) * 0.22 + Math.sin(x * 0.0045) * 95;
  }

  function isInJungleBranch(x, z) {
    if (x < -3900 || x > riverX(z) + 26) return false;
    return Math.abs(z - jungleTribZ(x)) < 30;
  }

  function oceanCoastZ(x) {
    return 1620 + Math.sin(x * 0.0018) * 115 + Math.cos(x * 0.0038) * 58;
  }

  function isOnExtinctIsland(x, z) {
    return Math.hypot(x - EXTINCT_ISLAND.x, z - EXTINCT_ISLAND.z) < EXTINCT_ISLAND.r - 8;
  }

  function isInOcean(x, z) {
    return z > oceanCoastZ(x) && !isOnExtinctIsland(x, z);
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
    return isInOcean(x, z) || isInRiver(x, z) || isInLake(x, z) || getHeight(x, z) <= WATER_Y + 0.12;
  }

  // Guarantee dry land spawn coordinates clear of ocean, rivers, lakes, and water-filled ditches!
  function findDryLandNear(x, z, maxR = 260, minClearance = 0.95, preferBiome = null) {
    const isDry = (tx, tz) => {
      if (Math.abs(tx) > HALF_W - 100 || Math.abs(tz) > HALF_D - 100) return false;
      if (isInOcean(tx, tz) || isInRiver(tx, tz) || isInLake(tx, tz)) return false;
      return getHeight(tx, tz) >= WATER_Y + minClearance;
    };
    if (isDry(x, z)) return { x, z, y: getHeight(x, z) };
    let fallback = null;
    const rings = [10, 22, 36, 54, 78, 108, 142, 180, 220, maxR];
    for (let ri = 0; ri < rings.length; ri++) {
      const r = rings[ri];
      if (r > maxR) break;
      const steps = 16;
      for (let s = 0; s < steps; s++) {
        const a = (s / steps) * Math.PI * 2;
        const tx = x + Math.cos(a) * r;
        const tz = z + Math.sin(a) * r;
        if (!isDry(tx, tz)) continue;
        if (!preferBiome || getBiome(tx, tz) === preferBiome) {
          return { x: tx, z: tz, y: getHeight(tx, tz) };
        }
        if (!fallback) fallback = { x: tx, z: tz, y: getHeight(tx, tz) };
      }
    }
    if (fallback) return fallback;
    return { x: DEN_POS.x - 10, z: DEN_POS.z - 8, y: getHeight(DEN_POS.x - 10, DEN_POS.z - 8) };
  }

  function distToSeg2D(px, pz, ax, az, bx, bz) {
    const dx = bx - ax, dz = bz - az;
    const l2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l2));
    return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
  }

  function isOnIntercityRoad(x, z, pad = 9.5) {
    for (let r = 0; r < INTERCITY_ROADS.length; r++) {
      const pts = INTERCITY_ROADS[r].pts;
      for (let i = 0; i < pts.length - 1; i++) {
        if (distToSeg2D(x, z, pts[i].x, pts[i].z, pts[i + 1].x, pts[i + 1].z) < pad) return true;
      }
    }
    return false;
  }

  function smoothstep(e0, e1, v) {
    const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  }

  // 11 Distinct Ground Biomes (including Golden African Savanna!) + Deep Coral Ocean + Remote Lost Extinct Island!
  function getBiome(x, z) {
    if (isOnExtinctIsland(x, z)) return 'extinct';
    if (isInOcean(x, z)) return 'ocean';

    const md = Math.hypot((x - 160) * 0.88, (z + 40) * 1.02) + Math.sin(x * 0.007) * 34 + Math.cos(z * 0.007) * 34;
    if (md < 620) return 'meadow';

    const wWave = Math.sin(z * 0.0034) * 135;
    const zWave = Math.cos(x * 0.0034) * 115;

    // 🌲 SHADOWPINE MEGA-FOREST (Massive 10×+ City-Sized Deep Woodland in Far Northeast — houses the Secret Bio-Lab!)
    if (x > 2940 + wWave && z < -1040 + zWave) return 'deepforest';

    // 💎 CRYSTAL CANYON (Dramatic Far Northwest Geode Highlands!)
    if (x < -1820 + wWave && z < -880 + zWave) return 'crystal';

    if (z < -860 + zWave && x > -960 + wWave && x < 1050 + wWave) return 'mushroom';
    if (x > 820 + wWave && x < 2450 + wWave && z > 420 + zWave && z < 1580 + zWave) return 'bamboo';
    // 🦁 GOLDEN AFRICAN SAVANNA (Wide-open sunlit plains east of Pawville with Acacia Trees, Watering Hole & Pride Rock!)
    if (x > 740 + wWave && x < 2220 + wWave && z > -760 + zWave && z < 440 + zWave) return 'savanna';
    if (x < -2100 + wWave && z > -880 + zWave && z < 920 + zWave) return 'sakura';
    if (x > 2200 + wWave && z > -820 + zWave && z < 1040 + zWave) return 'volcano';
    if (x < -1780 + wWave && z >= 920 + zWave) return 'swamp';
    if (z > 700 + Math.sin(x * 0.0024) * 115) return 'desert';
    if (x < -120 + Math.sin(z * 0.0022) * 130) return 'jungle';
    return 'arctic';
  }

  function biomeWeights(x, z) {
    const md = Math.hypot((x - 160) * 0.88, (z + 40) * 1.02);
    const wMeadow = 1 - smoothstep(540, 720, md);

    const wDeepForest = (1 - wMeadow) * smoothstep(2780, 3100, x) * (1 - smoothstep(-1200, -880, z));
    const wCrystal = (1 - wMeadow) * (1 - smoothstep(-1980, -1660, x)) * (1 - smoothstep(-1040, -720, z));
    const wMushroom = (1 - wMeadow) * (1 - wCrystal) * (1 - smoothstep(-1020, -720, z)) * smoothstep(-1120, -800, x) * (1 - smoothstep(900, 1200, x));
    const wBamboo = (1 - wMeadow) * smoothstep(680, 960, x) * (1 - smoothstep(2300, 2600, x)) * smoothstep(300, 540, z) * (1 - smoothstep(1460, 1680, z));
    const wSavanna = (1 - wMeadow) * (1 - wBamboo) * smoothstep(620, 880, x) * (1 - smoothstep(2080, 2340, x)) * smoothstep(-880, -640, z) * (1 - smoothstep(320, 540, z));
    const wSakura = (1 - wMeadow) * (1 - wCrystal) * (1 - smoothstep(-2260, -1940, x)) * smoothstep(-1020, -740, z) * (1 - smoothstep(780, 1060, z));
    const wVolcano = (1 - wMeadow) * (1 - wSavanna) * (1 - wDeepForest) * smoothstep(2040, 2360, x) * smoothstep(-960, -680, z) * (1 - smoothstep(900, 1180, z));
    const wSwamp = (1 - wMeadow) * (1 - smoothstep(-1940, -1620, x)) * smoothstep(780, 1060, z);

    const specialSum = Math.min(1, wMeadow + wDeepForest + wCrystal + wMushroom + wBamboo + wSavanna + wSakura + wVolcano + wSwamp);
    const rem = Math.max(0, 1 - specialSum);

    const desertLine = 700 + Math.sin(x * 0.0024) * 115;
    const wDesertRaw = smoothstep(desertLine - 160, desertLine + 160, z);
    const jungleLine = -120 + Math.sin(z * 0.0022) * 130;
    const wJungleRaw = 1 - smoothstep(jungleLine - 160, jungleLine + 160, x);

    const wDesert = rem * wDesertRaw;
    const remNorth = rem * (1 - wDesertRaw);
    const wJungle = remNorth * wJungleRaw;
    const wArctic = remNorth * (1 - wJungleRaw);

    const total = wMeadow + wDeepForest + wCrystal + wMushroom + wBamboo + wSavanna + wSakura + wVolcano + wSwamp + wDesert + wJungle + wArctic || 1;
    return {
      meadow: wMeadow / total,
      deepforest: wDeepForest / total,
      crystal: wCrystal / total,
      mushroom: wMushroom / total,
      bamboo: wBamboo / total,
      savanna: wSavanna / total,
      sakura: wSakura / total,
      volcano: wVolcano / total,
      swamp: wSwamp / total,
      desert: wDesert / total,
      jungle: wJungle / total,
      arctic: wArctic / total
    };
  }

  // Continuous 3D Analytic Elevation (used to build the exact 380×285 terrain mesh height grid!)
  function getAnalyticHeight(x, z) {
    const bw = biomeWeights(x, z);

    const n1 = Math.sin(x * 0.0038) * Math.cos(z * 0.0038) * 7.5;
    const n2 = Math.sin(x * 0.011 + 1.4) * Math.sin(z * 0.011 - 0.8) * 3.2;
    const n3 = Math.cos((x + z) * 0.028) * 1.1;

    const hMeadow = 2.4 + n1 * 0.32 + n2 * 0.38 + n3 * 0.25;
    const hDeepForest = 4.6 + Math.sin(x * 0.0044 + 0.7) * Math.cos(z * 0.0042 - 0.4) * 5.2 + n2 * 0.65 + n3 * 0.35;
    const hJungle = 3.8 + Math.abs(Math.sin(x * 0.0038 + z * 0.0032)) * 11.5 + n2 * 1.1 + n3 * 0.8;
    const hArctic = 5.2 + Math.pow(Math.max(0, Math.sin(x * 0.0038 - 0.6) * Math.cos(z * 0.0040 + 0.5)), 1.4) * 28.0 + n1 * 0.75 + n2 * 0.9;
    const dune = Math.sin(x * 0.009 + z * 0.006 + Math.sin(z * 0.004) * 1.8) * 5.2;
    const hDesert = 3.0 + dune + Math.abs(n1) * 0.45 + n3 * 0.4;
    const hSakura = 4.2 + Math.sin(x * 0.005) * Math.sin(z * 0.005) * 7.8 + n2 * 0.75;
    const hVolcano = 5.8 + Math.pow(Math.abs(Math.sin(x * 0.0048 - 0.5) * Math.cos(z * 0.0052)), 1.2) * 22.0 + n3 * 1.2;
    const hSwamp = 0.85 + n2 * 0.42 + n3 * 0.25;
    const hMushroom = 4.5 + Math.sin(x * 0.006 + z * 0.005) * 6.2 + n2 * 0.9;
    const hBamboo = 3.5 + Math.abs(Math.cos(x * 0.005 - z * 0.004)) * 8.2 + n2 * 0.7;
    // Wide-Open Rolling Golden African Savanna Plains with gentle red-earth kopje rises!
    const hSavanna = 2.9 + Math.sin(x * 0.0042 + 0.5) * Math.cos(z * 0.0045) * 3.8 + n2 * 0.42 + n3 * 0.22;
    // Dramatic Smoothly-Terraced Crystal Canyon Mesas & Shimmering Gorges!
    const canyonRaw = Math.abs(Math.sin(x * 0.0046 - z * 0.0042)) * 18.0 + Math.cos(x * 0.012) * 3.5;
    const cStep = Math.floor(canyonRaw / 4.2);
    const cFrac = smoothstep(0.12, 0.88, (canyonRaw % 4.2) / 4.2);
    const hCrystal = 4.6 + (cStep + cFrac) * 3.3 + n3 * 0.55;

    let h = hMeadow * bw.meadow + hDeepForest * bw.deepforest + hJungle * bw.jungle + hArctic * bw.arctic + hDesert * bw.desert
          + hSakura * bw.sakura + hVolcano * bw.volcano + hSwamp * bw.swamp
          + hMushroom * bw.mushroom + hBamboo * bw.bamboo + hSavanna * bw.savanna + hCrystal * bw.crystal;

    // 🏔️ Sculpt 7 Towering Named 3D Geological Mountain Peaks & Ridges!
    for (let i = 0; i < MOUNTAINS.length; i++) {
      const m = MOUNTAINS[i];
      const md = Math.hypot(x - m.x, z - m.z);
      if (md < m.r) {
        const peakT = 1 - smoothstep(0, m.r, md);
        const ridgeMod = 0.85 + 0.25 * Math.sin(Math.atan2(z - m.z, x - m.x) * 4 + i * 1.7) * (1 - peakT * 0.45);
        h += Math.pow(peakT, 1.35) * m.h * ridgeMod;
      }
    }

    // 🕳️ Carve 6 Deep Geological Ditches, Ravines & Canyons!
    for (let i = 0; i < DITCHES.length; i++) {
      const dtch = DITCHES[i];
      const dd = distToSeg2D(x, z, dtch.x1, dtch.z1, dtch.x2, dtch.z2);
      if (dd < dtch.w * 2.1) {
        const carve = 1 - smoothstep(dtch.w * 0.45, dtch.w * 2.1, dd);
        h -= carve * dtch.depth;
      }
    }

    // Outer perimeter mountains (except Southern Open Coral Ocean coast!)
    const edgeX = Math.max(0, Math.abs(x) - (HALF_W - 180)) / 180;
    const edgeNorth = Math.max(0, -z - (HALF_D - 160)) / 160;
    const edge = Math.max(edgeX, edgeNorth);
    if (edge > 0) {
      const ridge = 1 + 0.45 * Math.sin(x * 0.022 + z * 0.020);
      h += edge * edge * 44 * ridge;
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

    // Flatten Pawville Animal Pound compound pad cleanly
    {
      const dx = Math.max(0, Math.abs(x - POUND_POS.x) - POUND_POS.rx);
      const dz = Math.max(0, Math.abs(z - POUND_POS.z) - POUND_POS.rz);
      const d = Math.hypot(dx, dz);
      if (d < 34) {
        const blend = 1 - smoothstep(0, 34, d);
        h = h * (1 - blend) + POUND_POS.baseH * blend;
      }
    }

    // Flatten Massive Secret Bio-Lab compound pad deep inside Shadowpine Mega-Forest!
    {
      const dx = Math.max(0, Math.abs(x - SECRET_LAB_POS.x) - SECRET_LAB_POS.rx);
      const dz = Math.max(0, Math.abs(z - SECRET_LAB_POS.z) - SECRET_LAB_POS.rz);
      const d = Math.hypot(dx, dz);
      if (d < 44) {
        const blend = 1 - smoothstep(0, 44, d);
        h = h * (1 - blend) + SECRET_LAB_POS.baseH * blend;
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

    // Carve Deep, Smooth Winding 3D River & Pawville Dive Lagoon (wide flat-bottom channel -> zero bank-bridging triangles!)
    const rDist = Math.abs(x - riverX(z));
    const rW = riverHalfWidth(z);
    if (rDist < rW + 34) {
      const t = 1 - smoothstep(rW * 0.72, rW + 34, rDist);
      const bedY = -16.2 + Math.sin(z * 0.015) * 1.8;
      h = h * (1 - t) + bedY * t;
    }

    // Carve Smooth Jungle River Tributary branching west through Rainforest & Crystal border!
    if (x > -3950 && x < riverX(z) + 38) {
      const tbDist = Math.abs(z - jungleTribZ(x));
      if (tbDist < 56) {
        const endFade = smoothstep(-3950, -3720, x);
        const t = (1 - smoothstep(24, 56, tbDist)) * endFade;
        const bedY = -12.8 + Math.sin(x * 0.016) * 1.4;
        h = h * (1 - t) + bedY * t;
      }
    }

    // Carve 7 Deep Scenic Lakes!
    for (let i = 0; i < LAKES.length; i++) {
      const lk = LAKES[i];
      const ld = Math.hypot(x - lk.x, z - lk.z);
      if (ld < lk.r + 28) {
        const t = 1 - smoothstep(lk.r * 0.55, lk.r + 28, ld);
        const bed = lk.depth + Math.sin(x * 0.03) * Math.cos(z * 0.03) * 1.5;
        h = h * (1 - t) + bed * t;
      }
    }

    // 🌊 Carve MUCH DEEPER CORAL OCEAN & ABYSSAL TRENCHES along the Southern Coast (plunging down to -38m..-54m!)
    const coast = oceanCoastZ(x);
    if (z > coast - 55) {
      const shelfT = smoothstep(coast - 55, coast + 190, z);
      const abyssT = smoothstep(coast + 260, coast + 780, z);
      const seaFloor = -35.5 - abyssT * 14.5 + Math.sin(x * 0.008) * Math.cos(z * 0.008) * 4.8 + Math.sin(x * 0.025) * 1.6;
      h = h * (1 - shelfT) + seaFloor * shelfT;
    }

    // Sculpt REMOTE LOST EXTINCT ISLAND rising dramatically out of the middle of the deep ocean!
    const exD = Math.hypot(x - EXTINCT_ISLAND.x, z - EXTINCT_ISLAND.z);
    if (exD < EXTINCT_ISLAND.r + 85) {
      const riseT = 1 - smoothstep(EXTINCT_ISLAND.r - 36, EXTINCT_ISLAND.r + 75, exD);
      const plateau = 4.6 + Math.sin(x * 0.025) * Math.cos(z * 0.025) * 3.0 + Math.cos(x * 0.06) * 0.9;
      // Prehistoric Volcano Peak + Recessed Lava Caldera on SW half of island
      const vD = Math.hypot(x - (EXTINCT_ISLAND.x - 28), z - (EXTINCT_ISLAND.z + 36));
      let volcH = 0;
      if (vD < 82) {
        const cone = (1 - smoothstep(14, 82, vD)) * 31.0;
        const crater = (1 - smoothstep(0, 20, vD)) * 8.5;
        volcH = Math.max(0, cone - crater);
      }
      const islH = plateau + volcH;
      h = h * (1 - riseT) + islH * riseT;
    }

    return h;
  }

  // High-resolution 380×285 terrain height grid (~24.5m cells) for exact 0.000m mesh-to-physics terrain matching!
  const TERR_SEG_X = 380;
  const TERR_SEG_Z = 285;
  let terrainGridH = null;

  function ensureTerrainGrid() {
    if (terrainGridH) return terrainGridH;
    const cols = TERR_SEG_X + 1, rows = TERR_SEG_Z + 1;
    const arr = new Float32Array(cols * rows);
    const wFull = HALF_W * 2, dFull = HALF_D * 2;
    for (let iz = 0; iz < rows; iz++) {
      const z = -HALF_D + (iz / TERR_SEG_Z) * dFull;
      const rowOff = iz * cols;
      for (let ix = 0; ix < cols; ix++) {
        const x = -HALF_W + (ix / TERR_SEG_X) * wFull;
        arr[rowOff + ix] = getAnalyticHeight(x, z);
      }
    }
    terrainGridH = arr;
    return arr;
  }

  // Exact barycentric interpolation matching THREE.PlaneGeometry(HALF_W*2, HALF_D*2, TERR_SEG_X, TERR_SEG_Z) after rotateX(-PI/2)
  function getHeight(x, z) {
    const grid = ensureTerrainGrid();
    const cols = TERR_SEG_X + 1;
    const gx = ((x + HALF_W) / (HALF_W * 2)) * TERR_SEG_X;
    const gz = ((z + HALF_D) / (HALF_D * 2)) * TERR_SEG_Z;
    const ix = Math.max(0, Math.min(TERR_SEG_X - 1, Math.floor(gx)));
    const iz = Math.max(0, Math.min(TERR_SEG_Z - 1, Math.floor(gz)));
    const fx = Math.max(0, Math.min(1, gx - ix));
    const fz = Math.max(0, Math.min(1, gz - iz));
    const i00 = iz * cols + ix;
    const h00 = grid[i00];
    const h10 = grid[i00 + 1];
    const h01 = grid[i00 + cols];
    const h11 = grid[i00 + cols + 1];
    if (fx + fz <= 1) {
      return h00 + fx * (h10 - h00) + fz * (h01 - h00);
    }
    return h11 + (1 - fx) * (h01 - h11) + (1 - fz) * (h10 - h11);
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
    return y >= 195 && Math.hypot(x - 160, z + 45) < 285;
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
    const waterfallAnims = [];

    // Fast O(1) Spatial Hash Grid for Solid Circle + Exact Box Colliders across 9360×6920m!
    const CELL = 55;
    const grid = new Map();
    const skyTrains = [];
    const cityAnim = { ferrisRim: null, ferrisCars: [], merryGoRound: null, heli: null, heliRotor: null, blimp: null, fountainSpray: null };
    const boxColliders = [];
    const climbTrees = [];
    const treeGrid = new Map();
    let atlantisCore = null;

    function addClimbTree(x, z, baseY, topY, r, kind = 'decid') {
      const t = { x, z, baseY, topY, r, kind };
      climbTrees.push(t);
      const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
      const key = cx + ',' + cz;
      let arr = treeGrid.get(key);
      if (!arr) { arr = []; treeGrid.set(key, arr); }
      arr.push(t);
    }
    function getNearestClimbTree(x, z, maxDist = 4.2) {
      const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
      let best = null, bestD = maxDist;
      for (let ox = -1; ox <= 1; ox++) {
        for (let oz = -1; oz <= 1; oz++) {
          const arr = treeGrid.get((cx + ox) + ',' + (cz + oz));
          if (!arr) continue;
          for (let i = 0; i < arr.length; i++) {
            const t = arr[i];
            const d = Math.hypot(x - t.x, z - t.z) - t.r;
            if (d < bestD) { bestD = d; best = t; }
          }
        }
      }
      return best;
    }

    function addCollider(x, z, r, maxY = 120) {
      const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
      const key = cx + ',' + cz;
      let arr = grid.get(key);
      if (!arr) { arr = []; grid.set(key, arr); }
      arr.push({ box: false, x, z, r, maxY });
    }
    function addBoxCollider(x, z, hw, hd, maxY = 120) {
      const obj = { box: true, x, z, hw, hd, maxY };
      boxColliders.push(obj);
      const minCx = Math.floor((x - hw - 4) / CELL), maxCx = Math.floor((x + hw + 4) / CELL);
      const minCz = Math.floor((z - hd - 4) / CELL), maxCz = Math.floor((z + hd + 4) / CELL);
      for (let cx = minCx; cx <= maxCx; cx++) {
        for (let cz = minCz; cz <= maxCz; cz++) {
          const key = cx + ',' + cz;
          let arr = grid.get(key);
          if (!arr) { arr = []; grid.set(key, arr); }
          arr.push(obj);
        }
      }
    }
    function resolveCollisions(ent, radius) {
      ent.x = Math.max(-HALF_W + 28, Math.min(HALF_W - 28, ent.x));
      ent.z = Math.max(-HALF_D + 28, Math.min(HALF_D - 28, ent.z));
      const entY = typeof ent.y === 'number' ? ent.y : 0;
      for (let pass = 0; pass < 2; pass++) {
        const cx = Math.floor(ent.x / CELL), cz = Math.floor(ent.z / CELL);
        for (let ox = -1; ox <= 1; ox++) {
          for (let oz = -1; oz <= 1; oz++) {
            const arr = grid.get((cx + ox) + ',' + (cz + oz));
            if (!arr) continue;
            for (let i = 0; i < arr.length; i++) {
              const c = arr[i];
              if (entY > c.maxY) continue; // High-flying birds & treetop climbers soar safely above!
              if (c.box) {
                const minX = c.x - c.hw, maxX = c.x + c.hw;
                const minZ = c.z - c.hd, maxZ = c.z + c.hd;
                const qx = Math.max(minX, Math.min(maxX, ent.x));
                const qz = Math.max(minZ, Math.min(maxZ, ent.z));
                const dx = ent.x - qx, dz = ent.z - qz;
                const d2 = dx * dx + dz * dz;
                if (d2 === 0) {
                  // Inside box — push cleanly out nearest face!
                  const penL = (ent.x - minX), penR = (maxX - ent.x);
                  const penT = (ent.z - minZ), penB = (maxZ - ent.z);
                  const m = Math.min(penL, penR, penT, penB);
                  if (m === penL) ent.x = minX - radius;
                  else if (m === penR) ent.x = maxX + radius;
                  else if (m === penT) ent.z = minZ - radius;
                  else ent.z = maxZ + radius;
                } else if (d2 < radius * radius) {
                  const d = Math.sqrt(d2);
                  ent.x = qx + (dx / d) * radius;
                  ent.z = qz + (dz / d) * radius;
                }
              } else {
                const dx = ent.x - c.x, dz = ent.z - c.z;
                const minD = c.r + radius;
                const d2 = dx * dx + dz * dz;
                if (d2 < minD * minD) {
                  if (d2 > 0.0001) {
                    const d = Math.sqrt(d2);
                    ent.x = c.x + (dx / d) * minD;
                    ent.z = c.z + (dz / d) * minD;
                  } else {
                    ent.x = c.x + minD;
                  }
                }
              }
            }
          }
        }
      }
    }

    // 1. SCULPTED 9360m × 6920m HIGH-RES 3D TERRAIN (380×285 Exact-Match Grid!) + DEEP OCEAN + LOST EXTINCT ISLAND!
    const segX = TERR_SEG_X, segZ = TERR_SEG_Z;
    const gridH = ensureTerrainGrid();
    const tGeo = new THREE.PlaneGeometry(HALF_W * 2, HALF_D * 2, segX, segZ);
    tGeo.rotateX(-Math.PI / 2);

    const pos = tGeo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cMeadow = new THREE.Color('#4f8f38');
    const cMeadowHi = new THREE.Color('#6ba644');
    const cDeepForest = new THREE.Color('#184b2c');
    const cDeepForestMoss = new THREE.Color('#286a3a');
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
    const cSavanna = new THREE.Color('#c7a23b');
    const cSavannaDry = new THREE.Color('#b56c35');
    const cCrystal = new THREE.Color('#4338ca');
    const cCrystalGlow = new THREE.Color('#06b6d4');
    const cExtinct = new THREE.Color('#146b42');
    const cExtinctMoss = new THREE.Color('#34a853');
    const cSand = new THREE.Color('#d2bc88');
    const cSeaFloor = new THREE.Color('#19647e');
    const cDeepSea = new THREE.Color('#0c3852');
    const cRock = new THREE.Color('#636870');
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = gridH[i];
      pos.setY(i, h);

      const bw = biomeWeights(x, z);
      const varN = Math.sin(x * 0.022) * Math.cos(z * 0.022) * 0.5 + 0.5;
      const mCol = cMeadow.clone().lerp(cMeadowHi, varN * 0.55);
      const dfCol = cDeepForest.clone().lerp(cDeepForestMoss, varN * 0.55);
      const dCol = cDesert.clone().lerp(cDesertRed, smoothstep(5.5, 15, h) * 0.65);
      const aCol = cArctic.clone().lerp(cArcticRock, smoothstep(16, 30, h) * 0.4);
      const sCol = cSakura.clone().lerp(cSakuraPetal, varN * 0.45);
      const vCol = cVolcano.clone().lerp(cVolcanoLava, smoothstep(8, 20, h) * 0.35);
      const muCol = cMushroom.clone().lerp(cMushroomMoss, varN * 0.6);
      const baCol = cBamboo.clone().lerp(cBambooJade, varN * 0.55);
      const saCol = cSavanna.clone().lerp(cSavannaDry, smoothstep(4.2, 8.8, h) * 0.58 + varN * 0.24);
      const crCol = cCrystal.clone().lerp(cCrystalGlow, smoothstep(5, 18, h) * 0.72 + varN * 0.2);

      tmp.setRGB(
        mCol.r * bw.meadow + dfCol.r * bw.deepforest + cJungle.r * bw.jungle + aCol.r * bw.arctic + dCol.r * bw.desert + sCol.r * bw.sakura + vCol.r * bw.volcano + cSwamp.r * bw.swamp + muCol.r * bw.mushroom + baCol.r * bw.bamboo + saCol.r * bw.savanna + crCol.r * bw.crystal,
        mCol.g * bw.meadow + dfCol.g * bw.deepforest + cJungle.g * bw.jungle + aCol.g * bw.arctic + dCol.g * bw.desert + sCol.g * bw.sakura + vCol.g * bw.volcano + cSwamp.g * bw.swamp + muCol.g * bw.mushroom + baCol.g * bw.bamboo + saCol.g * bw.savanna + crCol.g * bw.crystal,
        mCol.b * bw.meadow + dfCol.b * bw.deepforest + cJungle.b * bw.jungle + aCol.b * bw.arctic + dCol.b * bw.desert + sCol.b * bw.sakura + vCol.b * bw.volcano + cSwamp.b * bw.swamp + muCol.b * bw.mushroom + baCol.b * bw.bamboo + saCol.b * bw.savanna + crCol.b * bw.crystal
      );

      // Lush Prehistoric Emerald & Volcanic Basalt Coloring on Lost Extinct Island!
      const extD = Math.hypot(x - EXTINCT_ISLAND.x, z - EXTINCT_ISLAND.z);
      if (extD < EXTINCT_ISLAND.r + 20) {
        const exT = 1 - smoothstep(EXTINCT_ISLAND.r - 36, EXTINCT_ISLAND.r + 12, extD);
        const exCol = cExtinct.clone().lerp(cExtinctMoss, varN * 0.65);
        if (h > 14) exCol.lerp(cVolcano, smoothstep(14, 24, h) * 0.85);
        if (h > 25) exCol.lerp(cVolcanoLava, smoothstep(25, 34, h) * 0.55);
        tmp.lerp(exCol, exT);
      }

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
      if (h > 22 && bw.volcano < 0.5 && bw.crystal < 0.5 && extD > EXTINCT_ISLAND.r + 10) tmp.lerp(cRock, smoothstep(22, 32, h) * 0.6);
      if (h > 32 && bw.volcano < 0.5 && bw.crystal < 0.5 && extD > EXTINCT_ISLAND.r + 10) tmp.lerp(cArctic, smoothstep(32, 42, h) * 0.85);

      colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
    }

    tGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    tGeo.computeVertexNormals();
    const terrain = new THREE.Mesh(tGeo, new THREE.MeshStandardMaterial({
      vertexColors: true, map: tex.terrainDetail, roughness: 0.92, metalness: 0.02
    }));
    terrain.receiveShadow = true;
    scene.add(terrain);

    // 2. SUBDIVIDED, ZERO-Z-FIGHTING SHIMMERING 3D OCEAN & RIVER SURFACE (Visible looking down AND looking up from underwater!)
    const waterGeo = new THREE.PlaneGeometry(HALF_W * 2, HALF_D * 2, 72, 54);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshStandardMaterial({
      color: '#1b95cc', map: tex.water, roughness: 0.14, metalness: 0.28,
      transparent: true, opacity: 0.84, side: THREE.DoubleSide,
      depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
    });
    const water = new THREE.Mesh(waterGeo, waterMat);
    water.position.y = WATER_Y;
    water.renderOrder = 2;
    water.receiveShadow = true;
    scene.add(water);

    // 3. SKY DOME + SUN + MOON + STARS + MULTI-LAYER DRIFTING 3D CLOUDS (Below High Sky Kingdom!)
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
      new THREE.SphereGeometry(1450, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false })
    );
    scene.add(skyDome);

    const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(28, 16, 16), new THREE.MeshBasicMaterial({ color: '#fff6c2', fog: false }));
    scene.add(sunMesh);
    const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(18, 16, 16), new THREE.MeshBasicMaterial({ color: '#e2e8f0', fog: false }));
    scene.add(moonMesh);

    const starPts = [];
    for (let i = 0; i < 480; i++) {
      const th = rng() * Math.PI * 2, ph = Math.acos(0.12 + rng() * 0.88);
      starPts.push(1150 * Math.sin(ph) * Math.cos(th), 1150 * Math.cos(ph), 1150 * Math.sin(ph) * Math.sin(th));
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPts, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: '#ffffff', size: 3.0, transparent: true, opacity: 0, fog: false }));
    scene.add(stars);

    const clouds = [];
    const cloudMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, metalness: 0, transparent: true, opacity: 0.9 });
    const puffGeo = new THREE.SphereGeometry(1, 10, 8);
    for (let i = 0; i < 120; i++) {
      const cg = new THREE.Group();
      const puffs = 3 + Math.floor(rng() * 3);
      for (let p = 0; p < puffs; p++) {
        const m = new THREE.Mesh(puffGeo, cloudMat);
        const s = 14 + rng() * 16;
        m.scale.set(s * 1.45, s * 0.62, s);
        m.position.set((p - puffs * 0.5) * 13 + rng() * 4, rng() * 3.5, (rng() - 0.5) * 10);
        cg.add(m);
      }
      if (i < 24) {
        // Dramatic mid-sky cloud sea billowing beneath the soaring 232–276m Sky Kingdom!
        const a = (i / 24) * Math.PI * 2;
        const rad = 55 + rng() * 240;
        cg.position.set(160 + Math.cos(a) * rad, 148 + rng() * 36, -40 + Math.sin(a) * rad);
      } else {
        cg.position.set((rng() - 0.5) * (HALF_W * 1.9), 112 + rng() * 68, (rng() - 0.5) * (HALF_D * 1.9));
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
    // 🏡 ENTERABLE 3D HOUSES: Open front doorway, thin per-wall colliders, and cozy furnished interiors!
    const matHouseFloor = new THREE.MeshStandardMaterial({ color: '#c89b6e', roughness: 0.82 });
    const matHouseCeil  = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.9 });
    const matSofaColors = [
      new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.85 }),
      new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.85 }),
      new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.85 }),
      new THREE.MeshStandardMaterial({ color: '#7c3aed', roughness: 0.85 })
    ];
    const matRugColors = [
      new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.92 }),
      new THREE.MeshStandardMaterial({ color: '#ec4899', roughness: 0.92 }),
      new THREE.MeshStandardMaterial({ color: '#06b6d4', roughness: 0.92 }),
      new THREE.MeshStandardMaterial({ color: '#84cc16', roughness: 0.92 })
    ];
    const matBedBlanket = new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.88 });
    const matPillow     = new THREE.MeshStandardMaterial({ color: '#fef9c3', roughness: 0.9 });

    const enterableHouses = [];
    function buildHouse(x, z, style, rotY, scale = 1, baseY = null, opts = null) {
      const h = baseY !== null ? baseY : getHeight(x, z);
      const isOwnerHouse = !!(opts && opts.isOwnerHouse);
      const grp = new THREE.Group(); grp.position.set(x, h, z); grp.rotation.y = rotY; grp.scale.setScalar(scale);
      // 🏡 MUCH BIGGER & BETTER ENTERABLE HOUSES (~1.9× larger interior footprint & taller ceiling!)
      const w = style === 'adobe' ? 10.8 : 11.6, d = style === 'adobe' ? 9.4 : 10.2;
      const wallH = style === 'cabin' ? 5.6 : style === 'adobe' ? 5.5 : 6.2;
      const t = 0.48; // Wall thickness
      const doorW = 3.6, doorH = 4.05;
      const wallMat = style === 'cabin' ? matPlanks : style === 'adobe' ? matAdobe : matBrick;

      // Wide stone foundation + warm hardwood interior floor + covered pillared front porch!
      const floor = new THREE.Mesh(new THREE.BoxGeometry(w + 0.55, 0.24, d + 0.55), matHouseFloor);
      floor.position.y = 0.12; floor.receiveShadow = true; grp.add(floor);
      const porch = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 0.20, 2.5), matStone);
      porch.position.set(0, 0.10, d / 2 + 1.25); porch.receiveShadow = true; grp.add(porch);
      const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(w * 0.76, 0.28, 2.75), isOwnerHouse ? matRoofRed : matRoofSlate);
      porchRoof.position.set(0, 0.24 + doorH + 0.45, d / 2 + 1.28); porchRoof.castShadow = true; grp.add(porchRoof);
      [-w * 0.32, w * 0.32].forEach(px => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, doorH + 0.35, 8), matHouseCeil);
        col.position.set(px, 0.20 + (doorH + 0.35) / 2, d / 2 + 2.28); col.castShadow = true; grp.add(col);
      });
      const matWelcome = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.05, 1.15), matRugColors[isOwnerHouse ? 1 : 0]);
      matWelcome.position.set(0, 0.22, d / 2 + 0.75); grp.add(matWelcome);

      // 5 Hollow Exterior Walls leaving a wide-open front doorway at local +d/2!
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, t), wallMat);
      backWall.position.set(0, 0.22 + wallH / 2, -d / 2 + t / 2); backWall.castShadow = true; backWall.receiveShadow = true; grp.add(backWall);

      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(t, wallH, d), wallMat);
      leftWall.position.set(-w / 2 + t / 2, 0.22 + wallH / 2, 0); leftWall.castShadow = true; leftWall.receiveShadow = true; grp.add(leftWall);

      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(t, wallH, d), wallMat);
      rightWall.position.set(w / 2 - t / 2, 0.22 + wallH / 2, 0); rightWall.castShadow = true; rightWall.receiveShadow = true; grp.add(rightWall);

      const sideW = (w - doorW) / 2;
      const frontL = new THREE.Mesh(new THREE.BoxGeometry(sideW, wallH, t), wallMat);
      frontL.position.set(-w / 2 + sideW / 2, 0.22 + wallH / 2, d / 2 - t / 2); frontL.castShadow = true; frontL.receiveShadow = true; grp.add(frontL);

      const frontR = new THREE.Mesh(new THREE.BoxGeometry(sideW, wallH, t), wallMat);
      frontR.position.set(w / 2 - sideW / 2, 0.22 + wallH / 2, d / 2 - t / 2); frontR.castShadow = true; frontR.receiveShadow = true; grp.add(frontR);

      const lintelH = Math.max(0.7, wallH - doorH);
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorW, lintelH, t), wallMat);
      lintel.position.set(0, 0.22 + doorH + lintelH / 2, d / 2 - t / 2); lintel.castShadow = true; grp.add(lintel);

      // Doorframe trim + double-panel door swung wide open!
      const frameTop = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.35, 0.24, 0.62), matDoor);
      frameTop.position.set(0, 0.22 + doorH, d / 2 - t / 2); grp.add(frameTop);
      const openDoor = new THREE.Mesh(new THREE.BoxGeometry(1.65, doorH - 0.12, 0.16), matDoor);
      openDoor.position.set(doorW / 2 + 0.2, 0.22 + (doorH - 0.12) / 2, d / 2 + 0.65);
      openDoor.rotation.y = -Math.PI * 0.34; grp.add(openDoor);

      // Ceiling, Warm Chandelier & Grand Pitched Roof + Brick Chimney
      const ceil = new THREE.Mesh(new THREE.BoxGeometry(w, 0.24, d), matHouseCeil);
      ceil.position.y = 0.22 + wallH; grp.add(ceil);
      const chand = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 0.85, 0.22, 10), matLampBulb);
      chand.position.set(0, 0.22 + wallH - 0.36, 0); grp.add(chand);
      if (style === 'adobe') {
        const par = new THREE.Mesh(new THREE.BoxGeometry(w + 0.45, 0.8, d + 0.45), matAdobe);
        par.position.y = 0.22 + wallH + 0.42; par.castShadow = true; grp.add(par);
      } else {
        const roofH = style === 'cabin' ? 4.4 : 3.9;
        const roofMat = isOwnerHouse ? matRoofRed : (style === 'cabin' ? matRoofSnow : (rng() < 0.55 ? matRoofRed : matRoofSlate));
        const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.78, roofH, 4), roofMat);
        roof.rotation.y = Math.PI / 4; roof.position.y = 0.22 + wallH + roofH / 2 - 0.05; roof.castShadow = true; grp.add(roof);
        const chim = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.1, 1.2), matStone);
        chim.position.set(w * 0.28, 0.22 + wallH + roofH * 0.48, -d * 0.18); grp.add(chim);
      }

      // Framed Exterior Glowing Windows + Flower Window Boxes!
      const winGeo = new THREE.BoxGeometry(1.65, 1.65, 0.18);
      const winBoxGeo = new THREE.BoxGeometry(1.85, 0.34, 0.42);
      [[-w * 0.35, 3.15, d / 2 + 0.04, 0], [w * 0.35, 3.15, d / 2 + 0.04, 0],
       [w / 2 + 0.04, 3.15, -1.6, Math.PI / 2], [w / 2 + 0.04, 3.15, 2.0, Math.PI / 2],
       [-w / 2 - 0.04, 3.15, -1.6, Math.PI / 2], [-w / 2 - 0.04, 3.15, 2.0, Math.PI / 2]]
        .forEach(([wx, wy, wz, ry]) => {
          const win = new THREE.Mesh(winGeo, matWindow); win.position.set(wx, wy, wz); win.rotation.y = ry; grp.add(win);
          if (ry === 0) {
            const box = new THREE.Mesh(winBoxGeo, matDoor); box.position.set(wx, wy - 0.98, wz + 0.14); grp.add(box);
            const bush = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.32, 0.36), matSofaColors[1]);
            bush.position.set(wx, wy - 0.72, wz + 0.14); grp.add(bush);
          }
        });

      // 🛋️ GRAND FURNISHED INTERIOR (L-Shaped Sofa, Flat-Screen TV + Stand, Coffee Table, Kitchen Counter, Dining Table, King Bed, Potted Plant & Floor Lamp!)
      const hSeed = Math.abs(Math.floor(x * 7 + z * 13));
      const rug = new THREE.Mesh(new THREE.BoxGeometry(w * 0.48, 0.05, d * 0.44), matRugColors[hSeed % matRugColors.length]);
      rug.position.set(-0.4, 0.27, 0.6); grp.add(rug);

      // Plush L-Shaped Living Room Sofa along Left Wall
      const sofaMat = matSofaColors[hSeed % matSofaColors.length];
      const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.72, 3.9), sofaMat);
      sofaBase.position.set(-w * 0.36, 0.60, 0.4); grp.add(sofaBase);
      const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.32, 3.9), sofaMat);
      sofaBack.position.set(-w * 0.42, 1.05, 0.4); grp.add(sofaBack);
      const sofaChaise = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.72, 1.35), sofaMat);
      sofaChaise.position.set(-w * 0.26, 0.60, 1.7); grp.add(sofaChaise);

      // Wooden Coffee Table + Widescreen TV Entertainment Center!
      const tblTop = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.16, 2.25), matPlanks);
      tblTop.position.set(-w * 0.12, 0.90, 0.4); grp.add(tblTop);
      [[-0.55, -0.9], [0.55, -0.9], [-0.55, 0.9], [0.55, 0.9]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 0.14), matDoor);
        leg.position.set(-w * 0.12 + lx, 0.56, 0.4 + lz); grp.add(leg);
      });
      const tvStand = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.95, 2.9), matDoor);
      tvStand.position.set(w * 0.38, 0.72, 1.1); grp.add(tvStand);
      const tvScreen = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.45, 2.55), new THREE.MeshBasicMaterial({ color: '#38bdf8' }));
      tvScreen.position.set(w * 0.36, 1.98, 1.1); grp.add(tvScreen);

      // Kitchen Counter & Dining Table along Back-Left Wall
      const kCounter = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.15, 1.1), matHouseCeil);
      kCounter.position.set(-w * 0.26, 0.80, -d * 0.38); grp.add(kCounter);
      const kTop = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.14, 1.22), matStone);
      kTop.position.set(-w * 0.26, 1.42, -d * 0.38); grp.add(kTop);

      // King-Size Cozy Bed in Back-Right Corner
      const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.58, 3.1), matDoor);
      bedFrame.position.set(w * 0.28, 0.52, -d * 0.27); grp.add(bedFrame);
      const blanket = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.30, 2.25), matBedBlanket);
      blanket.position.set(w * 0.28, 0.92, -d * 0.21); grp.add(blanket);
      [-0.7, 0.7].forEach(px => {
        const pillow = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.26, 0.62), matPillow);
        pillow.position.set(w * 0.28 + px, 0.96, -d * 0.39); grp.add(pillow);
      });

      // Potted Indoor Plant + Warm Glowing Floor Lamp
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.62, 8), matAdobe);
      pot.position.set(w * 0.38, 0.55, d * 0.34); grp.add(pot);
      const plant = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 0), matSofaColors[1]);
      plant.position.set(w * 0.38, 1.22, d * 0.34); grp.add(plant);
      const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 2.6, 6), matDarkMetal);
      lampPole.position.set(-w * 0.40, 1.52, -d * 0.18); grp.add(lampPole);
      const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.52, 0.58, 8), matLampBulb);
      lampShade.position.set(-w * 0.40, 2.88, -d * 0.18); grp.add(lampShade);

      // 🏡 Extra Adopter's House Furnishings (Pet Cushion, Water Bowl, Rooftop Sign & Porch Glow!)
      if (isOwnerHouse) {
        const petBed = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.38, 0.32, 14), new THREE.MeshStandardMaterial({ color: '#ec4899', roughness: 0.85 }));
        petBed.position.set(w * 0.14, 0.40, d * 0.18); grp.add(petBed);
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.50, 0.26, 10), new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.3 }));
        bowl.position.set(w * 0.30, 0.36, d * 0.24); grp.add(bowl);
        const ownSign = makeSignMesh("🏡 ADOPTER'S HOUSE · OPEN DOOR 🐾", '#be185d', '#fde047', 8.6, 1.5);
        ownSign.position.set(0, 0.22 + wallH + 0.65, d / 2 + 0.45); grp.add(ownSign);
        const porchGlow = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 8), matLampBulb);
        porchGlow.position.set(0, 0.22 + doorH + 0.25, d / 2 + 1.15); grp.add(porchGlow);
      }

      scene.add(grp);

      // Individual thin wall colliders (leaving the wide-open front doorway completely walk-through!)
      const cosR = Math.cos(rotY), sinR = Math.sin(rotY);
      const rot90 = Math.abs(sinR) > 0.7;
      const addLocalWallCollider = (lx, lz, hw, hd) => {
        const wx = x + (lx * cosR + lz * sinR) * scale;
        const wz = z + (-lx * sinR + lz * cosR) * scale;
        const whx = (rot90 ? hd : hw) * scale;
        const whz = (rot90 ? hw : hd) * scale;
        addBoxCollider(wx, wz, whx, whz, h + wallH + 3.6);
      };
      addLocalWallCollider(0, -d / 2 + t / 2, w / 2, t / 2 + 0.1);
      addLocalWallCollider(-w / 2 + t / 2, 0, t / 2 + 0.1, d / 2);
      addLocalWallCollider(w / 2 - t / 2, 0, t / 2 + 0.1, d / 2);
      addLocalWallCollider(-w / 2 + sideW / 2, d / 2 - t / 2, sideW / 2, t / 2 + 0.1);
      addLocalWallCollider(w / 2 - sideW / 2, d / 2 - t / 2, sideW / 2, t / 2 + 0.1);

      // Register interior bounds so the 3D camera zooms neatly inside when you enter any house!
      enterableHouses.push({
        x, z,
        hx: ((rot90 ? d : w) * 0.5 - t) * scale,
        hz: ((rot90 ? w : d) * 0.5 - t) * scale,
        ceilY: h + (wallH - 0.1) * scale
      });
    }

    // 🚪 UNIVERSAL ENTERABLE GROUND-FLOOR SHELL HELPER (Used by EVERY Skyscraper, Shop, Hospital, Fire Dept, Police HQ, Cinema, Mall, Pet Store & City Hall!)
    const matIndoorLight = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
    const matLobbyTile   = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.35 });
    const matShopTile    = new THREE.MeshStandardMaterial({ color: '#fef3c7', roughness: 0.65 });
    const matCounter     = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.72 });
    const matCinemaFloor = new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.88 });
    const matScreenBlue  = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    const matLeafPot     = new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.75 });
    const matShelfGoods  = [
      new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.5 }),
      new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.5 }),
      new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.5 }),
      new THREE.MeshStandardMaterial({ color: '#a855f7', roughness: 0.5 })
    ];

    function buildEnterableGroundShell(grp, worldX, worldZ, baseY, w, d, floorH, wallMat, rotY = 0, doorW = 3.6, doorH = 3.5, interiorKind = 'lobby', maxColY = 40) {
      const t = 0.52;
      const clampedDoorW = Math.min(doorW, w * 0.56);
      const clampedDoorH = Math.min(doorH, floorH - 0.45);
      const sideW = Math.max(0.6, (w - clampedDoorW) * 0.5);

      // Smooth Interior Floor & Ceiling + Overhead Glow Panel
      const floorMat = interiorKind === 'cinema' ? matCinemaFloor : interiorKind === 'shop' || interiorKind === 'petstore' ? matShopTile : matLobbyTile;
      const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.20, d), floorMat);
      floorMesh.position.y = 0.10; floorMesh.receiveShadow = true; grp.add(floorMesh);
      const ceilMesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.24, d), matHouseCeil);
      ceilMesh.position.y = floorH - 0.12; grp.add(ceilMesh);
      const lightPanel = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w * 0.45, 5.5), 0.10, Math.min(d * 0.35, 3.2)), matIndoorLight);
      lightPanel.position.y = floorH - 0.26; grp.add(lightPanel);

      // 5 Hollow Ground-Floor Exterior Walls leaving a wide-open front doorway at local +d/2!
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(w, floorH, t), wallMat);
      backWall.position.set(0, floorH / 2, -d / 2 + t / 2); backWall.castShadow = true; backWall.receiveShadow = true; grp.add(backWall);

      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(t, floorH, d), wallMat);
      leftWall.position.set(-w / 2 + t / 2, floorH / 2, 0); leftWall.castShadow = true; leftWall.receiveShadow = true; grp.add(leftWall);

      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(t, floorH, d), wallMat);
      rightWall.position.set(w / 2 - t / 2, floorH / 2, 0); rightWall.castShadow = true; rightWall.receiveShadow = true; grp.add(rightWall);

      const frontL = new THREE.Mesh(new THREE.BoxGeometry(sideW, floorH, t), wallMat);
      frontL.position.set(-w / 2 + sideW / 2, floorH / 2, d / 2 - t / 2); frontL.castShadow = true; frontL.receiveShadow = true; grp.add(frontL);

      const frontR = new THREE.Mesh(new THREE.BoxGeometry(sideW, floorH, t), wallMat);
      frontR.position.set(w / 2 - sideW / 2, floorH / 2, d / 2 - t / 2); frontR.castShadow = true; frontR.receiveShadow = true; grp.add(frontR);

      const lintelH = Math.max(0.45, floorH - clampedDoorH);
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(clampedDoorW, lintelH, t), wallMat);
      lintel.position.set(0, clampedDoorH + lintelH / 2, d / 2 - t / 2); grp.add(lintel);

      // Open Entrance Double Glass/Wood Doors propped wide open + Welcome Mat!
      const frameBar = new THREE.Mesh(new THREE.BoxGeometry(clampedDoorW + 0.35, 0.22, 0.62), matGold);
      frameBar.position.set(0, clampedDoorH, d / 2 - t / 2); grp.add(frameBar);
      [-1, 1].forEach(side => {
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(Math.min(1.4, clampedDoorW * 0.42), clampedDoorH - 0.1, 0.12), matWindow);
        leaf.position.set(side * (clampedDoorW * 0.5 + 0.18), (clampedDoorH - 0.1) * 0.5 + 0.1, d / 2 + 0.55);
        leaf.rotation.y = side * -0.95;
        grp.add(leaf);
      });
      const entryMat = new THREE.Mesh(new THREE.BoxGeometry(clampedDoorW * 0.78, 0.05, 1.3), matRugColors[Math.abs(Math.floor(worldX + worldZ)) % matRugColors.length]);
      entryMat.position.set(0, 0.22, d / 2 - 0.2); grp.add(entryMat);

      // 🛋️ THEMED 3D INTERIOR FURNISHINGS (Clear center walk-in lane!)
      if (interiorKind === 'shop') {
        const desk = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w * 0.48, 5.2), 1.05, 1.1), matCounter);
        desk.position.set(0, 0.65, -d * 0.28); grp.add(desk);
        const reg = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.45, 0.55), matDarkMetal);
        reg.position.set(0.6, 1.4, -d * 0.28); grp.add(reg);
        [-1, 1].forEach((side, si) => {
          const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.3, Math.min(d * 0.52, 4.4)), matPlanks);
          shelf.position.set(side * (w * 0.5 - 1.05), 1.35, -0.3); grp.add(shelf);
          for (let gi = 0; gi < 3; gi++) {
            const good = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.42, 0.65), matShelfGoods[(si * 2 + gi) % matShelfGoods.length]);
            good.position.set(side * (w * 0.5 - 1.25), 0.9 + gi * 0.68, -0.9 + gi * 0.85); grp.add(good);
          }
        });
      } else if (interiorKind === 'cinema') {
        const screen = new THREE.Mesh(new THREE.BoxGeometry(w * 0.68, floorH * 0.62, 0.22), matScreenBlue);
        screen.position.set(0, floorH * 0.52, -d * 0.5 + 0.85); grp.add(screen);
        for (let r = 0; r < 2; r++) {
          const row = new THREE.Mesh(new THREE.BoxGeometry(w * 0.55, 0.78, 0.85), new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.8 }));
          row.position.set(0, 0.55, -0.6 + r * 2.2); grp.add(row);
        }
      } else if (interiorKind === 'mall') {
        const ftnBasin = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.9, 0.65, 14), matMarble);
        ftnBasin.position.set(0, 0.45, -0.8); grp.add(ftnBasin);
        const ftnWater = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.22, 14), matScreenBlue);
        ftnWater.position.set(0, 0.78, -0.8); grp.add(ftnWater);
        [-w * 0.34, w * 0.34].forEach((kx, ki) => {
          const kiosk = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.15, 2.2), matShelfGoods[ki % matShelfGoods.length]);
          kiosk.position.set(kx, 0.72, -d * 0.24); grp.add(kiosk);
        });
      } else if (interiorKind === 'petstore') {
        const tank = new THREE.Mesh(new THREE.BoxGeometry(w * 0.58, 2.8, 1.4), new THREE.MeshStandardMaterial({ color: '#0ea5e9', emissive: '#0284c7', emissiveIntensity: 0.55, roughness: 0.15 }));
        tank.position.set(0, 2.0, -d * 0.5 + 1.4); grp.add(tank);
        const desk = new THREE.Mesh(new THREE.BoxGeometry(6.5, 1.1, 1.4), matCounter);
        desk.position.set(-w * 0.28, 0.68, 0.2); grp.add(desk);
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(6.5, 2.4, 1.2), matPlanks);
        shelf.position.set(w * 0.28, 1.4, -0.6); grp.add(shelf);
      } else if (interiorKind === 'hospital') {
        const desk = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.1, 1.3), matMarble);
        desk.position.set(0, 0.68, -d * 0.25); grp.add(desk);
        [-w * 0.30, w * 0.30].forEach(bx => {
          const bed = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.65, 3.4), matBedBlanket);
          bed.position.set(bx, 0.55, -0.4); grp.add(bed);
        });
      } else if (interiorKind === 'fire') {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, floorH - 0.3, 8), matGold);
        pole.position.set(-w * 0.25, floorH * 0.5, -0.5); grp.add(pole);
        const locker = new THREE.Mesh(new THREE.BoxGeometry(5.5, 2.5, 1.1), new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.5 }));
        locker.position.set(w * 0.18, 1.4, -d * 0.5 + 1.2); grp.add(locker);
      } else {
        // Classic Skyscraper / City Hall / Police / Pound Reception Lobby + Golden Elevator Doors + Potted Palms!
        const desk = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w * 0.44, 5.4), 1.05, 1.15), matCounter);
        desk.position.set(0, 0.65, -d * 0.18); grp.add(desk);
        const elev = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w * 0.34, 3.6), Math.min(floorH - 0.8, 3.2), 0.22), matGold);
        elev.position.set(0, Math.min(floorH - 0.8, 3.2) * 0.5 + 0.15, -d * 0.5 + 0.65); grp.add(elev);
        [-w * 0.36, w * 0.36].forEach(px => {
          const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.35, 0.75, 8), matBrick);
          pot.position.set(px, 0.52, -d * 0.25); grp.add(pot);
          const bush = new THREE.Mesh(new THREE.SphereGeometry(0.72, 8, 8), matLeafPot);
          bush.position.set(px, 1.35, -d * 0.25); grp.add(bush);
        });
      }

      // 5 Individual Thin Wall Colliders (leaving the wide-open front doorway completely walk-through!)
      const cosR = Math.cos(rotY), sinR = Math.sin(rotY);
      const rot90 = Math.abs(sinR) > 0.7;
      const addWallCol = (lx, lz, hw, hd) => {
        const wx = worldX + (lx * cosR + lz * sinR);
        const wz = worldZ + (-lx * sinR + lz * cosR);
        addBoxCollider(wx, wz, rot90 ? hd : hw, rot90 ? hw : hd, maxColY);
      };
      addWallCol(0, -d / 2 + t / 2, w / 2, t / 2 + 0.1);
      addWallCol(-w / 2 + t / 2, 0, t / 2 + 0.1, d / 2);
      addWallCol(w / 2 - t / 2, 0, t / 2 + 0.1, d / 2);
      addWallCol(-w / 2 + sideW / 2, d / 2 - t / 2, sideW / 2, t / 2 + 0.1);
      addWallCol(w / 2 - sideW / 2, d / 2 - t / 2, sideW / 2, t / 2 + 0.1);

      // Register in enterableHouses so the 3D camera smoothly zooms indoors without wall clipping!
      enterableHouses.push({
        x: worldX, z: worldZ,
        hx: (rot90 ? d : w) * 0.5 - t,
        hz: (rot90 ? w : d) * 0.5 - t,
        ceilY: baseY + floorH - 0.15
      });
    }

    // Modern Glass & Steel Downtown Skyscraper (22m–56m tall!) with ENTERABLE Glass Lobby, Mullions, Canopy, HVAC & Optional Helipad!
    function buildSkyscraper(x, z, w, d, hTower, matIdx, baseY, hasSpire = true, roofSign = null, hasHelipad = false) {
      const grp = new THREE.Group(); grp.position.set(x, baseY, z);
      const stepH = 3.2 + (matIdx % 2) * 1.8;
      // Enterable Marble & Granite Ground-Floor Lobby!
      buildEnterableGroundShell(grp, x, z, baseY, w + 0.8, d + 0.8, 4.4, matStone, 0, Math.min(4.4, w * 0.44), 3.6, 'lobby', baseY + hTower + stepH + 4.5);
      // Overhanging steel entrance canopy over open glass lobby doors
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(w * 0.58, 0.35, 2.6), matDarkMetal);
      canopy.position.set(0, 3.85, d / 2 + 1.55); canopy.castShadow = true; grp.add(canopy);
      // Main reflective glass skyscraper shaft starting cleanly above the enterable lobby!
      const shaftMat = matSkyscraperList[matIdx % matSkyscraperList.length];
      const shaft = new THREE.Mesh(new THREE.BoxGeometry(w, hTower, d), shaftMat);
      shaft.position.y = 4.4 + hTower / 2; shaft.castShadow = true; shaft.receiveShadow = true; grp.add(shaft);
      // Vertical steel corner mullions for crisp real-world skyscraper silhouette
      const mullionGeo = new THREE.BoxGeometry(0.55, hTower + 0.4, 0.55);
      [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]].forEach(([mx, mz]) => {
        const mul = new THREE.Mesh(mullionGeo, matDarkMetal);
        mul.position.set(mx, 4.4 + hTower / 2, mz); grp.add(mul);
      });
      // Mid-height architectural cornice band
      const midBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.65, 0.75, d + 0.65), matDarkMetal);
      midBand.position.y = 4.4 + hTower * 0.55; grp.add(midBand);
      // Upper stepped setback & rooftop mechanical penthouse + HVAC units
      const topBox = new THREE.Mesh(new THREE.BoxGeometry(w * 0.70, stepH, d * 0.70), matDarkMetal);
      topBox.position.y = 4.4 + hTower + stepH / 2; topBox.castShadow = true; grp.add(topBox);
      const hvac = new THREE.Mesh(new THREE.BoxGeometry(w * 0.24, 1.3, d * 0.24), matStone);
      hvac.position.set(w * 0.24, 4.4 + hTower + 0.65, -d * 0.24); grp.add(hvac);
      if (hasHelipad) {
        const padRing = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.34, w * 0.34, 0.22, 18), matDarkMetal);
        padRing.position.y = 4.4 + hTower + stepH + 0.12; grp.add(padRing);
        const hBar1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, w * 0.36), matYellowLine);
        hBar1.position.set(-w * 0.12, 4.4 + hTower + stepH + 0.26, 0); grp.add(hBar1);
        const hBar2 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, w * 0.36), matYellowLine);
        hBar2.position.set(w * 0.12, 4.4 + hTower + stepH + 0.26, 0); grp.add(hBar2);
        const hMid = new THREE.Mesh(new THREE.BoxGeometry(w * 0.26, 0.08, 0.55), matYellowLine);
        hMid.position.set(0, 4.4 + hTower + stepH + 0.26, 0); grp.add(hMid);
      } else if (hasSpire) {
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.32, 8.8, 6), matDarkMetal);
        ant.position.y = 4.4 + hTower + stepH + 4.4; grp.add(ant);
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 8), new THREE.MeshBasicMaterial({ color: '#ef4444' }));
        beacon.position.y = 4.4 + hTower + stepH + 8.8; grp.add(beacon);
      }
      if (roofSign) {
        const bSign = makeSignMesh(roofSign.text, roofSign.bg, roofSign.border, w * 0.88, 2.8);
        bSign.position.set(0, 4.4 + hTower + 1.8, d * 0.36 + 0.25); grp.add(bSign);
      }
      scene.add(grp);
    }

    // Realistic Multi-Story Brick & Stone Storefront Building with ENTERABLE Ground-Floor Shop, Stocked Shelves & Awning!
    function buildApartmentShop(x, z, w, d, hBlock, awningCol, rotY, baseY, hasPatio = false) {
      const grp = new THREE.Group(); grp.position.set(x, baseY, z); grp.rotation.y = rotY;
      const groundH = 4.1;
      // Enterable ground-floor shop interior with open doorway, counter & shelves!
      buildEnterableGroundShell(grp, x, z, baseY, w, d, groundH, matBrick, rotY, Math.min(3.4, w * 0.36), 3.35, 'shop', baseY + hBlock + 2.0);
      // Upper apartment floors stacked cleanly above the enterable shop ceiling!
      const upperH = Math.max(2.0, hBlock - groundH);
      const upperBody = new THREE.Mesh(new THREE.BoxGeometry(w, upperH, d), matBrick);
      upperBody.position.y = groundH + upperH / 2; upperBody.castShadow = true; upperBody.receiveShadow = true; grp.add(upperBody);
      // Decorative stone roof cornice & rooftop parapet + AC unit + classic wooden rooftop water tower on taller blocks!
      const ledge = new THREE.Mesh(new THREE.BoxGeometry(w + 0.75, 0.7, d + 0.75), matStone);
      ledge.position.y = hBlock + 0.3; ledge.castShadow = true; grp.add(ledge);
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.65, d + 0.3), matDarkMetal);
      parapet.position.y = hBlock + 0.9; grp.add(parapet);
      const acBox = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.1, 1.8), matStone);
      acBox.position.set(w * 0.22, hBlock + 1.1, -d * 0.16); grp.add(acBox);
      if (hBlock >= 13.5) {
        const wtLegs = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.35, 1.8, 6), matDarkMetal);
        wtLegs.position.set(-w * 0.24, hBlock + 1.5, -d * 0.15); grp.add(wtLegs);
        const wtTank = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 2.3, 10), matPlanks);
        wtTank.position.set(-w * 0.24, hBlock + 3.4, -d * 0.15); grp.add(wtTank);
        const wtCap = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.1, 10), matRoofSlate);
        wtCap.position.set(-w * 0.24, hBlock + 5.05, -d * 0.15); grp.add(wtCap);
      }
      // Side storefront display windows flanking the open entrance!
      const shopWinL = new THREE.Mesh(new THREE.BoxGeometry(w * 0.24, 2.25, 0.18), matWindow);
      shopWinL.position.set(-w * 0.34, 2.1, d / 2 + 0.08); grp.add(shopWinL);
      const shopWinR = new THREE.Mesh(new THREE.BoxGeometry(w * 0.24, 2.25, 0.18), matWindow);
      shopWinR.position.set(w * 0.34, 2.1, d / 2 + 0.08); grp.add(shopWinR);
      // Striped shop awning with front valance skirt
      const awnMat = new THREE.MeshStandardMaterial({ color: awningCol, roughness: 0.65 });
      const awning = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, 0.28, 2.1), awnMat);
      awning.position.set(0, 3.82, d / 2 + 0.95); awning.rotation.x = 0.26; awning.castShadow = true; grp.add(awning);
      const valance = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, 0.42, 0.14), matWhiteStripe);
      valance.position.set(0, 3.46, d / 2 + 1.94); grp.add(valance);
      // Sidewalk Café Umbrella Tables out front for restaurants & cafés!
      if (hasPatio) {
        [-w * 0.36, w * 0.36].forEach(px => {
          const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.12, 10), matMarble);
          tbl.position.set(px, 1.05, d / 2 + 2.8); grp.add(tbl);
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 1.05, 6), matDarkMetal);
          leg.position.set(px, 0.52, d / 2 + 2.8); grp.add(leg);
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.7, 6), matDarkMetal);
          pole.position.set(px, 1.5, d / 2 + 2.8); grp.add(pole);
          const umb = new THREE.Mesh(new THREE.ConeGeometry(1.45, 0.72, 8), awnMat);
          umb.position.set(px, 2.9, d / 2 + 2.8); umb.castShadow = true; grp.add(umb);
        });
      }
      // Framed upper apartment windows with stone sills
      const floors = Math.max(2, Math.floor((hBlock - 4.4) / 2.85));
      const winGeo = new THREE.BoxGeometry(1.45, 1.55, 0.18);
      const sillGeo = new THREE.BoxGeometry(1.75, 0.22, 0.32);
      for (let fl = 0; fl < floors; fl++) {
        const wy = 5.6 + fl * 2.8;
        if (wy > hBlock - 1.1) break;
        [-w * 0.30, 0, w * 0.30].forEach(wx => {
          const fw = new THREE.Mesh(winGeo, matWindow); fw.position.set(wx, wy, d / 2 + 0.06); grp.add(fw);
          const fs = new THREE.Mesh(sillGeo, matStone); fs.position.set(wx, wy - 0.82, d / 2 + 0.12); grp.add(fs);
          const bw = new THREE.Mesh(winGeo, matWindow); bw.position.set(wx, wy, -d / 2 - 0.06); grp.add(bw);
        });
      }
      scene.add(grp);
    }

    function buildTrafficLight(x, z, baseY, rotY = 0) {
      const grp = new THREE.Group(); grp.position.set(x, baseY, z); grp.rotation.y = rotY;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, 6.6, 8), matDarkMetal);
      pole.position.y = 3.3; grp.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.18, 0.18), matDarkMetal);
      arm.position.set(2.0, 6.4, 0); grp.add(arm);
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.75, 0.58), matDarkMetal);
      box.position.set(3.2, 5.7, 0); grp.add(box);
      const cols = ['#ef4444', '#facc15', '#22c55e'];
      cols.forEach((hex, idx) => {
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.19, 6, 6), new THREE.MeshBasicMaterial({ color: hex }));
        bulb.position.set(3.2, 6.18 - idx * 0.48, 0.30); grp.add(bulb);
      });
      scene.add(grp);
      addCollider(x, z, 0.42);
    }

    function buildStreetLamp(x, z, baseY = null, doubleArm = false) {
      const grp = new THREE.Group(); grp.position.set(x, baseY !== null ? baseY : getHeight(x, z), z);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.7, 8), matDarkMetal);
      base.position.y = 0.35; grp.add(base);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 5.8, 8), matDarkMetal);
      pole.position.y = 3.0; pole.castShadow = true; grp.add(pole);
      const dirs = doubleArm ? [-1, 1] : [1];
      dirs.forEach(dir => {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.12, 0.12), matDarkMetal);
        arm.position.set(dir * 0.6, 5.7, 0); grp.add(arm);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), matLampBulb);
        bulb.position.set(dir * 1.18, 5.5, 0); grp.add(bulb);
      });
      scene.add(grp); addCollider(x, z, 0.42);
    }

    // Real City Street Furniture: Park Benches, Bus Stop Shelters, Fire Hydrants, Mailboxes & Sidewalk Planter Trees!
    function buildParkBench(x, z, rotY, baseY) {
      const grp = new THREE.Group(); grp.position.set(x, baseY, z); grp.rotation.y = rotY;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 0.78), matPlanks);
      seat.position.set(0, 0.58, 0); grp.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.62, 0.14), matPlanks);
      back.position.set(0, 1.0, -0.34); back.rotation.x = -0.15; grp.add(back);
      [-1.1, 1.1].forEach(lx => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.58, 0.72), matDarkMetal);
        leg.position.set(lx, 0.29, 0); grp.add(leg);
      });
      scene.add(grp);
    }

    function buildBusStop(x, z, rotY, baseY) {
      const grp = new THREE.Group(); grp.position.set(x, baseY, z); grp.rotation.y = rotY;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.22, 2.2), matDarkMetal);
      roof.position.set(0, 3.2, 0); roof.castShadow = true; grp.add(roof);
      const glassMat = new THREE.MeshStandardMaterial({ color: '#bae6fd', transparent: true, opacity: 0.42, roughness: 0.12, metalness: 0.2 });
      const backGlass = new THREE.Mesh(new THREE.BoxGeometry(4.8, 2.7, 0.12), glassMat);
      backGlass.position.set(0, 1.75, -0.95); grp.add(backGlass);
      [[-2.4, -0.95], [2.4, -0.95], [-2.4, 0.95], [2.4, 0.95]].forEach(([px, pz]) => {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.2, 6), matDarkMetal);
        p.position.set(px, 1.6, pz); grp.add(p);
      });
      const bench = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.16, 0.65), matPlanks);
      bench.position.set(0, 0.6, -0.45); grp.add(bench);
      const signPole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.4, 6), matDarkMetal);
      signPole.position.set(3.0, 1.7, 0.6); grp.add(signPole);
      const signBoard = makeSignMesh('🚌 BUS', '#0284c7', '#facc15', 1.4, 0.85);
      signBoard.position.set(3.0, 3.1, 0.6); grp.add(signBoard);
      scene.add(grp);
    }

    function buildStreetProp(x, z, kind, baseY) {
      if (kind === 'hydrant') {
        const hMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.4 });
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.95, 8), hMat);
        b.position.set(x, baseY + 0.48, z); scene.add(b);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), hMat);
        cap.position.set(x, baseY + 0.98, z); scene.add(cap);
      } else if (kind === 'mailbox') {
        const mMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.45 });
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.25, 0.68), mMat);
        b.position.set(x, baseY + 0.65, z); scene.add(b);
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.75, 8), mMat);
        top.rotation.z = Math.PI / 2; top.position.set(x, baseY + 1.28, z); scene.add(top);
      } else if (kind === 'planter') {
        const box = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.7, 2.8), matBrick);
        box.position.set(x, baseY + 0.35, z); scene.add(box);
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 3.8, 7), matBark);
        tr.position.set(x, baseY + 2.3, z); tr.castShadow = true; scene.add(tr);
        const cr = new THREE.Mesh(new THREE.IcosahedronGeometry(2.1, 1), new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.85 }));
        cr.position.set(x, baseY + 4.9, z); cr.castShadow = true; scene.add(cr);
        addCollider(x, z, 1.25);
      }
    }

    // Multi-Type 3D City Vehicles: Sedan, Yellow Taxi, City Bus, Police Cruiser & Hunter Ranger SUV!
    function createVehicleMesh(colorHex, kind = 'sedan') {
      const car = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.32, metalness: 0.45 });
      const wheelGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.34, 10);
      wheelGeo.rotateZ(Math.PI / 2);
      const hlMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
      const tlMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });

      if (kind === 'bus') {
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.7, 2.55, 8.4), bodyMat);
        body.position.y = 1.65; body.castShadow = true; car.add(body);
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.76, 0.45, 8.44), matWhiteStripe);
        stripe.position.y = 1.15; car.add(stripe);
        const winStrip = new THREE.Mesh(new THREE.BoxGeometry(2.76, 0.95, 7.6), matWindow);
        winStrip.position.y = 2.15; car.add(winStrip);
        [[-1.38, 0.45, 2.7], [1.38, 0.45, 2.7], [-1.38, 0.45, -2.7], [1.38, 0.45, -2.7]].forEach(([wx, wy, wz]) => {
          const w = new THREE.Mesh(wheelGeo, matDarkMetal); w.position.set(wx, wy, wz); car.add(w);
        });
        [-0.9, 0.9].forEach(lx => {
          const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.12), hlMat); hl.position.set(lx, 0.95, 4.22); car.add(hl);
          const tl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.12), tlMat); tl.position.set(lx, 0.95, -4.22); car.add(tl);
        });
      } else {
        const isSuv = kind === 'suv';
        const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.25, isSuv ? 1.05 : 0.9, isSuv ? 4.8 : 4.4), bodyMat);
        chassis.position.y = isSuv ? 0.82 : 0.72; chassis.castShadow = true; car.add(chassis);
        const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.96, isSuv ? 0.98 : 0.84, isSuv ? 3.2 : 2.3), bodyMat);
        cabin.position.set(0, isSuv ? 1.75 : 1.5, isSuv ? -0.35 : -0.15); cabin.castShadow = true; car.add(cabin);
        const wind = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.65, isSuv ? 2.75 : 1.95), matWindow);
        wind.position.set(0, isSuv ? 1.78 : 1.52, isSuv ? -0.35 : -0.15); car.add(wind);
        if (kind === 'taxi') {
          const tSign = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.28, 0.35), new THREE.MeshBasicMaterial({ color: '#fef08a' }));
          tSign.position.set(0, 2.08, -0.1); car.add(tSign);
        } else if (kind === 'police') {
          const lBarR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.22, 0.3), new THREE.MeshBasicMaterial({ color: '#ef4444' }));
          lBarR.position.set(-0.35, 2.06, -0.1); car.add(lBarR);
          const lBarB = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.22, 0.3), new THREE.MeshBasicMaterial({ color: '#3b82f6' }));
          lBarB.position.set(0.35, 2.06, -0.1); car.add(lBarB);
        }
        [[-1.14, 0.44, 1.38], [1.14, 0.44, 1.38], [-1.14, 0.44, -1.38], [1.14, 0.44, -1.38]].forEach(([wx, wy, wz]) => {
          const w = new THREE.Mesh(wheelGeo, matDarkMetal); w.position.set(wx, wy, wz); car.add(w);
        });
        const zEnd = isSuv ? 2.42 : 2.22;
        [-0.72, 0.72].forEach(lx => {
          const hl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.1), hlMat); hl.position.set(lx, 0.80, zEnd); car.add(hl);
          const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.1), tlMat); tl.position.set(lx, 0.80, -zEnd); car.add(tl);
        });
      }
      return car;
    }

    function buildCityCar(colorHex, baseY, loopWaypoints, startT, speed, kind = 'sedan') {
      const car = createVehicleMesh(colorHex, kind);
      car.position.y = baseY + 0.24;
      scene.add(car);
      cityCars.push({ mesh: car, pts: loopWaypoints, seg: startT, speed, baseY: baseY + 0.24 });
    }

    function placeParkedCar(x, z, rotY, colorHex, baseY, kind = 'sedan') {
      const car = createVehicleMesh(colorHex, kind);
      car.position.set(x, baseY + 0.22, z);
      car.rotation.y = rotY;
      scene.add(car);
      addCollider(x, z, kind === 'bus' ? 3.2 : 2.0);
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
      ctx.font = '900 50px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, 256, 74);
      const tx = new THREE.CanvasTexture(cv);
      return new THREE.Mesh(
        new THREE.BoxGeometry(w, h, 0.35),
        new THREE.MeshBasicMaterial({ map: tx })
      );
    }

    // Walkable Storefront Shop with Glowing Neon Sign, Sidewalk Patio & Collectible Snack Crate Out Front!
    function buildNamedShop(x, z, w, d, hBlock, awningCol, signLabel, rotY, baseY, hasPatio = false) {
      buildApartmentShop(x, z, w, d, hBlock, awningCol, rotY, baseY, hasPatio);
      const sign = makeSignMesh(signLabel, '#0f172a', awningCol, w * 0.92, 2.2);
      const fx = Math.sin(rotY), fz = Math.cos(rotY);
      sign.position.set(x + fx * (d / 2 + 0.55), baseY + 4.45, z + fz * (d / 2 + 0.55));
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

    // Real Tempered-Glass Zoo Exhibit Wall (Stone Base + Clear Viewing Glass + Steel Mullions!)
    const matZooGlass = new THREE.MeshStandardMaterial({
      color: '#d8f3ff', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.32
    });
    function buildZooGlassWall(x1, z1, x2, z2, baseY) {
      const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
      if (len < 1) return;
      const midX = (x1 + x2) / 2, midZ = (z1 + z2) / 2;
      const ang = Math.atan2(dx, dz);
      const stoneWall = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.95, len), matStone);
      stoneWall.position.set(midX, baseY + 0.48, midZ); stoneWall.rotation.y = ang; stoneWall.castShadow = true; scene.add(stoneWall);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.05, len), matZooGlass);
      glass.position.set(midX, baseY + 1.98, midZ); glass.rotation.y = ang; scene.add(glass);
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, len), matDarkMetal);
      topRail.position.set(midX, baseY + 3.04, midZ); topRail.rotation.y = ang; scene.add(topRail);
      const posts = Math.max(2, Math.floor(len / 7.5));
      for (let i = 0; i <= posts; i++) {
        const f = i / posts;
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.12, 0.32), matDarkMetal);
        post.position.set(x1 + dx * f, baseY + 1.56, z1 + dz * f); scene.add(post);
      }
    }

    // Low Jumpable Rail Fence Helper for Parks & Pet Store Picket Fencing!
    function buildFenceSegment(x1, z1, x2, z2, baseY, col = '#f8fafc', isMetal = false) {
      const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
      if (len < 1) return;
      const midX = (x1 + x2) / 2, midZ = (z1 + z2) / 2;
      const ang = Math.atan2(dx, dz);
      const mat = isMetal ? matDarkMetal : new THREE.MeshStandardMaterial({ color: col, roughness: 0.72 });
      const rail1 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, len), mat);
      rail1.position.set(midX, baseY + 1.32, midZ); rail1.rotation.y = ang; scene.add(rail1);
      const rail2 = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.20, len), mat);
      rail2.position.set(midX, baseY + 0.65, midZ); rail2.rotation.y = ang; scene.add(rail2);
      const posts = Math.max(2, Math.floor(len / 4.2));
      for (let i = 0; i <= posts; i++) {
        const f = i / posts;
        const px = x1 + dx * f, pz = z1 + dz * f;
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.65, 0.24), mat);
        post.position.set(px, baseY + 0.82, pz); scene.add(post);
      }
    }

    CITIES.forEach(c => {
      const y = c.baseH;
      if (c.id === 'pawville') {
        // --- 10× REALISTIC PAWVILLE METROPOLIS (440m × 380m) ---
        // Raised concrete sidewalk plaza base
        const pad = new THREE.Mesh(new THREE.BoxGeometry(c.rx * 1.98, 0.24, c.rz * 1.98), matSidewalk);
        pad.position.set(c.x, y + 0.08, c.z); pad.receiveShadow = true; scene.add(pad);

        // STRICTLY DOWNTOWN 3×4 PAVED AVENUE GRID (dx <= +51 so ZERO roads or cars EVER cross the Zoo or Pet Store!)
        // North-South Avenues: ox = -130 (West Ave), -45 (Main St), +45 (Zoo & Pet Blvd)
        // East-West Avenues: oz = -110 (North Ave), -35 (Park Ave N), +35 (Park Ave S), +110 (South Ave) — ALL end cleanly at ox = +51!
        const aveXs = [-130, -45, 45];
        const aveZs = [-110, -35, 35, 110];
        const ewMin = -c.rx + 4, ewMax = 51.5;
        const ewLen = ewMax - ewMin, ewMid = (ewMin + ewMax) / 2;
        aveZs.forEach(oz => {
          const ave = new THREE.Mesh(new THREE.BoxGeometry(ewLen, 0.12, 13.0), matAsphalt);
          ave.position.set(c.x + ewMid, y + 0.20, c.z + oz); ave.receiveShadow = true; scene.add(ave);
          // Raised crisp concrete curbs cleanly broken at North-South avenue intersections!
          const curbSpans = [[ewMin, -138], [-122, -53], [-37, 37]];
          curbSpans.forEach(([x0, x1]) => {
            const len = x1 - x0, mid = (x0 + x1) / 2;
            [-6.8, 6.8].forEach(czOff => {
              const curb = new THREE.Mesh(new THREE.BoxGeometry(len, 0.16, 0.55), matStone);
              curb.position.set(c.x + mid, y + 0.23, c.z + oz + czOff); scene.add(curb);
            });
          });
          for (let lx = ewMin + 10; lx <= ewMax - 10; lx += 11) {
            if (aveXs.some(ax => Math.abs(lx - ax) < 8.5)) continue;
            const dash = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.03, 0.34), matYellowLine);
            dash.position.set(c.x + lx, y + 0.27, c.z + oz); scene.add(dash);
          }
        });
        aveXs.forEach(ox => {
          const ave = new THREE.Mesh(new THREE.BoxGeometry(13.0, 0.12, c.rz * 1.94), matAsphalt);
          ave.position.set(c.x + ox, y + 0.20, c.z); ave.receiveShadow = true; scene.add(ave);
          for (let lz = -c.rz + 14; lz <= c.rz - 14; lz += 11) {
            if (aveZs.some(az => Math.abs(lz - az) < 8.5)) continue;
            const dash = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, 5.2), matYellowLine);
            dash.position.set(c.x + ox, y + 0.27, c.z + lz); scene.add(dash);
          }
        });

        // Traffic Lights & 4-Way Zebra Crosswalks at ALL 12 Downtown Intersections!
        aveXs.forEach(ix => {
          aveZs.forEach(iz => {
            for (let k = -3; k <= 3; k++) {
              const cwN = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.03, 2.6), matWhiteStripe);
              cwN.position.set(c.x + ix + k * 1.5, y + 0.28, c.z + iz - 7.8); scene.add(cwN);
              const cwS = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.03, 2.6), matWhiteStripe);
              cwS.position.set(c.x + ix + k * 1.5, y + 0.28, c.z + iz + 7.8); scene.add(cwS);
              const cwW = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.03, 0.95), matWhiteStripe);
              cwW.position.set(c.x + ix - 7.8, y + 0.28, c.z + iz + k * 1.5); scene.add(cwW);
              if (ix < 40) {
                const cwE = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.03, 0.95), matWhiteStripe);
                cwE.position.set(c.x + ix + 7.8, y + 0.28, c.z + iz + k * 1.5); scene.add(cwE);
              }
            }
            buildTrafficLight(c.x + ix - 7.4, c.z + iz - 7.4, y + 0.18, 0);
            if (ix === -45 || ix === 45) buildTrafficLight(c.x + ix + 7.4, c.z + iz + 7.4, y + 0.18, Math.PI);
          });
        });

        // 1) GRAND CENTRAL PARK PLAZA + PAWVILLE CITY HALL CLOCK TOWER (Center Block: dx -38..+38, dz -27..+27)
        const parkLawn = new THREE.Mesh(new THREE.BoxGeometry(74, 0.14, 52), matParkGrass);
        parkLawn.position.set(c.x, y + 0.22, c.z); parkLawn.receiveShadow = true; scene.add(parkLawn);
        const walk1 = new THREE.Mesh(new THREE.BoxGeometry(74, 0.16, 5.4), matMarble);
        walk1.position.set(c.x, y + 0.23, c.z); scene.add(walk1);
        const walk2 = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.16, 52), matMarble);
        walk2.position.set(c.x, y + 0.23, c.z); scene.add(walk2);

        // Grand Multi-Tier Central Park Fountain
        const fg = new THREE.Group(); fg.position.set(c.x, y + 0.25, c.z + 6);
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
        // Cute Golden Hamster Monument ears on top of the Central Park Fountain!
        [-0.55, 0.55].forEach(ex => {
          const ear = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), matGold);
          ear.position.set(ex, 6.15, 0); fg.add(ear);
        });
        const sprayGrp = new THREE.Group();
        const sprayMat = new THREE.MeshBasicMaterial({ color: '#bae6fd', transparent: true, opacity: 0.72 });
        for (let spI = 0; spI < 8; spI++) {
          const sa = (spI / 8) * Math.PI * 2;
          const arc = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.16, 3.2, 6), sprayMat);
          arc.position.set(Math.cos(sa) * 2.1, 2.9, Math.sin(sa) * 2.1);
          arc.rotation.z = -Math.cos(sa) * 0.58;
          arc.rotation.x = Math.sin(sa) * 0.58;
          sprayGrp.add(arc);
        }
        fg.add(sprayGrp);
        cityAnim.fountainSpray = sprayGrp;
        scene.add(fg); addCollider(c.x, c.z + 6, 6.5);

        // Iconic ENTERABLE Pawville City Hall & Clock Tower overlooking Central Park!
        {
          const ch = new THREE.Group(); ch.position.set(c.x, y + 0.24, c.z - 15.5);
          buildEnterableGroundShell(ch, c.x, c.z - 15.5, y + 0.24, 21, 10.5, 4.8, matMarble, 0, 4.6, 3.8, 'lobby', y + 30);
          const hallUpper = new THREE.Mesh(new THREE.BoxGeometry(21, 5.8, 10.5), matMarble);
          hallUpper.position.y = 4.8 + 2.9; hallUpper.castShadow = true; hallUpper.receiveShadow = true; ch.add(hallUpper);
          for (let col = -3; col <= 3; col++) {
            if (col === 0) continue; // Keep center doorway wide open!
            const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 9.6, 10), matMarble);
            pil.position.set(col * 2.8, 5.0, 5.4); pil.castShadow = true; ch.add(pil);
          }
          const pediment = new THREE.Mesh(new THREE.ConeGeometry(14.5, 4.2, 4), matStone);
          pediment.rotation.y = Math.PI / 4; pediment.scale.set(1.1, 1, 0.55); pediment.position.y = 12.6; ch.add(pediment);
          const clockShaft = new THREE.Mesh(new THREE.BoxGeometry(5.6, 12.0, 5.6), matMarble);
          clockShaft.position.y = 18.0; clockShaft.castShadow = true; ch.add(clockShaft);
          const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 5.9, 16), new THREE.MeshBasicMaterial({ color: '#fef9c3' }));
          clockFace.rotation.x = Math.PI / 2; clockFace.position.y = 20.5; ch.add(clockFace);
          const clockRoof = new THREE.Mesh(new THREE.ConeGeometry(4.3, 6.2, 4), matGold);
          clockRoof.rotation.y = Math.PI / 4; clockRoof.position.y = 27.0; ch.add(clockRoof);
          const chSign = makeSignMesh('🏛️ PAWVILLE CITY HALL', '#1e293b', '#facc15', 14.5, 2.2);
          chSign.position.set(0, 11.1, 5.7); ch.add(chSign);
          scene.add(ch);
        }

        // 1b) NEXT-LEVEL ENTERABLE METROPOLIS CIVIC LANDMARKS: HOSPITAL, FIRE DEPT, POLICE HQ, GRAND CINEMA, MEGA MALL, SKYBRIDGE & ELEVATED SKYTRAIN!
        {
          // Twin-Skyscraper High Glass Pedestrian Skybridge spanning above Main Downtown Plaza!
          const skyBridge = new THREE.Mesh(
            new THREE.BoxGeometry(28, 3.4, 4.2),
            new THREE.MeshStandardMaterial({ color: '#bae6fd', emissive: '#0284c7', emissiveIntensity: 0.25, roughness: 0.15, metalness: 0.45 })
          );
          skyBridge.position.set(c.x, y + 26.5, c.z - 72); skyBridge.castShadow = true; scene.add(skyBridge);
          const sbRoof = new THREE.Mesh(new THREE.BoxGeometry(28.4, 0.5, 4.6), matDarkMetal);
          sbRoof.position.set(c.x, y + 28.4, c.z - 72); scene.add(sbRoof);

          // 🏥 ENTERABLE PAWVILLE GENERAL HOSPITAL (West Midtown Plaza: ox = -90, oz = -14) + Parked Ambulance!
          const hosp = new THREE.Group(); hosp.position.set(c.x - 90, y + 0.22, c.z - 14);
          buildEnterableGroundShell(hosp, c.x - 90, c.z - 14, y + 0.22, 22, 15, 4.8, matMarble, 0, 4.6, 3.8, 'hospital', y + 20);
          const hWall = new THREE.Mesh(new THREE.BoxGeometry(22, 13.7, 15), matMarble);
          hWall.position.y = 4.8 + 6.85; hWall.castShadow = true; hWall.receiveShadow = true; hosp.add(hWall);
          const hWin = new THREE.Mesh(new THREE.BoxGeometry(19, 10.5, 15.2), matWindow);
          hWin.position.y = 11.4; hosp.add(hWin);
          const crossMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
          const cV = new THREE.Mesh(new THREE.BoxGeometry(1.4, 4.6, 0.4), crossMat); cV.position.set(0, 14.5, 7.8); hosp.add(cV);
          const cH = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.4, 0.4), crossMat); cH.position.set(0, 14.5, 7.8); hosp.add(cH);
          const hSign = makeSignMesh('🏥 PAWVILLE HOSPITAL', '#ffffff', '#ef4444', 18, 2.4);
          hSign.position.set(0, 6.2, 7.8); hosp.add(hSign);
          scene.add(hosp);
          placeParkedCar(c.x - 96, c.z - 0.5, Math.PI / 2, '#f8fafc', y, 'suv');

          // 🚒 ENTERABLE PAWVILLE FIRE STATION (South-West Civic Block: ox = -152, oz = 14) + Parked Red Fire Truck!
          const matFireRed = new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.72 });
          const fire = new THREE.Group(); fire.position.set(c.x - 152, y + 0.22, c.z + 14);
          buildEnterableGroundShell(fire, c.x - 152, c.z + 14, y + 0.22, 18, 13, 5.0, matFireRed, 0, 5.2, 4.2, 'fire', y + 13);
          const fBody = new THREE.Mesh(new THREE.BoxGeometry(18, 6.5, 13), matFireRed);
          fBody.position.y = 5.0 + 3.25; fBody.castShadow = true; fire.add(fBody);
          const fSign = makeSignMesh('🚒 PAWVILLE FIRE DEPT', '#7f1d1d', '#facc15', 16, 2.3);
          fSign.position.set(0, 8.8, 6.7); fire.add(fSign);
          scene.add(fire);
          placeParkedCar(c.x - 144, c.z + 27.5, Math.PI / 2, '#dc2626', y, 'bus');

          // 🚔 ENTERABLE PAWVILLE POLICE HQ (North-West Civic Block: ox = -152, oz = -14) + Parked Police Cruiser!
          const matPolBlue = new THREE.MeshStandardMaterial({ color: '#1e3a8a', roughness: 0.65 });
          const pol = new THREE.Group(); pol.position.set(c.x - 152, y + 0.22, c.z - 14);
          buildEnterableGroundShell(pol, c.x - 152, c.z - 14, y + 0.22, 18, 13, 4.8, matPolBlue, 0, 4.4, 3.8, 'lobby', y + 16);
          const pBody = new THREE.Mesh(new THREE.BoxGeometry(18, 9.7, 13), matPolBlue);
          pBody.position.y = 4.8 + 4.85; pBody.castShadow = true; pol.add(pBody);
          const pTrim = new THREE.Mesh(new THREE.BoxGeometry(18.6, 1.2, 13.6), matMarble);
          pTrim.position.y = 14.8; pol.add(pTrim);
          const pSign = makeSignMesh('🚔 POLICE HQ', '#0f172a', '#38bdf8', 14.5, 2.4);
          pSign.position.set(0, 10.2, 6.7); pol.add(pSign);
          scene.add(pol);
          placeParkedCar(c.x - 158, c.z - 1.5, Math.PI / 2, '#1e293b', y, 'police');

          // 🎬 ENTERABLE PAW CINEMA & 🛍️ ENTERABLE PAWVILLE MEGA MALL (South Boulevard: facing North via rotY = Math.PI!)
          const matCinePurp = new THREE.MeshStandardMaterial({ color: '#4c1d95', roughness: 0.62 });
          const cine = new THREE.Group(); cine.position.set(c.x - 88, y + 0.22, c.z + 146); cine.rotation.y = Math.PI;
          buildEnterableGroundShell(cine, c.x - 88, c.z + 146, y + 0.22, 21, 15, 5.2, matCinePurp, Math.PI, 5.2, 4.0, 'cinema', y + 15);
          const cBody = new THREE.Mesh(new THREE.BoxGeometry(21, 8.8, 15), matCinePurp);
          cBody.position.y = 5.2 + 4.4; cBody.castShadow = true; cine.add(cBody);
          const marq = makeSignMesh('🎬 PAW CINEMA · NOW PLAYING', '#1e1b4b', '#facc15', 20, 3.0);
          marq.position.set(0, 8.8, 7.8); cine.add(marq);
          const redCarp = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.14, 6.5), new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.85 }));
          redCarp.position.set(0, 0.12, 10.0); cine.add(redCarp);
          scene.add(cine);

          const mall = new THREE.Group(); mall.position.set(c.x, y + 0.22, c.z + 146); mall.rotation.y = Math.PI;
          buildEnterableGroundShell(mall, c.x, c.z + 146, y + 0.22, 40, 17, 5.4, matMarble, Math.PI, 7.2, 4.4, 'mall', y + 24);
          const mBody = new THREE.Mesh(new THREE.BoxGeometry(40, 8.1, 17), matMarble);
          mBody.position.y = 5.4 + 4.05; mBody.castShadow = true; mall.add(mBody);
          const mDome = new THREE.Mesh(
            new THREE.SphereGeometry(11.5, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
            new THREE.MeshStandardMaterial({ color: '#7dd3fc', roughness: 0.15, metalness: 0.45, transparent: true, opacity: 0.82 })
          );
          mDome.position.y = 13.5; mall.add(mDome);
          const mSign = makeSignMesh('🛍️ PAWVILLE MEGA MALL', '#0284c7', '#facc15', 28, 3.2);
          mSign.position.set(0, 9.6, 8.8); mall.add(mSign);
          scene.add(mall);

          // 🚝 ELEVATED METRO SKYTRAIN LINE + LIVE MOVING 4-CAR 3D EXPRESS TRAIN (Overhead at dz = -110, Y = 11.2m!)
          const railY = y + 10.8;
          const railLen = 270;
          const railCenterX = c.x - 82;
          const railZ = c.z - 110;
          const railDeck = new THREE.Mesh(new THREE.BoxGeometry(railLen, 1.35, 4.4), matStone);
          railDeck.position.set(railCenterX, railY, railZ); railDeck.castShadow = true; scene.add(railDeck);
          [-1.8, 1.8].forEach(rz => {
            const rail = new THREE.Mesh(new THREE.BoxGeometry(railLen, 0.45, 0.35), matDarkMetal);
            rail.position.set(railCenterX, railY + 0.85, railZ + rz); scene.add(rail);
          });
          // Concrete elevated support pillars placed cleanly between intersections
          [-195, -162, -98, -72, -16, 16, 52].forEach(ox => {
            const pier = new THREE.Mesh(new THREE.BoxGeometry(2.0, 10.6, 2.0), matStone);
            pier.position.set(c.x + ox, y + 5.4, railZ); pier.castShadow = true; scene.add(pier);
            addBoxCollider(c.x + ox, railZ, 1.15, 1.15, railY);
          });
          // Sleek 4-Car Silver & Cyan Moving 3D Skytrain!
          const trainGrp = new THREE.Group();
          const tBodyMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.25, metalness: 0.55 });
          const tStripeMat = new THREE.MeshBasicMaterial({ color: '#0ea5e9' });
          for (let carI = 0; carI < 4; carI++) {
            const cxOff = (carI - 1.5) * 11.4;
            const coach = new THREE.Mesh(new THREE.BoxGeometry(10.4, 2.9, 3.1), tBodyMat);
            coach.position.set(cxOff, 1.9, 0); coach.castShadow = true; trainGrp.add(coach);
            const stripe = new THREE.Mesh(new THREE.BoxGeometry(10.46, 0.45, 3.16), tStripeMat);
            stripe.position.set(cxOff, 1.2, 0); trainGrp.add(stripe);
            const win = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.05, 3.18), matWindow);
            win.position.set(cxOff, 2.35, 0); trainGrp.add(win);
          }
          trainGrp.position.set(railCenterX, railY + 0.65, railZ);
          scene.add(trainGrp);
          skyTrains.push({ mesh: trainGrp, minX: railCenterX - 102, maxX: railCenterX + 102, y: railY + 0.65, z: railZ, speed: 24, dir: 1 });
        }

        // Central Park Shade Trees, Benches & Flowerbeds
        [[-25, -16], [25, -16], [-25, 16], [25, 16], [-29, 0], [29, 0]].forEach(([bx, bz]) => {
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.58, 6.5, 7), matBark);
          trunk.position.set(c.x + bx, y + 3.4, c.z + bz); trunk.castShadow = true; scene.add(trunk);
          const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(3.8, 1), new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.85 }));
          crown.position.set(c.x + bx, y + 7.8, c.z + bz); crown.castShadow = true; scene.add(crown);
          addCollider(c.x + bx, c.z + bz, 0.9);
        });
        [[-12, 14, 0], [12, 14, 0], [-14, 6, Math.PI / 2], [14, 6, -Math.PI / 2], [-18, -6, Math.PI], [18, -6, Math.PI]]
          .forEach(([bx, bz, rot]) => buildParkBench(c.x + bx, c.z + bz, rot, y + 0.24));

        // 2) 19 TOWERING DOWNTOWN SKYSCRAPERS (26m–56m TALL!) ON DEDICATED NON-OVERLAPPING BLOCKS WITH MULLIONS, BILLBOARDS & HELIPAD!
        const towers = [
          [-22, -72, 17, 15, 48, 0, true, { text: '🏙️ PAW CORP', bg: '#0f172a', border: '#38bdf8' }, false],
          [ 22, -72, 17, 15, 54, 1, false, { text: '📺 SKY NEWS', bg: '#1e1b4b', border: '#facc15' }, true],
          [-22, -148, 16, 15, 40, 2, true, null, false],
          [ 22, -148, 17, 15, 45, 3, true, { text: '🦁 ZOO LIVE!', bg: '#14532d', border: '#4ade80' }, false],
          [-88, -72, 17, 15, 38, 1, true, null, false],
          [-88, -148, 17, 15, 34, 0, true, null, false],
          [-172, -72, 16, 15, 36, 3, true, { text: '⚡ MEGA BANK', bg: '#0f172a', border: '#eab308' }, false],
          [-172, -148, 16, 14, 30, 2, false, null, false],
          [-172,  0,  17, 16, 44, 0, true, null, false],
          [-172, 72,  16, 15, 33, 1, true, null, false],
          [-172, 148, 16, 14, 28, 3, false, null, false],
          [-188, -35, 14, 14, 27, 3, false, null, false],
          [-188,  35, 14, 14, 29, 0, true, null, false],
          [-64, -148, 14, 14, 32, 1, false, null, false],
          [  0, -150, 16, 15, 50, 0, true, null, false],
          [-112, -148, 14, 14, 31, 2, false, null, false],
          [-114,  148, 14, 14, 30, 3, false, null, false],
          [-62,   148, 14, 14, 33, 0, true, null, false],
          [-150, -148, 15, 14, 36, 0, true, null, false]
        ];
        towers.forEach(([ox, oz, w, d, ht, mi, sp, rSign, heli]) =>
          buildSkyscraper(c.x + ox, c.z + oz, w, d, ht, mi, y + 0.18, sp, rSign, heli)
        );

        // 3) BUSTLING DOWNTOWN SHOPPING DISTRICT — 16 REAL STOREFRONT SHOPS + PATIO TABLES + COLLECTIBLE TREATS!
        const namedShops = [
          [-88,   16, 14, 11, 13.5, '#ef4444', '🍕 PAW PIZZA',    0,       true],
          [-68,   16, 14, 11, 12.5, '#f59e0b', '🍔 BURGER BARN',  0,       true],
          [-108,  16, 14, 11, 13.0, '#ec4899', '🧁 SWEET BAKERY', 0,       true],
          [-88,   72, 14, 11, 13.5, '#06b6d4', '🍦 ICE CREAM',    Math.PI, true],
          [-68,   72, 14, 11, 12.5, '#a855f7', '🧸 TOY WORLD',    Math.PI, false],
          [-108,  72, 14, 11, 14.0, '#3b82f6', '🎮 ARCADE MART',  Math.PI, false],
          [-20,   72, 14, 11, 13.0, '#10b981', '☕ BEAN CAFE',    Math.PI, true],
          [  0,   72, 14, 11, 13.5, '#f97316', '🥩 MEAT MARKET',  Math.PI, false],
          [ 20,   72, 14, 11, 12.5, '#0ea5e9', '🐟 FISH MARKET',  Math.PI, false],
          [  0,  -72, 14, 11, 14.0, '#22c55e', '👟 GEAR SHOP',    0,       false],
          [-68,  -72, 14, 11, 13.0, '#eab308', '🏦 PAW BANK',     0,       false],
          [-108, -72, 14, 11, 12.5, '#8b5cf6', '🎸 MUSIC BOX',    0,       false],
          [-152,  72, 14, 11, 12.5, '#14b8a6', '🏥 VET CLINIC',   Math.PI, false],
          [-152, -72, 14, 11, 13.0, '#f43f5e', '📚 BOOK DEN',     0,       false],
          [-20,   92, 14, 11, 12.5, '#facc15', '🌮 TACO FIESTA',  0,       true],
          [ 20,   92, 14, 11, 13.0, '#ec4899', '🍩 DONUT DEN',    0,       true]
        ];
        namedShops.forEach(([ox, oz, w, d, hb, col, label, rot, patio]) =>
          buildNamedShop(c.x + ox, c.z + oz, w, d, hb, col, label, rot, y + 0.18, patio)
        );

        // Real City Street Furniture: Bus Stops, Streetlamps, Fire Hydrants, Mailboxes, Benches & Planter Trees!
        [[-88, 28, 0], [0, 42, Math.PI], [-45 + 9.5, -6, Math.PI / 2], [45 + 9.5, -82, -Math.PI / 2], [45 + 9.5, 105, -Math.PI / 2]]
          .forEach(([bx, bz, rot]) => buildBusStop(c.x + bx, c.z + bz, rot, y + 0.22));

        [[-130, -72], [-130, 0], [-130, 72], [-45, -72], [-45, 0], [-45, 72], [-45, 145],
         [45, -145], [45, -72], [45, 0], [45, 72], [45, 145], [-88, -35], [0, -35], [-88, 35], [0, 35]]
          .forEach(([lx, lz], i) => buildStreetLamp(c.x + lx - 7.8, c.z + lz, y + 0.20, i % 2 === 0));

        [[-54, 27, 'hydrant'], [-36, 43, 'mailbox'], [36, -27, 'hydrant'], [-120, 43, 'hydrant'],
         [36, 43, 'mailbox'], [-54, -43, 'mailbox'], [-96, 43, 'planter'], [-78, 43, 'planter'],
         [-16, 43, 'planter'], [16, 43, 'planter'], [-16, -43, 'planter'], [16, -43, 'planter'],
         [35, -80, 'planter'], [35, 80, 'planter'], [-55, -80, 'planter'], [-55, 80, 'planter']]
          .forEach(([px, pz, kind]) => buildStreetProp(c.x + px, c.z + pz, kind, y + 0.22));

        // Curbed Visitor Drop-Off & Parking Strip along Zoo & Pet Blvd (x = c.x + 54 = 214, OUTSIDE Zoo & Pet Store!)
        placeParkedCar(c.x + 55, ZOO_POS.z - 16, 0, '#0284c7', y, 'bus');
        placeParkedCar(c.x + 55, ZOO_POS.z + 14, 0, '#facc15', y, 'taxi');
        placeParkedCar(c.x + 55, ZOO_POS.z + 22, 0, '#ef4444', y, 'sedan');
        placeParkedCar(c.x + 55, PETSTORE_POS.z - 8, 0, '#22c55e', y, 'sedan');
        placeParkedCar(c.x + 55, PETSTORE_POS.z + 2, 0, '#a855f7', y, 'suv');

        // 4) 🦁 PAWVILLE GRAND ZOO (Northeast Campus: x 220..364, z -208..-82 — ZERO CARS EVER!)
        {
          const zx = ZOO_POS.x, zz = ZOO_POS.z;
          const zooW = 144, zooD = 126;
          // Lush Zoo Park Grounds + Paved Stone Promenade & Central Fountain Circle
          const zooGround = new THREE.Mesh(new THREE.BoxGeometry(zooW, 0.16, zooD), matParkGrass);
          zooGround.position.set(zx, y + 0.22, zz); zooGround.receiveShadow = true; scene.add(zooGround);
          const zooPathX = new THREE.Mesh(new THREE.BoxGeometry(zooW - 4, 0.18, 12.0), matStone);
          zooPathX.position.set(zx, y + 0.25, zz); zooPathX.receiveShadow = true; scene.add(zooPathX);
          const zooPathZ = new THREE.Mesh(new THREE.BoxGeometry(12.0, 0.18, zooD - 4), matStone);
          zooPathZ.position.set(zx, y + 0.25, zz); zooPathZ.receiveShadow = true; scene.add(zooPathZ);
          const plazaCircle = new THREE.Mesh(new THREE.CylinderGeometry(13.5, 13.8, 0.20, 20), matMarble);
          plazaCircle.position.set(zx, y + 0.26, zz); plazaCircle.receiveShadow = true; scene.add(plazaCircle);

          // Decorative Stone-and-Hedge Zoo Campus Perimeter Wall (with wide West Pedestrian Entrance!)
          const matHedge = new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.9 });
          function addZooPerimeter(x1, z1, x2, z2) {
            const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
            const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2, ang = Math.atan2(dx, dz);
            const wall = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, len), matStone);
            wall.position.set(mx, y + 1.3, mz); wall.rotation.y = ang; wall.castShadow = true; scene.add(wall);
            const hedge = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, len), matHedge);
            hedge.position.set(mx, y + 2.75, mz); hedge.rotation.y = ang; scene.add(hedge);
            if (Math.abs(dx) >= Math.abs(dz)) addBoxCollider(mx, mz, len * 0.5, 0.85, y + 4.0);
            else addBoxCollider(mx, mz, 0.85, len * 0.5, y + 4.0);
          }
          const xL = zx - zooW / 2, xR = zx + zooW / 2, zT = zz - zooD / 2, zB = zz + zooD / 2;
          addZooPerimeter(xL, zT, xR, zT);
          addZooPerimeter(xL, zB, xR, zB);
          addZooPerimeter(xR, zT, xR, zB);
          addZooPerimeter(xL, zT, xL, zz - 9.5);
          addZooPerimeter(xL, zz + 9.5, xL, zB);

          // Monumental Zoo Main Entrance Gate + Twin Ticket Booths + Zoo Map Kiosk + Overhead Pennants!
          const gateG = new THREE.Group(); gateG.position.set(xL + 1.5, y + 0.22, zz);
          [-8.2, 8.2].forEach(gz => {
            const pil = new THREE.Mesh(new THREE.BoxGeometry(2.8, 10.5, 2.8), matStone);
            pil.position.set(0, 5.25, gz); pil.castShadow = true; gateG.add(pil);
            const ped = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.8, 3.4), matMarble);
            ped.position.set(0, 10.8, gz); gateG.add(ped);
            const statue = new THREE.Mesh(new THREE.DodecahedronGeometry(1.55, 0), matGold);
            statue.position.set(0, 12.2, gz); gateG.add(statue);
            // Striped Zoo Ticket Booth flanking each gate pillar!
            const booth = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.8, 4.0), matPlanks);
            booth.position.set(3.2, 1.9, gz > 0 ? gz + 3.2 : gz - 3.2); booth.castShadow = true; gateG.add(booth);
            const bWin = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.6, 2.4), matWindow);
            bWin.position.set(1.05, 2.3, gz > 0 ? gz + 3.2 : gz - 3.2); gateG.add(bWin);
            const bRoof = new THREE.Mesh(new THREE.ConeGeometry(3.5, 2.0, 4), new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.7 }));
            bRoof.rotation.y = Math.PI / 4; bRoof.position.set(3.2, 4.7, gz > 0 ? gz + 3.2 : gz - 3.2); gateG.add(bRoof);
          });
          const archBeam = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 18.8), matPlanks);
          archBeam.position.set(0, 9.6, 0); gateG.add(archBeam);
          const archSign = makeSignMesh('🦁 PAWVILLE GRAND ZOO 🦒', '#14532d', '#facc15', 18.0, 3.4);
          archSign.position.set(-1.35, 9.8, 0); archSign.rotation.y = -Math.PI / 2; gateG.add(archSign);
          const archSignBack = makeSignMesh('🦁 PAWVILLE GRAND ZOO 🦒', '#14532d', '#facc15', 18.0, 3.4);
          archSignBack.position.set(1.35, 9.8, 0); archSignBack.rotation.y = Math.PI / 2; gateG.add(archSignBack);
          const tktSign = makeSignMesh('🎟️ TICKETS', '#b45309', '#fef08a', 4.4, 1.1);
          tktSign.position.set(1.1, 3.55, -11.4); tktSign.rotation.y = -Math.PI / 2; gateG.add(tktSign);
          scene.add(gateG);

          // Colorful Overhead Zoo Pennant Bunting Strings along the main promenade!
          const flagCols = ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#f97316', '#ec4899'];
          for (let s = 0; s < 5; s++) {
            const fx = xL + 16 + s * 16;
            const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 13.5, 4), matDarkMetal);
            wire.rotation.x = Math.PI / 2; wire.position.set(fx, y + 6.6, zz); scene.add(wire);
            for (let k = -5; k <= 5; k++) {
              const flag = new THREE.Mesh(
                new THREE.ConeGeometry(0.55, 1.05, 3),
                new THREE.MeshStandardMaterial({ color: flagCols[(s + k + 12) % flagCols.length], roughness: 0.6 })
              );
              flag.rotation.x = Math.PI; flag.position.set(fx, y + 6.1, zz + k * 1.15); scene.add(flag);
            }
          }

          // Central Zoo Fountain Plaza + Zoo Map Board + 🍿 Zoo Snacks Kiosk + Visitor Benches!
          {
            const zf = new THREE.Group(); zf.position.set(zx, y + 0.3, zz);
            const zb = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.8, 1.0, 14), matStone);
            zb.position.y = 0.5; zf.add(zb);
            const zw = new THREE.Mesh(new THREE.CylinderGeometry(3.7, 3.7, 0.16, 14), waterMat);
            zw.position.y = 0.96; zf.add(zw);
            const zp = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.4, 3.2, 10), matMarble);
            zp.position.y = 2.0; zf.add(zp);
            const zGlobe = new THREE.Mesh(new THREE.SphereGeometry(1.25, 12, 10), matGold);
            zGlobe.position.y = 4.2; zf.add(zGlobe);
            scene.add(zf); addCollider(zx, zz, 4.8);

            // Zoo Map Kiosk just inside main entrance
            const mapStand = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.6, 5.2), matPlanks);
            mapStand.position.set(xL + 14, y + 2.0, zz - 7.8); scene.add(mapStand);
            const mapBoard = makeSignMesh('🗺️ ZOO MAP · 4 HABITATS', '#0f172a', '#4ade80', 4.8, 2.2);
            mapBoard.position.set(xL + 14.3, y + 2.6, zz - 7.8); mapBoard.rotation.y = Math.PI / 2; scene.add(mapBoard);

            // 🍿 Zoo Snacks & Souvenir Concession Stand
            const snack = new THREE.Group(); snack.position.set(xL + 18, y + 0.25, zz + 8.5);
            const sb = new THREE.Mesh(new THREE.BoxGeometry(6.2, 3.4, 4.2), new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.7 }));
            sb.position.y = 1.7; sb.castShadow = true; snack.add(sb);
            const sRoof = new THREE.Mesh(new THREE.ConeGeometry(4.8, 2.2, 4), matGold);
            sRoof.rotation.y = Math.PI / 4; sRoof.position.y = 4.4; snack.add(sRoof);
            const sSign = makeSignMesh('🍿 ZOO SNACKS', '#7f1d1d', '#facc15', 5.8, 1.3);
            sSign.position.set(0, 3.4, -2.2); sSign.rotation.y = Math.PI; snack.add(sSign);
            scene.add(snack); addCollider(xL + 18, zz + 8.5, 3.4);

            [[-9, -9, Math.PI / 4], [9, -9, -Math.PI / 4], [-9, 9, Math.PI * 0.75], [9, 9, -Math.PI * 0.75]]
              .forEach(([bx, bz, rot]) => buildParkBench(zx + bx, zz + bz, rot, y + 0.26));
            [[-12, 0], [12, 0], [0, -12], [0, 12]].forEach(([lx, lz]) => buildStreetLamp(zx + lx, zz + lz, y + 0.24, true));
          }

          // 4 ULTRA-DETAILED TEMPERED-GLASS ZOO HABITAT EXHIBITS (NOT farm fences!)
          const habitats = [
            { ox: -36, oz: -34, w: 50, d: 42, floorCol: '#d9a959', label: '🦁 AFRICAN SAVANNA', kind: 'savanna', plaqueSide: 1 },
            { ox:  36, oz: -34, w: 50, d: 42, floorCol: '#1b6e35', label: '🐯 EMERALD RAINFOREST', kind: 'jungle', plaqueSide: 1 },
            { ox: -36, oz:  34, w: 50, d: 42, floorCol: '#dbeafe', label: '🐧 ARCTIC GLACIER', kind: 'polar', plaqueSide: -1 },
            { ox:  36, oz:  34, w: 50, d: 42, floorCol: '#4d7c0f', label: '🐼 BAMBOO & OUTBACK', kind: 'bamboo', plaqueSide: -1 }
          ];
          habitats.forEach(hb => {
            const hx = zx + hb.ox, hz = zz + hb.oz;
            const hw = hb.w / 2, hd = hb.d / 2;
            const hPad = new THREE.Mesh(
              new THREE.BoxGeometry(hb.w, 0.14, hb.d),
              new THREE.MeshStandardMaterial({ color: hb.floorCol, roughness: 0.92 })
            );
            hPad.position.set(hx, y + 0.26, hz); hPad.receiveShadow = true; scene.add(hPad);

            // Real Zoo Tempered-Glass Viewing Walls with Wide Entry Opening Facing Central Promenade!
            if (hb.plaqueSide > 0) {
              buildZooGlassWall(hx - hw, hz - hd, hx + hw, hz - hd, y + 0.24);
              buildZooGlassWall(hx - hw, hz + hd, hx - 5.5, hz + hd, y + 0.24);
              buildZooGlassWall(hx + 5.5, hz + hd, hx + hw, hz + hd, y + 0.24);
            } else {
              buildZooGlassWall(hx - hw, hz + hd, hx + hw, hz + hd, y + 0.24);
              buildZooGlassWall(hx - hw, hz - hd, hx - 5.5, hz - hd, y + 0.24);
              buildZooGlassWall(hx + 5.5, hz - hd, hx + hw, hz - hd, y + 0.24);
            }
            buildZooGlassWall(hx - hw, hz - hd, hx - hw, hz + hd, y + 0.24);
            buildZooGlassWall(hx + hw, hz - hd, hx + hw, hz + hd, y + 0.24);

            // Wooden Visitor Observation Deck + Habitat Educational Plaque facing Central Walkway!
            const deckZ = hz + hb.plaqueSide * (hd + 2.4);
            const deck = new THREE.Mesh(new THREE.BoxGeometry(16, 0.32, 3.8), matPlanks);
            deck.position.set(hx, y + 0.34, deckZ); deck.receiveShadow = true; scene.add(deck);
            const plaque = makeSignMesh(hb.label, '#0f172a', '#4ade80', 11.5, 2.2);
            plaque.position.set(hx, y + 3.8, hz + hb.plaqueSide * (hd + 0.4));
            if (hb.plaqueSide < 0) plaque.rotation.y = Math.PI;
            scene.add(plaque);

            // Exhibit-Authentic Multi-Prop Scenery!
            if (hb.kind === 'savanna') {
              // Stepped Pride Rock Sandstone Outcrop!
              const rockBase = new THREE.Mesh(new THREE.DodecahedronGeometry(6.8, 0), matSandstone);
              rockBase.scale.set(1.5, 0.85, 1.1); rockBase.position.set(hx - 12, y + 3.2, hz - 8); rockBase.castShadow = true; scene.add(rockBase);
              addCollider(hx - 12, hz - 8, 7.2, y + 8);
              const rockLedge = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.6, 4.6), matSandstone);
              rockLedge.position.set(hx - 8, y + 6.2, hz - 6); rockLedge.rotation.z = 0.14; rockLedge.castShadow = true; scene.add(rockLedge);
              // Flat-Top African Acacia Trees
              [[hx + 12, hz - 10], [hx - 14, hz + 9]].forEach(([ax, az]) => {
                const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.62, 7.5, 7), matBark);
                tr.position.set(ax, y + 3.9, az); tr.castShadow = true; scene.add(tr);
                const canopy = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 3.2, 1.6, 10), new THREE.MeshStandardMaterial({ color: '#4d7c0f', roughness: 0.88 }));
                canopy.position.set(ax, y + 8.0, az); canopy.castShadow = true; scene.add(canopy);
              });
              // Savanna Watering Hole + Sun-Bleached Log
              const pond = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.6, 0.28, 16), waterMat);
              pond.position.set(hx + 8, y + 0.36, hz + 7); scene.add(pond);
              const log = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.78, 7.5, 8), matBark);
              log.rotation.z = Math.PI / 2; log.rotation.y = 0.4; log.position.set(hx - 2, y + 0.85, hz + 9); scene.add(log);
            } else if (hb.kind === 'jungle') {
              // Stepped Rocky Waterfall cascading into a Turquoise Rainforest Pool!
              const cliff = new THREE.Mesh(new THREE.DodecahedronGeometry(6.2, 0), matStone);
              cliff.scale.set(1.3, 1.4, 1.0); cliff.position.set(hx + 12, y + 5.0, hz - 10); cliff.castShadow = true; scene.add(cliff);
              addCollider(hx + 12, hz - 10, 7.0, y + 12);
              const fallMat = new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.35, transparent: true, opacity: 0.82, roughness: 0.14 });
              const fall = new THREE.Mesh(new THREE.BoxGeometry(3.8, 8.8, 0.7), fallMat);
              fall.position.set(hx + 10.5, y + 4.4, hz - 4.8); scene.add(fall);
              const lagoon = new THREE.Mesh(new THREE.CylinderGeometry(7.8, 8.2, 0.32, 16), waterMat);
              lagoon.position.set(hx + 9, y + 0.38, hz + 3.5); scene.add(lagoon);
              // Multi-Tier Lush Rainforest Canopy Trees
              [[hx - 14, hz - 9, 1.15], [hx - 12, hz + 8, 0.95], [hx + 14, hz + 10, 1.0]].forEach(([tx, tz, sc]) => {
                const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.45 * sc, 0.7 * sc, 9.0 * sc, 7), matBark);
                tr.position.set(tx, y + 4.6 * sc, tz); tr.castShadow = true; scene.add(tr);
                const cr1 = new THREE.Mesh(new THREE.IcosahedronGeometry(4.6 * sc, 1), new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.84 }));
                cr1.position.set(tx, y + 9.4 * sc, tz); cr1.castShadow = true; scene.add(cr1);
                const cr2 = new THREE.Mesh(new THREE.IcosahedronGeometry(3.3 * sc, 1), new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.84 }));
                cr2.position.set(tx + 1.4, y + 11.2 * sc, tz - 1.0); scene.add(cr2);
              });
            } else if (hb.kind === 'polar') {
              // Dramatic Sculpted Arctic Glacier Cliff & Ice Arch + Sunken Penguin Swimming Pool!
              const glacier = new THREE.Mesh(new THREE.DodecahedronGeometry(6.5, 0), matIce);
              glacier.scale.set(1.4, 1.25, 1.1); glacier.position.set(hx - 12, y + 4.8, hz + 8); glacier.castShadow = true; scene.add(glacier);
              addCollider(hx - 12, hz + 8, 7.6, y + 12);
              const spire = new THREE.Mesh(new THREE.ConeGeometry(4.2, 11.5, 6), matIce);
              spire.position.set(hx - 16, y + 5.9, hz - 4); scene.add(spire);
              addCollider(hx - 16, hz - 4, 4.2, y + 12);
              const poolRim = new THREE.Mesh(new THREE.CylinderGeometry(9.6, 10.2, 0.55, 18), matRoofSnow);
              poolRim.position.set(hx + 7, y + 0.45, hz + 2); scene.add(poolRim);
              const icePool = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 8.6, 0.42, 18), waterMat);
              icePool.position.set(hx + 7, y + 0.58, hz + 2); scene.add(icePool);
              // Floating Ice Floes inside the Penguin Pool!
              [[hx + 5, hz], [hx + 10, hz + 4.5]].forEach(([fx, fz]) => {
                const floe = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.4, 0.45, 7), matRoofSnow);
                floe.position.set(fx, y + 0.72, fz); scene.add(floe);
              });
            } else {
              // Bamboo Grove + Red Japanese Zen Shelter Pagoda + Koi Pond with Arched Bridge!
              const bamMat = new THREE.MeshStandardMaterial({ color: '#4ade80', roughness: 0.65 });
              for (let b = 0; b < 18; b++) {
                const bx = hx - 18 + (b % 6) * 2.6 + (b % 2) * 0.8;
                const bz = hz - 12 + Math.floor(b / 6) * 3.8;
                const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 9.5 + (b % 3) * 2.0, 6), bamMat);
                stalk.position.set(bx, y + 4.8, bz); stalk.castShadow = true; scene.add(stalk);
              }
              // Red Wooden Pagoda Shelter
              const pag = new THREE.Group(); pag.position.set(hx + 12, y + 0.28, hz + 8);
              const redW = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.65 });
              [[-3.2, -3.2], [3.2, -3.2], [-3.2, 3.2], [3.2, 3.2]].forEach(([px, pz]) => {
                const p = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 5.2, 8), redW);
                p.position.set(px, 2.6, pz); pag.add(p);
              });
              const r1 = new THREE.Mesh(new THREE.ConeGeometry(6.8, 2.4, 4), matRoofSlate);
              r1.rotation.y = Math.PI / 4; r1.position.y = 6.2; pag.add(r1);
              const r2 = new THREE.Mesh(new THREE.ConeGeometry(4.4, 2.0, 4), matRoofRed);
              r2.rotation.y = Math.PI / 4; r2.position.y = 8.0; pag.add(r2);
              scene.add(pag);
              // Koi Pond + Outback Red Rock
              const koi = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.8, 0.28, 14), waterMat);
              koi.position.set(hx - 2, y + 0.38, hz + 7); scene.add(koi);
              const outRock = new THREE.Mesh(new THREE.DodecahedronGeometry(4.5, 0), new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.9 }));
              outRock.scale.set(1.4, 0.85, 1.1); outRock.position.set(hx + 11, y + 2.2, hz - 9); scene.add(outRock);
              addCollider(hx + 11, hz - 9, 5.2, y + 6);
            }
          });
        }

        // 5) 🐾 PAW PALACE PET STORE & AGILITY ADOPTION PARK (Southeast Campus — ZERO CARS EVER!)
        {
          const px = PETSTORE_POS.x, pz = PETSTORE_POS.z;
          // Brick Entrance Courtyard & Walkways (no asphalt cutting through!)
          const petPlaza = new THREE.Mesh(new THREE.BoxGeometry(106, 0.16, 102), matBrick);
          petPlaza.position.set(px, y + 0.22, pz + 4); petPlaza.receiveShadow = true; scene.add(petPlaza);

          // ENTERABLE Boutique Flagship Pet Store Supercenter with Walk-In Indoor Glowing Aquarium & Pet Supply Shelves!
          const matPetOrange = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.68 });
          const petBldg = new THREE.Group(); petBldg.position.set(px, y + 0.24, pz - 28);
          buildEnterableGroundShell(petBldg, px, pz - 28, y + 0.24, 40, 19, 5.2, matPetOrange, 0, 6.2, 4.4, 'petstore', y + 20);
          const wall = new THREE.Mesh(new THREE.BoxGeometry(40, 7.0, 19), matPetOrange);
          wall.position.y = 5.2 + 3.5; wall.castShadow = true; wall.receiveShadow = true; petBldg.add(wall);
          const trim = new THREE.Mesh(new THREE.BoxGeometry(41.2, 1.1, 20.2), matMarble);
          trim.position.y = 12.4; petBldg.add(trim);
          // Huge Storefront Display Windows flanking the wide-open entrance!
          const glassL = new THREE.Mesh(new THREE.BoxGeometry(12.5, 4.2, 0.28), matWindow);
          glassL.position.set(-12.2, 2.7, 9.55); petBldg.add(glassL);
          const glassR = new THREE.Mesh(new THREE.BoxGeometry(12.5, 4.2, 0.28), matWindow);
          glassR.position.set(12.2, 2.7, 9.55); petBldg.add(glassR);
          const awn = new THREE.Mesh(new THREE.BoxGeometry(38, 0.55, 4.6), new THREE.MeshStandardMaterial({ color: '#0ea5e9', roughness: 0.55 }));
          awn.position.set(0, 6.6, 11.4); awn.rotation.x = 0.22; awn.castShadow = true; petBldg.add(awn);
          const petSign = makeSignMesh('🐾 PAW PALACE PET STORE 🦴', '#0284c7', '#facc15', 25, 4.0);
          petSign.position.set(0, 14.2, 9.6); petBldg.add(petSign);
          // Giant Golden Rooftop Bone + 3D Paw Emblem!
          const boneBar = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 13.5, 8), matGold);
          boneBar.rotation.z = Math.PI / 2; boneBar.position.set(0, 18.2, 0); petBldg.add(boneBar);
          [[-6.8, 19.2], [-6.8, 17.2], [6.8, 19.2], [6.8, 17.2]].forEach(([bx, by]) => {
            const kn = new THREE.Mesh(new THREE.SphereGeometry(1.65, 8, 8), matGold);
            kn.position.set(bx, by, 0); petBldg.add(kn);
          });
          scene.add(petBldg);

          // Outdoor Fenced Pet Adoption & Agility Play Park!
          const yardLawn = new THREE.Mesh(new THREE.BoxGeometry(92, 0.16, 56), matParkGrass);
          yardLawn.position.set(px, y + 0.26, pz + 16); yardLawn.receiveShadow = true; scene.add(yardLawn);
          buildFenceSegment(px - 46, pz - 12, px + 46, pz - 12, y + 0.24, '#f8fafc', false);
          buildFenceSegment(px - 46, pz + 44, px - 8,  pz + 44, y + 0.24, '#f8fafc', false);
          buildFenceSegment(px + 8,  pz + 44, px + 46, pz + 44, y + 0.24, '#f8fafc', false);
          buildFenceSegment(px - 46, pz - 12, px - 46, pz + 44, y + 0.24, '#f8fafc', false);
          buildFenceSegment(px + 46, pz - 12, px + 46, pz + 44, y + 0.24, '#f8fafc', false);
          // Welcome Arch over Adoption Yard South Gate
          const yardArch = makeSignMesh('🐶 ADOPTION & PLAY PARK 🐱', '#f59e0b', '#ffffff', 14.0, 2.2);
          yardArch.position.set(px, y + 4.8, pz + 44); scene.add(yardArch);
          [-7.5, 7.5].forEach(gx => {
            const gp = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.2, 0.8), matWhiteStripe);
            gp.position.set(px + gx, y + 2.8, pz + 44); scene.add(gp);
          });

          // Pet Agility Course: Red/Blue Jump Hoops, Agility Tunnel, A-Frame Ramp, Cat Towers & Doghouses!
          const hoopMat1 = new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.4 });
          const hoopMat2 = new THREE.MeshStandardMaterial({ color: '#0ea5e9', roughness: 0.4 });
          [[-12, 26, hoopMat1], [-12, 18, hoopMat2]].forEach(([hx, hz, hm]) => {
            const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.22, 8, 18), hm);
            ring.position.set(px + hx, y + 2.2, pz + hz); scene.add(ring);
            const stand = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.35, 0.6), matWhiteStripe);
            stand.position.set(px + hx, y + 0.42, pz + hz); scene.add(stand);
          });
          // Yellow Pet Play Tunnel
          const tunnel = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 6.2, 12, 1, true), new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.5, side: THREE.DoubleSide }));
          tunnel.rotation.z = Math.PI / 2; tunnel.position.set(px + 12, y + 1.65, pz + 24); scene.add(tunnel);
          // Multi-Tier Cat Climbing Tree
          const catBase = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.4, 3.0), new THREE.MeshStandardMaterial({ color: '#a855f7', roughness: 0.85 }));
          catBase.position.set(px + 28, y + 0.5, pz + 28); scene.add(catBase);
          const catPost = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 4.8, 8), matSandstone);
          catPost.position.set(px + 28, y + 2.9, pz + 28); scene.add(catPost);
          const catPerch = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.35, 10), new THREE.MeshStandardMaterial({ color: '#ec4899', roughness: 0.8 }));
          catPerch.position.set(px + 28, y + 5.3, pz + 28); scene.add(catPerch);
          // Colorful Doghouses & Drinking Bowls
          [[-28, 12, '#ef4444'], [0, 14, '#38bdf8'], [28, 12, '#22c55e']].forEach(([hx, hz, hc]) => {
            const dh = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.2, 4.0), new THREE.MeshStandardMaterial({ color: hc, roughness: 0.7 }));
            dh.position.set(px + hx, y + 1.85, pz + hz); dh.castShadow = true; scene.add(dh);
            const dr = new THREE.Mesh(new THREE.ConeGeometry(3.6, 2.2, 4), matGold);
            dr.rotation.y = Math.PI / 4; dr.position.set(px + hx, y + 4.4, pz + hz); scene.add(dr);
            const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 0.35, 10), new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.3 }));
            bowl.position.set(px + hx + 2.8, y + 0.45, pz + hz + 2.2); scene.add(bowl);
          });
          [[-36, 36], [36, 36]].forEach(([bx, bz]) => buildParkBench(px + bx, pz + bz, Math.PI, y + 0.28));

          // 🏥🐾 5-CAGE ANIMAL ADOPTION CENTER (Cage 2 = Player Pen, Cages 0, 1, 3, 4 = Other Live Shelter Animals!)
          {
            const ctrX = PETSTORE_POS.x, ctrZ = PETSTORE_POS.z - 4;
            const matCageBar   = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.32, metalness: 0.78 });
            const matCageRoof  = new THREE.MeshStandardMaterial({ color: '#0f766e', roughness: 0.52 });
            const matCageFloor = new THREE.MeshStandardMaterial({ color: '#fef3c7', roughness: 0.78 });
            const bedCols      = ['#38bdf8', '#f97316', '#ec4899', '#a855f7', '#22c55e'];
            const cageTitles   = ['🐶 BUDDY PUPPY', '🐱 WHISKERS CAT', '💖 ADOPT ME! (YOU)', '🐰 COTTON BUNNY', '🐹 NIBBLES'];

            // Covered Shelter Pavilion Roof & Rear Wall spanning all 5 cages!
            const pavFloor = new THREE.Mesh(new THREE.BoxGeometry(53.2, 0.24, 10.6), matCageFloor);
            pavFloor.position.set(ctrX, y + 0.34, ctrZ); pavFloor.receiveShadow = true; scene.add(pavFloor);
            const pavRoof = new THREE.Mesh(new THREE.BoxGeometry(54.4, 0.45, 11.8), matCageRoof);
            pavRoof.position.set(ctrX, y + 5.25, ctrZ); pavRoof.castShadow = true; scene.add(pavRoof);
            const pavSign = makeSignMesh('🏥🐾 ANIMAL ADOPTION CENTER · WAIT TO BE ADOPTED! 🐾', '#0f172a', '#fde047', 26, 2.5);
            pavSign.position.set(ctrX, y + 6.95, ctrZ + 5.7); scene.add(pavSign);

            // Build all 5 Individual Adjacent Shelter Cages!
            ADOPTION_CAGES.forEach((cg, idx) => {
              const cx = cg.cx, cz = cg.cz, hw = cg.hw, hd = cg.hd;
              // Back & Side Glass+Steel Partition Walls
              buildZooGlassWall(cx - hw, cz - hd, cx + hw, cz - hd, y + 0.26);
              buildZooGlassWall(cx - hw, cz - hd, cx - hw, cz + hd, y + 0.26);
              buildZooGlassWall(cx + hw, cz - hd, cx + hw, cz + hd, y + 0.26);
              // Front Steel Cage Bars (tall shelter bars so animals are visibly caged until adopted!)
              const barCount = Math.max(5, Math.floor((hw * 2) / 1.15));
              for (let bi = 0; bi <= barCount; bi++) {
                const bx = cx - hw + (bi / barCount) * (hw * 2);
                const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.7, 6), matCageBar);
                bar.position.set(bx, y + 2.7, cz + hd); scene.add(bar);
              }
              const topRail = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + 0.2, 0.22, 0.22), matCageBar);
              topRail.position.set(cx, y + 4.95, cz + hd); scene.add(topRail);
              const midRail = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + 0.2, 0.16, 0.18), matCageBar);
              midRail.position.set(cx, y + 2.55, cz + hd); scene.add(midRail);
              // Corner Steel Support Columns up to the pavilion roof
              [[-hw, -hd], [hw, -hd], [-hw, hd], [hw, hd]].forEach(([pxOff, pzOff]) => {
                const col = new THREE.Mesh(new THREE.BoxGeometry(0.32, 5.0, 0.32), cg.isPlayerPen ? matGold : matDarkMetal);
                col.position.set(cx + pxOff, y + 2.8, cz + pzOff); scene.add(col);
              });

              // Cozy Pet Cushion Bed, Toy Ball & Water Dish inside every cage!
              const bed = new THREE.Mesh(
                new THREE.CylinderGeometry(cg.isPlayerPen ? 1.9 : 1.35, cg.isPlayerPen ? 2.1 : 1.5, 0.36, 12),
                new THREE.MeshStandardMaterial({ color: bedCols[idx % bedCols.length], roughness: 0.85 })
              );
              bed.position.set(cx - hw * 0.36, y + 0.62, cz - hd * 0.26); scene.add(bed);
              const dish = new THREE.Mesh(
                new THREE.CylinderGeometry(0.55, 0.68, 0.32, 10),
                new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.3 })
              );
              dish.position.set(cx + hw * 0.42, y + 0.58, cz - hd * 0.32); scene.add(dish);
              if (cg.isPlayerPen) {
                const ball = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 10), new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.35 }));
                ball.position.set(cx + 2.2, y + 0.90, cz + 1.4); scene.add(ball);
              }

              // Individual Cage Nameplate Sign
              const cSign = makeSignMesh(cageTitles[idx] || '🐾 SHELTER CAGE', cg.isPlayerPen ? '#be185d' : '#1e293b', cg.isPlayerPen ? '#fde047' : '#e2e8f0', cg.isPlayerPen ? 9.4 : 7.6, 1.35);
              cSign.position.set(cx, y + 4.35, cz + hd + 0.28); scene.add(cSign);
            });
          }
        }

        // 5a-2) 🎡 PAWVILLE ENTERTAINMENT, FERRIS WHEEL, SKATE PARK, FOOD TRUCK MARKET & PLAYGROUND DISTRICT!
        // Located in the vibrant open waterfront plaza right between Pawville Grand Zoo & Paw Palace Pet Store (x 226..356, z -74..12)!
        {
          const ex = CITY_PLAZA_POS.x, ez = CITY_PLAZA_POS.z;
          const plazaFloor = new THREE.Mesh(new THREE.BoxGeometry(132, 0.18, 86), matMarble);
          plazaFloor.position.set(ex, y + 0.22, ez); plazaFloor.receiveShadow = true; scene.add(plazaFloor);

          // 🎡 1) GIANT ANIMATED 3D PAWVILLE FERRIS WHEEL (34m TALL · 12 SWINGING GONDOLAS!)
          {
            const fx = 264, fz = -40, hubY = y + 19.5, wheelR = 13.8;
            const fwBase = new THREE.Mesh(new THREE.BoxGeometry(14, 1.2, 16), matStone);
            fwBase.position.set(fx, y + 0.7, fz); fwBase.receiveShadow = true; scene.add(fwBase);
            // A-frame twin steel support towers
            const matFerrisSteel = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.35, metalness: 0.65 });
            const matNeonPink = new THREE.MeshStandardMaterial({ color: '#f43f5e', emissive: '#e11d48', emissiveIntensity: 0.65, roughness: 0.25 });
            [-4.6, 4.6].forEach(sz => {
              [-6.2, 6.2].forEach(sx => {
                const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 21.5, 8), matFerrisSteel);
                leg.position.set(fx + sx * 0.5, y + 10.2, fz + sz);
                leg.rotation.z = sx > 0 ? 0.29 : -0.29;
                leg.castShadow = true; scene.add(leg);
              });
            });
            const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 10.2, 12), matGold);
            axle.rotation.x = Math.PI / 2; axle.position.set(fx, hubY, fz); scene.add(axle);
            const wheelGrp = new THREE.Group();
            wheelGrp.position.set(fx, hubY, fz);
            [-2.4, 2.4].forEach(rz => {
              const rim = new THREE.Mesh(new THREE.TorusGeometry(wheelR, 0.42, 8, 36), matNeonPink);
              rim.position.z = rz; wheelGrp.add(rim);
              const innerRim = new THREE.Mesh(new THREE.TorusGeometry(wheelR * 0.56, 0.26, 6, 24), matGold);
              innerRim.position.z = rz; wheelGrp.add(innerRim);
            });
            const gondolaCols = ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#a855f7', '#f97316'];
            for (let g = 0; g < 12; g++) {
              const ang = (g / 12) * Math.PI * 2;
              const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, wheelR * 2, 6), matFerrisSteel);
              spoke.rotation.z = ang; spoke.position.z = g % 2 === 0 ? 2.4 : -2.4;
              wheelGrp.add(spoke);
              const gx = Math.cos(ang) * wheelR, gy = Math.sin(ang) * wheelR;
              const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 5.2, 6), matDarkMetal);
              bar.rotation.x = Math.PI / 2; bar.position.set(gx, gy, 0); wheelGrp.add(bar);
              const carPivot = new THREE.Group();
              carPivot.position.set(gx, gy, 0);
              const cabin = new THREE.Mesh(
                new THREE.BoxGeometry(2.6, 2.2, 3.2),
                new THREE.MeshStandardMaterial({ color: gondolaCols[g % gondolaCols.length], roughness: 0.42 })
              );
              cabin.position.y = -1.6; cabin.castShadow = true; carPivot.add(cabin);
              const cabWin = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.9, 2.4), matWindow);
              cabWin.position.y = -1.25; carPivot.add(cabWin);
              wheelGrp.add(carPivot);
              cityAnim.ferrisCars.push(carPivot);
            }
            scene.add(wheelGrp);
            cityAnim.ferrisRim = wheelGrp;
            const fwSign = makeSignMesh('🎡 PAWVILLE FERRIS WHEEL', '#1e1b4b', '#facc15', 14.5, 2.4);
            fwSign.position.set(fx, y + 6.2, fz + 8.6); scene.add(fwSign);
            addBoxCollider(fx, fz, 7.4, 7.4, y + 8);
          }

          // 🛹 2) PAWVILLE SKATE PARK & STUNT RAMPS (Northeast Plaza: x 326, z -50)
          {
            const sx = 326, sz = -50;
            const skPad = new THREE.Mesh(new THREE.BoxGeometry(36, 0.24, 28), new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.85 }));
            skPad.position.set(sx, y + 0.34, sz); skPad.receiveShadow = true; scene.add(skPad);
            const matRamp = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.75 });
            const matCyanRail = new THREE.MeshStandardMaterial({ color: '#06b6d4', emissive: '#0891b2', emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.7 });
            // Twin angled Quarter-Pipe Launch Ramps!
            [-12.5, 12.5].forEach(rx => {
              const ramp = new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.8, 16), matRamp);
              ramp.position.set(sx + rx, y + 1.6, sz);
              ramp.rotation.z = rx < 0 ? -0.46 : 0.46;
              ramp.castShadow = true; scene.add(ramp);
              const coping = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 16.2, 8), matGold);
              coping.rotation.x = Math.PI / 2;
              coping.position.set(sx + rx + (rx < 0 ? -2.2 : 2.2), y + 3.6, sz); scene.add(coping);
            });
            // Center Pyramid Funbox + Neon Grind Rail!
            const funbox = new THREE.Mesh(new THREE.ConeGeometry(4.6, 2.3, 4), matRamp);
            funbox.rotation.y = Math.PI / 4; funbox.position.set(sx, y + 1.45, sz); scene.add(funbox);
            const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 11.5, 8), matCyanRail);
            rail.rotation.z = Math.PI / 2; rail.position.set(sx, y + 1.25, sz + 8.5); scene.add(rail);
            [-5.2, 5.2].forEach(px => {
              const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.1, 6), matDarkMetal);
              leg.position.set(sx + px, y + 0.7, sz + 8.5); scene.add(leg);
            });
            const skSign = makeSignMesh('🛹 PAW SKATE PARK ⚡', '#0f172a', '#22d3ee', 14, 2.3);
            skSign.position.set(sx, y + 4.8, sz - 13.5); scene.add(skSign);
          }

          // 🌮 3) STREET FOOD TRUCK & NIGHT MARKET PLAZA (Southwest Plaza: x 264, z -4) + 3 Collectible Street-Food Treats!
          {
            const mx = 264, mz = -4;
            const trucks = [
              { ox: -15, oz: -2, col: '#f59e0b', label: '🌮 TACO TRUCK' },
              { ox:   0, oz: -2, col: '#ef4444', label: '🍜 RAMEN VAN' },
              { ox:  15, oz: -2, col: '#ec4899', label: '🧇 WAFFLE BUS' }
            ];
            trucks.forEach(tr => {
              const tx = mx + tr.ox, tz = mz + tr.oz;
              const tg = new THREE.Group(); tg.position.set(tx, y + 0.3, tz);
              const body = new THREE.Mesh(new THREE.BoxGeometry(8.2, 3.6, 4.2), new THREE.MeshStandardMaterial({ color: tr.col, roughness: 0.42 }));
              body.position.y = 2.2; body.castShadow = true; tg.add(body);
              const win = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.45, 0.25), matWindow);
              win.position.set(-0.6, 2.5, 2.15); tg.add(win);
              const awn = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.2, 1.6), matWhiteStripe);
              awn.position.set(-0.6, 3.45, 2.8); awn.rotation.x = 0.28; tg.add(awn);
              const sign = makeSignMesh(tr.label, '#0f172a', tr.col, 7.2, 1.45);
              sign.position.set(0, 4.7, 0); tg.add(sign);
              [-2.8, 2.8].forEach(wx => {
                [-2.0, 2.0].forEach(wz => {
                  const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.36, 10), matDarkMetal);
                  wh.rotation.x = Math.PI / 2; wh.position.set(wx, 0.55, wz); tg.add(wh);
                });
              });
              scene.add(tg);
              addBoxCollider(tx, tz, 4.4, 2.4, y + 5.6);
              // Glowing Collectible Street-Food Treat out front!
              const fxPos = tx, fzPos = tz + 4.4;
              const treatGrp = new THREE.Group(); treatGrp.position.set(fxPos, y + 0.85, fzPos);
              const crate = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.85, 1.1), new THREE.MeshStandardMaterial({ color: tr.col, emissive: tr.col, emissiveIntensity: 0.45, roughness: 0.35 }));
              treatGrp.add(crate);
              const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), matGold);
              star.position.y = 0.85; treatGrp.add(star);
              scene.add(treatGrp);
              shopFoods.push({ x: fxPos, y: y + 0.85, z: fzPos, label: tr.label, mesh: treatGrp, cooldown: 0 });
            });
            // Warm glowing market festival string lights overhead!
            const bulbMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
            for (let li = -18; li <= 18; li += 4.5) {
              const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 6, 6), bulbMat);
              bulb.position.set(mx + li, y + 6.4 - Math.abs(li) * 0.03, mz + 5.5);
              scene.add(bulb);
            }
            [-20, 20].forEach(px => {
              const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 6.8, 6), matDarkMetal);
              pole.position.set(mx + px, y + 3.6, mz + 5.5); scene.add(pole);
            });
          }

          // 🏀 4) CITY BASKETBALL COURT & PLAYGROUND WITH SPINNING MERRY-GO-ROUND (Southeast Plaza: x 326, z -6)
          {
            const bx = 326, bz = -8;
            const court = new THREE.Mesh(new THREE.BoxGeometry(24, 0.16, 15), new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.8 }));
            court.position.set(bx - 4, y + 0.32, bz); court.receiveShadow = true; scene.add(court);
            const midLine = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 14.6), matWhiteStripe);
            midLine.position.set(bx - 4, y + 0.42, bz); scene.add(midLine);
            const midRing = new THREE.Mesh(new THREE.RingGeometry(2.0, 2.3, 20), matWhiteStripe);
            midRing.rotation.x = -Math.PI / 2; midRing.position.set(bx - 4, y + 0.43, bz); scene.add(midRing);
            // Twin 3D Basketball Hoops!
            [-11.2, 11.2].forEach(hx => {
              const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 5.2, 8), matDarkMetal);
              pole.position.set(bx - 4 + hx, y + 2.8, bz); scene.add(pole);
              const board = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.8, 2.8), matWhiteStripe);
              board.position.set(bx - 4 + hx + (hx < 0 ? 0.8 : -0.8), y + 4.9, bz); scene.add(board);
              const rim = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.08, 6, 14), new THREE.MeshBasicMaterial({ color: '#f97316' }));
              rim.rotation.x = Math.PI / 2;
              rim.position.set(bx - 4 + hx + (hx < 0 ? 1.4 : -1.4), y + 4.4, bz); scene.add(rim);
            });
            // Colorful Kids Playground Slide + Spinning 3D Merry-Go-Round!
            const pgX = bx + 16, pgZ = bz - 1;
            const slideLadder = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.6, 1.8), new THREE.MeshStandardMaterial({ color: '#3b82f6', roughness: 0.6 }));
            slideLadder.position.set(pgX, y + 2.0, pgZ - 4); scene.add(slideLadder);
            const slideChute = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.28, 5.6), new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.35 }));
            slideChute.position.set(pgX, y + 2.1, pgZ - 0.8); slideChute.rotation.x = 0.62; scene.add(slideChute);

            const mgr = new THREE.Group(); mgr.position.set(pgX, y + 0.55, pgZ + 6.5);
            const disk = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.26, 16), new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.45 }));
            mgr.add(disk);
            const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.4, 8), matGold);
            hub.position.y = 0.7; mgr.add(hub);
            for (let k = 0; k < 4; k++) {
              const ka = (k / 4) * Math.PI * 2;
              const bar = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.1, 6, 12, Math.PI), matWhiteStripe);
              bar.position.set(Math.cos(ka) * 2.1, 0.35, Math.sin(ka) * 2.1);
              bar.rotation.y = ka; mgr.add(bar);
            }
            scene.add(mgr);
            cityAnim.merryGoRound = mgr;
          }

          // 🚁 5) LIVE CIRCLING 3D SKY NEWS HELICOPTER + 🎈 GIANT FLOATING PAWVILLE BLIMP ABOVE DOWNTOWN!
          {
            const heli = new THREE.Group();
            const hMat = new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.35, metalness: 0.45 });
            const fuse = new THREE.Mesh(new THREE.SphereGeometry(2.2, 12, 10), hMat);
            fuse.scale.set(1.0, 0.85, 1.65); heli.add(fuse);
            const cockpit = new THREE.Mesh(new THREE.SphereGeometry(1.5, 10, 8), matWindow);
            cockpit.position.set(0, 0.2, 1.6); heli.add(cockpit);
            const tail = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.65, 5.2), hMat);
            tail.position.set(0, 0.25, -4.4); heli.add(tail);
            const rotor = new THREE.Group(); rotor.position.set(0, 2.2, 0);
            const blade1 = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.12, 0.45), matDarkMetal);
            const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 9.2), matDarkMetal);
            rotor.add(blade1, blade2); heli.add(rotor);
            heli.position.set(c.x, y + 66, c.z);
            scene.add(heli);
            cityAnim.heli = heli;
            cityAnim.heliRotor = rotor;

            const blimp = new THREE.Group();
            const hull = new THREE.Mesh(
              new THREE.SphereGeometry(6.8, 16, 12),
              new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.35, metalness: 0.2 })
            );
            hull.scale.set(0.85, 0.82, 2.35); blimp.add(hull);
            const gond = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.8, 6.2), matDarkMetal);
            gond.position.set(0, -5.8, 0); blimp.add(gond);
            const bSignL = makeSignMesh('🐹 PAWVILLE LIVE! 🎡', '#0f172a', '#facc15', 14.5, 3.0);
            bSignL.position.set(5.9, 0, 0); bSignL.rotation.y = Math.PI / 2; blimp.add(bSignL);
            const bSignR = makeSignMesh('🐹 PAWVILLE LIVE! 🎡', '#0f172a', '#facc15', 14.5, 3.0);
            bSignR.position.set(-5.9, 0, 0); bSignR.rotation.y = -Math.PI / 2; blimp.add(bSignR);
            blimp.position.set(c.x, y + 88, c.z);
            scene.add(blimp);
            cityAnim.blimp = blimp;
          }
        }

        // 5b) ⛓️ PAWVILLE ANIMAL POUND (High-Security Detention Compound South of Pawville Mega Mall!)
        {
          const px = POUND_POS.x, pz = POUND_POS.z, py = POUND_POS.baseH;
          const matPoundPad = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.92 });
          const matPoundWall = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.84 });
          const matSteelBar = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.35, metalness: 0.72 });
          const matSirenRed = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#dc2626', emissiveIntensity: 1.4, roughness: 0.2 });
          const matSirenAmber = new THREE.MeshStandardMaterial({ color: '#f59e0b', emissive: '#d97706', emissiveIntensity: 1.2, roughness: 0.2 });

          // Concrete Courtyard Pad + Access Driveway linking north to Pawville South Boulevard
          const pPad = new THREE.Mesh(new THREE.BoxGeometry(86, 0.24, 66), matPoundPad);
          pPad.position.set(px, py + 0.10, pz); pPad.receiveShadow = true; scene.add(pPad);
          const pDrive = new THREE.Mesh(new THREE.BoxGeometry(16, 0.18, 28), matAsphalt);
          pDrive.position.set(px, py + 0.14, pz - 44); pDrive.receiveShadow = true; scene.add(pDrive);

          // Main ENTERABLE Concrete Pound HQ Building (North side of compound)
          const hq = new THREE.Group(); hq.position.set(px, py + 0.22, pz - 20);
          buildEnterableGroundShell(hq, px, pz - 20, py + 0.22, 38, 13, 4.6, matPoundWall, 0, 4.8, 3.8, 'lobby', py + 15);
          const hqBody = new THREE.Mesh(new THREE.BoxGeometry(38, 7.9, 13), matPoundWall);
          hqBody.position.y = 4.6 + 3.95; hqBody.castShadow = true; hqBody.receiveShadow = true; hq.add(hqBody);
          const hqTrim = new THREE.Mesh(new THREE.BoxGeometry(39, 1.2, 14), matSteelBar);
          hqTrim.position.y = 12.9; hq.add(hqTrim);
          // Barred Detention Windows across upper HQ facade
          [-12, -4, 4, 12].forEach(wx => {
            const win = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.0, 0.35), matWindow);
            win.position.set(wx, 6.6, 6.55); hq.add(win);
            for (let b = -1.4; b <= 1.45; b += 0.7) {
              const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.2, 6), matSteelBar);
              bar.position.set(wx + b, 6.6, 6.78); hq.add(bar);
            }
          });
          // Bold Pound HQ Sign + Twin Glowing Roof Sirens
          const hqSign = makeSignMesh('⛓️ PAWVILLE ANIMAL POUND 🚨', '#7f1d1d', '#facc15', 26, 3.0);
          hqSign.position.set(0, 10.6, 6.8); hq.add(hqSign);
          [-14, 14].forEach((sx, si) => {
            const sBase = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 0.7, 8), matSteelBar);
            sBase.position.set(sx, 13.7, 4.5); hq.add(sBase);
            const sBulb = new THREE.Mesh(new THREE.SphereGeometry(0.75, 10, 10), si === 0 ? matSirenRed : matSirenAmber);
            sBulb.position.set(sx, 14.5, 4.5); hq.add(sBulb);
          });
          scene.add(hq);

          // Row of 4 Iron-Barred Holding Kennels / Animal Cells along the West Courtyard Wall!
          for (let k = 0; k < 4; k++) {
            const kz = pz - 6 + k * 9.5;
            const kx = px - 30;
            const cellBack = new THREE.Mesh(new THREE.BoxGeometry(10.5, 4.6, 0.7), matPoundWall);
            cellBack.position.set(kx, py + 2.5, kz - 4.4); cellBack.castShadow = true; scene.add(cellBack);
            const cellRoof = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.45, 9.2), matSteelBar);
            cellRoof.position.set(kx, py + 4.9, kz); cellRoof.castShadow = true; scene.add(cellRoof);
            // Vertical iron jail bars facing east into the courtyard (leave Cell 1 front slightly open for respawn visual!)
            for (let bz = -3.8; bz <= 3.8; bz += 1.05) {
              if (k === 1 && Math.abs(bz) < 1.5) continue;
              const jBar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 4.6, 6), matSteelBar);
              jBar.position.set(kx + 5.2, py + 2.5, kz + bz); scene.add(jBar);
            }
            const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 0.35, 8), new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.3 }));
            bowl.position.set(kx + 2.2, py + 0.42, kz + 2.4); scene.add(bowl);
          }
          addBoxCollider(px - 31, pz + 8, 5.6, 20, py + 6);

          // High-Security Steel Barred Perimeter Fence (5.4m tall) with 15m-Wide Guarded South Breakout Gate!
          function addPoundFence(x0, z0, x1, z1) {
            const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz) || 1;
            const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
            const rot = Math.atan2(dx, dz);
            const railTop = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, len), matSteelBar);
            railTop.position.set(mx, py + 5.1, mz); railTop.rotation.y = rot; scene.add(railTop);
            const railMid = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, len), matSteelBar);
            railMid.position.set(mx, py + 2.7, mz); railMid.rotation.y = rot; scene.add(railMid);
            const baseCurb = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, len), matPoundWall);
            baseCurb.position.set(mx, py + 0.65, mz); baseCurb.rotation.y = rot; scene.add(baseCurb);
            const bars = Math.max(2, Math.floor(len / 1.8));
            for (let b = 0; b <= bars; b++) {
              const f = b / bars;
              const bx = x0 + dx * f, bz = z0 + dz * f;
              const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 5.2, 6), matSteelBar);
              post.position.set(bx, py + 2.8, bz); scene.add(post);
            }
            const hw = Math.abs(dx) > Math.abs(dz) ? len / 2 + 0.4 : 0.7;
            const hd = Math.abs(dz) >= Math.abs(dx) ? len / 2 + 0.4 : 0.7;
            addBoxCollider(mx, mz, hw, hd, py + 5.6);
          }
          addPoundFence(px - 42, pz - 32, px + 42, pz - 32); // North security wall
          addPoundFence(px - 42, pz - 32, px - 42, pz + 32); // West security wall
          addPoundFence(px + 42, pz - 32, px + 42, pz + 32); // East security wall
          addPoundFence(px - 42, pz + 32, px - 7.8, pz + 32); // South-West security wall
          addPoundFence(px + 7.8, pz + 32, px + 42, pz + 32); // South-East security wall

          // Guarded South Security Gate Pillars & Overhead Max-Security Sign
          [-8.2, 8.2].forEach(gx => {
            const gp = new THREE.Mesh(new THREE.BoxGeometry(1.8, 7.6, 1.8), matPoundWall);
            gp.position.set(px + gx, py + 4.0, pz + 32); gp.castShadow = true; scene.add(gp);
            const gl = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 8), matSirenRed);
            gl.position.set(px + gx, py + 8.1, pz + 32); scene.add(gl);
          });
          const gateSign = makeSignMesh('⛓️ POUND SECURITY GATE · DANGER 🚨', '#1e293b', '#ef4444', 18.0, 2.5);
          gateSign.position.set(px, py + 7.0, pz + 32); scene.add(gateSign);

          // 4 Corner High-Security Guard Watchtowers!
          [[-41, -31], [41, -31], [-41, 31], [41, 31]].forEach(([tx, tz]) => {
            const tw = new THREE.Group(); tw.position.set(px + tx, py + 0.2, pz + tz);
            const shaft = new THREE.Mesh(new THREE.BoxGeometry(3.8, 9.2, 3.8), matPoundWall);
            shaft.position.y = 4.6; shaft.castShadow = true; tw.add(shaft);
            const cab = new THREE.Mesh(new THREE.BoxGeometry(5.4, 3.2, 5.4), matSteelBar);
            cab.position.y = 10.6; cab.castShadow = true; tw.add(cab);
            const spot = new THREE.Mesh(new THREE.SphereGeometry(0.65, 8, 8), matSirenAmber);
            spot.position.y = 12.6; tw.add(spot);
            scene.add(tw); addBoxCollider(px + tx, pz + tz, 2.5, 2.5, py + 13);
          });

          // 2 Parked Animal Control Pound Vans right outside the South Gate!
          placeParkedCar(px - 22, pz + 39, Math.PI / 2, '#f97316', py, 'suv');
          placeParkedCar(px + 22, pz + 39, -Math.PI / 2, '#f8fafc', py, 'bus');
          const pLight = new THREE.PointLight('#ef4444', 1.4, 85, 1.3);
          pLight.position.set(px, py + 16, pz + 4); scene.add(pLight); cityLights.push(pLight);
        }

        // 6) Enterable Suburban Houses lining Pawville's Western, Northern & Southern Neighborhoods (including Adopter's House!)
        [[-202, -110, Math.PI / 2], [-202, -35, Math.PI / 2], [-202, 35, Math.PI / 2], [-202, 110, Math.PI / 2],
         [-130, -152, 0], [-65, -152, 0], [-5, -152, 0],
         [-130, 174, Math.PI], [-45, 174, Math.PI], [45, 174, Math.PI, true], [192, 174, Math.PI]]
          .forEach(([ox, oz, rot, isOwner]) => {
            buildHouse(c.x + ox, c.z + oz, 'brick', rot, isOwner ? 1.42 : 1.18, y + 0.18, isOwner ? { isOwnerHouse: true } : null);
          });

        // 7) Warm Metropolis Evening Point Lights
        [[-130, -35], [0, 0], [45, -105], [45, 66], [-45, 72], [45, -72], [132, -105], [132, 66]].forEach(([lx, lz]) => {
          const pt = new THREE.PointLight('#fbbf24', 0.28, 125, 1.3);
          pt.position.set(c.x + lx, y + 18, c.z + lz); scene.add(pt); cityLights.push(pt);
        });

        // 8) 14 MOVING 3D CITY VEHICLES (Buses, Yellow Taxis, Police Cruisers, Hunter SUVs & Sedans!)
        // ALL strictly on Downtown Avenues (dx: -133..+48, dz: -113..+113) — GUARANTEED ZERO CARS IN ZOO OR PET STORE!
        const parkLoop = [
          { x: c.x - 42, z: c.z - 32 }, { x: c.x + 42, z: c.z - 32 },
          { x: c.x + 42, z: c.z + 32 }, { x: c.x - 42, z: c.z + 32 }
        ];
        const downtownMainLoop = [
          { x: c.x - 127, z: c.z - 107 }, { x: c.x + 48, z: c.z - 107 },
          { x: c.x + 48, z: c.z + 107 },  { x: c.x - 127, z: c.z + 107 }
        ];
        const westDistrictLoop = [
          { x: c.x - 133, z: c.z + 38 }, { x: c.x - 48, z: c.z + 38 },
          { x: c.x - 48, z: c.z - 38 },  { x: c.x - 133, z: c.z - 38 }
        ];
        const southShopLoop = [
          { x: c.x - 127, z: c.z + 32 }, { x: c.x + 42, z: c.z + 32 },
          { x: c.x + 42, z: c.z + 113 }, { x: c.x - 127, z: c.z + 113 }
        ];
        [
          ['#facc15', 'taxi'], ['#0284c7', 'bus'], ['#1e293b', 'police'], ['#ef4444', 'sedan'], ['#f472b6', 'bus']
        ].forEach(([col, kind], i) => buildCityCar(col, y, parkLoop, i * 0.78, 12.2 + i * 0.45, kind));
        [
          ['#0ea5e9', 'bus'], ['#facc15', 'taxi'], ['#4d5d32', 'suv'], ['#f97316', 'sedan'], ['#1e293b', 'police'], ['#10b981', 'bus'], ['#eab308', 'taxi']
        ].forEach(([col, kind], i) => buildCityCar(col, y, downtownMainLoop, i * 0.56, 13.5 + i * 0.35, kind));
        [
          ['#a855f7', 'sedan'], ['#facc15', 'taxi'], ['#22c55e', 'suv'], ['#06b6d4', 'bus']
        ].forEach(([col, kind], i) => buildCityCar(col, y, westDistrictLoop, i * 0.95, 11.8 + i * 0.5, kind));
        [
          ['#ef4444', 'sedan'], ['#4d5d32', 'suv'], ['#f472b6', 'taxi'], ['#38bdf8', 'sedan']
        ].forEach(([col, kind], i) => buildCityCar(col, y, southShopLoop, i * 0.98, 12.8 + i * 0.45, kind));

        // 9) 🎉 LIVELY CITY UPGRADES: Festival Pennant Banners, Central Park Live Music Stage & 24 Circling City Birds!
        {
          const flagCols = ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#ec4899', '#a855f7'];
          const flagMats = flagCols.map(fc => new THREE.MeshBasicMaterial({ color: fc, side: THREE.DoubleSide }));
          // Colorful festival garlands strung high across Downtown & Shopping Avenues
          [[-86, 36, 44, 36], [-86, -36, 44, -36], [-125, 74, 42, 74]].forEach(([x1, z1, x2, z2]) => {
            const steps = 16;
            for (let fi = 0; fi <= steps; fi++) {
              const frac = fi / steps;
              const fx = c.x + x1 + (x2 - x1) * frac;
              const fz = c.z + z1 + (z2 - z1) * frac;
              const sag = Math.sin(frac * Math.PI) * 1.6;
              const flag = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.1, 3), flagMats[fi % flagMats.length]);
              flag.rotation.x = Math.PI;
              flag.position.set(fx, y + 11.2 - sag, fz);
              scene.add(flag);
            }
          });
          // Central Park Live Street-Music Stage!
          const stX = c.x - 24, stZ = c.z + 18;
          const stage = new THREE.Group(); stage.position.set(stX, y + 0.24, stZ);
          const deck = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.9, 5.8), matPlanks);
          deck.position.y = 0.45; stage.add(deck);
          const backWall = new THREE.Mesh(new THREE.BoxGeometry(8.8, 3.8, 0.35), new THREE.MeshStandardMaterial({ color: '#1e1b4b', roughness: 0.5 }));
          backWall.position.set(0, 2.8, -2.6); stage.add(backWall);
          [-3.8, 3.8].forEach(sx => {
            const spk = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 1.0), matDarkMetal);
            spk.position.set(sx, 2.0, -1.8); stage.add(spk);
          });
          const stSign = makeSignMesh('🎸 LIVE PARK MUSIC 🎵', '#312e81', '#f472b6', 8.4, 1.6);
          stSign.position.set(0, 5.0, -2.4); stage.add(stSign);
          scene.add(stage);

          // 24 Animated Circling City Pigeons & Seagulls soaring over Pawville, Frostport & Oasis!
          cityAnim.cityBirds = [];
          const matBirdBody = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.65 });
          const matBirdWing = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.6 });
          for (let bi = 0; bi < 24; bi++) {
            const hostCity = bi < 16 ? CITIES[0] : bi < 20 ? CITIES[1] : CITIES[2];
            const bg = new THREE.Group();
            const body = new THREE.Mesh(new THREE.SphereGeometry(0.32, 6, 6), matBirdBody);
            body.scale.set(0.85, 0.75, 1.45); bg.add(body);
            const wL = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.06, 0.36), matBirdWing);
            wL.position.set(-0.48, 0.05, 0); bg.add(wL);
            const wR = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.06, 0.36), matBirdWing);
            wR.position.set(0.48, 0.05, 0); bg.add(wR);
            scene.add(bg);
            cityAnim.cityBirds.push({
              grp: bg, wL, wR,
              cx: hostCity.x + ((bi % 5) - 2) * 26,
              cz: hostCity.z + ((bi % 4) - 1.5) * 22,
              rad: 18 + (bi % 6) * 14,
              alt: (hostCity.baseH || 2.2) + 14 + (bi % 5) * 5.5,
              spd: (0.28 + (bi % 4) * 0.09) * (bi % 2 === 0 ? 1 : -1),
              phase: bi * 0.95
            });
          }
        }
      } else {
        // --- UPGRADED FROSTPORT CITY & OASIS CITY WITH REAL SHOPS, BENCHES & LOCAL TRAFFIC! ---
        const padMat = c.biome === 'desert' ? matSandstone : matSidewalk;
        const pad = new THREE.Mesh(new THREE.BoxGeometry(c.rx * 1.94, 0.22, c.rz * 1.94), padMat);
        pad.position.set(c.x, y + 0.06, c.z); pad.receiveShadow = true; scene.add(pad);

        const roadMat = c.biome === 'desert' ? matSandstone : matAsphalt;
        const r1 = new THREE.Mesh(new THREE.BoxGeometry(c.rx * 1.94, 0.14, 10.5), roadMat);
        r1.position.set(c.x, y + 0.18, c.z); r1.receiveShadow = true; scene.add(r1);
        const r2 = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.14, c.rz * 1.94), roadMat);
        r2.position.set(c.x, y + 0.18, c.z); r2.receiveShadow = true; scene.add(r2);

        const style = c.biome === 'arctic' ? 'cabin' : 'adobe';
        // Named Local Shops on the main corners!
        if (c.biome === 'arctic') {
          buildNamedShop(c.x - 18, c.z - 15, 11, 9.5, 11.0, '#38bdf8', '❄️ FROST BAKERY', 0, y + 0.18, false);
          buildNamedShop(c.x + 18, c.z - 15, 11, 9.5, 11.5, '#0284c7', '🧊 ICE GEAR',     0, y + 0.18, false);
        } else {
          buildNamedShop(c.x - 18, c.z - 15, 11, 9.5, 11.0, '#f59e0b', '🐫 OASIS BAZAAR', 0, y + 0.18, true);
          buildNamedShop(c.x + 18, c.z - 15, 11, 9.5, 11.5, '#ef4444', '🌴 SPICE MARKET', 0, y + 0.18, true);
        }
        [[-16, 15, Math.PI], [16, 15, Math.PI],
         [-31, -15, 0], [31, -15, 0], [-31, 15, Math.PI], [31, 15, Math.PI],
         [-16, -28, 0], [16, -28, 0], [-16, 28, Math.PI], [16, 28, Math.PI]]
          .forEach(([ox, oz, rot], idx) => {
            if (idx < 2) {
              buildSkyscraper(c.x + ox, c.z + oz, 10.5, 9.5, 18 + (idx % 2) * 5, c.biome === 'arctic' ? 0 : 3, y + 0.16, true);
            } else {
              buildHouse(c.x + ox, c.z + oz, style, rot, 1.08 + (idx % 2) * 0.14, y + 0.16);
            }
          });
        [[-7.5, -7.5], [7.5, -7.5], [-7.5, 7.5], [7.5, 7.5]].forEach(([lx, lz]) => buildStreetLamp(c.x + lx, c.z + lz, y + 0.16, true));
        [[-10, 10, 0], [10, 10, 0]].forEach(([bx, bz, rot]) => buildParkBench(c.x + bx, c.z + bz, rot, y + 0.2));
        placeParkedCar(c.x + 10, c.z + 24, Math.PI / 2, c.biome === 'arctic' ? '#38bdf8' : '#f59e0b', y, 'suv');
        const pt = new THREE.PointLight('#fbbf24', 0.22, 65, 1.4);
        pt.position.set(c.x, y + 10, c.z); scene.add(pt); cityLights.push(pt);
      }
    });

    // 6. PLAYER'S COZY 3D ANIMAL DEN WITH CAMPFIRE RING & HOME SIGNPOST!
    {
      const dg = new THREE.Group(); dg.position.set(DEN_POS.x, getHeight(DEN_POS.x, DEN_POS.z), DEN_POS.z);
      const mound = new THREE.Mesh(new THREE.SphereGeometry(3.8, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), matStone);
      mound.scale.set(1.22, 0.9, 1.12); mound.castShadow = true; dg.add(mound);
      const mossCap = new THREE.Mesh(
        new THREE.SphereGeometry(3.65, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.36),
        new THREE.MeshStandardMaterial({ color: '#3b8234', roughness: 0.95 })
      );
      mossCap.scale.set(1.24, 0.92, 1.14); mossCap.position.y = 0.22; dg.add(mossCap);
      const arch = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.2, 1.3), new THREE.MeshBasicMaterial({ color: '#111827' }));
      arch.position.set(0, 1.1, 3.1); dg.add(arch);
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 8), matLampBulb);
      lantern.position.set(1.7, 2.3, 3.5); dg.add(lantern);
      // Warm Glowing Campfire Ring & Wooden Home Signpost!
      const fireRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.28, 6, 10), matStone);
      fireRing.rotation.x = Math.PI / 2; fireRing.position.set(-4.2, 0.22, 4.8); dg.add(fireRing);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.45, 7), matLava);
      flame.position.set(-4.2, 0.82, 4.8); dg.add(flame);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 3.2, 6), matBark);
      post.position.set(4.4, 1.6, 4.2); dg.add(post);
      const denSign = makeSignMesh('🏠 HOME DEN', '#14532d', '#facc15', 3.8, 1.1);
      denSign.position.set(4.4, 3.1, 4.2); dg.add(denSign);
      scene.add(dg); addCollider(DEN_POS.x, DEN_POS.z, 3.8);
    }

    // 7. GROUND LANDMARKS + SAKURA TORII + BAMBOO ZEN GATE + VOLCANO LAVA POOLS + ARCTIC AURORA
    // 7a. Jungle Ziggurat with Ceremonial Steps & Corner Emerald Braziers
    {
      const lm = LANDMARKS[0], tg = new THREE.Group(); tg.position.set(lm.x, getHeight(lm.x, lm.z), lm.z);
      const mossStone = new THREE.MeshStandardMaterial({ map: tex.stone, color: '#6b7d64', roughness: 0.92 });
      const matEmGlow = new THREE.MeshStandardMaterial({ color: '#34d399', emissive: '#10b981', emissiveIntensity: 0.95 });
      for (let tier = 0; tier < 5; tier++) {
        const s = 28 - tier * 4.6;
        const m = new THREE.Mesh(new THREE.BoxGeometry(s, 3.0, s), mossStone);
        m.position.y = 1.5 + tier * 3.0; m.castShadow = true; tg.add(m);
      }
      const stair = new THREE.Mesh(new THREE.BoxGeometry(6.5, 14.2, 16.5), mossStone);
      stair.rotation.x = 0.65; stair.position.set(0, 6.2, 11.2); tg.add(stair);
      [[-12.5, 12.5], [12.5, 12.5], [-12.5, -12.5], [12.5, -12.5]].forEach(([bx, bz]) => {
        const br = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.2, 2.2, 8), matStone);
        br.position.set(bx, 1.1, bz); tg.add(br);
        const fl = new THREE.Mesh(new THREE.OctahedronGeometry(0.9, 0), matEmGlow);
        fl.position.set(bx, 2.8, bz); tg.add(fl);
      });
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(2.6, 0), matEmGlow);
      crystal.position.y = 18.8; tg.add(crystal);
      scene.add(tg); addCollider(lm.x, lm.z, 14.5);
    }

    // 7a-2. 🌿🌴 JUNGLE CANOPY TREE BRANCHES & SWINGING VINES (For Monkeys, Apes, Lemurs, Koalas & Climbers!)
    const jungleVines = [];
    const jungleBranches = [];
    {
      const matCanopyBark = new THREE.MeshStandardMaterial({ map: tex.bark, color: '#5c3a21', roughness: 0.94 });
      const matMossBranch = new THREE.MeshStandardMaterial({ map: tex.bark, color: '#4d5d2b', roughness: 0.9 });
      const matCanopyLeaf = new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.85 });
      const matBrightLeaf = new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.82 });
      const matVineRope = new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.78 });
      const matVineLeaf = new THREE.MeshStandardMaterial({ color: '#4ade80', roughness: 0.75, side: THREE.DoubleSide });
      const matVineKnot = new THREE.MeshStandardMaterial({ color: '#facc15', emissive: '#ca8a04', emissiveIntensity: 0.55, roughness: 0.45 });

      const vLeafGeo = new THREE.ConeGeometry(0.42, 0.95, 4);
      const vKnotGeo = new THREE.TorusGeometry(0.55, 0.14, 7, 14);
      let vineIdSeq = 0;

      function addCanopyKapok(tx, tz, trunkH = 22) {
        const ty = getHeight(tx, tz);
        const grp = new THREE.Group();
        grp.position.set(tx, ty, tz);
        // Buttressed Kapok trunk
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 2.05, trunkH, 8), matCanopyBark);
        trunk.position.y = trunkH * 0.5; trunk.castShadow = true; grp.add(trunk);
        for (let r = 0; r < 4; r++) {
          const ra = (r / 4) * Math.PI * 2 + 0.4;
          const root = new THREE.Mesh(new THREE.BoxGeometry(0.55, 4.4, 2.4), matCanopyBark);
          root.position.set(Math.sin(ra) * 1.65, 1.8, Math.cos(ra) * 1.65);
          root.rotation.y = ra; root.rotation.x = 0.28; grp.add(root);
        }
        // Lush high jungle crown
        const cr1 = new THREE.Mesh(new THREE.DodecahedronGeometry(6.8, 1), matCanopyLeaf);
        cr1.scale.set(1.35, 0.55, 1.35); cr1.position.y = trunkH + 1.4; grp.add(cr1);
        const cr2 = new THREE.Mesh(new THREE.DodecahedronGeometry(4.8, 1), matBrightLeaf);
        cr2.scale.set(1.25, 0.52, 1.25); cr2.position.set(2.4, trunkH + 3.2, -1.6); grp.add(cr2);
        scene.add(grp);
        addCollider(tx, tz, 1.65, ty + trunkH);
        addClimbTree(tx, tz, ty, ty + trunkH - 0.5, 1.6, 'kapok');
        return ty;
      }

      function addJungleVine(ax, ay, az, length) {
        const vGrp = new THREE.Group();
        vGrp.position.set(ax, ay, az);
        const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, length, 6), matVineRope);
        rope.position.y = -length * 0.5;
        vGrp.add(rope);
        // Alternating glossy vine leaves along the liana
        const leafCount = Math.max(4, Math.floor(length / 1.9));
        for (let li = 1; li < leafCount; li++) {
          const ly = -(li / leafCount) * (length - 0.8);
          const lf = new THREE.Mesh(vLeafGeo, matVineLeaf);
          const side = li % 2 === 0 ? 1 : -1;
          lf.position.set(side * 0.34, ly, ((li % 3) - 1) * 0.22);
          lf.rotation.z = side * 1.15;
          lf.rotation.y = li * 1.1;
          vGrp.add(lf);
        }
        // Bright golden grab knot near bottom so players spot swinging vines instantly!
        const gripLen = Math.max(3.2, length - 1.3);
        const knot = new THREE.Mesh(vKnotGeo, matVineKnot);
        knot.position.y = -gripLen;
        vGrp.add(knot);
        scene.add(vGrp);
        const vine = {
          id: 'jv_' + (vineIdSeq++),
          anchorX: ax, anchorY: ay, anchorZ: az,
          length, gripLen,
          bottomY: ay - length,
          grabY: ay - gripLen,
          phase: (vineIdSeq * 1.37) % (Math.PI * 2),
          group: vGrp,
          activePlayerSwing: false
        };
        jungleVines.push(vine);
        return vine;
      }

      function addCanopyBranch(x1, z1, x2, z2, branchY, vinesOnBranch = 1) {
        const dx = x2 - x1, dz = z2 - z1;
        const len = Math.hypot(dx, dz) || 1;
        const mx = (x1 + x2) * 0.5, mz = (z1 + z2) * 0.5;
        const bGrp = new THREE.Group();
        bGrp.position.set(mx, branchY, mz);
        bGrp.rotation.y = Math.atan2(dx, dz);

        // Thick gnarled horizontal branch bough (walkable on top!)
        const bough = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.82, len + 1.4, 7), matMossBranch);
        bough.rotation.x = Math.PI / 2;
        bough.castShadow = true;
        bGrp.add(bough);
        // Flat mossy top strip & leafy sprigs along the branch
        const mossStrip = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, len * 0.92), matBrightLeaf);
        mossStrip.position.y = 0.62;
        bGrp.add(mossStrip);
        for (let f = -1; f <= 1; f += 2) {
          const sprig = new THREE.Mesh(new THREE.DodecahedronGeometry(1.55, 0), matCanopyLeaf);
          sprig.scale.set(1.2, 0.65, 1.3);
          sprig.position.set(f * 1.15, 0.45, f * len * 0.22);
          bGrp.add(sprig);
        }
        scene.add(bGrp);
        jungleBranches.push({ x1, z1, x2, z2, y: branchY + 0.72, r: 1.55, len });

        // Hang 1–2 swinging jungle vines from this tree branch down to grab height!
        for (let vi = 0; vi < vinesOnBranch; vi++) {
          const frac = vinesOnBranch === 1 ? 0.5 : (vi === 0 ? 0.34 : 0.66);
          const vx = x1 + dx * frac;
          const vz = z1 + dz * frac;
          const gy = getHeight(vx, vz);
          const targetBottom = Math.max(WATER_Y + 2.2, gy + 2.8);
          const vLen = Math.max(5.5, Math.min(15.5, branchY - targetBottom));
          addJungleVine(vx, branchY, vz, vLen);
        }
      }

      // 1) HERO JUNGLE VINE CANOPY TRAIL right at JUNGLE_CANOPY_POS (-1780, -1020) — 10 Giant Kapok Trees, 9 Walkable Tree Branches & 16 Swinging Vines!
      const heroNodes = [
        [JUNGLE_CANOPY_POS.x - 42, JUNGLE_CANOPY_POS.z + 16, 21, 13.5],
        [JUNGLE_CANOPY_POS.x - 24, JUNGLE_CANOPY_POS.z + 6,  22, 14.2],
        [JUNGLE_CANOPY_POS.x - 6,  JUNGLE_CANOPY_POS.z - 4,  23, 14.8],
        [JUNGLE_CANOPY_POS.x + 12, JUNGLE_CANOPY_POS.z - 12, 22, 14.5],
        [JUNGLE_CANOPY_POS.x + 30, JUNGLE_CANOPY_POS.z - 4,  23, 15.0],
        [JUNGLE_CANOPY_POS.x + 48, JUNGLE_CANOPY_POS.z + 10, 22, 14.0],
        [JUNGLE_CANOPY_POS.x + 36, JUNGLE_CANOPY_POS.z + 28, 22, 13.8],
        [JUNGLE_CANOPY_POS.x + 16, JUNGLE_CANOPY_POS.z + 34, 21, 13.5],
        [JUNGLE_CANOPY_POS.x - 6,  JUNGLE_CANOPY_POS.z + 26, 22, 14.0],
        [JUNGLE_CANOPY_POS.x - 26, JUNGLE_CANOPY_POS.z + 28, 21, 13.4]
      ];
      const heroGroundY = heroNodes.map(([nx, nz, th]) => addCanopyKapok(nx, nz, th));
      for (let hi = 0; hi < heroNodes.length; hi++) {
        const a = heroNodes[hi], b = heroNodes[(hi + 1) % heroNodes.length];
        const bY = Math.max(heroGroundY[hi], heroGroundY[(hi + 1) % heroNodes.length]) + Math.min(a[3], b[3]);
        addCanopyBranch(a[0], a[1], b[0], b[1], bY, hi % 2 === 0 ? 2 : 1);
      }
      // Cross-canopy branch right through the middle of the hero trail + center vine!
      {
        const a = heroNodes[2], b = heroNodes[7];
        const bY = Math.max(heroGroundY[2], heroGroundY[7]) + 14.2;
        addCanopyBranch(a[0], a[1], b[0], b[1], bY, 2);
      }
      // Wooden Canopy Signpost at Trail Entrance
      const canopySign = makeSignMesh('🌿 JUNGLE VINE CANOPY · SWING! 🐒', '#14532d', '#bbf7d0', 11.5, 2.5);
      const sgy = getHeight(JUNGLE_CANOPY_POS.x - 20, JUNGLE_CANOPY_POS.z + 20);
      canopySign.position.set(JUNGLE_CANOPY_POS.x - 20, sgy + 5.2, JUNGLE_CANOPY_POS.z + 20);
      scene.add(canopySign);

      // 2) 26 SCATTERED JUNGLE TREE-BRANCH & SWINGING-VINE CLUSTERS across the wider Jungle Biome!
      let jRng = 7719;
      const jRand = () => { jRng = (jRng * 16807) % 2147483647; return (jRng - 1) / 2147483646; };
      let builtClusters = 0;
      for (let attempt = 0; attempt < 260 && builtClusters < 26; attempt++) {
        const cx = -2380 + jRand() * 1950;
        const cz = -1820 + jRand() * 1450;
        if (getBiome(cx, cz) !== 'jungle' || !isClearLand(cx, cz)) continue;
        if (Math.hypot(cx - JUNGLE_CANOPY_POS.x, cz - JUNGLE_CANOPY_POS.z) < 88) continue;
        const ang = jRand() * Math.PI * 2;
        const span = 15 + jRand() * 8;
        const x1 = cx - Math.cos(ang) * span * 0.5, z1 = cz - Math.sin(ang) * span * 0.5;
        const x2 = cx + Math.cos(ang) * span * 0.5, z2 = cz + Math.sin(ang) * span * 0.5;
        if (!isClearLand(x1, z1) || !isClearLand(x2, z2)) continue;
        const y1 = addCanopyKapok(x1, z1, 19 + jRand() * 5);
        const y2 = addCanopyKapok(x2, z2, 19 + jRand() * 5);
        const bY = Math.max(y1, y2) + 12.2 + jRand() * 2.8;
        addCanopyBranch(x1, z1, x2, z2, bY, 1);
        builtClusters++;
      }
    }

    function getNearestVine(x, y, z, maxDist = 9.5, excludeId = null) {
      let best = null, bestD = maxDist;
      for (let i = 0; i < jungleVines.length; i++) {
        const v = jungleVines[i];
        if (excludeId && v.id === excludeId) continue;
        const hd = Math.hypot(x - v.anchorX, z - v.anchorZ);
        if (hd > bestD) continue;
        // Must be below anchor and within generous vertical reach of the hanging vine!
        if (y > v.anchorY + 2.5 || y < v.bottomY - 5.5) continue;
        bestD = hd; best = v;
      }
      return best;
    }

    function getBranchFloorAt(x, y, z) {
      let bestY = null;
      for (let i = 0; i < jungleBranches.length; i++) {
        const b = jungleBranches[i];
        if (Math.abs(y - b.y) > 2.6 && y < b.y - 1.2) continue;
        const vx = b.x2 - b.x1, vz = b.z2 - b.z1;
        const lenSq = vx * vx + vz * vz || 1;
        const t = Math.max(0, Math.min(1, ((x - b.x1) * vx + (z - b.z1) * vz) / lenSq));
        const px = b.x1 + vx * t, pz = b.z1 + vz * t;
        if (Math.hypot(x - px, z - pz) <= b.r + 0.55) {
          if (y >= b.y - 1.4 && (bestY === null || b.y > bestY)) bestY = b.y;
        }
      }
      return bestY;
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
      scene.add(sg); addCollider(lm.x, lm.z, 12.8, getHeight(lm.x, lm.z) + 34);

      const aGeo = new THREE.PlaneGeometry(520, 62, 36, 4);
      const aMat = new THREE.MeshBasicMaterial({ color: '#2dd4bf', transparent: true, opacity: 0.34, side: THREE.DoubleSide, fog: false, depthWrite: false });
      aurora = new THREE.Mesh(aGeo, aMat);
      aurora.position.set(420, 118, -520); aurora.rotation.y = -0.35;
      scene.add(aurora);
    }

    // 7c. Great Golden Pyramid with Twin Golden Obelisks & Temple Gateway
    {
      const lm = LANDMARKS[2], py = getHeight(lm.x, lm.z), pg = new THREE.Group(); pg.position.set(lm.x, py, lm.z);
      const pyr = new THREE.Mesh(new THREE.ConeGeometry(26, 32, 4), matSandstone);
      pyr.rotation.y = Math.PI / 4; pyr.position.y = 16; pyr.castShadow = true; pg.add(pyr);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(5.0, 6.2, 4), matGold);
      cap.rotation.y = Math.PI / 4; cap.position.y = 29; pg.add(cap);
      [-10, 10].forEach(ox => {
        const ob = new THREE.Mesh(new THREE.BoxGeometry(2.4, 13.5, 2.4), matSandstone);
        ob.position.set(ox, 6.75, 24); ob.castShadow = true; pg.add(ob);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(1.7, 3.2, 4), matGold);
        tip.rotation.y = Math.PI / 4; tip.position.set(ox, 15.1, 24); pg.add(tip);
        addCollider(lm.x + ox, lm.z + 24, 1.8, py + 17);
      });
      scene.add(pg); addBoxCollider(lm.x, lm.z, 18.8, 18.8, py + 32);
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
    [[2680, 120, 28], [3120, 360, 24], [2560, 580, 22], [3380, -180, 26]].forEach(([lx, lz, lr]) => {
      const ly = getHeight(lx, lz);
      const pool = new THREE.Mesh(new THREE.CylinderGeometry(lr, lr * 1.05, 0.45, 16), matLava);
      pool.position.set(lx, ly + 0.15, lz); scene.add(pool);
    });
    // 7e. BIOME LANDMARK: 💎 Grand Amethyst Crystal Citadel (Guarded by 👑 Crystal T-Rex Titan!)
    {
      const lm = LANDMARKS[3], cy = getHeight(lm.x, lm.z), cg = new THREE.Group(); cg.position.set(lm.x, cy, lm.z);
      const matAmethyst = new THREE.MeshStandardMaterial({ color: '#a855f7', emissive: '#7c3aed', emissiveIntensity: 0.62, roughness: 0.16, metalness: 0.35 });
      const matCyanCry  = new THREE.MeshStandardMaterial({ color: '#22d3ee', emissive: '#06b6d4', emissiveIntensity: 0.70, roughness: 0.14, metalness: 0.38 });
      const matPinkCry  = new THREE.MeshStandardMaterial({ color: '#f472b6', emissive: '#db2777', emissiveIntensity: 0.58, roughness: 0.18, metalness: 0.32 });
      // Stepped Obsidian & Crystal Hexagonal Temple Platform
      const dais1 = new THREE.Mesh(new THREE.CylinderGeometry(28, 32, 2.2, 8), matObsidian);
      dais1.position.y = 1.1; dais1.receiveShadow = true; cg.add(dais1);
      const dais2 = new THREE.Mesh(new THREE.CylinderGeometry(20, 23, 2.4, 8), matStone);
      dais2.position.y = 3.2; dais2.receiveShadow = true; cg.add(dais2);
      const runeRing = new THREE.Mesh(new THREE.TorusGeometry(17.5, 0.45, 8, 28), matCyanCry);
      runeRing.rotation.x = Math.PI / 2; runeRing.position.y = 4.5; cg.add(runeRing);
      // Giant Central Levitating Prism Obelisk + Halo Ring
      const mainCry = new THREE.Mesh(new THREE.OctahedronGeometry(9.8, 0), matCyanCry);
      mainCry.scale.set(0.82, 2.8, 0.82); mainCry.position.y = 26; mainCry.castShadow = true; cg.add(mainCry);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(11.5, 0.55, 8, 24), matAmethyst);
      halo.rotation.x = Math.PI / 2.3; halo.position.y = 26; cg.add(halo);
      // 8 Inner Arching Crystal Spires + 12 Outer Dramatic Crystal Geode Clusters framing the Citadel!
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const sub = new THREE.Mesh(new THREE.ConeGeometry(3.8, 20 + (i % 3) * 6, 6), i % 2 ? matAmethyst : matCyanCry);
        sub.position.set(Math.cos(a) * 15.5, 11.5, Math.sin(a) * 15.5); sub.rotation.z = Math.cos(a) * -0.20; sub.rotation.x = Math.sin(a) * 0.20;
        sub.castShadow = true; cg.add(sub);
      }
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + 0.12;
        const rad = 36 + (i % 3) * 14;
        const px = Math.cos(a) * rad, pz = Math.sin(a) * rad;
        const baseRock = new THREE.Mesh(new THREE.DodecahedronGeometry(4.2 + (i % 3) * 1.4, 0), matObsidian);
        baseRock.scale.set(1.2, 0.72, 1.1); baseRock.position.set(px, 1.8, pz); cg.add(baseRock);
        addCollider(lm.x + px, lm.z + pz, 4.8 + (i % 3) * 1.2, cy + 16);
        for (let k = 0; k < 3; k++) {
          const ka = a + (k - 1) * 0.85;
          const shard = new THREE.Mesh(
            new THREE.ConeGeometry(1.7 + (k % 2) * 0.6, 9.5 + ((i + k) % 4) * 3.8, 6),
            k === 0 ? matCyanCry : k === 1 ? matAmethyst : matPinkCry
          );
          shard.position.set(px + Math.cos(ka) * 2.1, 5.2 + (k % 2) * 1.8, pz + Math.sin(ka) * 2.1);
          shard.rotation.set(Math.sin(ka) * 0.28, ka, -Math.cos(ka) * 0.28);
          cg.add(shard);
        }
      }
      const cLight = new THREE.PointLight('#22d3ee', 2.4, 120, 1.25);
      cLight.position.set(0, 28, 0); cg.add(cLight);
      scene.add(cg); addCollider(lm.x, lm.z, 20.5, cy + 36);
    }

    // 7f. NEW GOLDEN SAVANNA LANDMARK: 🦁 Pride Rock Kopje (Overlooking the Savanna Watering Hole, guarded by 👑 Savanna Emperor Lion!)
    {
      const lm = LANDMARKS[4], pry = getHeight(lm.x, lm.z), pr = new THREE.Group(); pr.position.set(lm.x, pry, lm.z);
      const matKopje = new THREE.MeshStandardMaterial({ color: '#b4653a', roughness: 0.92 });
      const matKopjeHi = new THREE.MeshStandardMaterial({ color: '#d48d56', roughness: 0.88 });
      const matKopjeDark = new THREE.MeshStandardMaterial({ color: '#6b3a22', roughness: 0.95 });
      const matAcaciaLeaf = new THREE.MeshStandardMaterial({ color: '#5c8c2c', roughness: 0.84 });

      // Broad stepped African sandstone kopje base
      const base1 = new THREE.Mesh(new THREE.CylinderGeometry(22, 29, 6.8, 9), matKopje);
      base1.position.y = 3.2; base1.castShadow = true; base1.receiveShadow = true; pr.add(base1);
      const base2 = new THREE.Mesh(new THREE.CylinderGeometry(14.5, 20.5, 7.6, 8), matKopjeHi);
      base2.position.set(3.0, 9.2, -2.5); base2.castShadow = true; base2.receiveShadow = true; pr.add(base2);
      // Iconic dramatic slanted Pride Rock promontory jutting out toward the Savanna Watering Hole (SW)!
      const jut = new THREE.Mesh(new THREE.BoxGeometry(24, 4.4, 11.5), matKopjeHi);
      jut.position.set(-10.5, 14.2, 6.5);
      jut.rotation.set(0.10, 0.56, -0.24);
      jut.castShadow = true; jut.receiveShadow = true; pr.add(jut);
      // High jagged rear granite spire backing the promontory
      const backPeak = new THREE.Mesh(new THREE.ConeGeometry(9.2, 16.5, 7), matKopje);
      backPeak.position.set(8.5, 18.5, -6.5); backPeak.castShadow = true; pr.add(backPeak);
      // Shaded Lion's Den Cave Arch underneath the promontory
      const cave = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, 7.5, 8), matKopjeDark);
      cave.rotation.z = Math.PI / 2; cave.rotation.y = 0.55;
      cave.position.set(-8.2, 3.0, 6.8); pr.add(cave);
      // Ring of sun-baked sandstone kopje boulders framing the outcrop
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rad = 24 + (i % 3) * 4.5;
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(3.2 + (i % 3) * 1.1, 0), i % 2 ? matKopje : matKopjeHi);
        rock.scale.set(1.3, 0.72, 1.1);
        rock.position.set(Math.cos(a) * rad, 1.6, Math.sin(a) * rad);
        rock.castShadow = true; pr.add(rock);
        addCollider(lm.x + Math.cos(a) * rad, lm.z + Math.sin(a) * rad, 3.6 + (i % 3) * 0.9, pry + 6);
      }
      // Iconic Flat-Topped Umbrella Acacia Guardian Tree beside Pride Rock
      const gTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.9, 11.5, 7), matBark);
      gTrunk.position.set(-22, 5.7, -14); gTrunk.rotation.z = 0.14; gTrunk.castShadow = true; pr.add(gTrunk);
      const gCanopy = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 5.2, 2.2, 9), matAcaciaLeaf);
      gCanopy.position.set(-23.2, 12.2, -14); gCanopy.castShadow = true; pr.add(gCanopy);
      const gCanopy2 = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 3.8, 1.8, 8), matAcaciaLeaf);
      gCanopy2.position.set(-19.5, 13.6, -12.2); pr.add(gCanopy2);
      // Warm Golden Sunbeam beacon atop the promontory
      const prLight = new THREE.PointLight('#fbbf24', 1.8, 95, 1.3);
      prLight.position.set(-12, 20, 8); pr.add(prLight);

      scene.add(pr); addCollider(lm.x, lm.z, 28.5, pry + 24);
    }

    // 7g. 💦 5 SCENIC ANIMATED 3D GEOLOGICAL WATERFALLS, NATURAL STONE ARCHES & MOUNTAIN CRAGS!
    {
      const matMossRock = new THREE.MeshStandardMaterial({ map: tex.stone, color: '#5c6b57', roughness: 0.92 });
      const matFoam = new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.78 });
      const matArchStone = new THREE.MeshStandardMaterial({ map: tex.stone, color: '#9a7b56', roughness: 0.9 });

      WATERFALLS.forEach((wf, wfi) => {
        const wy = getHeight(wf.x, wf.z);
        const grp = new THREE.Group();
        grp.position.set(wf.x, wy, wf.z);
        grp.rotation.y = wf.rotY;

        // Tiered rocky cliff bluff behind waterfall
        const cliffMain = new THREE.Mesh(new THREE.DodecahedronGeometry(wf.w * 1.15, 0), matMossRock);
        cliffMain.scale.set(1.45, wf.h / (wf.w * 1.3), 1.05);
        cliffMain.position.set(0, wf.h * 0.48, -wf.w * 0.75);
        cliffMain.castShadow = true; cliffMain.receiveShadow = true;
        grp.add(cliffMain);
        [-1, 1].forEach(side => {
          const shoulder = new THREE.Mesh(new THREE.DodecahedronGeometry(wf.w * 0.68, 0), matStone);
          shoulder.scale.set(0.95, wf.h / (wf.w * 1.55), 0.95);
          shoulder.position.set(side * (wf.w * 0.82), wf.h * 0.36, -wf.w * 0.32);
          shoulder.castShadow = true; grp.add(shoulder);
        });

        // Shimmering Animated Falling Water Curtain!
        const fallMat = new THREE.MeshStandardMaterial({
          color: wf.col, emissive: '#0284c7', emissiveIntensity: 0.45,
          transparent: true, opacity: 0.86, roughness: 0.12, side: THREE.DoubleSide
        });
        const curtain = new THREE.Mesh(new THREE.BoxGeometry(wf.w * 0.82, wf.h, 0.75), fallMat);
        curtain.position.set(0, wf.h * 0.5, 0.35);
        grp.add(curtain);

        // Sparkling white splash pool & animated mist foam ring at base!
        const pool = new THREE.Mesh(
          new THREE.CylinderGeometry(wf.w * 1.05, wf.w * 1.12, 0.35, 18),
          new THREE.MeshStandardMaterial({ color: '#0ea5e9', emissive: '#0284c7', emissiveIntensity: 0.25, roughness: 0.12, transparent: true, opacity: 0.88 })
        );
        pool.position.set(0, 0.24, wf.w * 0.62);
        grp.add(pool);

        const foamRing = new THREE.Mesh(new THREE.TorusGeometry(wf.w * 0.48, 0.45, 7, 18), matFoam);
        foamRing.rotation.x = Math.PI / 2;
        foamRing.position.set(0, 0.55, wf.w * 0.32);
        grp.add(foamRing);

        // Mossy boulders & waterfall landmark plaque
        for (let b = 0; b < 5; b++) {
          const ba = -1.2 + b * 0.6;
          const bld = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 + (b % 2) * 0.6, 0), matMossRock);
          bld.position.set(Math.sin(ba) * (wf.w * 1.1), 0.9, wf.w * 0.6 + Math.cos(ba) * (wf.w * 0.85));
          grp.add(bld);
        }
        scene.add(grp);
        // Solid colliders for main waterfall mountain cliff + both flanking rock shoulders!
        const cSin = Math.sin(wf.rotY), cCos = Math.cos(wf.rotY);
        addCollider(wf.x - cSin * wf.w * 0.75, wf.z - cCos * wf.w * 0.75, wf.w * 1.45, wy + wf.h);
        [-1, 1].forEach(side => {
          const lx = side * wf.w * 0.82, lz = -wf.w * 0.32;
          const sx = wf.x + lx * cCos + lz * cSin;
          const sz = wf.z - lx * cSin + lz * cCos;
          addCollider(sx, sz, wf.w * 0.76, wy + wf.h * 0.85);
        });
        waterfallAnims.push({ curtain, foamRing, phase: wfi * 1.3 });
      });

      // 🪨 5 Dramatic Natural Geological Rock Arches overlooking Mountains & Ditches!
      [
        { x: 595, z: -180, rotY: 0.4,  span: 18, h: 12 }, // Over Meadow Trail Ditch!
        { x: 1240, z: 180, rotY: -0.5, span: 22, h: 14 }, // Over Savanna Red Gorge!
        { x: -40, z: 1020, rotY: 0.25, span: 24, h: 15 }, // Over Desert Sunburst Canyon!
        { x: -1130, z: -700, rotY: -0.3, span: 20, h: 13 }, // Over Mossy Jungle Ravine!
        { x: -2130, z: -1360, rotY: 0.7, span: 20, h: 14 }  // Over Crystal Fault Trench!
      ].forEach(ar => {
        const ay = getHeight(ar.x, ar.z);
        const ag = new THREE.Group(); ag.position.set(ar.x, ay, ar.z); ag.rotation.y = ar.rotY;
        const aSin = Math.sin(ar.rotY), aCos = Math.cos(ar.rotY);
        [-ar.span * 0.46, ar.span * 0.46].forEach(px => {
          const pier = new THREE.Mesh(new THREE.DodecahedronGeometry(3.6, 0), matArchStone);
          pier.scale.set(1.0, ar.h / 5.2, 1.15);
          pier.position.set(px, ar.h * 0.42, 0); pier.castShadow = true; ag.add(pier);
          addCollider(ar.x + px * aCos, ar.z - px * aSin, 4.1, ay + ar.h);
        });
        const bridgeSpan = new THREE.Mesh(new THREE.BoxGeometry(ar.span * 1.05, 3.2, 4.4), matArchStone);
        bridgeSpan.position.set(0, ar.h * 0.88, 0); bridgeSpan.castShadow = true; ag.add(bridgeSpan);
        scene.add(ag);
      });
    }

    // 7h. 🌿🌴 MORE NATURAL RAINFOREST FLOOR: 480 INSTANCED TROPICAL BROADLEAF FERNS & 55 MOSSY FALLEN JUNGLE LOGS!
    {
      const jFloorRng = makeRng(20270102);
      const fernMax = 480;
      const fernGeo = new THREE.ConeGeometry(1.95, 1.25, 5);
      const fernMat = new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.82 });
      const fernMesh = new THREE.InstancedMesh(fernGeo, fernMat, fernMax);
      const fDummy = new THREE.Object3D();
      const fCol = new THREE.Color();
      let fIdx = 0;
      for (let i = 0; i < 2400 && fIdx < fernMax; i++) {
        const fx = -2380 + jFloorRng() * 2150;
        const fz = -1820 + jFloorRng() * 2150;
        if (getBiome(fx, fz) !== 'jungle' || isWaterAt(fx, fz) || isOnIntercityRoad(fx, fz, 12)) continue;
        const fy = getHeight(fx, fz);
        if (fy < WATER_Y + 0.6) continue;
        const sc = 0.72 + jFloorRng() * 1.15;
        fDummy.position.set(fx, fy + 0.35 * sc, fz);
        fDummy.rotation.set(0.18 * (jFloorRng() - 0.5), jFloorRng() * Math.PI * 2, 0.18 * (jFloorRng() - 0.5));
        fDummy.scale.set(sc * 1.35, sc * 0.52, sc * 1.35);
        fDummy.updateMatrix();
        fernMesh.setMatrixAt(fIdx, fDummy.matrix);
        fCol.set(jFloorRng() < 0.5 ? '#15803d' : jFloorRng() < 0.8 ? '#22c55e' : '#166534');
        fernMesh.setColorAt(fIdx, fCol);
        fIdx++;
      }
      fernMesh.count = fIdx;
      fernMesh.instanceMatrix.needsUpdate = true;
      if (fernMesh.instanceColor) fernMesh.instanceColor.needsUpdate = true;
      scene.add(fernMesh);

      // 55 Mossy Fallen Jungle Logs with Glowing Forest Shelf Mushrooms!
      const matMossLog = new THREE.MeshStandardMaterial({ map: tex.bark, color: '#4d5d2b', roughness: 0.94 });
      const matShelfShroom = new THREE.MeshStandardMaterial({ color: '#fde68a', emissive: '#ca8a04', emissiveIntensity: 0.25, roughness: 0.6 });
      let logsBuilt = 0;
      for (let i = 0; i < 420 && logsBuilt < 55; i++) {
        const lx = -2250 + jFloorRng() * 1950;
        const lz = -1680 + jFloorRng() * 1950;
        if (getBiome(lx, lz) !== 'jungle' || isWaterAt(lx, lz) || isOnIntercityRoad(lx, lz, 12)) continue;
        const ly = getHeight(lx, lz);
        if (ly < WATER_Y + 0.8) continue;
        const len = 5.2 + jFloorRng() * 5.8;
        const rLog = 0.52 + jFloorRng() * 0.34;
        const lg = new THREE.Group();
        lg.position.set(lx, ly + rLog * 0.72, lz);
        lg.rotation.y = jFloorRng() * Math.PI * 2;
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(rLog * 0.85, rLog, len, 7), matMossLog);
        trunk.rotation.z = Math.PI / 2; trunk.castShadow = true; lg.add(trunk);
        for (let m = -1; m <= 1; m += 2) {
          const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.22, 0.16, 7), matShelfShroom);
          sh.position.set(m * len * 0.22, rLog * 0.55, rLog * 0.65); lg.add(sh);
        }
        scene.add(lg);
        logsBuilt++;
      }
    }

    // 7i. 🧪 MASSIVE SECRET EVIL SCIENTIST BIO-LAB COMPOUND (Deep Inside Shadowpine Mega-Forest, >4,190m from Pawville!)
    const labAnim = { radarDish: null, podRings: [], bioVats: [], playerCellBar: null, beaconLights: [] };
    {
      const lx = SECRET_LAB_POS.x, lz = SECRET_LAB_POS.z, ly = SECRET_LAB_POS.baseH;
      const matLabWall   = new THREE.MeshStandardMaterial({ color: '#1e293b', map: tex.stone, roughness: 0.55, metalness: 0.35 });
      const matLabSteel  = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.35, metalness: 0.65 });
      const matLabFloor  = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.42, metalness: 0.25 });
      const matBioGreen  = new THREE.MeshStandardMaterial({ color: '#22c55e', emissive: '#16a34a', emissiveIntensity: 1.15, transparent: true, opacity: 0.85, roughness: 0.15 });
      const matBioCyan   = new THREE.MeshStandardMaterial({ color: '#22d3ee', emissive: '#06b6d4', emissiveIntensity: 0.95, transparent: true, opacity: 0.82, roughness: 0.15 });
      const matLaserRed  = new THREE.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.78 });
      const matHazardYel = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.45 });

      // Wide reinforced concrete compound tarmac (124m × 104m!)
      const tarmac = new THREE.Mesh(new THREE.BoxGeometry(124, 0.35, 104), matLabFloor);
      tarmac.position.set(lx, ly + 0.12, lz); tarmac.receiveShadow = true; scene.add(tarmac);

      // Perimeter security fence (open 22m-wide South Vehicle Entry Gate for the 10-Animal Capture Van!)
      const fRx = 60, fRz = 50, fH = 6.2;
      const makeFenceWall = (fx, fz, fw, fd) => {
        const w = new THREE.Mesh(new THREE.BoxGeometry(fw, fH, fd), matLabSteel);
        w.position.set(lx + fx, ly + fH / 2, lz + fz); w.castShadow = true; scene.add(w);
        const glow = new THREE.Mesh(new THREE.BoxGeometry(fw + 0.08, 0.32, fd + 0.08), matBioGreen);
        glow.position.set(lx + fx, ly + fH + 0.15, lz + fz); scene.add(glow);
        addBoxCollider(lx + fx, lz + fz, fw / 2, fd / 2, ly + fH + 1.5);
      };
      makeFenceWall(0, -fRz, fRx * 2, 0.9);
      makeFenceWall(-fRx, 0, 0.9, fRz * 2);
      makeFenceWall(fRx, 0, 0.9, fRz * 2);
      makeFenceWall(-35.5, fRz, 49, 0.9);
      makeFenceWall(35.5, fRz, 49, 0.9);

      // Glowing Top-Secret Entry Gate Arch
      [-11.5, 11.5].forEach(gx => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(1.8, 9.6, 1.8), matLabWall);
        post.position.set(lx + gx, ly + 4.8, lz + fRz); scene.add(post);
        const bcn = new THREE.Mesh(new THREE.SphereGeometry(0.62, 8, 8), matBioGreen);
        bcn.position.set(lx + gx, ly + 10.1, lz + fRz); scene.add(bcn);
        labAnim.beaconLights.push(bcn);
      });
      const gateBeam = new THREE.Mesh(new THREE.BoxGeometry(25, 1.6, 1.8), matLabWall);
      gateBeam.position.set(lx, ly + 9.2, lz + fRz); scene.add(gateBeam);
      const gateSign = makeSignMesh('🧪 TOP SECRET BIO-LAB · NO TRESPASSING ☢️', '#052e16', '#4ade80', 22.0, 2.8);
      gateSign.position.set(lx, ly + 9.2, lz + fRz + 1.05); scene.add(gateSign);

      // 4 High-Tech Perimeter Watch Towers with Toxic Green Searchlight Beacons
      [[-58, -48], [58, -48], [-58, 48], [58, 48]].forEach(([tx, tz]) => {
        const tw = new THREE.Group(); tw.position.set(lx + tx, ly + 0.2, lz + tz);
        const sh = new THREE.Mesh(new THREE.BoxGeometry(4.2, 12.5, 4.2), matLabWall);
        sh.position.y = 6.25; sh.castShadow = true; tw.add(sh);
        const cab = new THREE.Mesh(new THREE.BoxGeometry(6.2, 3.6, 6.2), matLabSteel);
        cab.position.y = 14.0; tw.add(cab);
        const lightTop = new THREE.Mesh(new THREE.SphereGeometry(0.85, 8, 8), matBioGreen);
        lightTop.position.y = 16.5; tw.add(lightTop);
        labAnim.beaconLights.push(lightTop);
        scene.add(tw); addBoxCollider(lx + tx, lz + tz, 2.8, 2.8, ly + 17);
      });

      // GIANT ENTERABLE MAIN RESEARCH FACILITY (72m × 52m × 11m interior + Upper Bio-Reactor Superstructure!)
      const labGrp = new THREE.Group();
      labGrp.position.set(lx, ly + 0.2, lz - 4);
      buildEnterableGroundShell(labGrp, lx, lz - 4, ly + 0.2, 72, 52, 10.6, matLabWall, 0, 12.0, 6.8, 'lobby', ly + 22);

      // Upper 2nd Story Science Superstructure + Twin Glowing Bio-Reactor Domes + Spinning Radar Dish!
      const upper = new THREE.Mesh(new THREE.BoxGeometry(64, 7.5, 44), matLabSteel);
      upper.position.set(0, 14.5, 0); upper.castShadow = true; labGrp.add(upper);
      const hazardBand = new THREE.Mesh(new THREE.BoxGeometry(72.6, 0.75, 52.6), matHazardYel);
      hazardBand.position.set(0, 10.8, 0); labGrp.add(hazardBand);
      const labFrontSign = makeSignMesh('☢️ DR. VEX SECRET MUTATION LABORATORY 🧪', '#020617', '#4ade80', 30.0, 3.6);
      labFrontSign.position.set(0, 14.8, 22.3); labGrp.add(labFrontSign);

      [-18, 18].forEach(dx => {
        const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 9.2, 2.5, 16), matLabWall);
        domeBase.position.set(dx, 19.5, -4); labGrp.add(domeBase);
        const domeGlow = new THREE.Mesh(new THREE.SphereGeometry(7.8, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), matBioGreen);
        domeGlow.position.set(dx, 20.6, -4); labGrp.add(domeGlow);
        labAnim.bioVats.push(domeGlow);
      });
      // Spinning Rooftop Radar Dish
      const radarGrp = new THREE.Group();
      radarGrp.position.set(0, 19.0, -6);
      const rMast = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.9, 5.5, 8), matLabSteel);
      rMast.position.y = 2.75; radarGrp.add(rMast);
      const rDish = new THREE.Mesh(new THREE.ConeGeometry(4.8, 2.2, 12, 1, true), matLabSteel);
      rDish.rotation.x = Math.PI * 0.35; rDish.position.set(0, 6.2, 1.4); radarGrp.add(rDish);
      const rTip = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 8), matBioCyan);
      rTip.position.set(0, 6.6, 2.6); radarGrp.add(rTip);
      labGrp.add(radarGrp);
      labAnim.radarDish = radarGrp;

      // 6 Glowing Vertical Bio-Specimen Vats along the Indoor Main Corridor!
      [-28, -20, -12, 4, 12, 28].forEach((vx, vi) => {
        const vat = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 6.8, 12), vi % 2 === 0 ? matBioGreen : matBioCyan);
        vat.position.set(vx, 3.6, 16); labGrp.add(vat);
        const capB = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.5, 12), matLabSteel);
        capB.position.set(vx, 0.3, 16); labGrp.add(capB);
        const capT = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.5, 12), matLabSteel);
        capT.position.set(vx, 7.1, 16); labGrp.add(capT);
        labAnim.bioVats.push(vat);
      });
      scene.add(labGrp);

      // 5 INDOOR LASER-BARRED ANIMAL CONTAINMENT CELLS (Cell 2 = Player Holding Cell!)
      LAB_CELLS.forEach(cell => {
        const cg = new THREE.Group();
        cg.position.set(cell.cx, ly + 0.3, cell.cz);
        const pad = new THREE.Mesh(new THREE.BoxGeometry(cell.hw * 2, 0.16, cell.hd * 2), cell.isPlayerCell ? matHazardYel : matLabSteel);
        pad.position.y = 0.08; cg.add(pad);
        // Back & side titanium walls
        const bw = new THREE.Mesh(new THREE.BoxGeometry(cell.hw * 2, 4.6, 0.28), matLabSteel);
        bw.position.set(0, 2.3, -cell.hd); cg.add(bw);
        [-cell.hw, cell.hw].forEach(sx => {
          const sw = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.6, cell.hd * 2), matLabSteel);
          sw.position.set(sx, 2.3, 0); cg.add(sw);
        });
        // Glowing red laser containment bars across front!
        const barGrp = new THREE.Group();
        for (let b = -3; b <= 3; b++) {
          const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.4, 6), matLaserRed);
          bar.position.set(b * (cell.hw * 0.28), 2.2, cell.hd); barGrp.add(bar);
        }
        cg.add(barGrp);
        if (cell.isPlayerCell) labAnim.playerCellBar = barGrp;
        const cSign = makeSignMesh(cell.isPlayerCell ? '🔒 SUBJECT CELL #3' : `🔒 CELL #${cell.idx + 1}`, '#0f172a', cell.isPlayerCell ? '#facc15' : '#38bdf8', 5.4, 0.95);
        cSign.position.set(0, 5.1, cell.hd); cg.add(cSign);
        scene.add(cg);
      });

      // INDOOR MUTAGEN EXPERIMENT CHAMBER (East Wing — Massive Glowing Bio-Pod + Pulsing Rings!)
      {
        const ch = LAB_CHAMBER_POS;
        const chG = new THREE.Group(); chG.position.set(ch.x, ly + 0.3, ch.z);
        const dais = new THREE.Mesh(new THREE.CylinderGeometry(ch.r, ch.r + 0.6, 0.55, 20), matLabSteel);
        dais.position.y = 0.28; chG.add(dais);
        const coreCol = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 8.8, 16, 1, true), matBioGreen);
        coreCol.position.y = 4.6; chG.add(coreCol);
        for (let ri = 0; ri < 3; ri++) {
          const ring = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.26, 8, 24), ri === 1 ? matBioCyan : matBioGreen);
          ring.rotation.x = Math.PI / 2;
          ring.position.y = 1.8 + ri * 2.6;
          chG.add(ring);
          labAnim.podRings.push({ mesh: ring, baseY: 1.8 + ri * 2.6, phase: ri * 2.1 });
        }
        const chSign = makeSignMesh('☢️ EXPERIMENT CHAMBER 🧪', '#052e16', '#4ade80', 8.5, 1.35);
        chSign.position.set(0, 9.2, 4.4); chG.add(chSign);
        const labPt = new THREE.PointLight('#22c55e', 2.4, 90, 1.25);
        labPt.position.set(0, 7.5, 0); chG.add(labPt);
        scene.add(chG);
      }

      // INDOOR ANTIDOTE SHOWER PAD (Wash off Bad Mutations anytime!)
      {
        const ap = LAB_ANTIDOTE_POS;
        const ag = new THREE.Group(); ag.position.set(ap.x, ly + 0.3, ap.z);
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(ap.r, ap.r + 0.3, 0.35, 18), matBioCyan);
        pad.position.y = 0.18; ag.add(pad);
        const aSign = makeSignMesh('🚿 ANTIDOTE SHOWER (CURE)', '#083344', '#67e8f9', 7.4, 1.2);
        aSign.position.set(0, 5.2, 0); ag.add(aSign);
        scene.add(ag);
      }
    }

    // (Intercity roads removed so biomes remain 100% natural wilderness!)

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

    // 8b. COLOSSAL EXPANDED UNDERWATER ATLANTIS METROPOLIS (240m × 220m Sunken Empire — Guarded by 👑 Kraken Leviathan!)
    {
      const at = OCEAN_SITES.atlantis;
      const ay = getHeight(at.x, at.z);
      const ag = new THREE.Group();
      ag.position.set(at.x, ay, at.z);
      const matAtlanGlow = new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0ea5e9', emissiveIntensity: 1.25, roughness: 0.12 });
      const matAtlanCyan = new THREE.MeshStandardMaterial({ color: '#22d3ee', emissive: '#06b6d4', emissiveIntensity: 0.95, roughness: 0.18 });
      const matAtlanGold = new THREE.MeshStandardMaterial({ color: '#facc15', emissive: '#ca8a04', emissiveIntensity: 0.55, roughness: 0.25, metalness: 0.78 });

      // 1) GRAND CENTRAL POSEIDON PALACE (56m Diameter Stepped Marble Citadel!)
      const base1 = new THREE.Mesh(new THREE.CylinderGeometry(30, 33, 2.0, 20), matMarble);
      base1.position.y = 1.0; ag.add(base1);
      const base2 = new THREE.Mesh(new THREE.CylinderGeometry(22, 24, 2.2, 16), matMarble);
      base2.position.y = 3.0; ag.add(base2);
      const glowFloorRing = new THREE.Mesh(new THREE.TorusGeometry(25.5, 0.55, 8, 32), matAtlanGlow);
      glowFloorRing.rotation.x = Math.PI / 2; glowFloorRing.position.y = 2.2; ag.add(glowFloorRing);

      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const hCol = i % 5 === 0 ? 11.5 : 17.5;
        const col = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.25, hCol, 10), matMarble);
        col.position.set(Math.cos(a) * 20.5, hCol / 2 + 3.8, Math.sin(a) * 20.5);
        ag.add(col);
        addCollider(at.x + Math.cos(a) * 20.5, at.z + Math.sin(a) * 20.5, 1.35, ay + hCol + 4);
      }
      // Palace Marble Crown Ring + Open Golden-Ribbed Dome + Towering Glowing Trident Spire!
      const crownRing = new THREE.Mesh(new THREE.TorusGeometry(20.5, 1.35, 8, 28), matMarble);
      crownRing.rotation.x = Math.PI / 2; crownRing.position.y = 21.6; ag.add(crownRing);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(18.5, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.42), new THREE.MeshStandardMaterial({ color: '#0ea5e9', emissive: '#0284c7', emissiveIntensity: 0.35, transparent: true, opacity: 0.42, roughness: 0.12 }));
      dome.position.y = 21.2; ag.add(dome);
      const tridentShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 15.0, 8), matAtlanGold);
      tridentShaft.position.y = 33.5; ag.add(tridentShaft);
      [-2.2, 0, 2.2].forEach((tx, idx) => {
        const prong = new THREE.Mesh(new THREE.ConeGeometry(0.42, idx === 1 ? 5.2 : 3.8, 6), matAtlanGold);
        prong.position.set(tx, idx === 1 ? 42.5 : 41.4, 0); ag.add(prong);
      });
      const tridentBar = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.55, 0.55), matAtlanGold);
      tridentBar.position.y = 39.4; ag.add(tridentBar);

      // Levitating Rotating Atlantean Crystal Core!
      atlantisCore = new THREE.Mesh(new THREE.OctahedronGeometry(4.8, 0), matAtlanGlow);
      atlantisCore.position.y = 12.2; ag.add(atlantisCore);
      const coreHalo = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.38, 8, 24), matAtlanGold);
      coreHalo.rotation.x = Math.PI / 2.4; coreHalo.position.y = 12.2; ag.add(coreHalo);

      // 2) 4 GRAND MARBLE CAUSEWAYS + AQUEDUCT ARCHES + 28 GLOWING UNDERWATER PEARL LAMPS!
      [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([dx, dz]) => {
        const len = 104;
        const road = new THREE.Mesh(new THREE.BoxGeometry(dx !== 0 ? len : 14, 1.4, dz !== 0 ? len : 14), matMarble);
        road.position.set(dx * 74, 0.7, dz * 74); ag.add(road);
        // Sunken Marble Aqueduct Arches & Glowing Pearl Street Lamps lining each boulevard!
        for (let k = 1; k <= 3; k++) {
          const dist = 36 + k * 24;
          [-8.5, 8.5].forEach(side => {
            const lx = dx * dist + (dz !== 0 ? side : 0);
            const lz = dz * dist + (dx !== 0 ? side : 0);
            const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.62, 8.5, 8), matMarble);
            lampPost.position.set(lx, 4.6, lz); ag.add(lampPost);
            const pearl = new THREE.Mesh(new THREE.SphereGeometry(1.15, 10, 8), matAtlanCyan);
            pearl.position.set(lx, 9.5, lz); ag.add(pearl);
          });
          if (k === 2) {
            const archBeam = new THREE.Mesh(new THREE.BoxGeometry(dx !== 0 ? 2.4 : 18.5, 2.2, dz !== 0 ? 2.4 : 18.5), matMarble);
            archBeam.position.set(dx * dist, 12.5, dz * dist); ag.add(archBeam);
            [-8.5, 8.5].forEach(side => {
              const ap = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 12.5, 10), matMarble);
              ap.position.set(dx * dist + (dz !== 0 ? side : 0), 6.25, dz * dist + (dx !== 0 ? side : 0)); ag.add(ap);
            });
          }
        }
      });

      // 3) 4 SURROUNDING SUNKEN ATLANTIS DISTRICTS (North Oracle Temple, South Grand Gateway, West Colosseum, East Royal Treasury!)
      // West Sunken Colosseum Amphitheater
      {
        const wx = -94, wz = 0;
        const cFloor = new THREE.Mesh(new THREE.CylinderGeometry(28, 30, 1.6, 20), matMarble);
        cFloor.position.set(wx, 0.8, wz); ag.add(cFloor);
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2;
          if (Math.abs(Math.cos(a) - 1) < 0.25) continue; // Open Eastern entrance!
          const seg = new THREE.Mesh(new THREE.BoxGeometry(4.5, 11.5 + (i % 2) * 3, 2.4), matMarble);
          seg.position.set(wx + Math.cos(a) * 24, 6.2, wz + Math.sin(a) * 24);
          seg.rotation.y = -a + Math.PI / 2; ag.add(seg);
        }
      }
      // East Royal Golden Treasury Vault (8 Gleaming Sunken Treasure Chests & Pillars!)
      {
        const ex = 94, ez = 0;
        const tFloor = new THREE.Mesh(new THREE.BoxGeometry(42, 1.8, 38), matMarble);
        tFloor.position.set(ex, 0.9, ez); ag.add(tFloor);
        const tRoof = new THREE.Mesh(new THREE.ConeGeometry(28, 9.5, 4), matAtlanGold);
        tRoof.rotation.y = Math.PI / 4; tRoof.position.set(ex, 18.5, ez); ag.add(tRoof);
        [[-16, -14], [16, -14], [-16, 14], [16, 14], [0, -14], [0, 14]].forEach(([px, pz]) => {
          const col = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 14.0, 10), matMarble);
          col.position.set(ex + px, 8.2, ez + pz); ag.add(col);
        });
        for (let ch = 0; ch < 8; ch++) {
          const chest = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.9, 2.0), matAtlanGold);
          chest.position.set(ex - 9 + (ch % 4) * 6, 2.7, ez + (ch < 4 ? -5.5 : 5.5)); ag.add(chest);
        }
      }
      // North Oracle Temple & South Grand Sea-Gate Portal!
      [[0, -94, true], [0, 94, false]].forEach(([ox, oz, isNorth]) => {
        const pFloor = new THREE.Mesh(new THREE.CylinderGeometry(24, 26, 1.8, 16), matMarble);
        pFloor.position.set(ox, 0.9, oz); ag.add(pFloor);
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const col = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.15, 14.5, 10), matMarble);
          col.position.set(ox + Math.cos(a) * 18, 8.4, oz + Math.sin(a) * 18); ag.add(col);
        }
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(isNorth ? 4.2 : 3.6, 0), isNorth ? matAtlanCyan : matAtlanGold);
        gem.position.set(ox, 11.5, oz); ag.add(gem);
      });

      // 4) 6 TOWERING SUNKEN MARBLE OBELISKS ringing Outer Atlantis + Underwater Point Lights!
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.52;
        const obX = Math.cos(a) * 82, obZ = Math.sin(a) * 82;
        const ob = new THREE.Mesh(new THREE.BoxGeometry(4.2, 24.0, 4.2), matMarble);
        ob.position.set(obX, 12.0, obZ); ag.add(ob);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(3.1, 5.2, 4), matAtlanGlow);
        cap.rotation.y = Math.PI / 4; cap.position.set(obX, 26.5, obZ); ag.add(cap);
        addBoxCollider(at.x + obX, at.z + obZ, 2.4, 2.4, ay + 28);
      }

      [[0, 16, 0, 2.6, 130], [-94, 14, 0, 1.8, 95], [94, 14, 0, 1.8, 95], [0, 14, -94, 1.6, 95], [0, 14, 94, 1.6, 95]]
        .forEach(([lx, ly, lz, inten, dist]) => {
          const al = new THREE.PointLight('#38bdf8', inten, dist, 1.25);
          al.position.set(lx, ly, lz); ag.add(al);
        });
      scene.add(ag);
    }

    // =========================================================================
    // 8c. 🦕 LOST EXTINCT ISLAND (Remote Prehistoric Island in the Middle of the Deep Ocean!)
    // =========================================================================
    {
      const eg = new THREE.Group();
      eg.position.set(EXTINCT_ISLAND.x, 0, EXTINCT_ISLAND.z);
      const matFossil = new THREE.MeshStandardMaterial({ color: '#e7dec8', roughness: 0.78 });
      const matAmber = new THREE.MeshStandardMaterial({ color: '#f59e0b', emissive: '#d97706', emissiveIntensity: 0.72, roughness: 0.18, metalness: 0.25, transparent: true, opacity: 0.88 });
      const matLavaPool = new THREE.MeshStandardMaterial({ color: '#f97316', emissive: '#ea580c', emissiveIntensity: 1.35, roughness: 0.35 });
      const matSmoke = new THREE.MeshStandardMaterial({ color: '#64748b', transparent: true, opacity: 0.42, roughness: 1.0 });
      const matBasalt = new THREE.MeshStandardMaterial({ color: '#292524', map: tex.stone, roughness: 0.94 });

      // 1) Prehistoric Volcano Rim & Glowing Lava Caldera Pool at (-28, +36)
      const vx = -28, vz = 36;
      const vPeakY = getHeight(EXTINCT_ISLAND.x + vx, EXTINCT_ISLAND.z + vz);
      const lavaPool = new THREE.Mesh(new THREE.CylinderGeometry(18, 16, 1.4, 20), matLavaPool);
      lavaPool.position.set(vx, Math.max(24, vPeakY - 1.2), vz); eg.add(lavaPool);
      const calderaLight = new THREE.PointLight('#f97316', 3.0, 140, 1.3);
      calderaLight.position.set(vx, Math.max(28, vPeakY + 6), vz); eg.add(calderaLight);
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const rSpire = 4.5 + (i % 3) * 1.4;
        const hSpire = 14 + (i % 2) * 5;
        const sx = vx + Math.cos(a) * 23, sz = vz + Math.sin(a) * 23;
        const spire = new THREE.Mesh(new THREE.ConeGeometry(rSpire, hSpire, 6), matBasalt);
        spire.position.set(sx, Math.max(23, vPeakY - 2), sz);
        eg.add(spire);
        addCollider(EXTINCT_ISLAND.x + sx, EXTINCT_ISLAND.z + sz, rSpire * 0.95, Math.max(23, vPeakY - 2) + hSpire * 0.6);
      }
      // Towering Volcanic Smoke Plume visible from far across the ocean!
      for (let s = 0; s < 7; s++) {
        const puff = new THREE.Mesh(puffGeo, matSmoke);
        const sc = 9 + s * 4.5;
        puff.scale.set(sc * 1.25, sc * 0.72, sc * 1.1);
        puff.position.set(vx + s * 7.5, Math.max(36, vPeakY + 14) + s * 15.5, vz - s * 3.5);
        eg.add(puff);
      }

      // 2) Monumental Giant 3D Fossil Dinosaur Ribcage Archway welcoming explorers from the North Beach!
      const ribBaseX = 12, ribBaseZ = -112;
      const ribY = getHeight(EXTINCT_ISLAND.x + ribBaseX, EXTINCT_ISLAND.z + ribBaseZ);
      const spineLen = 52;
      for (let r = 0; r < 9; r++) {
        const rz = ribBaseZ + (r - 4) * 6.2;
        const archR = 14.5 - Math.abs(r - 4) * 1.15;
        const rib = new THREE.Mesh(new THREE.TorusGeometry(archR, 1.05, 8, 18, Math.PI), matFossil);
        rib.position.set(ribBaseX, ribY + 0.5, rz);
        eg.add(rib);
        const vert = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.6, 3.6), matFossil);
        vert.position.set(ribBaseX, ribY + archR + 0.8, rz);
        eg.add(vert);
      }
      // Giant Fossil Skull crowning the arch!
      const skull = new THREE.Mesh(new THREE.BoxGeometry(8.5, 6.2, 13.5), matFossil);
      skull.position.set(ribBaseX, ribY + 12.5, ribBaseZ - spineLen * 0.55); eg.add(skull);
      const snout = new THREE.Mesh(new THREE.BoxGeometry(6.0, 4.4, 9.0), matFossil);
      snout.position.set(ribBaseX, ribY + 11.4, ribBaseZ - spineLen * 0.55 - 9.2); eg.add(snout);

      // 3) 8 Glowing Prehistoric Amber Crystal Spires ringing the central Jurassic Valley!
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        const rad = 86 + (i % 2) * 34;
        const ax = Math.cos(a) * rad, az = Math.sin(a) * rad;
        if (Math.hypot(ax - vx, az - vz) < 42) continue;
        const ay = getHeight(EXTINCT_ISLAND.x + ax, EXTINCT_ISLAND.z + az);
        if (ay < WATER_Y + 2) continue;
        const amber = new THREE.Mesh(new THREE.OctahedronGeometry(4.2, 0), matAmber);
        amber.scale.set(0.82, 2.85, 0.82);
        amber.position.set(ax, ay + 6.5, az);
        amber.rotation.set((i % 2 ? 0.14 : -0.14), a, 0.1);
        eg.add(amber);
        addCollider(EXTINCT_ISLAND.x + ax, EXTINCT_ISLAND.z + az, 3.6, ay + 16);
      }
      scene.add(eg);
    }

    // =========================================================================
    // 9. HIGHER FLOATING 3D SKY KINGDOM! (11 Huge Islands soaring at Y = 232–276m!)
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
        // MONUMENTAL GRAND SKY PALACE (r = 58m island, soaring 242m+ above the world!)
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

        // 4 Massive 225m-tall Cascading Sky Waterfalls plunging down through the cloud sea!
        [[-41, 20], [41, 20], [-42, -24], [42, -24]].forEach(([wx, wz]) => {
          const wf = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 4.6, 225, 10, 1, true), matSkyWater);
          wf.position.set(wx, -112.5, wz); ig.add(wf); skyWaterfalls.push(wf);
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

    // Tall Swirling Wind Updraft Columns reaching up to Y = 268m!
    const updraftMat = new THREE.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.44, side: THREE.DoubleSide });
    UPDRAFTS.forEach(u => {
      const baseH = getHeight(u.x, u.z);
      for (let k = 0; k < 18; k++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(u.r * (0.65 + (k % 2) * 0.22), 0.30, 6, 20), updraftMat);
        ring.rotation.x = Math.PI / 2; ring.position.set(u.x, baseH + 3 + k * 14.5, u.z); scene.add(ring);
        updraftRings.push({ mesh: ring, baseY: baseH + 2, topY: u.topY, speed: 30 + (k % 3) * 4 });
      }
    });

    // =========================================================================
    // 10. TOWERING 3D CLIMBABLE TREES + LUSH GRASS, FERNS, FLOWERS & REEDS (INSTANCED!)
    // =========================================================================
    const dummy = new THREE.Object3D();
    const colTmp = new THREE.Color();

    function isClearLand(x, z, minPad = 5) {
      if (Math.abs(x) > HALF_W - 36 || Math.abs(z) > HALF_D - 36) return false;
      if (isWaterAt(x, z)) return false;
      if (isOnIntercityRoad(x, z, 11.5)) return false;
      if (Math.hypot(x - DEN_POS.x, z - DEN_POS.z) < 13) return false;
      if (Math.abs(x - POUND_POS.x) < POUND_POS.rx + minPad + 8 && Math.abs(z - POUND_POS.z) < POUND_POS.rz + minPad + 8) return false;
      if (Math.abs(x - SECRET_LAB_POS.x) < SECRET_LAB_POS.rx + minPad + 8 && Math.abs(z - SECRET_LAB_POS.z) < SECRET_LAB_POS.rz + minPad + 8) return false;
      for (const c of CITIES) {
        if (Math.abs(x - c.x) < c.rx + minPad && Math.abs(z - c.z) < c.rz + minPad) return false;
      }
      for (const lm of LANDMARKS) {
        if (Math.hypot(x - lm.x, z - lm.z) < lm.r + 10) return false;
      }
      return getHeight(x, z) > WATER_Y + 0.55;
    }

    // A) 2,350+ TOWERING CLIMBABLE FOREST TREES (14–30m tall! Koalas, Squirrels, Monkeys & Climbers scramble right up!)
    const maxDecid = 2350;
    const decTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.46, 0.88, 11.2, 7), matBark, maxDecid);
    const decCrown1 = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(4.5, 1), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.86 }), maxDecid);
    const decCrown2 = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(3.6, 1), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.86 }), maxDecid);
    decTrunks.castShadow = true; decCrown1.castShadow = true;
    let dIdx = 0;

    function addDecidTree(x, z, b, scMult = 1.0) {
      if (dIdx >= maxDecid) return;
      const y = getHeight(x, z);
      const sc = ((b === 'jungle' || b === 'extinct' ? 1.38 : 1.0) + rng() * 0.72) * scMult;
      const tallFactor = (b === 'jungle' || b === 'extinct') ? 1.36 : 1.05;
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

      const cHex = b === 'extinct' ? (rng() < 0.5 ? '#047857' : '#15803d')
        : b === 'sakura' ? (rng() < 0.5 ? '#f472b6' : '#fbcfe8')
        : b === 'jungle' ? (rng() < 0.5 ? '#15803d' : '#1b6e35')
        : b === 'swamp' ? '#3f6212'
        : (rng() < 0.16 ? '#ca8a04' : '#3a8c32');
      colTmp.set(cHex);
      decCrown1.setColorAt(dIdx, colTmp);
      colTmp.offsetHSL(0, 0, 0.06);
      decCrown2.setColorAt(dIdx, colTmp);
      const canopyTop = topY + 3.6 * sc;
      addCollider(x, z, 1.15 * sc, canopyTop - 1.4);
      addClimbTree(x, z, y, canopyTop, 1.15 * sc, 'decid');
      dIdx++;
    }

    // B) 1,100+ TOWERING SNOWY ARCTIC PINE CONIFERS (15–24m tall!)
    const maxPine = 1100;
    const pineTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.40, 0.72, 7.2, 6), matBark, maxPine);
    const pineBody = new THREE.InstancedMesh(new THREE.ConeGeometry(4.0, 12.2, 7), new THREE.MeshStandardMaterial({ color: '#1d4d3a', roughness: 0.88 }), maxPine);
    const pineSnow = new THREE.InstancedMesh(new THREE.ConeGeometry(2.8, 5.8, 7), matRoofSnow, maxPine);
    pineBody.castShadow = true;
    let pIdx = 0;

    // C) 1,050+ TALL DESERT SAGUARO CACTI WITH ARMS (8–14m tall!)
    const maxCacti = 1050;
    const matCactus = new THREE.MeshStandardMaterial({ color: '#2c7a3e', roughness: 0.82 });
    const cacMain = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.56, 0.64, 9.2, 8), matCactus, maxCacti);
    const cacArmL = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.36, 0.40, 4.0, 7), matCactus, maxCacti);
    const cacArmR = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.36, 0.40, 3.6, 7), matCactus, maxCacti);
    cacMain.castShadow = true;
    let cIdx = 0;

    // D) 1,650+ TOWERING BAMBOO VALLEY STALKS (18–28m tall!)
    const maxBam = 1650;
    const matBamboo = new THREE.MeshStandardMaterial({ color: '#3ca346', roughness: 0.52 });
    const bamMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.28, 0.36, 21.0, 6), matBamboo, maxBam);
    bamMesh.castShadow = true;
    let bIdx = 0;

    // E) 620+ GIANT GLOWING MUSHROOM FOREST TOADSTOOLS (14–25m tall!)
    const maxMush = 620;
    const mushStems = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.85, 1.35, 13.5, 8), new THREE.MeshStandardMaterial({ color: '#f3e8d2', roughness: 0.85 }), maxMush);
    const mushCaps = new THREE.InstancedMesh(new THREE.SphereGeometry(5.6, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.52), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.5 }), maxMush);
    mushCaps.castShadow = true;
    let mIdx = 0;

    // F) 420+ VOLCANIC OBSIDIAN SPIRES + 420+ GLOWING CRYSTAL CANYON SPIRES + 380 SCENIC BOULDERS!
    const maxSpire = 420;
    const spireMesh = new THREE.InstancedMesh(new THREE.ConeGeometry(2.3, 14.5, 6), matObsidian, maxSpire);
    spireMesh.castShadow = true;
    let sIdx = 0;

    const maxCrystal = 420;
    const crystalMesh = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(2.6, 0),
      new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#3b82f6', emissiveIntensity: 0.42, roughness: 0.16, metalness: 0.35 }),
      maxCrystal
    );
    crystalMesh.castShadow = true;
    let crIdx = 0;

    const maxBoulder = 380;
    const boulderMesh = new THREE.InstancedMesh(
      new THREE.DodecahedronGeometry(2.5, 0),
      new THREE.MeshStandardMaterial({ color: '#78716c', roughness: 0.92 }),
      maxBoulder
    );
    let boIdx = 0;

    // F2) 480+ ICONIC FLAT-TOPPED AFRICAN SAVANNA ACACIA TREES (Climbable!) + 180 RED-CLAY TERMITE MOUNDS!
    const maxAcacia = 480;
    const acTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.85, 9.6, 7), matBark, maxAcacia);
    const acCanopy1 = new THREE.InstancedMesh(new THREE.CylinderGeometry(7.8, 3.6, 2.0, 9), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.84 }), maxAcacia);
    const acCanopy2 = new THREE.InstancedMesh(new THREE.CylinderGeometry(5.2, 2.6, 1.5, 8), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.82 }), maxAcacia);
    acTrunks.castShadow = true; acCanopy1.castShadow = true;
    let acIdx = 0;

    function addAcaciaTree(x, z, scMult = 1.0) {
      if (acIdx >= maxAcacia) return;
      const y = getHeight(x, z);
      const sc = (0.88 + rng() * 0.65) * scMult;
      const lean = (rng() - 0.5) * 0.16;
      const rot = rng() * Math.PI * 2;
      const trunkH = 9.6 * sc;
      dummy.position.set(x, y + trunkH * 0.48, z);
      dummy.rotation.set(lean * 0.6, rot, lean);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      acTrunks.setMatrixAt(acIdx, dummy.matrix);

      const topY = y + trunkH * 0.96;
      dummy.position.set(x - lean * trunkH * 0.4, topY, z + lean * trunkH * 0.25);
      dummy.rotation.set(0, rot, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      acCanopy1.setMatrixAt(acIdx, dummy.matrix);

      dummy.position.set(x + (rng() - 0.5) * 3.4 * sc, topY + 1.45 * sc, z + (rng() - 0.5) * 3.4 * sc);
      dummy.scale.set(sc * 0.95, sc, sc * 0.95);
      dummy.updateMatrix();
      acCanopy2.setMatrixAt(acIdx, dummy.matrix);

      const leafHex = rng() < 0.45 ? '#5c8c2c' : rng() < 0.78 ? '#6e9a2e' : '#7ea832';
      colTmp.set(leafHex);
      acCanopy1.setColorAt(acIdx, colTmp);
      colTmp.offsetHSL(0.02, 0.04, 0.05);
      acCanopy2.setColorAt(acIdx, colTmp);

      const canopyTop = topY + 2.2 * sc;
      addCollider(x, z, 1.05 * sc, canopyTop - 1.2);
      addClimbTree(x, z, y, canopyTop, 1.05 * sc, 'acacia');
      acIdx++;
    }

    const maxTermite = 180;
    const termiteMesh = new THREE.InstancedMesh(
      new THREE.ConeGeometry(1.65, 4.4, 7),
      new THREE.MeshStandardMaterial({ color: '#b45328', roughness: 0.95 }),
      maxTermite
    );
    termiteMesh.castShadow = true;
    let tmIdx = 0;

    // 10 Climbable Meadow Trees right near the Player Den so Koalas & Squirrels can climb immediately!
    [[22, -6], [28, 18], [-18, 28], [14, -26], [38, -22], [44, 14], [10, 38], [-24, -24], [52, -4], [32, 36]]
      .forEach(([ox, oz]) => {
        const tx = DEN_POS.x + ox, tz = DEN_POS.z + oz;
        if (isClearLand(tx, tz, 4)) addDecidTree(tx, tz, 'meadow', 1.15);
      });

    // 48 Towering Prehistoric Jungle Trees on Lost Extinct Island!
    for (let i = 0; i < 160 && dIdx < maxDecid; i++) {
      const a = rng() * Math.PI * 2;
      const rad = 46 + rng() * (EXTINCT_ISLAND.r - 72);
      const tx = EXTINCT_ISLAND.x + Math.cos(a) * rad, tz = EXTINCT_ISLAND.z + Math.sin(a) * rad;
      if (Math.hypot(tx - (EXTINCT_ISLAND.x - 28), tz - (EXTINCT_ISLAND.z + 36)) < 62) continue;
      if (Math.hypot(tx - (EXTINCT_ISLAND.x + 12), tz - (EXTINCT_ISLAND.z - 112)) < 36) continue;
      if (getHeight(tx, tz) < WATER_Y + 2.0) continue;
      addDecidTree(tx, tz, 'extinct', 1.24);
      if (dIdx >= 58) break;
    }

    // Scenic Ring of Towering Meadow Trees framing the 10× Pawville Metropolis & Player Den!
    for (let i = 0; i < 120 && dIdx < maxDecid; i++) {
      const a = (i / 120) * Math.PI * 2 + rng() * 0.06;
      const rx = 236 + rng() * 140, rz = 204 + rng() * 130;
      const tx = CITIES[0].x + Math.cos(a) * rx;
      const tz = CITIES[0].z + Math.sin(a) * rz;
      if (!isClearLand(tx, tz, 6)) continue;
      addDecidTree(tx, tz, 'meadow', 1.18);
    }

    // Scenic Ring of Iconic Umbrella Acacias framing the Savanna Watering Hole & Pride Rock Vista!
    const savHole = LAKES[6];
    for (let i = 0; i < 28 && acIdx < maxAcacia; i++) {
      const a = (i / 28) * Math.PI * 2 + rng() * 0.14;
      const rad = savHole.r + 18 + rng() * 68;
      const tx = savHole.x + Math.cos(a) * rad, tz = savHole.z + Math.sin(a) * rad;
      if (!isClearLand(tx, tz, 5)) continue;
      addAcaciaTree(tx, tz, 1.12);
    }

    // Scatter dense towering biome-authentic flora across the 3× continent (9360m × 6920m!)
    for (let tries = 0; tries < 22000; tries++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 110);
      const z = (rng() - 0.5) * (HALF_D * 2 - 110);
      if (!isClearLand(x, z, 5)) continue;
      const b = getBiome(x, z);
      const y = getHeight(x, z);

      if (b === 'arctic' && pIdx < maxPine) {
        const sc = 0.92 + rng() * 0.95;
        dummy.position.set(x, y + 3.4 * sc, z); dummy.rotation.set(0, rng() * 6.28, 0); dummy.scale.setScalar(sc); dummy.updateMatrix();
        pineTrunks.setMatrixAt(pIdx, dummy.matrix);
        dummy.position.set(x, y + 9.6 * sc, z); dummy.updateMatrix(); pineBody.setMatrixAt(pIdx, dummy.matrix);
        dummy.position.set(x, y + 13.6 * sc, z); dummy.updateMatrix(); pineSnow.setMatrixAt(pIdx, dummy.matrix);
        const pineTop = y + 15.8 * sc;
        addCollider(x, z, 1.15 * sc, pineTop - 1.5);
        addClimbTree(x, z, y, pineTop, 1.15 * sc, 'pine');
        pIdx++;
      } else if (b === 'savanna') {
        if (acIdx < maxAcacia && rng() < 0.62) {
          addAcaciaTree(x, z, 1.0);
        } else if (tmIdx < maxTermite && rng() < 0.35) {
          const sc = 0.78 + rng() * 0.9;
          dummy.position.set(x, y + 2.0 * sc, z); dummy.rotation.set(0, rng() * 6.28, 0);
          dummy.scale.set(sc * 1.1, sc * (0.9 + rng() * 0.5), sc); dummy.updateMatrix();
          termiteMesh.setMatrixAt(tmIdx, dummy.matrix); addCollider(x, z, 1.55 * sc); tmIdx++;
        }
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
        const bTall = sc * (0.95 + rng() * 0.45);
        dummy.position.set(x, y + 10.0 * bTall, z);
        dummy.rotation.set((rng() - 0.5) * 0.14, rng() * 6.28, (rng() - 0.5) * 0.14);
        dummy.scale.set(sc, bTall, sc); dummy.updateMatrix();
        bamMesh.setMatrixAt(bIdx, dummy.matrix);
        if (bIdx % 2 === 0) {
          const bamTop = y + 19.5 * bTall;
          addCollider(x, z, 0.55 * sc, bamTop - 1.5);
          addClimbTree(x, z, y, bamTop, 0.75 * sc, 'bamboo');
        }
        bIdx++;
      } else if (b === 'mushroom' && mIdx < maxMush) {
        const sc = 0.82 + rng() * 1.15;
        dummy.position.set(x, y + 6.4 * sc, z); dummy.rotation.set(0, rng() * 6.28, 0); dummy.scale.setScalar(sc); dummy.updateMatrix();
        mushStems.setMatrixAt(mIdx, dummy.matrix);
        dummy.position.set(x, y + 12.6 * sc, z); dummy.scale.set(sc * 1.16, sc * 0.78, sc * 1.16); dummy.updateMatrix();
        mushCaps.setMatrixAt(mIdx, dummy.matrix);
        const mCols = ['#ef4444', '#a855f7', '#06b6d4', '#ec4899', '#f59e0b'];
        colTmp.set(mCols[mIdx % mCols.length]); mushCaps.setColorAt(mIdx, colTmp);
        const mushTop = y + 16.5 * sc;
        addCollider(x, z, 1.5 * sc, mushTop - 1.5);
        addClimbTree(x, z, y, mushTop, 1.5 * sc, 'mushroom');
        mIdx++;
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

    // Extra dense Golden Savanna Umbrella Acacias & Red-Clay Termite Mounds across the African Plains!
    for (let i = 0; i < 650 && acIdx < maxAcacia; i++) {
      const x = 760 + rng() * 1440, z = -740 + rng() * 1160;
      if (!isClearLand(x, z, 6) || getBiome(x, z) !== 'savanna') continue;
      addAcaciaTree(x, z, 1.0);
    }
    for (let i = 0; i < 240 && tmIdx < maxTermite; i++) {
      const x = 780 + rng() * 1400, z = -720 + rng() * 1120;
      if (!isClearLand(x, z, 4) || getBiome(x, z) !== 'savanna') continue;
      const y = getHeight(x, z), sc = 0.78 + rng() * 0.92;
      dummy.position.set(x, y + 2.0 * sc, z); dummy.rotation.set(0, rng() * 6.28, 0);
      dummy.scale.set(sc * 1.1, sc * (0.9 + rng() * 0.55), sc); dummy.updateMatrix();
      termiteMesh.setMatrixAt(tmIdx, dummy.matrix); addCollider(x, z, 1.55 * sc); tmIdx++;
    }

    // Extra dense Crystal Canyon Spires, Cactus, Bamboo & Giant Mushroom boosts inside their dedicated 3× biomes!
    for (let i = 0; i < 620 && crIdx < maxCrystal; i++) {
      const x = -4450 + rng() * 2550, z = -3320 + rng() * 2400;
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
    for (let i = 0; i < 740 && cIdx < maxCacti; i++) {
      const x = -1820 + rng() * 3400, z = 720 + rng() * 900;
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
    for (let i = 0; i < 920 && bIdx < maxBam; i++) {
      const x = 860 + rng() * 1620, z = 440 + rng() * 1140;
      if (!isClearLand(x, z, 3) || getBiome(x, z) !== 'bamboo') continue;
      const y = getHeight(x, z), sc = 0.82 + rng() * 0.78;
      dummy.position.set(x, y + 10.0 * sc, z); dummy.rotation.set((rng() - 0.5) * 0.14, rng() * 6.28, (rng() - 0.5) * 0.14);
      dummy.scale.set(sc, sc * 1.15, sc); dummy.updateMatrix(); bamMesh.setMatrixAt(bIdx, dummy.matrix);
      if (bIdx % 3 === 0) addClimbTree(x, z, y, y + 21 * sc, 0.75 * sc, 'bamboo');
      bIdx++;
    }
    for (let i = 0; i < 480 && mIdx < maxMush; i++) {
      const x = -960 + rng() * 1980, z = -3300 + rng() * 2380;
      if (!isClearLand(x, z, 4) || getBiome(x, z) !== 'mushroom') continue;
      const y = getHeight(x, z), sc = 0.88 + rng() * 1.2;
      dummy.position.set(x, y + 6.4 * sc, z); dummy.rotation.set(0, rng() * 6.28, 0); dummy.scale.setScalar(sc); dummy.updateMatrix();
      mushStems.setMatrixAt(mIdx, dummy.matrix);
      dummy.position.set(x, y + 12.6 * sc, z); dummy.scale.set(sc * 1.18, sc * 0.78, sc * 1.18); dummy.updateMatrix();
      mushCaps.setMatrixAt(mIdx, dummy.matrix);
      colTmp.set(['#ef4444', '#a855f7', '#06b6d4', '#ec4899', '#f59e0b'][mIdx % 5]); mushCaps.setColorAt(mIdx, colTmp);
      const mushTop = y + 16.5 * sc;
      addCollider(x, z, 1.5 * sc, mushTop - 1.5);
      addClimbTree(x, z, y, mushTop, 1.5 * sc, 'mushroom');
      mIdx++;
    }

    // 🌲 SHADOWPINE MEGA-FOREST: 1,250+ DENSE TOWERING 3D PINE & GIANT REDWOOD TREES (10×+ Bigger Than the City!)
    const maxDfPine = 800;
    const dfPineTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.85, 11.5, 7), matBark, maxDfPine);
    const dfPineLow    = new THREE.InstancedMesh(new THREE.ConeGeometry(4.6, 12.0, 7), new THREE.MeshStandardMaterial({ color: '#14532d', roughness: 0.88 }), maxDfPine);
    const dfPineTop    = new THREE.InstancedMesh(new THREE.ConeGeometry(3.4, 9.6, 7), new THREE.MeshStandardMaterial({ color: '#166534', roughness: 0.86 }), maxDfPine);
    dfPineTrunks.castShadow = true; dfPineLow.castShadow = true;
    let dfpIdx = 0;

    const maxDfOak = 450;
    const dfOakTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.55, 1.05, 13.0, 7), matBark, maxDfOak);
    const dfOakCrown  = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(5.2, 1), new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.86 }), maxDfOak);
    dfOakTrunks.castShadow = true; dfOakCrown.castShadow = true;
    let dfoIdx = 0;

    const dfRng = makeRng(20270103);
    for (let i = 0; i < 4200 && (dfpIdx < maxDfPine || dfoIdx < maxDfOak); i++) {
      const x = 2880 + dfRng() * 1720;
      const z = -3380 + dfRng() * 2380;
      if (!isClearLand(x, z, 4) || getBiome(x, z) !== 'deepforest') continue;
      const y = getHeight(x, z);
      if (dfpIdx < maxDfPine && (dfoIdx >= maxDfOak || dfRng() < 0.65)) {
        const sc = 1.05 + dfRng() * 1.15;
        const rot = dfRng() * 6.28;
        dummy.position.set(x, y + 5.6 * sc, z); dummy.rotation.set(0, rot, 0); dummy.scale.set(sc, sc * 1.25, sc); dummy.updateMatrix();
        dfPineTrunks.setMatrixAt(dfpIdx, dummy.matrix);
        dummy.position.set(x, y + 12.2 * sc, z); dummy.scale.set(sc, sc * 1.22, sc); dummy.updateMatrix();
        dfPineLow.setMatrixAt(dfpIdx, dummy.matrix);
        dummy.position.set(x, y + 18.8 * sc, z); dummy.scale.set(sc, sc * 1.18, sc); dummy.updateMatrix();
        dfPineTop.setMatrixAt(dfpIdx, dummy.matrix);
        const topY = y + 23.5 * sc;
        addCollider(x, z, 1.15 * sc, topY - 1.5);
        addClimbTree(x, z, y, topY, 1.15 * sc, 'deepforest');
        dfpIdx++;
      } else if (dfoIdx < maxDfOak) {
        const sc = 1.1 + dfRng() * 1.1;
        const rot = dfRng() * 6.28;
        dummy.position.set(x, y + 6.4 * sc, z); dummy.rotation.set(0, rot, 0); dummy.scale.set(sc, sc * 1.22, sc); dummy.updateMatrix();
        dfOakTrunks.setMatrixAt(dfoIdx, dummy.matrix);
        dummy.position.set(x, y + 15.2 * sc, z); dummy.scale.set(sc * 1.22, sc * 0.96, sc * 1.22); dummy.updateMatrix();
        dfOakCrown.setMatrixAt(dfoIdx, dummy.matrix);
        const topY = y + 19.6 * sc;
        addCollider(x, z, 1.3 * sc, topY - 1.5);
        addClimbTree(x, z, y, topY, 1.3 * sc, 'deepforest');
        dfoIdx++;
      }
    }

    [
      [decTrunks, dIdx], [decCrown1, dIdx], [decCrown2, dIdx],
      [pineTrunks, pIdx], [pineBody, pIdx], [pineSnow, pIdx],
      [cacMain, cIdx], [cacArmL, cIdx], [cacArmR, cIdx],
      [bamMesh, bIdx], [mushStems, mIdx], [mushCaps, mIdx], [spireMesh, sIdx],
      [crystalMesh, crIdx], [boulderMesh, boIdx],
      [acTrunks, acIdx], [acCanopy1, acIdx], [acCanopy2, acIdx], [termiteMesh, tmIdx],
      [dfPineTrunks, dfpIdx], [dfPineLow, dfpIdx], [dfPineTop, dfpIdx],
      [dfOakTrunks, dfoIdx], [dfOakCrown, dfoIdx]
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

    const grassCount = 4900;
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
    // Tall Sunlit Golden Savanna Grass Tufts swaying across the African Plains!
    for (let i = 0; i < 900 && gIdx < grassCount; i++) {
      const x = 760 + rng() * 1440, z = -740 + rng() * 1160;
      if (!isClearLand(x, z, 2) || getBiome(x, z) !== 'savanna') continue;
      const s = 1.05 + rng() * 1.35;
      dummy.position.set(x, getHeight(x, z) - 0.05, z);
      dummy.rotation.set((rng() - 0.5) * 0.14, rng() * 6.28, (rng() - 0.5) * 0.14);
      dummy.scale.set(s * 1.35, s * 1.15, s * 1.35); dummy.updateMatrix();
      grassMesh.setMatrixAt(gIdx, dummy.matrix);
      colTmp.set(rng() < 0.5 ? '#d4a72c' : rng() < 0.8 ? '#ca8a04' : '#a18c2a');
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
      colTmp.set(b === 'savanna' ? '#d4a72c' : b === 'jungle' ? '#15803d' : b === 'bamboo' ? '#22c55e' : b === 'mushroom' ? '#2dd4bf' : b === 'swamp' ? '#4d7c0f' : '#55a638');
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

    // 12b. 1,650+ STEALTH HIDING BUSHES ACROSS THE ENTIRE 3× MAP, GOLDEN SAVANNA & LOST EXTINCT ISLAND!
    const maxHideBush = 1650;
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
      const sc = isCity ? (0.95 + rng() * 0.25) : (1.0 + rng() * 0.45);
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

      const outerHex = b === 'savanna' ? '#854d0e' : b === 'extinct' ? '#065f46' : b === 'crystal' ? '#312e81' : b === 'sakura' ? '#be185d' : b === 'arctic' ? '#334155' : b === 'desert' ? '#4d7c0f' : b === 'mushroom' ? '#4c1d95' : '#14532d';
      const topHex   = b === 'savanna' ? '#ca8a04' : b === 'extinct' ? '#34d399' : b === 'crystal' ? '#22d3ee' : b === 'sakura' ? '#f472b6' : b === 'arctic' ? '#94a3b8' : b === 'desert' ? '#84cc16' : b === 'mushroom' ? '#2dd4bf' : '#22c55e';
      colTmp.set(outerHex); hideBushOuter.setColorAt(hbIdx, colTmp);
      colTmp.set(topHex);   hideBushTop.setColorAt(hbIdx, colTmp);

      hidingBushes.push({ x, y, z, r: 2.95 * sc, isCity, occupant: null });
      hbIdx++;
    }

    // 1) Pawville Metropolis Stealth Hiding Bushes (Central Park, Sidewalks, Civic Squares, Zoo & Pet Park — ZERO on roads!)
    const pc = CITIES[0];
    [
      [-20, -10], [20, -10], [-20, 14], [20, 14], [-31, -18], [31, -18], [-31, 18], [31, 18], [0, 21],
      [-58, 0], [-98, -26], [-78, 52], [-118, 52], [-30, 56], [30, 56], [-30, -56], [30, -56],
      [62, -135], [62, -75], [62, 70], [62, 128], [-148, 0], [-148, 96], [-172, -92], [-172, 92],
      [-88, -124], [0, 124], [88, 152], [184, 152], [-56, 128], [34, 128], [-122, -124], [34, -124],
      [-58, -56], [-120, -56], [-58, 92], [-120, 92], [58, -18], [58, 18]
    ].forEach(([ox, oz]) => placeHideBush(pc.x + ox, pc.z + oz, true, pc.baseH + 0.24));

    // 2) Dense Stealth Bushes ringing Player Den & Metropolis Outskirts for instant stealth gameplay!
    [[-16, 10], [16, -14], [-22, -18], [26, 18], [-36, 4], [12, 30], [-14, -36], [34, -22],
     [-44, 24], [44, -8], [20, 42], [-28, 38], [52, 22], [-52, -26], [8, -52], [38, 44]]
      .forEach(([ox, oz]) => placeHideBush(DEN_POS.x + ox, DEN_POS.z + oz, false));
    for (let i = 0; i < 85 && hbIdx < maxHideBush; i++) {
      const a = (i / 85) * Math.PI * 2 + rng() * 0.08;
      const rx = 235 + rng() * 145, rz = 205 + rng() * 135;
      const bx = pc.x + Math.cos(a) * rx, bz = pc.z + Math.sin(a) * rz;
      if (!isClearLand(bx, bz, 5)) continue;
      placeHideBush(bx, bz, false);
    }

    // 2b) 42 Prehistoric Stealth Fern-Bushes on Lost Extinct Island!
    for (let i = 0; i < 160 && hbIdx < maxHideBush; i++) {
      const a = rng() * Math.PI * 2;
      const rad = 42 + rng() * (EXTINCT_ISLAND.r - 68);
      const bx = EXTINCT_ISLAND.x + Math.cos(a) * rad, bz = EXTINCT_ISLAND.z + Math.sin(a) * rad;
      if (Math.hypot(bx - (EXTINCT_ISLAND.x - 28), bz - (EXTINCT_ISLAND.z + 36)) < 58) continue;
      if (getHeight(bx, bz) < WATER_Y + 1.4) continue;
      placeHideBush(bx, bz, false);
      if (i > 90 && hbIdx > 190) break;
    }

    // 2c) 90 Tall Golden Savanna Ambush Scrub Bushes around the Watering Hole & Plains!
    for (let i = 0; i < 240 && hbIdx < maxHideBush; i++) {
      const bx = 780 + rng() * 1400, bz = -720 + rng() * 1120;
      if (!isClearLand(bx, bz, 4) || getBiome(bx, bz) !== 'savanna') continue;
      placeHideBush(bx, bz, false);
      if (hbIdx > 280) break;
    }

    // 3) 1,350+ Stealth Hiding Bushes blanketed across ALL 11 Biomes of the 3× Continent!
    for (let i = 0; i < 8800 && hbIdx < maxHideBush; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 120), z = (rng() - 0.5) * (HALF_D * 2 - 120);
      if (!isClearLand(x, z, 4)) continue;
      placeHideBush(x, z, false);
    }
    hideBushOuter.count = hbIdx; hideBushOuter.instanceMatrix.needsUpdate = true;
    if (hideBushOuter.instanceColor) hideBushOuter.instanceColor.needsUpdate = true;
    scene.add(hideBushOuter);
    hideBushTop.count = hbIdx; hideBushTop.instanceMatrix.needsUpdate = true;
    if (hideBushTop.instanceColor) hideBushTop.instanceColor.needsUpdate = true;
    scene.add(hideBushTop);

    // 13. REAL-TIME ATMOSPHERE, MOVING CITY CARS, ELEVATED SKYTRAIN & UNDERWATER VISION UPDATER
    const fogDayColors = {
      meadow: new THREE.Color('#9ecdf2'),
      jungle: new THREE.Color('#7db59b'),
      arctic: new THREE.Color('#d2e4f5'),
      desert: new THREE.Color('#e6c997'),
      savanna: new THREE.Color('#ecd09b'),
      sakura: new THREE.Color('#f0c9dc'),
      volcano: new THREE.Color('#6b483d'),
      swamp: new THREE.Color('#6b8778'),
      mushroom: new THREE.Color('#9d86c9'),
      bamboo: new THREE.Color('#8cd1a4'),
      crystal: new THREE.Color('#8ab4f8'),
      deepforest: new THREE.Color('#4a7c62'),
      ocean: new THREE.Color('#7cc4e8'),
      extinct: new THREE.Color('#9fd8b5'),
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
        const n = pts.length;
        const idx = ((Math.floor(car.seg) % n) + n) % n;
        const nextIdx = (idx + 1) % n;
        const a = pts[idx], b = pts[nextIdx];
        const segLen = Math.hypot(b.x - a.x, b.z - a.z) || 1;
        car.seg = (((car.seg + (car.speed * Math.max(0, dt)) / segLen) % n) + n) % n;
        const f = car.seg - Math.floor(car.seg);
        const curA = pts[Math.floor(car.seg) % n];
        const curB = pts[(Math.floor(car.seg) + 1) % n];
        car.mesh.position.set(curA.x + (curB.x - curA.x) * f, car.baseY, curA.z + (curB.z - curA.z) * f);
        car.mesh.rotation.y = Math.atan2(curB.x - curA.x, curB.z - curA.z);
      }

      // Animate Elevated Metro Skytrain smoothly back and forth above Pawville Metropolis!
      for (let i = 0; i < skyTrains.length; i++) {
        const tr = skyTrains[i];
        tr.mesh.position.x += tr.dir * tr.speed * dt;
        if (tr.mesh.position.x > tr.maxX) { tr.mesh.position.x = tr.maxX; tr.dir = -1; }
        else if (tr.mesh.position.x < tr.minX) { tr.mesh.position.x = tr.minX; tr.dir = 1; }
      }
      // Animate Pawville Ferris Wheel, Swinging Gondolas, Merry-Go-Round, News Helicopter, Blimp & Central Park Fountain!
      if (cityAnim.ferrisRim) {
        const wheelAngle = t * 0.28;
        cityAnim.ferrisRim.rotation.z = wheelAngle;
        for (let i = 0; i < cityAnim.ferrisCars.length; i++) {
          cityAnim.ferrisCars[i].rotation.z = -wheelAngle + Math.sin(t * 1.4 + i) * 0.05;
        }
      }
      if (cityAnim.merryGoRound) cityAnim.merryGoRound.rotation.y = t * 0.95;
      if (cityAnim.fountainSpray) {
        cityAnim.fountainSpray.rotation.y = t * 0.85;
        const scY = 0.88 + Math.sin(t * 5.2) * 0.14;
        cityAnim.fountainSpray.scale.set(1, scY, 1);
      }
      if (cityAnim.heli) {
        const ha = t * 0.32;
        const hx = CITIES[0].x + Math.cos(ha) * 145;
        const hz = CITIES[0].z + Math.sin(ha) * 120;
        cityAnim.heli.position.set(hx, 68 + Math.sin(t * 1.8) * 2.2, hz);
        cityAnim.heli.rotation.y = -ha;
        if (cityAnim.heliRotor) cityAnim.heliRotor.rotation.y = t * 18;
      }
      if (cityAnim.blimp) {
        const ba = -t * 0.12 + 1.1;
        const bx = CITIES[0].x + Math.cos(ba) * 185;
        const bz = CITIES[0].z + Math.sin(ba) * 155;
        cityAnim.blimp.position.set(bx, 90 + Math.sin(t * 0.9) * 2.8, bz);
        cityAnim.blimp.rotation.y = -ba + Math.PI;
      }
      if (cityAnim.cityBirds) {
        for (let bi = 0; bi < cityAnim.cityBirds.length; bi++) {
          const cb = cityAnim.cityBirds[bi];
          const a = t * cb.spd + cb.phase;
          cb.grp.position.set(cb.cx + Math.cos(a) * cb.rad, cb.alt + Math.sin(t * 2.2 + cb.phase) * 1.4, cb.cz + Math.sin(a) * cb.rad);
          cb.grp.rotation.y = -a + (cb.spd > 0 ? 0 : Math.PI);
          const flap = Math.sin(t * 11 + cb.phase) * 0.55;
          cb.wL.rotation.z = flap;
          cb.wR.rotation.z = -flap;
        }
      }
      // 🧪 Animate Secret Bio-Lab Radar Dish, Mutagen Chamber Plasma Rings & Night Beacons!
      if (labAnim.radarDish) labAnim.radarDish.rotation.y = t * 1.35;
      for (let ri = 0; ri < labAnim.podRings.length; ri++) {
        const pr = labAnim.podRings[ri];
        pr.mesh.position.y = pr.baseY + Math.sin(t * 3.4 + pr.phase) * 0.75;
        pr.mesh.rotation.z = t * (ri % 2 === 0 ? 1.8 : -2.2);
      }
      if (atlantisCore) {
        atlantisCore.rotation.y = t * 1.1;
        atlantisCore.position.y = 12.2 + Math.sin(t * 2.2) * 0.9;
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
      for (let i = 0; i < waterfallAnims.length; i++) {
        const wf = waterfallAnims[i];
        const pulse = 1.0 + Math.sin(t * 5.4 + wf.phase) * 0.14;
        wf.foamRing.scale.set(pulse, pulse, 1);
        wf.curtain.material.emissiveIntensity = 0.36 + Math.sin(t * 7.2 + wf.phase) * 0.14;
      }

      // Gently sway idle Jungle Vines in the canopy breeze!
      for (let i = 0; i < jungleVines.length; i++) {
        const v = jungleVines[i];
        if (v.activePlayerSwing) continue;
        v.group.rotation.y = 0;
        v.group.rotation.z = Math.sin(t * 1.45 + v.phase) * 0.085;
        v.group.rotation.x = Math.cos(t * 1.15 + v.phase) * 0.055;
      }

      if (aurora) {
        const p = aurora.geometry.attributes.position;
        for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 0.03 + t * 1.4) * 18);
        p.needsUpdate = true;
      }

      if (isUnderwater) {
        fog.color.lerp(fogUnderwater, Math.min(1, dt * 8));
        fog.density += (0.0042 - fog.density) * Math.min(1, dt * 8);
        sunLight.color.set('#7dd3fc');
        sunLight.intensity = 1.25;
        hemiLight.color.set('#38bdf8');
        hemiLight.groundColor.set('#082f49');
        hemiLight.intensity = 0.92;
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
          ? (playerBiome === 'deepforest' ? '#86efac' : playerBiome === 'savanna' ? '#fde68a' : playerBiome === 'extinct' ? '#bbf7d0' : playerBiome === 'crystal' ? '#c4b5fd' : playerBiome === 'desert' ? '#f5dca8' : playerBiome === 'sakura' ? '#fce7f3' : playerBiome === 'mushroom' ? '#ddd6fe' : playerBiome === 'volcano' ? '#9a5b47' : '#d4ecff')
          : skyColors[2];
        paintSkyGrad(skyColors[0], skyColors[1], horiz);
      }

      skyDome.position.set(playerPos.x, 0, playerPos.z);
      const sd = 820;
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
      const targetDens = playerBiome === 'sky' ? 0.00072 : dayPhase === 2 ? 0.0034 : (playerBiome === 'swamp' || playerBiome === 'jungle' || playerBiome === 'deepforest' ? 0.0026 : 0.00165);
      fog.density += (targetDens - fog.density) * Math.min(1, dt * 4);

      matWindow.emissiveIntensity = 0.14 + nightFactor * 1.1;
      matSkyscraperList.forEach(m => { m.emissiveIntensity = 0.12 + nightFactor * 0.95; });
      matLampBulb.emissiveIntensity = 0.4 + nightFactor * 1.5;
      cityLights.forEach(pt => { pt.intensity = 0.22 + nightFactor * 2.2; });
      cloudMat.color.set(dayPhase === 2 ? '#334155' : dayPhase === 1 ? '#fed7aa' : '#ffffff');
    }

    return {
      HALF_W, HALF_D, WATER_Y, CITIES, ZOO_POS, PETSTORE_POS, PETSTORE_PEN, CITY_PLAZA_POS, OWNER_HOUSE_POS, ADOPTION_CAGES, SHOPS_POS, POUND_POS, JUNGLE_CANOPY_POS,
      DEEP_FOREST_POS, SECRET_LAB_POS, LAB_CELLS, LAB_CHAMBER_POS, LAB_ANTIDOTE_POS, labAnim,
      MOUNTAINS, DITCHES, WATERFALLS, INTERCITY_ROADS, LAKES, LANDMARKS, OCEAN_SITES, EXTINCT_ISLAND, SKY_ISLANDS, UPDRAFTS, DEN_POS,
      terrain, water, clouds, aurora, berries, shopFoods, hidingBushes, climbTrees, getNearestClimbTree, jungleVines, jungleBranches, getNearestVine, getBranchFloorAt, cityCars, skyTrains, cityAnim, waterfallAnims, enterableHouses, boxColliders, resolveCollisions,
      getHeight, getSkyFloorAt, isInSkyKingdom, isOnExtinctIsland, getBiome, riverX, riverHalfWidth, jungleTribZ, isInJungleBranch, isInRiver, isInLake, isInOcean, isWaterAt, findDryLandNear, isOnIntercityRoad, updateEnvironment
    };
  }

  return {
    HALF_W, HALF_D, WATER_Y, CITIES, ZOO_POS, PETSTORE_POS, PETSTORE_PEN, CITY_PLAZA_POS, OWNER_HOUSE_POS, ADOPTION_CAGES, SHOPS_POS, POUND_POS, JUNGLE_CANOPY_POS,
    DEEP_FOREST_POS, SECRET_LAB_POS, LAB_CELLS, LAB_CHAMBER_POS, LAB_ANTIDOTE_POS,
    MOUNTAINS, DITCHES, WATERFALLS, INTERCITY_ROADS, LAKES, LANDMARKS, OCEAN_SITES, EXTINCT_ISLAND, SKY_ISLANDS, UPDRAFTS, DEN_POS,
    getHeight, getSkyFloorAt, isInSkyKingdom, isOnExtinctIsland, getBiome, riverX, riverHalfWidth, jungleTribZ, isInJungleBranch, isInRiver, isInLake, isInOcean, isWaterAt, findDryLandNear, isOnIntercityRoad, buildWorld
  };
})();
