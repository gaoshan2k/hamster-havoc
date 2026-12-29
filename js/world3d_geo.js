// Realistic Real-World 3D Terrain (7 Ground Biomes + Floating 3D Sky Kingdom for Birds!),
// Procedural PBR Textures, 540+ 3D Trees, 2,200+ Instanced Grass Tufts / Wildflowers / Mushrooms / Reeds,
// 3 Tiny Realistic Human Cities, 3 Giant Landmarks, Grand Sky Palace & Thermal Updrafts!
window.HH = window.HH || {};

window.HH.WORLD3D_GEO = (() => {
  const HALF_W = 360;   // 720m wide (-360 .. +360)
  const HALF_D = 270;   // 540m deep (-270 .. +270)
  const WATER_Y = -0.35;

  const CITIES = [
    { id: 'pawville',  name: 'Pawville Town',     biome: 'meadow', x: -16, z: -22, rx: 22, rz: 18, baseH: 2.0 },
    { id: 'frostport', name: 'Frostport Village', biome: 'arctic', x: 155, z: -115, rx: 20, rz: 17, baseH: 3.2 },
    { id: 'oasis',     name: 'Oasis Outpost',     biome: 'desert', x: 120, z: 165, rx: 20, rz: 17, baseH: 2.2 }
  ];

  const LANDMARKS = [
    { id: 'temple',  name: 'Ancient Jungle Ziggurat', biome: 'jungle', x: -195, z: -135, r: 22 },
    { id: 'spire',   name: 'Arctic Aurora Citadel',   biome: 'arctic', x: 225,  z: -155, r: 20 },
    { id: 'pyramid', name: 'Great Golden Pyramid',    biome: 'desert', x: -145, z: 175,  r: 26 }
  ];

  // Floating 3D Sky Kingdom Islands (High in the clouds — Exclusive Aerial Realm for Birds!)
  const SKY_ISLANDS = [
    { id: 'palace',   name: 'Grand Sky Palace',    x: 0,    z: -24, y: 48, r: 27, palace: true },
    { id: 'east_g',   name: 'Sunbeam Terrace',     x: 44,   z: -18, y: 46, r: 15, tree: 'gold' },
    { id: 'west_g',   name: 'Sakura Cloud Isle',   x: -44,  z: -16, y: 46, r: 15, tree: 'sakura' },
    { id: 'north_s',  name: 'Aurora Aerie',        x: 4,    z: -68, y: 53, r: 16, tree: 'gold' },
    { id: 'south_s',  name: 'Cloudwatch Roost',    x: -2,   z: 22,  y: 44, r: 14, tree: 'gold' },
    { id: 'ne_isle',  name: 'Starlight Spire',     x: 48,   z: -62, y: 55, r: 13, tree: 'sakura' },
    { id: 'nw_isle',  name: 'Windcrest Sanctuary', x: -48,  z: -60, y: 54, r: 13, tree: 'gold' }
  ];

  // Giant Thermal Wind Updraft Columns (Birds can fly straight up anywhere OR ride these up fast!)
  const UPDRAFTS = [
    { x: 24,   z: -2,   r: 7.5, topY: 56 },
    { x: -220, z: 32,   r: 7.5, topY: 56 },
    { x: 215,  z: 35,   r: 7.5, topY: 56 }
  ];

  const DEN_POS = { x: 8, z: 10 };

  function riverX(z) {
    return -62 + Math.sin(z * 0.016) * 34 + Math.cos(z * 0.0085) * 18;
  }

  function riverHalfWidth(z) {
    return 10.5 + Math.sin(z * 0.025) * 2.2;
  }

  function isInRiver(x, z) {
    return Math.abs(x - riverX(z)) < riverHalfWidth(z) && Math.abs(z) < HALF_D - 10;
  }

  // 7 Distinct Ground Biomes (Meadow, Jungle, Arctic, Desert, Sakura Highlands, Volcanic Badlands, Misty Swamp)
  function getBiome(x, z) {
    const md = Math.hypot((x + 4) * 0.92, (z + 6) * 1.05) + Math.sin(x * 0.04) * 6 + Math.cos(z * 0.04) * 6;
    if (md < 86) return 'meadow';
    const wWave = Math.sin(z * 0.025) * 18;
    const zWave = Math.cos(x * 0.025) * 14;
    // Far West: Sakura Blossom Highlands
    if (x < -165 + wWave && z > -55 + zWave && z < 108 + zWave) return 'sakura';
    // Far East: Volcanic Obsidian Badlands
    if (x > 168 + wWave && z > -42 + zWave && z < 112 + zWave) return 'volcano';
    // Southwest: Misty Emerald Swamp
    if (x < -158 + wWave && z >= 108 + zWave) return 'swamp';
    // South: Golden Desert
    if (z > 84 + Math.sin(x * 0.018) * 14) return 'desert';
    // Northwest: Dense Jungle
    if (x < -12 + Math.sin(z * 0.015) * 18) return 'jungle';
    // Northeast: Arctic Tundra & Mountains
    return 'arctic';
  }

  function smoothstep(e0, e1, v) {
    const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  }

  function biomeWeights(x, z) {
    const md = Math.hypot((x + 4) * 0.92, (z + 6) * 1.05);
    const wMeadow = 1 - smoothstep(72, 108, md);

    const wSakura = (1 - wMeadow) * (1 - smoothstep(-195, -145, x)) * smoothstep(-75, -35, z) * (1 - smoothstep(85, 125, z));
    const wVolcano = (1 - wMeadow) * smoothstep(145, 195, x) * smoothstep(-60, -20, z) * (1 - smoothstep(90, 130, z));
    const wSwamp = (1 - wMeadow) * (1 - smoothstep(-185, -135, x)) * smoothstep(90, 130, z);

    const specialSum = Math.min(1, wMeadow + wSakura + wVolcano + wSwamp);
    const rem = Math.max(0, 1 - specialSum);

    const desertLine = 84 + Math.sin(x * 0.018) * 14;
    const wDesertRaw = smoothstep(desertLine - 26, desertLine + 26, z);
    const jungleLine = -12 + Math.sin(z * 0.015) * 18;
    const wJungleRaw = 1 - smoothstep(jungleLine - 26, jungleLine + 26, x);

    const wDesert = rem * wDesertRaw;
    const remNorth = rem * (1 - wDesertRaw);
    const wJungle = remNorth * wJungleRaw;
    const wArctic = remNorth * (1 - wJungleRaw);

    const total = wMeadow + wSakura + wVolcano + wSwamp + wDesert + wJungle + wArctic || 1;
    return {
      meadow: wMeadow / total,
      sakura: wSakura / total,
      volcano: wVolcano / total,
      swamp: wSwamp / total,
      desert: wDesert / total,
      jungle: wJungle / total,
      arctic: wArctic / total
    };
  }

  // Deterministic continuous 3D ground terrain elevation (meters)
  function getHeight(x, z) {
    const bw = biomeWeights(x, z);

    const n1 = Math.sin(x * 0.022) * Math.cos(z * 0.021) * 4.4;
    const n2 = Math.sin(x * 0.055 + 1.4) * Math.sin(z * 0.049 - 0.8) * 1.9;
    const n3 = Math.cos((x + z) * 0.095) * 0.7;

    const hMeadow = 2.2 + n1 * 0.42 + n2 * 0.45 + n3 * 0.35;
    const hJungle = 3.2 + Math.abs(Math.sin(x * 0.018 + z * 0.014)) * 7.5 + n2 * 1.1 + n3 * 0.8;
    const hArctic = 4.2 + Math.pow(Math.max(0, Math.sin(x * 0.019 - 0.6) * Math.cos(z * 0.022 + 0.5)), 1.5) * 19.5 + n1 * 0.7 + n2 * 0.9;
    const dune = Math.sin(x * 0.042 + z * 0.025 + Math.sin(z * 0.02) * 1.5) * 3.4;
    const hDesert = 2.6 + dune + Math.abs(n1) * 0.55 + n3 * 0.4;
    const hSakura = 3.8 + Math.sin(x * 0.026) * Math.sin(z * 0.026) * 5.2 + n2 * 0.75;
    const hVolcano = 4.8 + Math.pow(Math.abs(Math.sin(x * 0.024 - 0.5) * Math.cos(z * 0.026)), 1.2) * 14.0 + n3 * 1.1;
    const hSwamp = 0.65 + n2 * 0.45 + n3 * 0.25;

    let h = hMeadow * bw.meadow + hJungle * bw.jungle + hArctic * bw.arctic + hDesert * bw.desert
          + hSakura * bw.sakura + hVolcano * bw.volcano + hSwamp * bw.swamp;

    // Outer perimeter mountain ranges
    const edgeX = Math.max(0, Math.abs(x) - (HALF_W - 44)) / 44;
    const edgeZ = Math.max(0, Math.abs(z) - (HALF_D - 38)) / 38;
    const edge = Math.max(edgeX, edgeZ);
    if (edge > 0) {
      const ridge = 1 + 0.45 * Math.sin(x * 0.09 + z * 0.07);
      h += edge * edge * 28 * ridge;
    }

    // Flatten tiny city pads smoothly
    for (let i = 0; i < CITIES.length; i++) {
      const c = CITIES[i];
      const d = Math.hypot((x - c.x) / (c.rx * 1.15), (z - c.z) / (c.rz * 1.15));
      if (d < 1.7) {
        const blend = 1 - smoothstep(0.92, 1.7, d);
        h = h * (1 - blend) + c.baseH * blend;
      }
    }

    // Flatten player den area
    const denD = Math.hypot(x - DEN_POS.x, z - DEN_POS.z);
    if (denD < 16) {
      const blend = 1 - smoothstep(7, 16, denD);
      h = h * (1 - blend) + 2.0 * blend;
    }

    // Flatten landmark foundations
    for (let i = 0; i < LANDMARKS.length; i++) {
      const lm = LANDMARKS[i];
      const d = Math.hypot(x - lm.x, z - lm.z);
      if (d < lm.r + 16) {
        const blend = 1 - smoothstep(lm.r * 0.85, lm.r + 16, d);
        const padH = lm.id === 'spire' ? 5.2 : 3.2;
        h = h * (1 - blend) + padH * blend;
      }
    }

    // Carve winding 3D riverbed valley smoothly below WATER_Y
    const rDist = Math.abs(x - riverX(z));
    const rW = riverHalfWidth(z);
    if (rDist < rW + 13) {
      const t = 1 - smoothstep(rW * 0.65, rW + 13, rDist);
      const bedY = -2.1 + Math.sin(z * 0.05) * 0.25;
      h = h * (1 - t) + bedY * t;
    }

    // Carve desert oasis pond
    const oasisD = Math.hypot(x - 144, z - 168);
    if (oasisD < 16) {
      const t = 1 - smoothstep(6, 16, oasisD);
      h = h * (1 - t) + (-1.5) * t;
    }

    return h;
  }

  // Returns Sky Kingdom island deck height if a flying bird is perched/above an island!
  function getSkyFloorAt(x, y, z) {
    let best = null;
    for (let i = 0; i < SKY_ISLANDS.length; i++) {
      const isl = SKY_ISLANDS[i];
      const d = Math.hypot(x - isl.x, z - isl.z);
      if (d <= isl.r * 0.96 && y >= isl.y - 3.0) {
        if (best === null || isl.y > best) best = isl.y;
      }
    }
    return best;
  }

  function isInSkyKingdom(x, y, z) {
    return y >= 36 && Math.hypot(x, z + 26) < 92;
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
      ctx.fillStyle = '#e8e8e8';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 3200; i++) {
        const v = 212 + Math.floor(rng() * 44);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(rng() * s, rng() * s, 2 + rng() * 3, 2 + rng() * 3);
      }
      for (let i = 0; i < 450; i++) {
        ctx.fillStyle = rng() < 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.09)';
        ctx.beginPath(); ctx.arc(rng() * s, rng() * s, 1.5 + rng() * 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }, 56, 44);

    const bark = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#5c3c24';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = rng() < 0.5 ? '#3f2614' : '#734d30';
        ctx.fillRect(rng() * s, 0, 2 + rng() * 5, s);
      }
      for (let i = 0; i < 240; i++) {
        ctx.fillStyle = 'rgba(20,12,6,0.22)';
        ctx.fillRect(rng() * s, rng() * s, 2 + rng() * 3, 8 + rng() * 20);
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
        ctx.fillStyle = r % 2 ? '#8a5a33' : '#734826';
        ctx.fillRect(0, y, s, s / 8 - 2);
        ctx.fillStyle = '#4a2d15';
        ctx.fillRect(0, y + s / 8 - 2, s, 2);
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
        const y = r * 16;
        for (let c = 0; c < 6; c++) {
          const x = c * 22 + (r % 2) * 11;
          ctx.fillStyle = rng() < 0.5 ? '#4a5565' : '#313a47';
          ctx.fillRect(x, y, 20, 14);
          ctx.fillStyle = '#1e242d'; ctx.fillRect(x, y + 14, 20, 2);
        }
      }
    }, 3, 2);

    const asphalt = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#2d333d'; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 900; i++) {
        const v = 36 + Math.floor(rng() * 34);
        ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
        ctx.fillRect(rng() * s, rng() * s, 2, 2);
      }
    }, 4, 4);

    const stone = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#8b8578'; ctx.fillRect(0, 0, s, s);
      for (let r = 0; r < 4; r++) {
        const y = r * 32, off = (r % 2) * 24;
        for (let c = -1; c <= 4; c++) {
          const v = 135 + Math.floor(rng() * 34);
          ctx.fillStyle = `rgb(${v},${v - 4},${v - 14})`;
          ctx.fillRect(c * 42 + off + 2, y + 2, 38, 28);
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
      ctx.strokeStyle = 'rgba(250,204,21,0.32)'; ctx.lineWidth = 1.5;
      ctx.strokeRect(4, 4, s - 8, s - 8);
    }, 3, 3);

    const water = makeCanvasTex(256, (ctx, s) => {
      ctx.fillStyle = '#1d78a6'; ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(186, 238, 255, 0.32)'; ctx.lineWidth = 3;
      for (let i = 0; i < 36; i++) {
        const r = 10 + rng() * 24;
        ctx.beginPath();
        ctx.ellipse(rng() * s, rng() * s, r, r * 0.45, rng() * Math.PI, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < 160; i++) {
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        ctx.fillRect(rng() * s, rng() * s, 6 + rng() * 14, 2);
      }
    }, 18, 26);

    return { terrainDetail, bark, brick, planks, adobe, shingles, asphalt, stone, marble, water };
  }

  // =========================================================================
  // BUILD FULL REAL-WORLD 3D SCENE (7 Ground Biomes + Floating Sky Kingdom!)
  // =========================================================================
  function buildWorld(scene) {
    const tex = createTextures();
    const rng = makeRng(20261229);
    const colliders = [];
    const cityLights = [];
    const berries = [];
    const updraftRings = [];
    const skyWaterfalls = [];

    // 1. SCULPTED 3D HEIGHTMAP TERRAIN (7 Blended Biomes)
    const segX = 160, segZ = 120;
    const tGeo = new THREE.PlaneGeometry(HALF_W * 2, HALF_D * 2, segX, segZ);
    tGeo.rotateX(-Math.PI / 2);

    const pos = tGeo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cMeadow = new THREE.Color('#4f8f38');
    const cMeadowHi = new THREE.Color('#6ba644');
    const cJungle = new THREE.Color('#275d32');
    const cArctic = new THREE.Color('#dce8f2');
    const cArcticRock = new THREE.Color('#7f94a8');
    const cDesert = new THREE.Color('#d8a75a');
    const cDesertRed = new THREE.Color('#b86b3a');
    const cSakura = new THREE.Color('#5a9e48');
    const cSakuraPetal = new THREE.Color('#e8a3be');
    const cVolcano = new THREE.Color('#2b2a30');
    const cVolcanoLava = new THREE.Color('#b83c18');
    const cSwamp = new THREE.Color('#345238');
    const cSand = new THREE.Color('#c9b282');
    const cRock = new THREE.Color('#636870');
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const h = getHeight(x, z);
      pos.setY(i, h);

      const bw = biomeWeights(x, z);
      const varN = Math.sin(x * 0.08) * Math.cos(z * 0.08) * 0.5 + 0.5;
      const mCol = cMeadow.clone().lerp(cMeadowHi, varN * 0.55);
      const dCol = cDesert.clone().lerp(cDesertRed, smoothstep(5.5, 12, h) * 0.65);
      const aCol = cArctic.clone().lerp(cArcticRock, smoothstep(14, 24, h) * 0.4);
      const sCol = cSakura.clone().lerp(cSakuraPetal, varN * 0.42);
      const vCol = cVolcano.clone().lerp(cVolcanoLava, smoothstep(7, 15, h) * 0.35);

      tmp.setRGB(
        mCol.r * bw.meadow + cJungle.r * bw.jungle + aCol.r * bw.arctic + dCol.r * bw.desert + sCol.r * bw.sakura + vCol.r * bw.volcano + cSwamp.r * bw.swamp,
        mCol.g * bw.meadow + cJungle.g * bw.jungle + aCol.g * bw.arctic + dCol.g * bw.desert + sCol.g * bw.sakura + vCol.g * bw.volcano + cSwamp.g * bw.swamp,
        mCol.b * bw.meadow + cJungle.b * bw.jungle + aCol.b * bw.arctic + dCol.b * bw.desert + sCol.b * bw.sakura + vCol.b * bw.volcano + cSwamp.b * bw.swamp
      );

      if (h < WATER_Y + 1.15) {
        const shoreT = 1 - smoothstep(WATER_Y - 0.5, WATER_Y + 1.15, h);
        tmp.lerp(cSand, shoreT * 0.72);
      }
      if (h > 15 && bw.volcano < 0.5) {
        tmp.lerp(cRock, smoothstep(15, 22, h) * 0.6);
      }
      if (h > 23 && bw.volcano < 0.5) {
        tmp.lerp(cArctic, smoothstep(23, 30, h) * 0.85);
      }

      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    tGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    tGeo.computeVertexNormals();

    const terrain = new THREE.Mesh(tGeo, new THREE.MeshStandardMaterial({
      vertexColors: true, map: tex.terrainDetail, roughness: 0.92, metalness: 0.02
    }));
    terrain.receiveShadow = true;
    scene.add(terrain);

    // 2. ANIMATED SHIMMERING 3D WATER PLANE
    const waterGeo = new THREE.PlaneGeometry(HALF_W * 2, HALF_D * 2, 1, 1);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshStandardMaterial({
      color: '#1b8cc4', map: tex.water, roughness: 0.14, metalness: 0.35, transparent: true, opacity: 0.86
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
      new THREE.SphereGeometry(580, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false })
    );
    scene.add(skyDome);

    const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(18, 16, 16), new THREE.MeshBasicMaterial({ color: '#fff6c2', fog: false }));
    scene.add(sunMesh);
    const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(12, 16, 16), new THREE.MeshBasicMaterial({ color: '#e2e8f0', fog: false }));
    scene.add(moonMesh);

    const starPts = [];
    for (let i = 0; i < 420; i++) {
      const th = rng() * Math.PI * 2;
      const ph = Math.acos(0.15 + rng() * 0.85);
      starPts.push(500 * Math.sin(ph) * Math.cos(th), 500 * Math.cos(ph), 500 * Math.sin(ph) * Math.sin(th));
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPts, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: '#ffffff', size: 2.8, transparent: true, opacity: 0, fog: false }));
    scene.add(stars);

    const clouds = [];
    const cloudMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, metalness: 0, transparent: true, opacity: 0.9 });
    const puffGeo = new THREE.SphereGeometry(1, 10, 8);
    for (let i = 0; i < 32; i++) {
      const cg = new THREE.Group();
      const puffs = 3 + Math.floor(rng() * 4);
      for (let p = 0; p < puffs; p++) {
        const m = new THREE.Mesh(puffGeo, cloudMat);
        const s = 6 + rng() * 7;
        m.scale.set(s * 1.4, s * 0.65, s);
        m.position.set((p - puffs * 0.5) * 7.5 + rng() * 3, rng() * 2.5, (rng() - 0.5) * 6);
        cg.add(m);
      }
      cg.position.set((rng() - 0.5) * 660, 74 + rng() * 26, (rng() - 0.5) * 500);
      cg.userData.speed = 1.4 + rng() * 2.2;
      scene.add(cg);
      clouds.push(cg);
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

    // 5. BUILD 3 TINY REALISTIC 3D HUMAN CITIES
    function buildHouse(x, z, style, rotY, scale = 1) {
      const h = getHeight(x, z);
      const grp = new THREE.Group();
      grp.position.set(x, h, z);
      grp.rotation.y = rotY;
      grp.scale.setScalar(scale);

      const w = style === 'adobe' ? 5.6 : 6.2;
      const d = style === 'adobe' ? 5.0 : 5.4;
      const wallH = style === 'cabin' ? 3.8 : style === 'adobe' ? 3.6 : 4.4;
      const wallMat = style === 'cabin' ? matPlanks : style === 'adobe' ? matAdobe : matBrick;

      const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.7, d + 0.5), matStone);
      base.position.y = 0.25; base.receiveShadow = true; base.castShadow = true; grp.add(base);

      const walls = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), wallMat);
      walls.position.y = 0.5 + wallH / 2; walls.castShadow = true; walls.receiveShadow = true; grp.add(walls);

      if (style === 'adobe') {
        const par = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.55, d + 0.3), matAdobe);
        par.position.y = 0.5 + wallH + 0.2; par.castShadow = true; grp.add(par);
        for (let b = -2; b <= 2; b++) {
          const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, d + 1.0, 6), matBark);
          beam.rotation.x = Math.PI / 2; beam.position.set(b * 1.05, 0.5 + wallH - 0.25, 0); grp.add(beam);
        }
      } else {
        const roofH = style === 'cabin' ? 3.2 : 2.5;
        const roofMat = style === 'cabin' ? matRoofSnow : (rng() < 0.55 ? matRoofRed : matRoofSlate);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.78, roofH, 4), roofMat);
        roof.rotation.y = Math.PI / 4; roof.position.y = 0.5 + wallH + roofH / 2 - 0.1;
        roof.castShadow = true; roof.receiveShadow = true; grp.add(roof);
        const chim = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.2, 0.95), matStone);
        chim.position.set(w * 0.28, 0.5 + wallH + roofH * 0.45, -d * 0.18); chim.castShadow = true; grp.add(chim);
      }

      const door = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.15, 0.16), matDoor);
      door.position.set(0, 1.55, d / 2 + 0.04); grp.add(door);

      const winGeo = new THREE.BoxGeometry(1.1, 1.1, 0.16);
      [[-w * 0.28, 2.7, d / 2 + 0.04, 0], [w * 0.28, 2.7, d / 2 + 0.04, 0], [w / 2 + 0.04, 2.7, 0, Math.PI / 2], [-w / 2 - 0.04, 2.7, 0, Math.PI / 2]]
        .forEach(([wx, wy, wz, ry]) => {
          const win = new THREE.Mesh(winGeo, matWindow);
          win.position.set(wx, wy, wz); win.rotation.y = ry; grp.add(win);
        });

      scene.add(grp);
      colliders.push({ x, z, r: Math.max(w, d) * 0.54 * scale });
    }

    function buildStreetLamp(x, z) {
      const h = getHeight(x, z);
      const grp = new THREE.Group();
      grp.position.set(x, h, z);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 4.6, 8), matDarkMetal);
      pole.position.y = 2.3; pole.castShadow = true; grp.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.12, 0.12), matDarkMetal);
      arm.position.set(0.45, 4.5, 0); grp.add(arm);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), matLampBulb);
      bulb.position.set(0.9, 4.35, 0); grp.add(bulb);
      scene.add(grp);
      colliders.push({ x, z, r: 0.45 });
    }

    CITIES.forEach(c => {
      const y = c.baseH + 0.06;
      const roadMat = c.biome === 'desert' ? matSandstone : matAsphalt;
      const r1 = new THREE.Mesh(new THREE.BoxGeometry(c.rx * 1.9, 0.14, 5.4), roadMat);
      r1.position.set(c.x, y, c.z); r1.receiveShadow = true; scene.add(r1);
      const r2 = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.14, c.rz * 1.9), roadMat);
      r2.position.set(c.x, y, c.z); r2.receiveShadow = true; scene.add(r2);

      if (c.biome !== 'desert') {
        const dashMat = new THREE.MeshBasicMaterial({ color: '#facc15' });
        for (let d = -c.rx + 4; d <= c.rx - 4; d += 4.5) {
          if (Math.abs(d) < 4) continue;
          const dash = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.03, 0.24), dashMat);
          dash.position.set(c.x + d, y + 0.08, c.z); scene.add(dash);
        }
      }

      const style = c.biome === 'arctic' ? 'cabin' : c.biome === 'desert' ? 'adobe' : 'brick';
      [[-11, -9.5, 0], [10.5, -9.5, 0], [-11, 9.5, Math.PI], [10.5, 9.5, Math.PI], [-16, 0, Math.PI / 2], [16, 0, -Math.PI / 2]]
        .forEach(([ox, oz, rot], idx) => {
          if (idx === 5 && c.biome !== 'meadow') return;
          buildHouse(c.x + ox, c.z + oz, style, rot, 0.92 + (idx % 2) * 0.12);
        });

      buildStreetLamp(c.x - 4.2, c.z - 4.2);
      buildStreetLamp(c.x + 4.2, c.z + 4.2);
      const pt = new THREE.PointLight('#fbbf24', 0.2, 46, 1.5);
      pt.position.set(c.x, c.baseH + 7, c.z);
      scene.add(pt); cityLights.push(pt);

      if (c.id === 'pawville') {
        const fg = new THREE.Group(); fg.position.set(c.x, c.baseH, c.z);
        const basin = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.7, 0.9, 12), matStone);
        basin.position.y = 0.45; basin.castShadow = true; fg.add(basin);
        const fw = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.12, 12), waterMat);
        fw.position.y = 0.86; fg.add(fw);
        const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.65, 2.2, 10), matStone);
        sp.position.y = 1.4; sp.castShadow = true; fg.add(sp);
        scene.add(fg); colliders.push({ x: c.x, z: c.z, r: 2.7 });
      } else if (c.id === 'frostport') {
        const lg = new THREE.Group();
        lg.position.set(c.x + 15, getHeight(c.x + 15, c.z - 12), c.z - 12);
        const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.8, 10.5, 12), matRoofRed);
        tower.position.y = 5.25; tower.castShadow = true; lg.add(tower);
        const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.6, 10), matLampBulb);
        lantern.position.y = 11.2; lg.add(lantern);
        scene.add(lg); colliders.push({ x: c.x + 15, z: c.z - 12, r: 2.0 });
      }
    });

    // 6. PLAYER'S COZY 3D ANIMAL DEN
    {
      const dh = getHeight(DEN_POS.x, DEN_POS.z);
      const dg = new THREE.Group(); dg.position.set(DEN_POS.x, dh, DEN_POS.z);
      const mound = new THREE.Mesh(new THREE.SphereGeometry(3.4, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), matStone);
      mound.scale.set(1.2, 0.88, 1.1); mound.castShadow = true; mound.receiveShadow = true; dg.add(mound);
      const mossCap = new THREE.Mesh(
        new THREE.SphereGeometry(3.25, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.34),
        new THREE.MeshStandardMaterial({ color: '#3b8234', roughness: 0.95 })
      );
      mossCap.scale.set(1.22, 0.9, 1.12); mossCap.position.y = 0.2; dg.add(mossCap);
      const arch = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.0, 1.2), new THREE.MeshBasicMaterial({ color: '#111827' }));
      arch.position.set(0, 1.0, 2.8); dg.add(arch);
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), matLampBulb);
      lantern.position.set(1.5, 2.1, 3.2); dg.add(lantern);
      scene.add(dg); colliders.push({ x: DEN_POS.x, z: DEN_POS.z, r: 3.4 });
    }

    // 7. 3 GIANT GROUND LANDMARKS + SAKURA TORII SHRINE + VOLCANIC LAVA POOLS + ARCTIC AURORA
    // 7a. Jungle Ziggurat
    {
      const lm = LANDMARKS[0], y = getHeight(lm.x, lm.z);
      const tg = new THREE.Group(); tg.position.set(lm.x, y, lm.z);
      const mossStone = new THREE.MeshStandardMaterial({ map: tex.stone, color: '#6b7d64', roughness: 0.92 });
      for (let tier = 0; tier < 5; tier++) {
        const s = 26 - tier * 4.4;
        const m = new THREE.Mesh(new THREE.BoxGeometry(s, 2.8, s), mossStone);
        m.position.y = 1.4 + tier * 2.8; m.castShadow = true; m.receiveShadow = true; tg.add(m);
      }
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(2.2, 0),
        new THREE.MeshStandardMaterial({ color: '#34d399', emissive: '#10b981', emissiveIntensity: 0.9, roughness: 0.15 })
      );
      crystal.position.y = 17.5; tg.add(crystal);
      scene.add(tg); colliders.push({ x: lm.x, z: lm.z, r: 13.5 });
    }

    // 7b. Arctic Aurora Citadel + Aurora Ribbons
    let aurora = null;
    {
      const lm = LANDMARKS[1], y = getHeight(lm.x, lm.z);
      const sg = new THREE.Group(); sg.position.set(lm.x, y, lm.z);
      const mainSpire = new THREE.Mesh(new THREE.ConeGeometry(6.5, 28, 6), matIce);
      mainSpire.position.y = 14; mainSpire.castShadow = true; sg.add(mainSpire);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const sub = new THREE.Mesh(new THREE.ConeGeometry(3.1, 14 + (i % 2) * 4, 5), matIce);
        sub.position.set(Math.cos(a) * 8.2, 7, Math.sin(a) * 8.2);
        sub.castShadow = true; sg.add(sub);
      }
      scene.add(sg); colliders.push({ x: lm.x, z: lm.z, r: 9.5 });

      const aGeo = new THREE.PlaneGeometry(240, 42, 32, 4);
      const aMat = new THREE.MeshBasicMaterial({ color: '#2dd4bf', transparent: true, opacity: 0.34, side: THREE.DoubleSide, fog: false, depthWrite: false });
      aurora = new THREE.Mesh(aGeo, aMat);
      aurora.position.set(175, 84, -185); aurora.rotation.y = -0.35;
      scene.add(aurora);
    }

    // 7c. Great Golden Pyramid
    {
      const lm = LANDMARKS[2], y = getHeight(lm.x, lm.z);
      const pg = new THREE.Group(); pg.position.set(lm.x, y, lm.z);
      const pyr = new THREE.Mesh(new THREE.ConeGeometry(22, 26, 4), matSandstone);
      pyr.rotation.y = Math.PI / 4; pyr.position.y = 13; pyr.castShadow = true; pyr.receiveShadow = true; pg.add(pyr);
      const goldCap = new THREE.Mesh(new THREE.ConeGeometry(4.2, 5.0, 4), matGold);
      goldCap.rotation.y = Math.PI / 4; goldCap.position.y = 23.6; pg.add(goldCap);
      scene.add(pg); colliders.push({ x: lm.x, z: lm.z, r: 16 });
    }

    // 7d. Sakura Blossom Highlands Red Torii Gate Shrine!
    {
      const tx = -238, tz = 24, ty = getHeight(tx, tz);
      const sg = new THREE.Group(); sg.position.set(tx, ty, tz);
      const matRedWood = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.6 });
      [-4.2, 4.2].forEach(px => {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 10.5, 10), matRedWood);
        p.position.set(px, 5.25, 0); p.castShadow = true; sg.add(p);
      });
      const beam1 = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.9, 1.1), matRedWood);
      beam1.position.set(0, 10.4, 0); beam1.castShadow = true; sg.add(beam1);
      const beamCap = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.55, 1.3), matDarkMetal);
      beamCap.position.set(0, 11.1, 0); sg.add(beamCap);
      const beam2 = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.65, 0.75), matRedWood);
      beam2.position.set(0, 8.2, 0); sg.add(beam2);
      scene.add(sg);
    }

    // 7e. Volcanic Badlands Glowing Lava Pools!
    [[235, 32, 12], [268, 66, 10], [218, 82, 9]].forEach(([lx, lz, lr]) => {
      const ly = getHeight(lx, lz);
      const pool = new THREE.Mesh(new THREE.CylinderGeometry(lr, lr * 1.05, 0.4, 16), matLava);
      pool.position.set(lx, ly + 0.15, lz);
      scene.add(pool);
      const lLight = new THREE.PointLight('#f97316', 1.4, 34, 1.5);
      lLight.position.set(lx, ly + 3.5, lz);
      scene.add(lLight);
    });

    // =========================================================================
    // 8. THE FLOATING 3D SKY KINGDOM FOR BIRDS! (7 Floating Islands + Grand Sky Palace!)
    // =========================================================================
    const matSkyGrass = new THREE.MeshStandardMaterial({ color: '#4ade80', roughness: 0.85 });
    const matSkyRock = new THREE.MeshStandardMaterial({ color: '#94a3b8', map: tex.stone, roughness: 0.9 });
    const matSkyLeafGold = new THREE.MeshStandardMaterial({ color: '#facc15', emissive: '#ca8a04', emissiveIntensity: 0.18, roughness: 0.72 });
    const matSkyLeafPink = new THREE.MeshStandardMaterial({ color: '#f472b6', emissive: '#db2777', emissiveIntensity: 0.15, roughness: 0.78 });
    const matSkyWater = new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.35, transparent: true, opacity: 0.72, roughness: 0.15 });
    const matBannerBlue = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.6, side: THREE.DoubleSide });

    SKY_ISLANDS.forEach(isl => {
      const ig = new THREE.Group();
      ig.position.set(isl.x, isl.y, isl.z);

      // Tapered rocky floating island underside
      const under = new THREE.Mesh(new THREE.ConeGeometry(isl.r, isl.r * 1.15, 10), matSkyRock);
      under.rotation.x = Math.PI;
      under.position.y = -isl.r * 0.57;
      under.castShadow = true;
      ig.add(under);

      // Lush grassy top deck
      const top = new THREE.Mesh(new THREE.CylinderGeometry(isl.r, isl.r * 0.94, 1.6, 14), matSkyGrass);
      top.position.y = -0.8;
      top.receiveShadow = true;
      ig.add(top);

      // Floating glowing sky crystal underneath each island!
      const core = new THREE.Mesh(
        new THREE.OctahedronGeometry(isl.r * 0.18, 0),
        new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0ea5e9', emissiveIntensity: 0.95, roughness: 0.1 })
      );
      core.position.y = -isl.r * 1.25;
      ig.add(core);

      // Fluffy clouds hugging the rim of every floating island!
      for (let c = 0; c < 6; c++) {
        const a = (c / 6) * Math.PI * 2;
        const puff = new THREE.Mesh(puffGeo, cloudMat);
        const s = 3.2 + (c % 2) * 1.5;
        puff.scale.set(s * 1.5, s * 0.55, s);
        puff.position.set(Math.cos(a) * (isl.r * 0.95), -2.8, Math.sin(a) * (isl.r * 0.95));
        ig.add(puff);
      }

      if (isl.palace) {
        // --- GRAND CELESTIAL SKY PALACE CITADEL ---
        const plaza = new THREE.Mesh(new THREE.CylinderGeometry(20, 21, 0.5, 16), matMarble);
        plaza.position.y = 0.25; plaza.receiveShadow = true; ig.add(plaza);

        // Central Golden-Domed Hall
        const hall = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 10.5, 9.5, 12), matMarble);
        hall.position.set(0, 5.2, -5); hall.castShadow = true; hall.receiveShadow = true; ig.add(hall);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(9.2, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), matGold);
        dome.position.set(0, 9.8, -5); dome.castShadow = true; ig.add(dome);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(1.1, 7.5, 8), matGold);
        spire.position.set(0, 21.8, -5); ig.add(spire);

        // 4 Tall White-Marble Sky Towers with Golden Spires & Azure Banners
        [[-13, -13], [13, -13], [-13, 8], [13, 8]].forEach(([tx, tz]) => {
          const tw = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.5, 14, 10), matMarble);
          tw.position.set(tx, 7, tz); tw.castShadow = true; ig.add(tw);
          const roof = new THREE.Mesh(new THREE.ConeGeometry(2.9, 5.5, 8), matGold);
          roof.position.set(tx, 16.6, tz); ig.add(roof);
          const ban = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 5.5), matBannerBlue);
          ban.position.set(tx, 9.5, tz + 2.3); ig.add(ban);
        });

        // Grand Bird-Landing Archway Pillars on Front Courtyard
        for (let i = -3; i <= 3; i++) {
          if (i === 0) continue;
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 6.2, 8), matMarble);
          col.position.set(i * 3.2, 3.3, 14); col.castShadow = true; ig.add(col);
        }
        const archTop = new THREE.Mesh(new THREE.BoxGeometry(22, 1.1, 1.5), matGold);
        archTop.position.set(0, 6.8, 14); ig.add(archTop);

        // 2 Shimmering Cascading Sky Waterfalls pouring down into the clouds!
        [-19, 19].forEach(wx => {
          const wf = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.4, 42, 10, 1, true), matSkyWater);
          wf.position.set(wx, -21, 12);
          ig.add(wf);
          skyWaterfalls.push(wf);
        });

        // Warm golden beacon light at the Sky Palace!
        const pLight = new THREE.PointLight('#fde047', 1.4, 85, 1.4);
        pLight.position.set(0, 18, 0);
        ig.add(pLight);
      } else {
        // Satellite Sky Island: Marble Gazebo / Perch + Golden or Sakura Cloud Trees!
        const gazeboBase = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.5, 0.5, 10), matMarble);
        gazeboBase.position.y = 0.25; ig.add(gazeboBase);
        const gDome = new THREE.Mesh(new THREE.ConeGeometry(4.6, 3.2, 8), matGold);
        gDome.position.y = 6.2; ig.add(gDome);
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * Math.PI * 2 + 0.4;
          const p = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 4.8, 8), matMarble);
          p.position.set(Math.cos(a) * 3.4, 2.6, Math.sin(a) * 3.4); ig.add(p);
        }
        // Sky Trees around perimeter
        const leafM = isl.tree === 'sakura' ? matSkyLeafPink : matSkyLeafGold;
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * Math.PI * 2 + 0.8;
          const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.52, 4.2, 7), matBark);
          tr.position.set(Math.cos(a) * (isl.r * 0.62), 2.1, Math.sin(a) * (isl.r * 0.62));
          ig.add(tr);
          const lf = new THREE.Mesh(new THREE.IcosahedronGeometry(2.5, 1), leafM);
          lf.scale.set(1.1, 0.8, 1.1);
          lf.position.set(Math.cos(a) * (isl.r * 0.62), 4.9, Math.sin(a) * (isl.r * 0.62));
          ig.add(lf);
        }
      }

      scene.add(ig);
    });

    // Glowing Marble Sky Bridges connecting Palace to East, West, North, South Islands!
    const bridgePairs = [[0, 1], [0, 2], [0, 3], [0, 4]];
    bridgePairs.forEach(([ia, ib]) => {
      const a = SKY_ISLANDS[ia], b = SKY_ISLANDS[ib];
      const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
      const dist = Math.hypot(dx, dz);
      const br = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.55, dist - a.r * 0.7 - b.r * 0.7), matMarble);
      br.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 - 0.3, (a.z + b.z) / 2);
      br.rotation.y = Math.atan2(dx, dz);
      scene.add(br);
    });

    // 3 Swirling Golden Thermal Updraft Columns rising from the ground into the Sky Kingdom!
    const updraftMat = new THREE.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.42, side: THREE.DoubleSide });
    UPDRAFTS.forEach(u => {
      const baseH = getHeight(u.x, u.z);
      for (let k = 0; k < 6; k++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(u.r * (0.65 + (k % 2) * 0.2), 0.22, 6, 20), updraftMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(u.x, baseH + 2 + k * 9, u.z);
        scene.add(ring);
        updraftRings.push({ mesh: ring, baseY: baseH + 1, topY: u.topY, speed: 12 + (k % 3) * 2 });
      }
    });

    // =========================================================================
    // 9. LUSH 3D NATURE: 540+ TREES + 2,200+ INSTANCED GRASS / FLOWERS / MUSHROOMS / REEDS!
    // =========================================================================
    const matLeafMeadow = new THREE.MeshStandardMaterial({ color: '#3b8c32', roughness: 0.88 });
    const matLeafGold = new THREE.MeshStandardMaterial({ color: '#c48a28', roughness: 0.88 });
    const matLeafJungle = new THREE.MeshStandardMaterial({ color: '#1b6e35', roughness: 0.86 });
    const matLeafPine = new THREE.MeshStandardMaterial({ color: '#1f4e3c', roughness: 0.88 });
    const matLeafSakura = new THREE.MeshStandardMaterial({ color: '#f472b6', roughness: 0.82 });
    const matLeafSakuraLt = new THREE.MeshStandardMaterial({ color: '#fbcfe8', roughness: 0.82 });
    const matLeafSwamp = new THREE.MeshStandardMaterial({ color: '#3f6212', roughness: 0.9 });
    const matCactus = new THREE.MeshStandardMaterial({ color: '#2f7a41', roughness: 0.82 });
    const matMesa = new THREE.MeshStandardMaterial({ color: '#b45a36', roughness: 0.92 });
    const matRock = new THREE.MeshStandardMaterial({ color: '#6b7280', roughness: 0.92 });
    const matBerry = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#991b1b', emissiveIntensity: 0.35, roughness: 0.35 });

    const trunkGeo = new THREE.CylinderGeometry(0.32, 0.56, 4.4, 7);
    const sphereGeo = new THREE.IcosahedronGeometry(1, 1);
    const coneGeo = new THREE.ConeGeometry(1, 1, 7);
    const rockGeo = new THREE.DodecahedronGeometry(1, 0);

    function isClearForProp(x, z, minPad = 4) {
      if (Math.abs(x) > HALF_W - 22 || Math.abs(z) > HALF_D - 22) return false;
      if (Math.abs(x - riverX(z)) < riverHalfWidth(z) + 4.5) return false;
      if (Math.hypot(x - 144, z - 168) < 13) return false;
      if (Math.hypot(x - DEN_POS.x, z - DEN_POS.z) < 11) return false;
      for (const c of CITIES) {
        if (Math.abs(x - c.x) < c.rx + minPad && Math.abs(z - c.z) < c.rz + minPad) return false;
      }
      for (const lm of LANDMARKS) {
        if (Math.hypot(x - lm.x, z - lm.z) < lm.r + 7) return false;
      }
      return true;
    }

    function addTree(x, z, biome) {
      const y = getHeight(x, z);
      if (y < WATER_Y + 0.45) return;
      const g = new THREE.Group();
      g.position.set(x, y, z);
      const s = 0.8 + rng() * 0.72;
      g.scale.setScalar(s);

      if (biome === 'arctic') {
        const trunk = new THREE.Mesh(trunkGeo, matBark); trunk.position.y = 2.0; trunk.castShadow = true; g.add(trunk);
        for (let k = 0; k < 4; k++) {
          const r = 2.8 - k * 0.52;
          const tier = new THREE.Mesh(coneGeo, matLeafPine);
          tier.scale.set(r, 2.8, r); tier.position.y = 2.9 + k * 1.65; tier.castShadow = true; g.add(tier);
          const cap = new THREE.Mesh(coneGeo, matRoofSnow);
          cap.scale.set(r * 0.72, 1.1, r * 0.72); cap.position.y = 3.7 + k * 1.65; g.add(cap);
        }
      } else if (biome === 'jungle') {
        const trunk = new THREE.Mesh(trunkGeo, matBark);
        trunk.scale.set(1.25, 1.8, 1.25); trunk.position.y = 3.8; trunk.castShadow = true; g.add(trunk);
        [[0, 7.8, 0, 3.6], [-2.1, 6.7, 1.2, 2.6], [2.2, 6.8, -1.0, 2.7], [0.4, 8.8, 0.8, 2.4]].forEach(([ox, oy, oz, rad]) => {
          const leaf = new THREE.Mesh(sphereGeo, matLeafJungle);
          leaf.scale.set(rad * 1.15, rad * 0.72, rad * 1.15); leaf.position.set(ox, oy, oz); leaf.castShadow = true; g.add(leaf);
        });
      } else if (biome === 'sakura') {
        // Pink Cherry Blossom Tree!
        const trunk = new THREE.Mesh(trunkGeo, matBark);
        trunk.position.y = 2.2; trunk.rotation.z = (rng() - 0.5) * 0.16; trunk.castShadow = true; g.add(trunk);
        const lMat = rng() < 0.45 ? matLeafSakuraLt : matLeafSakura;
        [[0, 5.4, 0, 2.9], [-1.8, 4.7, 0.9, 2.2], [1.9, 4.8, -0.8, 2.2], [0.1, 6.5, -0.4, 2.0]].forEach(([ox, oy, oz, rad]) => {
          const bl = new THREE.Mesh(sphereGeo, lMat);
          bl.scale.set(rad * 1.18, rad * 0.72, rad * 1.18); bl.position.set(ox, oy, oz); bl.castShadow = true; g.add(bl);
        });
      } else if (biome === 'swamp') {
        // Weeping Swamp Willow Tree with drooping fronds
        const trunk = new THREE.Mesh(trunkGeo, matBark);
        trunk.scale.set(1.3, 1.35, 1.3); trunk.position.y = 2.8; trunk.castShadow = true; g.add(trunk);
        const crown = new THREE.Mesh(sphereGeo, matLeafSwamp);
        crown.scale.set(3.4, 2.1, 3.4); crown.position.y = 6.2; crown.castShadow = true; g.add(crown);
        for (let v = 0; v < 5; v++) {
          const a = (v / 5) * Math.PI * 2;
          const vine = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 4.4, 5), matLeafSwamp);
          vine.position.set(Math.cos(a) * 2.5, 3.6, Math.sin(a) * 2.5); g.add(vine);
        }
      } else if (biome === 'volcano') {
        // Jagged Obsidian Crystal Spire / Scorched Tree
        const spire = new THREE.Mesh(coneGeo, matObsidian);
        spire.scale.set(1.6, 7.5 + rng() * 4, 1.6); spire.position.y = 3.8; spire.castShadow = true; g.add(spire);
        if (rng() < 0.45) {
          const emb = new THREE.Mesh(coneGeo, matLava);
          emb.scale.set(0.55, 2.4, 0.55); emb.position.set(1.1, 1.2, 0.6); g.add(emb);
        }
      } else if (biome === 'desert') {
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 5.2, 8), matCactus);
        body.position.y = 2.6; body.castShadow = true; g.add(body);
        const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 2.2, 7), matCactus);
        arm1.position.set(0.95, 3.3, 0); g.add(arm1);
        const join1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.0, 7), matCactus);
        join1.rotation.z = Math.PI / 2; join1.position.set(0.55, 2.35, 0); g.add(join1);
        g.rotation.y = rng() * Math.PI * 2;
      } else {
        const trunk = new THREE.Mesh(trunkGeo, matBark); trunk.position.y = 2.1; trunk.castShadow = true; g.add(trunk);
        const leafMat = rng() < 0.2 ? matLeafGold : matLeafMeadow;
        [[0, 5.2, 0, 2.5], [-1.5, 4.4, 0.9, 1.85], [1.6, 4.5, -0.8, 1.9], [0.2, 6.2, -0.4, 1.7]].forEach(([ox, oy, oz, rad]) => {
          const leaf = new THREE.Mesh(sphereGeo, leafMat);
          leaf.scale.set(rad, rad * 0.86, rad); leaf.position.set(ox, oy, oz); leaf.castShadow = true; g.add(leaf);
        });
      }
      scene.add(g);
      colliders.push({ x, z, r: 0.95 * s });
    }

    // Place 520+ rich 3D Trees across all 7 ground biomes!
    let placed = 0;
    for (let tries = 0; tries < 1800 && placed < 520; tries++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 44);
      const z = (rng() - 0.5) * (HALF_D * 2 - 40);
      if (!isClearForProp(x, z, 4.5)) continue;
      const b = getBiome(x, z);
      if (b === 'desert' && rng() > 0.38) continue;
      addTree(x, z, b);
      placed++;
    }

    // Palm Trees ringing the Desert Oasis Pond
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const px = 144 + Math.cos(a) * 12.5, pz = 168 + Math.sin(a) * 12.5;
      const pg = new THREE.Group(); pg.position.set(px, getHeight(px, pz), pz);
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.44, 6.8, 7), matBark);
      tr.position.y = 3.3; tr.rotation.z = 0.14; tr.castShadow = true; pg.add(tr);
      for (let f = 0; f < 6; f++) {
        const fa = (f / 6) * Math.PI * 2;
        const frond = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 0.72), matLeafMeadow);
        frond.position.set(Math.cos(fa) * 1.4 + 0.4, 6.4, Math.sin(fa) * 1.4);
        frond.rotation.y = -fa; frond.rotation.z = -0.35; pg.add(frond);
      }
      scene.add(pg); colliders.push({ x: px, z: pz, r: 0.7 });
    }

    // Icebergs, Red Mesas, Boulders & Fallen Mossy Logs (~120 natural formations!)
    for (let i = 0; i < 120; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 50);
      const z = (rng() - 0.5) * (HALF_D * 2 - 46);
      if (!isClearForProp(x, z, 5)) continue;
      const b = getBiome(x, z), y = getHeight(x, z);
      if (y < WATER_Y + 0.3) continue;

      if (b === 'arctic' && rng() < 0.65) {
        const s = 2.4 + rng() * 3.8;
        const ice = new THREE.Mesh(rockGeo, matIce);
        ice.scale.set(s, s * 1.4, s * 0.9); ice.position.set(x, y + s * 0.5, z);
        ice.castShadow = true; scene.add(ice); colliders.push({ x, z, r: s * 0.75 });
      } else if (b === 'desert' && rng() < 0.55) {
        const s = 4.5 + rng() * 5.5, hM = 4.5 + rng() * 6.5;
        const mesa = new THREE.Mesh(new THREE.CylinderGeometry(s * 0.72, s, hM, 7), matMesa);
        mesa.position.set(x, y + hM * 0.45, z); mesa.castShadow = true; scene.add(mesa);
        colliders.push({ x, z, r: s * 0.85 });
      } else if ((b === 'meadow' || b === 'jungle' || b === 'sakura' || b === 'swamp') && rng() < 0.4) {
        // Fallen Mossy Timber Log!
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 4.8 + rng() * 2.5, 7), matBark);
        log.rotation.z = Math.PI / 2; log.rotation.y = rng() * Math.PI;
        log.position.set(x, y + 0.4, z); log.castShadow = true; scene.add(log);
      } else {
        const s = 1.2 + rng() * 2.4;
        const rk = new THREE.Mesh(rockGeo, b === 'volcano' ? matObsidian : matRock);
        rk.scale.set(s * 1.2, s * 0.78, s); rk.position.set(x, y + s * 0.3, z);
        rk.rotation.set(rng(), rng(), rng()); rk.castShadow = true; scene.add(rk);
        colliders.push({ x, z, r: s * 0.85 });
      }
    }

    // --- ULTRA-FAST INSTANCED NATURAL GROUND COVER (2,200+ Grass Tufts, Wildflowers, Mushrooms, Lily Pads!) ---
    const dummy = new THREE.Object3D();
    const colTmp = new THREE.Color();

    // A) 1,500 Instanced 3D Grass Tufts & Ferns (1 single draw call!)
    const grassCount = 1500;
    const grassMesh = new THREE.InstancedMesh(
      new THREE.ConeGeometry(0.42, 1.35, 5),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 }),
      grassCount
    );
    let gIdx = 0;
    for (let i = 0; i < grassCount * 2 && gIdx < grassCount; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 40);
      const z = (rng() - 0.5) * (HALF_D * 2 - 36);
      const b = getBiome(x, z);
      if (b === 'desert' || b === 'arctic' || b === 'volcano') continue;
      if (!isClearForProp(x, z, 2)) continue;
      const y = getHeight(x, z);
      if (y < WATER_Y + 0.25) continue;
      const s = 0.65 + rng() * 1.1;
      dummy.position.set(x, y + 0.45 * s, z);
      dummy.rotation.set((rng() - 0.5) * 0.25, rng() * Math.PI * 2, (rng() - 0.5) * 0.25);
      dummy.scale.set(s * 1.2, s, s * 1.2);
      dummy.updateMatrix();
      grassMesh.setMatrixAt(gIdx, dummy.matrix);
      colTmp.set(b === 'jungle' ? '#15803d' : b === 'swamp' ? '#4d7c0f' : b === 'sakura' ? '#65a30d' : (rng() < 0.5 ? '#4d9b36' : '#65b842'));
      grassMesh.setColorAt(gIdx, colTmp);
      gIdx++;
    }
    grassMesh.count = gIdx;
    grassMesh.instanceMatrix.needsUpdate = true;
    if (grassMesh.instanceColor) grassMesh.instanceColor.needsUpdate = true;
    scene.add(grassMesh);

    // B) 480 Instanced 3D Wildflowers, Cherry Petals & Glowing Swamp/Jungle Mushrooms!
    const flwCount = 480;
    const flwMesh = new THREE.InstancedMesh(
      new THREE.DodecahedronGeometry(0.36, 0),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.55 }),
      flwCount
    );
    const flowerPalette = ['#facc15', '#f472b6', '#fb7185', '#a78bfa', '#ffffff', '#38bdf8'];
    let fIdx = 0;
    for (let i = 0; i < flwCount * 2 && fIdx < flwCount; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 44);
      const z = (rng() - 0.5) * (HALF_D * 2 - 40);
      const b = getBiome(x, z);
      if (b === 'arctic' || b === 'desert') continue;
      if (!isClearForProp(x, z, 1.5)) continue;
      const y = getHeight(x, z);
      if (y < WATER_Y + 0.2) continue;
      const s = b === 'swamp' || b === 'jungle' ? (0.9 + rng() * 1.3) : (0.65 + rng() * 0.7);
      dummy.position.set(x, y + 0.35 * s, z);
      dummy.rotation.set(0, rng() * Math.PI * 2, 0);
      dummy.scale.set(s, s * 0.7, s);
      dummy.updateMatrix();
      flwMesh.setMatrixAt(fIdx, dummy.matrix);
      const cHex = b === 'sakura' ? (rng() < 0.7 ? '#f472b6' : '#fbcfe8')
        : b === 'volcano' ? '#f97316'
        : b === 'swamp' ? (rng() < 0.5 ? '#2dd4bf' : '#c084fc')
        : flowerPalette[Math.floor(rng() * flowerPalette.length)];
      colTmp.set(cHex);
      flwMesh.setColorAt(fIdx, colTmp);
      fIdx++;
    }
    flwMesh.count = fIdx;
    flwMesh.instanceMatrix.needsUpdate = true;
    if (flwMesh.instanceColor) flwMesh.instanceColor.needsUpdate = true;
    scene.add(flwMesh);

    // C) 160 Floating River Lily Pads along the winding 3D River!
    const padCount = 160;
    const padMesh = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.95, 0.95, 0.08, 10),
      new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.75 }),
      padCount
    );
    for (let i = 0; i < padCount; i++) {
      const rz = (rng() - 0.5) * (HALF_D * 2 - 34);
      const rx = riverX(rz) + (rng() - 0.5) * (riverHalfWidth(rz) * 1.45);
      const s = 0.65 + rng() * 0.85;
      dummy.position.set(rx, WATER_Y + 0.06, rz);
      dummy.rotation.set(0, rng() * Math.PI * 2, 0);
      dummy.scale.set(s, 1, s);
      dummy.updateMatrix();
      padMesh.setMatrixAt(i, dummy.matrix);
    }
    padMesh.instanceMatrix.needsUpdate = true;
    scene.add(padMesh);

    // 10. WILD BERRY BUSHES (Ground + Sky Kingdom!)
    for (let i = 0; i < 55; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 58);
      const z = (rng() - 0.5) * (HALF_D * 2 - 54);
      if (!isClearForProp(x, z, 3)) continue;
      const y = getHeight(x, z);
      if (y < WATER_Y + 0.5) continue;

      const bg = new THREE.Group(); bg.position.set(x, y, z);
      const bush = new THREE.Mesh(sphereGeo, matLeafJungle);
      bush.scale.set(1.15, 0.85, 1.15); bush.position.y = 0.6; bush.castShadow = true; bg.add(bush);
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

    // 11. REAL-TIME ATMOSPHERE & TIME-OF-DAY UPDATER
    const fogDayColors = {
      meadow: new THREE.Color('#9ecdf2'),
      jungle: new THREE.Color('#7db59b'),
      arctic: new THREE.Color('#d2e4f5'),
      desert: new THREE.Color('#e6c997'),
      sakura: new THREE.Color('#f0c9dc'),
      volcano: new THREE.Color('#6b483d'),
      swamp: new THREE.Color('#6b8778'),
      sky: new THREE.Color('#bae6fd')
    };
    const fogSunset = new THREE.Color('#d9845b');
    const fogNight = new THREE.Color('#0c1528');
    let lastSkyKey = '';

    function updateEnvironment(t, dt, dayPhase, playerBiome, playerPos, sunLight, hemiLight, fog) {
      tex.water.offset.y = (t * 0.14) % 1;
      tex.water.offset.x = Math.sin(t * 0.22) * 0.08;

      for (let i = 0; i < clouds.length; i++) {
        const cl = clouds[i];
        cl.position.x += cl.userData.speed * dt;
        if (cl.position.x > 360) cl.position.x = -360;
      }

      // Animate rising thermal updraft wind rings!
      for (let i = 0; i < updraftRings.length; i++) {
        const u = updraftRings[i];
        u.mesh.position.y += u.speed * dt;
        u.mesh.rotation.z = t * 2.5;
        if (u.mesh.position.y > u.topY) u.mesh.position.y = u.baseY;
      }

      // Pulse Sky Waterfalls
      for (let i = 0; i < skyWaterfalls.length; i++) {
        skyWaterfalls[i].rotation.y = t * 1.4;
      }

      if (aurora) {
        const p = aurora.geometry.attributes.position;
        for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 0.05 + t * 1.4) * 14);
        p.needsUpdate = true;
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
          ? (playerBiome === 'desert' ? '#f5dca8' : playerBiome === 'sakura' ? '#fce7f3' : playerBiome === 'volcano' ? '#9a5b47' : playerBiome === 'arctic' ? '#e0f0ff' : '#d4ecff')
          : skyColors[2];
        paintSkyGrad(skyColors[0], skyColors[1], horiz);
      }

      skyDome.position.set(playerPos.x, 0, playerPos.z);
      const sd = 410;
      const sx = Math.cos(sunAzim) * Math.cos(sunElev) * sd;
      const sy = Math.sin(sunElev) * sd;
      const sz = Math.sin(sunAzim) * Math.cos(sunElev) * sd;

      sunMesh.visible = dayPhase !== 2;
      moonMesh.visible = dayPhase === 2;
      sunMesh.position.set(playerPos.x + sx, sy, playerPos.z + sz);
      moonMesh.position.set(playerPos.x + sx, sy, playerPos.z + sz);
      stars.position.set(playerPos.x, 0, playerPos.z);
      stars.material.opacity = nightFactor * 0.92;
      if (aurora) aurora.material.opacity = 0.22 + nightFactor * 0.52;

      sunLight.position.set(playerPos.x + sx * 0.22, Math.max(25, playerPos.y + sy * 0.25), playerPos.z + sz * 0.22);
      sunLight.target.position.set(playerPos.x, playerPos.y, playerPos.z);
      sunLight.target.updateMatrixWorld();
      sunLight.intensity = sunInt; sunLight.color.set(sunCol);

      hemiLight.intensity = hemiInt; hemiLight.color.set(hemiSky); hemiLight.groundColor.set(hemiGnd);

      const targetFog = dayPhase === 2 ? fogNight : dayPhase === 1 ? fogSunset : (fogDayColors[playerBiome] || fogDayColors.meadow);
      fog.color.lerp(targetFog, Math.min(1, dt * 3.0));
      fog.density = playerBiome === 'sky' ? 0.0022 : dayPhase === 2 ? 0.0052 : (playerBiome === 'swamp' || playerBiome === 'jungle' ? 0.0046 : 0.0034);

      matWindow.emissiveIntensity = 0.14 + nightFactor * 1.1;
      matLampBulb.emissiveIntensity = 0.4 + nightFactor * 1.5;
      cityLights.forEach(pt => { pt.intensity = 0.15 + nightFactor * 2.1; });
      cloudMat.color.set(dayPhase === 2 ? '#334155' : dayPhase === 1 ? '#fed7aa' : '#ffffff');
    }

    return {
      HALF_W, HALF_D, WATER_Y, CITIES, LANDMARKS, SKY_ISLANDS, UPDRAFTS, DEN_POS,
      terrain, water, clouds, aurora, colliders, berries,
      getHeight, getSkyFloorAt, isInSkyKingdom, getBiome, riverX, riverHalfWidth, isInRiver, updateEnvironment
    };
  }

  return {
    HALF_W, HALF_D, WATER_Y, CITIES, LANDMARKS, SKY_ISLANDS, UPDRAFTS, DEN_POS,
    getHeight, getSkyFloorAt, isInSkyKingdom, getBiome, riverX, riverHalfWidth, isInRiver, buildWorld
  };
})();
