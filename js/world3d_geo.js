// 10× MASSIVE REAL-WORLD 3D CONTINENT (2400m × 1800m · 9 Ground Biomes + 4 Deep Lakes + Coral Ocean + High 11-Island Sky Kingdom!)
// Ultra-Fast Instanced 3D Nature: Towering 14-29m Trees, 4,200+ Crossed-Blade Grass Clumps, 1,400+ Ferns & Shrubs,
// 1,400+ Wildflowers, 400+ Shoreline Reeds, 850+ Tall Cacti, 1,150+ Giant Bamboo, 360+ Giant Mushrooms,
// Real Multi-Block Pawville City (Skyscrapers, Streets, Crosswalks, Traffic Lights & Moving Cars) & High Sky Kingdom (Y=112-142m)!
window.HH = window.HH || {};

window.HH.WORLD3D_GEO = (() => {
  const HALF_W = 1200;  // 2,400m wide (-1200 .. +1200)
  const HALF_D = 900;   // 1,800m deep (-900 .. +900)
  const WATER_Y = -0.35;

  // Bigger Real 3D Cities! Pawville City is now a sprawling 150m × 125m multi-block downtown metropolis!
  const CITIES = [
    { id: 'pawville',  name: 'Pawville City',   biome: 'meadow', x: 22,   z: -20,  rx: 74, rz: 62, baseH: 2.2 },
    { id: 'frostport', name: 'Frostport City',  biome: 'arctic', x: 460,  z: -360, rx: 46, rz: 38, baseH: 3.6 },
    { id: 'oasis',     name: 'Oasis City',      biome: 'desert', x: 148,  z: 365,  rx: 46, rz: 38, baseH: 2.4 }
  ];

  // 4 Deep Scenic 3D Lakes across the continent (plus Deep Winding River, Jungle Tributary & Southern Coral Ocean!)
  const LAKES = [
    { id: 'emerald_lake', name: 'Crystal Emerald Lake', x: -395, z: -35,  r: 72, depth: -13.5 },
    { id: 'glacial_lake', name: 'Frozen Glacial Lake',  x: 615,  z: -210, r: 64, depth: -12.5 },
    { id: 'koi_lake',     name: 'Bamboo Koi Lake',      x: 410,  z: 315,  r: 58, depth: -11.5 },
    { id: 'oasis_pond',   name: 'Desert Oasis Lake',    x: 238,  z: 365,  r: 28, depth: -9.0 }
  ];

  const LANDMARKS = [
    { id: 'temple',  name: 'Ancient Jungle Ziggurat', biome: 'jungle', x: -580, z: -410, r: 24 },
    { id: 'spire',   name: 'Arctic Aurora Citadel',   biome: 'arctic', x: 680,  z: -480, r: 22 },
    { id: 'pyramid', name: 'Great Golden Pyramid',    biome: 'desert', x: -240, z: 390,  r: 28 }
  ];

  // Underwater Ocean & Dive Lagoon Landmarks
  const OCEAN_SITES = {
    lagoon:    { x: -122, z: -18,  y: -12 }, // Deep dive lagoon right west of Pawville City!
    shipwreck: { x: 110,  z: 625,  y: -15 },
    atlantis:  { x: -85,  z: 685,  y: -18 }
  };

  // BIGGER & MUCH HIGHER FLOATING 3D SKY KINGDOM (11 Huge Floating Islands at Y = 112m–142m above the cloud deck!)
  const SKY_ISLANDS = [
    { id: 'palace',  name: 'Grand Sky Palace',     x: 10,   z: -24,  y: 118, r: 56, palace: true },
    { id: 'east_g',  name: 'Sunbeam Terrace',      x: 105,  z: -16,  y: 116, r: 30, tree: 'gold' },
    { id: 'west_g',  name: 'Sakura Cloud Isle',    x: -86,  z: -14,  y: 116, r: 30, tree: 'sakura' },
    { id: 'north_s', name: 'Aurora Aerie',         x: 12,   z: -124, y: 126, r: 32, tree: 'gold' },
    { id: 'south_s', name: 'Cloudwatch Roost',     x: 8,    z: 76,   y: 112, r: 28, tree: 'gold' },
    { id: 'ne_isle', name: 'Starlight Spire',      x: 102,  z: -108, y: 132, r: 26, tree: 'sakura' },
    { id: 'nw_isle', name: 'Windcrest Sanctuary',  x: -84,  z: -104, y: 130, r: 26, tree: 'gold' },
    { id: 'se_isle', name: 'Sky Lake Gardens',     x: 96,   z: 68,   y: 120, r: 28, tree: 'gold', hasLake: true },
    { id: 'sw_isle', name: 'Zephyr Citadel',       x: -80,  z: 66,   y: 122, r: 26, tree: 'sakura' },
    { id: 'high_n',  name: 'Celestial Crown Peak', x: 10,   z: -195, y: 142, r: 24, tree: 'gold' },
    { id: 'far_e',   name: 'Golden Griffin Perch', x: 175,  z: -54,  y: 136, r: 22, tree: 'sakura' }
  ];

  // 5 Giant Swirling Thermal Wind Updraft Columns reaching up to the 118m+ Sky Kingdom!
  const UPDRAFTS = [
    { x: 112,  z: 18,   r: 9.5, topY: 138 },
    { x: -690, z: 60,   r: 9.5, topY: 138 },
    { x: 690,  z: 70,   r: 9.5, topY: 138 },
    { x: 20,   z: -460, r: 9.5, topY: 138 },
    { x: 350,  z: 240,  r: 9.5, topY: 138 }
  ];

  // Scenic Animal Den on the lush forest edge overlooking Pawville City's skyline!
  const DEN_POS = { x: 108, z: 54 };

  function riverX(z) {
    return -145 + Math.sin(z * 0.0068) * 65 + Math.cos(z * 0.0036) * 35;
  }

  function riverHalfWidth(z) {
    // Widens into a deep dive lagoon near z = -18 and opens wide into the Southern Coral Ocean!
    const lagoonBoost = Math.exp(-Math.pow((z + 18) / 55, 2)) * 20;
    const mouthBoost = smoothstep(380, 560, z) * 48;
    return 20 + Math.sin(z * 0.012) * 4 + lagoonBoost + mouthBoost;
  }

  function jungleTribZ(x) {
    return -175 + (x + 150) * 0.24 + Math.sin(x * 0.014) * 34;
  }

  function isInJungleBranch(x, z) {
    if (x < -980 || x > riverX(z) + 14) return false;
    return Math.abs(z - jungleTribZ(x)) < 17;
  }

  function oceanCoastZ(x) {
    return 515 + Math.sin(x * 0.0055) * 46 + Math.cos(x * 0.011) * 22;
  }

  function isInOcean(x, z) {
    return z > oceanCoastZ(x);
  }

  function isInRiver(x, z) {
    return (Math.abs(x - riverX(z)) < riverHalfWidth(z) && z < oceanCoastZ(x) + 30) || isInJungleBranch(x, z);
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

  // 9 Distinct Ground Biomes + Deep Coral Ocean!
  function getBiome(x, z) {
    if (isInOcean(x, z)) return 'ocean';

    const md = Math.hypot((x - 10) * 0.90, (z + 8) * 1.02) + Math.sin(x * 0.018) * 16 + Math.cos(z * 0.018) * 16;
    if (md < 195) return 'meadow';

    const wWave = Math.sin(z * 0.011) * 42;
    const zWave = Math.cos(x * 0.011) * 34;

    if (z < -230 + zWave && x > -260 + wWave && x < 260 + wWave) return 'mushroom';
    if (x > 215 + wWave && x < 630 + wWave && z > 120 + zWave && z < 495 + zWave) return 'bamboo';
    if (x < -560 + wWave && z > -210 + zWave && z < 260 + zWave) return 'sakura';
    if (x > 580 + wWave && z > -210 + zWave && z < 280 + zWave) return 'volcano';
    if (x < -500 + wWave && z >= 260 + zWave) return 'swamp';
    if (z > 195 + Math.sin(x * 0.008) * 36) return 'desert';
    if (x < -20 + Math.sin(z * 0.007) * 45) return 'jungle';
    return 'arctic';
  }

  function biomeWeights(x, z) {
    const md = Math.hypot((x - 10) * 0.90, (z + 8) * 1.02);
    const wMeadow = 1 - smoothstep(165, 235, md);

    const wMushroom = (1 - wMeadow) * (1 - smoothstep(-275, -195, z)) * smoothstep(-300, -210, x) * (1 - smoothstep(210, 300, x));
    const wBamboo = (1 - wMeadow) * smoothstep(175, 255, x) * (1 - smoothstep(580, 670, x)) * smoothstep(85, 165, z) * (1 - smoothstep(465, 535, z));
    const wSakura = (1 - wMeadow) * (1 - smoothstep(-600, -510, x)) * smoothstep(-250, -170, z) * (1 - smoothstep(220, 300, z));
    const wVolcano = (1 - wMeadow) * smoothstep(540, 625, x) * smoothstep(-250, -170, z) * (1 - smoothstep(240, 320, z));
    const wSwamp = (1 - wMeadow) * (1 - smoothstep(-545, -455, x)) * smoothstep(220, 300, z);

    const specialSum = Math.min(1, wMeadow + wMushroom + wBamboo + wSakura + wVolcano + wSwamp);
    const rem = Math.max(0, 1 - specialSum);

    const desertLine = 195 + Math.sin(x * 0.008) * 36;
    const wDesertRaw = smoothstep(desertLine - 55, desertLine + 55, z);
    const jungleLine = -20 + Math.sin(z * 0.007) * 45;
    const wJungleRaw = 1 - smoothstep(jungleLine - 55, jungleLine + 55, x);

    const wDesert = rem * wDesertRaw;
    const remNorth = rem * (1 - wDesertRaw);
    const wJungle = remNorth * wJungleRaw;
    const wArctic = remNorth * (1 - wJungleRaw);

    const total = wMeadow + wMushroom + wBamboo + wSakura + wVolcano + wSwamp + wDesert + wJungle + wArctic || 1;
    return {
      meadow: wMeadow / total,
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

  // Continuous 3D Elevation (Land Peaks up to +38m, Underwater Ocean, Rivers & 4 Deep Lakes down to -21m!)
  function getHeight(x, z) {
    const bw = biomeWeights(x, z);

    const n1 = Math.sin(x * 0.0095) * Math.cos(z * 0.0092) * 6.5;
    const n2 = Math.sin(x * 0.025 + 1.4) * Math.sin(z * 0.023 - 0.8) * 2.8;
    const n3 = Math.cos((x + z) * 0.052) * 0.9;

    const hMeadow = 2.4 + n1 * 0.35 + n2 * 0.42 + n3 * 0.3;
    const hJungle = 3.8 + Math.abs(Math.sin(x * 0.0085 + z * 0.007)) * 10.5 + n2 * 1.1 + n3 * 0.8;
    const hArctic = 5.0 + Math.pow(Math.max(0, Math.sin(x * 0.0088 - 0.6) * Math.cos(z * 0.0095 + 0.5)), 1.4) * 26.0 + n1 * 0.75 + n2 * 0.9;
    const dune = Math.sin(x * 0.021 + z * 0.013 + Math.sin(z * 0.009) * 1.8) * 4.6;
    const hDesert = 3.0 + dune + Math.abs(n1) * 0.45 + n3 * 0.4;
    const hSakura = 4.2 + Math.sin(x * 0.012) * Math.sin(z * 0.012) * 7.2 + n2 * 0.75;
    const hVolcano = 5.6 + Math.pow(Math.abs(Math.sin(x * 0.011 - 0.5) * Math.cos(z * 0.012)), 1.2) * 19.0 + n3 * 1.2;
    const hSwamp = 0.85 + n2 * 0.42 + n3 * 0.25;
    const hMushroom = 4.5 + Math.sin(x * 0.014 + z * 0.011) * 5.8 + n2 * 0.9;
    const hBamboo = 3.5 + Math.abs(Math.cos(x * 0.011 - z * 0.009)) * 7.5 + n2 * 0.7;

    let h = hMeadow * bw.meadow + hJungle * bw.jungle + hArctic * bw.arctic + hDesert * bw.desert
          + hSakura * bw.sakura + hVolcano * bw.volcano + hSwamp * bw.swamp
          + hMushroom * bw.mushroom + hBamboo * bw.bamboo;

    // Outer perimeter mountains (except Southern Open Coral Ocean coast!)
    const edgeX = Math.max(0, Math.abs(x) - (HALF_W - 95)) / 95;
    const edgeNorth = Math.max(0, -z - (HALF_D - 85)) / 85;
    const edge = Math.max(edgeX, edgeNorth);
    if (edge > 0) {
      const ridge = 1 + 0.45 * Math.sin(x * 0.04 + z * 0.035);
      h += edge * edge * 34 * ridge;
    }

    // Flatten expanded City pads cleanly
    for (let i = 0; i < CITIES.length; i++) {
      const c = CITIES[i];
      const d = Math.hypot((x - c.x) / (c.rx * 1.12), (z - c.z) / (c.rz * 1.12));
      if (d < 1.55) {
        const blend = 1 - smoothstep(0.96, 1.55, d);
        h = h * (1 - blend) + c.baseH * blend;
      }
    }

    // Flatten Den clearing
    const denD = Math.hypot(x - DEN_POS.x, z - DEN_POS.z);
    if (denD < 20) {
      const blend = 1 - smoothstep(9, 20, denD);
      h = h * (1 - blend) + 2.2 * blend;
    }

    // Flatten landmark foundations
    for (let i = 0; i < LANDMARKS.length; i++) {
      const lm = LANDMARKS[i];
      const d = Math.hypot(x - lm.x, z - lm.z);
      if (d < lm.r + 22) {
        const blend = 1 - smoothstep(lm.r * 0.85, lm.r + 22, d);
        h = h * (1 - blend) + (lm.id === 'spire' ? 5.4 : 3.4) * blend;
      }
    }

    // Carve Deep Winding 3D River & Pawville Dive Lagoon
    const rDist = Math.abs(x - riverX(z));
    const rW = riverHalfWidth(z);
    if (rDist < rW + 22) {
      const t = 1 - smoothstep(rW * 0.55, rW + 22, rDist);
      const bedY = -13.5 + Math.sin(z * 0.022) * 2.2 + Math.cos(x * 0.05) * 1.1;
      h = h * (1 - t) + bedY * t;
    }

    // Carve Jungle River Tributary branching west through the Rainforest!
    if (x > -1000 && x < riverX(z) + 28) {
      const tbDist = Math.abs(z - jungleTribZ(x));
      if (tbDist < 34) {
        const endFade = smoothstep(-1000, -920, x);
        const t = (1 - smoothstep(10, 34, tbDist)) * endFade;
        const bedY = -11.0 + Math.sin(x * 0.025) * 1.6;
        h = h * (1 - t) + bedY * t;
      }
    }

    // Carve 4 Deep Scenic Lakes (Crystal Emerald Lake, Frozen Glacial Lake, Bamboo Koi Lake, Desert Oasis Lake!)
    for (let i = 0; i < LAKES.length; i++) {
      const lk = LAKES[i];
      const ld = Math.hypot(x - lk.x, z - lk.z);
      if (ld < lk.r + 20) {
        const t = 1 - smoothstep(lk.r * 0.55, lk.r + 20, ld);
        const bed = lk.depth + Math.sin(x * 0.04) * Math.cos(z * 0.04) * 1.4;
        h = h * (1 - t) + bed * t;
      }
    }

    // Carve MASSIVE DEEP CORAL OCEAN along the Southern Coast (down to -21m depth!)
    const coast = oceanCoastZ(x);
    if (z > coast - 32) {
      const oT = smoothstep(coast - 32, coast + 75, z);
      const seaFloor = -17.5 + Math.sin(x * 0.015) * Math.cos(z * 0.015) * 3.4 + Math.sin(x * 0.04) * 1.1;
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
    return y >= 98 && Math.hypot(x - 10, z + 35) < 235;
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
    const updraftRings = [];
    const skyWaterfalls = [];

    // Fast O(1) Spatial Hash Grid for 4,000+ Solid Colliders across 2400×1800m!
    const CELL = 40;
    const grid = new Map();
    function addCollider(x, z, r) {
      const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
      const key = cx + ',' + cz;
      let arr = grid.get(key);
      if (!arr) { arr = []; grid.set(key, arr); }
      arr.push({ x, z, r });
    }
    function resolveCollisions(ent, radius) {
      ent.x = Math.max(-HALF_W + 24, Math.min(HALF_W - 24, ent.x));
      ent.z = Math.max(-HALF_D + 24, Math.min(HALF_D - 24, ent.z));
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

    // 1. SCULPTED 2400m × 1800m 3D TERRAIN + UNDERWATER OCEAN FLOOR
    const segX = 180, segZ = 135;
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
      const varN = Math.sin(x * 0.038) * Math.cos(z * 0.038) * 0.5 + 0.5;
      const mCol = cMeadow.clone().lerp(cMeadowHi, varN * 0.55);
      const dCol = cDesert.clone().lerp(cDesertRed, smoothstep(5.5, 14, h) * 0.65);
      const aCol = cArctic.clone().lerp(cArcticRock, smoothstep(16, 28, h) * 0.4);
      const sCol = cSakura.clone().lerp(cSakuraPetal, varN * 0.45);
      const vCol = cVolcano.clone().lerp(cVolcanoLava, smoothstep(8, 18, h) * 0.35);
      const muCol = cMushroom.clone().lerp(cMushroomMoss, varN * 0.6);
      const baCol = cBamboo.clone().lerp(cBambooJade, varN * 0.55);

      tmp.setRGB(
        mCol.r * bw.meadow + cJungle.r * bw.jungle + aCol.r * bw.arctic + dCol.r * bw.desert + sCol.r * bw.sakura + vCol.r * bw.volcano + cSwamp.r * bw.swamp + muCol.r * bw.mushroom + baCol.r * bw.bamboo,
        mCol.g * bw.meadow + cJungle.g * bw.jungle + aCol.g * bw.arctic + dCol.g * bw.desert + sCol.g * bw.sakura + vCol.g * bw.volcano + cSwamp.g * bw.swamp + muCol.g * bw.mushroom + baCol.g * bw.bamboo,
        mCol.b * bw.meadow + cJungle.b * bw.jungle + aCol.b * bw.arctic + dCol.b * bw.desert + sCol.b * bw.sakura + vCol.b * bw.volcano + cSwamp.b * bw.swamp + muCol.b * bw.mushroom + baCol.b * bw.bamboo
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
      if (h > 19 && bw.volcano < 0.5) tmp.lerp(cRock, smoothstep(19, 28, h) * 0.6);
      if (h > 28 && bw.volcano < 0.5) tmp.lerp(cArctic, smoothstep(28, 36, h) * 0.85);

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
    for (let i = 0; i < 66; i++) {
      const cg = new THREE.Group();
      const puffs = 3 + Math.floor(rng() * 3);
      for (let p = 0; p < puffs; p++) {
        const m = new THREE.Mesh(puffGeo, cloudMat);
        const s = 10 + rng() * 12;
        m.scale.set(s * 1.45, s * 0.62, s);
        m.position.set((p - puffs * 0.5) * 11 + rng() * 4, rng() * 3, (rng() - 0.5) * 9);
        cg.add(m);
      }
      if (i < 18) {
        // Dramatic Volumetric Cloud Sea drifting right underneath the elevated Sky Kingdom (Y = 82–100m)!
        const a = (i / 18) * Math.PI * 2;
        const rad = 55 + rng() * 165;
        cg.position.set(10 + Math.cos(a) * rad, 84 + rng() * 16, -30 + Math.sin(a) * rad);
      } else {
        cg.position.set((rng() - 0.5) * 2150, 82 + rng() * 24, (rng() - 0.5) * 1650);
      }
      cg.userData.speed = 1.8 + rng() * 2.8;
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

    CITIES.forEach(c => {
      const y = c.baseH;
      if (c.id === 'pawville') {
        // --- REAL MULTI-BLOCK DOWNTOWN PAWVILLE CITY (148m × 124m) ---
        // Raised Concrete Sidewalk Base Pad
        const pad = new THREE.Mesh(new THREE.BoxGeometry(c.rx * 1.94, 0.22, c.rz * 1.94), matSidewalk);
        pad.position.set(c.x, y + 0.08, c.z); pad.receiveShadow = true; scene.add(pad);

        // 2×2 Multi-Lane Paved Asphalt Avenue Grid (at dx = ±30, dz = ±26)
        [-26, 26].forEach(oz => {
          const ave = new THREE.Mesh(new THREE.BoxGeometry(c.rx * 1.95, 0.12, 10.6), matAsphalt);
          ave.position.set(c.x, y + 0.20, c.z + oz); ave.receiveShadow = true; scene.add(ave);
          // Yellow Dashed Centerline Stripes
          for (let lx = -c.rx + 8; lx <= c.rx - 8; lx += 8) {
            if (Math.abs(Math.abs(lx) - 30) < 6.5) continue;
            const dash = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.03, 0.28), matYellowLine);
            dash.position.set(c.x + lx, y + 0.27, c.z + oz); scene.add(dash);
          }
        });
        [-30, 30].forEach(ox => {
          const ave = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.12, c.rz * 1.95), matAsphalt);
          ave.position.set(c.x + ox, y + 0.20, c.z); ave.receiveShadow = true; scene.add(ave);
          for (let lz = -c.rz + 8; lz <= c.rz - 8; lz += 8) {
            if (Math.abs(Math.abs(lz) - 26) < 6.5) continue;
            const dash = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.03, 4.2), matYellowLine);
            dash.position.set(c.x + ox, y + 0.27, c.z + lz); scene.add(dash);
          }
        });

        // White Zebra Crosswalks + 4-Way Traffic Lights at every intersection!
        [[-30, -26], [30, -26], [-30, 26], [30, 26]].forEach(([ix, iz]) => {
          for (let k = -3; k <= 3; k++) {
            const cwN = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.03, 2.4), matWhiteStripe);
            cwN.position.set(c.x + ix + k * 1.35, y + 0.28, c.z + iz - 6.6); scene.add(cwN);
            const cwS = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.03, 2.4), matWhiteStripe);
            cwS.position.set(c.x + ix + k * 1.35, y + 0.28, c.z + iz + 6.6); scene.add(cwS);
            const cwW = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.03, 0.85), matWhiteStripe);
            cwW.position.set(c.x + ix - 6.6, y + 0.28, c.z + iz + k * 1.35); scene.add(cwW);
            const cwE = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.03, 0.85), matWhiteStripe);
            cwE.position.set(c.x + ix + 6.6, y + 0.28, c.z + iz + k * 1.35); scene.add(cwE);
          }
          buildTrafficLight(c.x + ix - 6.2, c.z + iz - 6.2, y + 0.18);
        });

        // Central Park Plaza (Lush Lawn + Marble Walkways + Grand Tiered Fountain + Benches + Planter Trees!)
        const parkLawn = new THREE.Mesh(new THREE.BoxGeometry(44, 0.14, 36), matParkGrass);
        parkLawn.position.set(c.x, y + 0.22, c.z); parkLawn.receiveShadow = true; scene.add(parkLawn);
        const walk1 = new THREE.Mesh(new THREE.BoxGeometry(44, 0.16, 4.4), matMarble);
        walk1.position.set(c.x, y + 0.23, c.z); scene.add(walk1);
        const walk2 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.16, 36), matMarble);
        walk2.position.set(c.x, y + 0.23, c.z); scene.add(walk2);

        const fg = new THREE.Group(); fg.position.set(c.x, y + 0.25, c.z);
        const basin = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.8, 1.1, 16), matMarble);
        basin.position.y = 0.55; basin.castShadow = true; fg.add(basin);
        const fw = new THREE.Mesh(new THREE.CylinderGeometry(3.9, 3.9, 0.15, 16), waterMat);
        fw.position.y = 1.05; fg.add(fw);
        const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.0, 1.5, 12), matMarble);
        tier1.position.y = 1.6; fg.add(tier1);
        const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.9, 2.4, 10), matMarble);
        tier2.position.y = 3.2; fg.add(tier2);
        const topJet = new THREE.Mesh(new THREE.SphereGeometry(0.65, 10, 10), matGold);
        topJet.position.y = 4.6; fg.add(topJet);
        scene.add(fg); addCollider(c.x, c.z, 4.9);

        // Park Benches & Ornamental Planter Trees around Central Park Plaza
        [[-13, -10], [13, -10], [-13, 10], [13, 10]].forEach(([bx, bz]) => {
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 5.4, 7), matBark);
          trunk.position.set(c.x + bx, y + 2.9, c.z + bz); trunk.castShadow = true; scene.add(trunk);
          const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(3.1, 1), new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.85 }));
          crown.position.set(c.x + bx, y + 6.6, c.z + bz); crown.castShadow = true; scene.add(crown);
          addCollider(c.x + bx, c.z + bz, 0.8);
          const bench = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.8, 1.0), matPlanks);
          bench.position.set(c.x + bx * 0.58, y + 0.65, c.z + bz * 0.58); scene.add(bench);
        });

        // 10 Towering Glass & Steel Downtown Skyscrapers (18m–34m tall!)
        const towers = [
          [-13, -45, 12, 11, 31, 0, true],
          [ 13, -45, 13, 12, 34, 1, true],
          [-52, -44, 12, 11, 24, 2, true],
          [ 52, -44, 13, 11, 27, 3, true],
          [-53,  -8, 12, 12, 29, 0, true],
          [ 53,  -8, 12, 12, 26, 1, true],
          [-53,  10, 11, 10, 21, 3, false],
          [ 53,  10, 12, 11, 23, 2, true],
          [-13,  45, 12, 11, 25, 1, true],
          [ 13,  45, 12, 11, 20, 0, false]
        ];
        towers.forEach(([ox, oz, w, d, ht, mi, sp]) => buildSkyscraper(c.x + ox, c.z + oz, w, d, ht, mi, y + 0.18, sp));

        // Brick Apartment Blocks & Colorful Storefront Cafés with Awnings!
        const shops = [
          [ 0,  -45, 10, 9,  12.5, '#ef4444', 0],
          [ 0,   45, 10, 9,  11.5, '#0ea5e9', Math.PI],
          [-52,  44, 11, 9,  13.0, '#10b981', Math.PI],
          [ 52,  44, 11, 9,  12.0, '#f59e0b', Math.PI]
        ];
        shops.forEach(([ox, oz, w, d, hb, col, rot]) => buildApartmentShop(c.x + ox, c.z + oz, w, d, hb, col, rot, y + 0.18));

        // Cozy Suburban Houses on the sunny city perimeter
        [[-66, -26, Math.PI / 2], [66, -26, -Math.PI / 2], [-66, 26, Math.PI / 2], [66, 26, -Math.PI / 2]]
          .forEach(([ox, oz, rot]) => buildHouse(c.x + ox, c.z + oz, 'brick', rot, 1.05, y + 0.18));

        // City Streetlamps & Warm Evening Glow Lights
        [[-22, -20], [22, -20], [-22, 20], [22, 20], [-38, -20], [38, -20], [-38, 20], [38, 20], [0, -20], [0, 20]]
          .forEach(([lx, lz]) => buildStreetLamp(c.x + lx, c.z + lz, y + 0.18));
        [[-30, -26], [30, -26], [-30, 26], [30, 26], [0, 0]].forEach(([lx, lz]) => {
          const pt = new THREE.PointLight('#fbbf24', 0.25, 68, 1.4);
          pt.position.set(c.x + lx, y + 12, c.z + lz); scene.add(pt); cityLights.push(pt);
        });

        // 6 Moving 3D City Cars cruising around Pawville City's 2×2 Avenue Loop!
        const outerLoop = [
          { x: c.x - 27.6, z: c.z - 23.6 },
          { x: c.x + 27.6, z: c.z - 23.6 },
          { x: c.x + 27.6, z: c.z + 23.6 },
          { x: c.x - 27.6, z: c.z + 23.6 }
        ];
        const revLoop = [
          { x: c.x - 32.4, z: c.z + 28.4 },
          { x: c.x + 32.4, z: c.z + 28.4 },
          { x: c.x + 32.4, z: c.z - 28.4 },
          { x: c.x - 32.4, z: c.z - 28.4 }
        ];
        buildCityCar('#ef4444', y, outerLoop, 0.15, 11.5);
        buildCityCar('#facc15', y, outerLoop, 1.45, 12.0); // Yellow City Taxi!
        buildCityCar('#38bdf8', y, outerLoop, 2.70, 11.0);
        buildCityCar('#22c55e', y, revLoop,   0.35, 10.8);
        buildCityCar('#a855f7', y, revLoop,   1.80, 12.4);
        buildCityCar('#f97316', y, revLoop,   3.10, 11.2);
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

    // 7d. Sakura Torii Shrine + Volcanic Lava Pools
    {
      const tx = -720, tz = 45, sg = new THREE.Group(); sg.position.set(tx, getHeight(tx, tz), tz);
      const matRedWood = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.6 });
      [-4.6, 4.6].forEach(px => {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.75, 11.5, 10), matRedWood);
        p.position.set(px, 5.75, 0); sg.add(p);
      });
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(14, 0.95, 1.2), matRedWood); b1.position.y = 11.4; sg.add(b1);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.7, 0.8), matRedWood); b2.position.y = 8.9; sg.add(b2);
      scene.add(sg);
    }
    [[740, 40, 18], [840, 120, 15], [680, 165, 14], [910, -40, 16]].forEach(([lx, lz, lr]) => {
      const ly = getHeight(lx, lz);
      const pool = new THREE.Mesh(new THREE.CylinderGeometry(lr, lr * 1.05, 0.45, 16), matLava);
      pool.position.set(lx, ly + 0.15, lz); scene.add(pool);
    });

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
    const maxBam = 1150;
    const matBamboo = new THREE.MeshStandardMaterial({ color: '#3ca346', roughness: 0.52 });
    const bamMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.28, 0.36, 21.0, 6), matBamboo, maxBam);
    bamMesh.castShadow = true;
    let bIdx = 0;

    // E) 360+ GIANT GLOWING MUSHROOM FOREST TOADSTOOLS (14–25m tall!)
    const maxMush = 360;
    const mushStems = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.85, 1.35, 13.5, 8), new THREE.MeshStandardMaterial({ color: '#f3e8d2', roughness: 0.85 }), maxMush);
    const mushCaps = new THREE.InstancedMesh(new THREE.SphereGeometry(5.6, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.52), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.5 }), maxMush);
    mushCaps.castShadow = true;
    let mIdx = 0;

    // F) 260+ VOLCANIC OBSIDIAN SPIRES!
    const maxSpire = 260;
    const spireMesh = new THREE.InstancedMesh(new THREE.ConeGeometry(2.3, 14.5, 6), matObsidian, maxSpire);
    spireMesh.castShadow = true;
    let sIdx = 0;

    // Scenic Ring of Towering Meadow Trees framing Pawville City & the Player Den!
    for (let i = 0; i < 65 && dIdx < maxDecid; i++) {
      const a = (i / 65) * Math.PI * 2 + rng() * 0.08;
      const rx = 86 + rng() * 55, rz = 74 + rng() * 48;
      const tx = CITIES[0].x + Math.cos(a) * rx;
      const tz = CITIES[0].z + Math.sin(a) * rz;
      if (!isClearLand(tx, tz, 6)) continue;
      addDecidTree(tx, tz, 'meadow', 1.15);
    }

    // Scatter dense towering biome-authentic flora across the 2400m × 1800m continent!
    for (let tries = 0; tries < 9800; tries++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 70);
      const z = (rng() - 0.5) * (HALF_D * 2 - 70);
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
      } else if ((b === 'jungle' || b === 'meadow' || b === 'sakura' || b === 'swamp') && dIdx < maxDecid) {
        addDecidTree(x, z, b, 1.0);
      }
    }

    // Extra dense Cactus, Bamboo & Giant Mushroom boosts inside their dedicated biomes!
    for (let i = 0; i < 450 && cIdx < maxCacti; i++) {
      const x = -480 + rng() * 880, z = 210 + rng() * 270;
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
    for (let i = 0; i < 650 && bIdx < maxBam; i++) {
      const x = 220 + rng() * 390, z = 135 + rng() * 340;
      if (!isClearLand(x, z, 3) || getBiome(x, z) !== 'bamboo') continue;
      const y = getHeight(x, z), sc = 0.82 + rng() * 0.78;
      dummy.position.set(x, y + 10.0 * sc, z); dummy.rotation.set((rng() - 0.5) * 0.14, rng() * 6.28, (rng() - 0.5) * 0.14);
      dummy.scale.set(sc, sc * 1.15, sc); dummy.updateMatrix(); bamMesh.setMatrixAt(bIdx, dummy.matrix);
      bIdx++;
    }
    for (let i = 0; i < 240 && mIdx < maxMush; i++) {
      const x = -250 + rng() * 500, z = -820 + rng() * 570;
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
      [bamMesh, bIdx], [mushStems, mIdx], [mushCaps, mIdx], [spireMesh, sIdx]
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

    // 12. WILD BERRY BUSHES (Energy Forage across the huge continent!)
    const matBerry = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#991b1b', emissiveIntensity: 0.35, roughness: 0.35 });
    const matBush = new THREE.MeshStandardMaterial({ color: '#1b6e35', roughness: 0.86 });
    const sphereGeo = new THREE.IcosahedronGeometry(1, 1);
    for (let i = 0; i < 95; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 120), z = (rng() - 0.5) * (HALF_D * 2 - 120);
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

      // Animate Moving 3D City Cars smoothly along Pawville City's avenues!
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
          ? (playerBiome === 'desert' ? '#f5dca8' : playerBiome === 'sakura' ? '#fce7f3' : playerBiome === 'mushroom' ? '#ddd6fe' : playerBiome === 'volcano' ? '#9a5b47' : '#d4ecff')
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
      const targetDens = playerBiome === 'sky' ? 0.0011 : dayPhase === 2 ? 0.0042 : (playerBiome === 'swamp' || playerBiome === 'jungle' ? 0.0036 : 0.0023);
      fog.density += (targetDens - fog.density) * Math.min(1, dt * 4);

      matWindow.emissiveIntensity = 0.14 + nightFactor * 1.1;
      matSkyscraperList.forEach(m => { m.emissiveIntensity = 0.12 + nightFactor * 0.95; });
      matLampBulb.emissiveIntensity = 0.4 + nightFactor * 1.5;
      cityLights.forEach(pt => { pt.intensity = 0.22 + nightFactor * 2.2; });
      cloudMat.color.set(dayPhase === 2 ? '#334155' : dayPhase === 1 ? '#fed7aa' : '#ffffff');
    }

    return {
      HALF_W, HALF_D, WATER_Y, CITIES, LAKES, LANDMARKS, OCEAN_SITES, SKY_ISLANDS, UPDRAFTS, DEN_POS,
      terrain, water, clouds, aurora, berries, cityCars, resolveCollisions,
      getHeight, getSkyFloorAt, isInSkyKingdom, getBiome, riverX, riverHalfWidth, jungleTribZ, isInJungleBranch, isInRiver, isInLake, isInOcean, isWaterAt, updateEnvironment
    };
  }

  return {
    HALF_W, HALF_D, WATER_Y, CITIES, LAKES, LANDMARKS, OCEAN_SITES, SKY_ISLANDS, UPDRAFTS, DEN_POS,
    getHeight, getSkyFloorAt, isInSkyKingdom, getBiome, riverX, riverHalfWidth, jungleTribZ, isInJungleBranch, isInRiver, isInLake, isInOcean, isWaterAt, buildWorld
  };
})();
