// Realistic Real-World 3D Terrain, Procedural PBR Textures, Sky/Day-Night Atmosphere,
// 3 Tiny 3D Human Cities, Nature Props & 3 Giant 3D Landmarks for Wild World Survival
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

  function getBiome(x, z) {
    const md = Math.hypot((x + 4) * 0.92, (z + 6) * 1.05);
    if (md < 88) return 'meadow';
    if (z > 82 + Math.sin(x * 0.018) * 14) return 'desert';
    if (x < -12 + Math.sin(z * 0.015) * 18) return 'jungle';
    return 'arctic';
  }

  function biomeWeights(x, z) {
    // Smooth weights for seamless real-world terrain color & height transitions
    const md = Math.hypot((x + 4) * 0.92, (z + 6) * 1.05);
    const wMeadow = Math.max(0, Math.min(1, (108 - md) / 38));
    const desertLine = 82 + Math.sin(x * 0.018) * 14;
    const wDesertRaw = Math.max(0, Math.min(1, (z - (desertLine - 28)) / 56));
    const jungleLine = -12 + Math.sin(z * 0.015) * 18;
    const wJungleRaw = Math.max(0, Math.min(1, (jungleLine + 28 - x) / 56));

    const rem = 1 - wMeadow;
    const wDesert = rem * wDesertRaw;
    const remNorth = rem * (1 - wDesertRaw);
    const wJungle = remNorth * wJungleRaw;
    const wArctic = remNorth * (1 - wJungleRaw);
    return { meadow: wMeadow, desert: wDesert, jungle: wJungle, arctic: wArctic };
  }

  function smoothstep(e0, e1, v) {
    const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  }

  // Deterministic continuous 3D terrain elevation (meters)
  function getHeight(x, z) {
    const bw = biomeWeights(x, z);

    // Base rolling hills
    const n1 = Math.sin(x * 0.022) * Math.cos(z * 0.021) * 4.4;
    const n2 = Math.sin(x * 0.055 + 1.4) * Math.sin(z * 0.049 - 0.8) * 1.9;
    const n3 = Math.cos((x + z) * 0.095) * 0.7;

    // Biome-specific relief
    const hMeadow = 2.2 + n1 * 0.42 + n2 * 0.45 + n3 * 0.35;
    const hJungle = 3.2 + Math.abs(Math.sin(x * 0.018 + z * 0.014)) * 7.5 + n2 * 1.1 + n3 * 0.8;
    const hArctic = 4.2 + Math.pow(Math.max(0, Math.sin(x * 0.019 - 0.6) * Math.cos(z * 0.022 + 0.5)), 1.5) * 19.5 + n1 * 0.7 + n2 * 0.9;
    const dune = Math.sin(x * 0.042 + z * 0.025 + Math.sin(z * 0.02) * 1.5) * 3.4;
    const hDesert = 2.6 + dune + Math.abs(n1) * 0.55 + n3 * 0.4;

    let h = hMeadow * bw.meadow + hJungle * bw.jungle + hArctic * bw.arctic + hDesert * bw.desert;

    // Outer perimeter mountain ranges so the world feels naturally encircled by peaks
    const edgeX = Math.max(0, Math.abs(x) - (HALF_W - 44)) / 44;
    const edgeZ = Math.max(0, Math.abs(z) - (HALF_D - 38)) / 38;
    const edge = Math.max(edgeX, edgeZ);
    if (edge > 0) {
      const ridge = 1 + 0.45 * Math.sin(x * 0.09 + z * 0.07);
      h += edge * edge * 28 * ridge;
    }

    // Flatten tiny city pads smoothly so streets & houses sit cleanly
    for (let i = 0; i < CITIES.length; i++) {
      const c = CITIES[i];
      const d = Math.hypot((x - c.x) / (c.rx * 1.15), (z - c.z) / (c.rz * 1.15));
      if (d < 1.7) {
        const blend = 1 - smoothstep(0.92, 1.7, d);
        h = h * (1 - blend) + c.baseH * blend;
      }
    }

    // Flatten player den area slightly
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

    // Carve small desert oasis pond next to Oasis Outpost
    const oasisD = Math.hypot(x - 144, z - 168);
    if (oasisD < 16) {
      const t = 1 - smoothstep(6, 16, oasisD);
      h = h * (1 - t) + (-1.5) * t;
    }

    return h;
  }

  // Deterministic pseudo-random generator
  function makeRng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // =========================================================================
  // PROCEDURAL HIGH-RES PBR CANVAS TEXTURES (Zero external image requests!)
  // =========================================================================
  function makeCanvasTex(size, drawFn, repX = 1, repY = 1) {
    const cv = document.createElement('canvas');
    cv.width = size;
    cv.height = size;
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

    // 1. Organic ground grain texture (multiplied with vertex biome colors!)
    const terrainDetail = makeCanvasTex(256, (ctx, s) => {
      ctx.fillStyle = '#e8e8e8';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 3200; i++) {
        const x = rng() * s, y = rng() * s;
        const v = 212 + Math.floor(rng() * 44);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x, y, 2 + rng() * 3, 2 + rng() * 3);
      }
      // Subtle organic tufts & pebbles
      for (let i = 0; i < 450; i++) {
        const x = rng() * s, y = rng() * s;
        ctx.fillStyle = rng() < 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.09)';
        ctx.beginPath(); ctx.arc(x, y, 1.5 + rng() * 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }, 52, 40);

    // 2. Tree Bark
    const bark = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#5c3c24';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 90; i++) {
        const x = rng() * s;
        ctx.fillStyle = rng() < 0.5 ? '#3f2614' : '#734d30';
        ctx.fillRect(x, 0, 2 + rng() * 5, s);
      }
      for (let i = 0; i < 240; i++) {
        ctx.fillStyle = 'rgba(20,12,6,0.22)';
        ctx.fillRect(rng() * s, rng() * s, 2 + rng() * 3, 8 + rng() * 20);
      }
    }, 1, 2);

    // 3. Weathered Brick
    const brick = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#b7b0a6';
      ctx.fillRect(0, 0, s, s);
      const rows = 8, cols = 4;
      const rh = s / rows, cw = s / cols;
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (cw * 0.5);
        for (let c = -1; c <= cols; c++) {
          const shade = 155 + Math.floor(rng() * 35);
          ctx.fillStyle = `rgb(${shade},${Math.floor(shade * 0.48)},${Math.floor(shade * 0.36)})`;
          ctx.fillRect(c * cw + off + 1.5, r * rh + 1.5, cw - 3, rh - 3);
        }
      }
    }, 2, 2);

    // 4. Timber Cabin Planks
    const planks = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#7c4f2b';
      ctx.fillRect(0, 0, s, s);
      const rows = 8;
      for (let r = 0; r < rows; r++) {
        const y = r * (s / rows);
        ctx.fillStyle = r % 2 ? '#8a5a33' : '#734826';
        ctx.fillRect(0, y, s, s / rows - 2);
        ctx.fillStyle = '#4a2d15';
        ctx.fillRect(0, y + s / rows - 2, s, 2);
      }
    }, 2, 2);

    // 5. Desert Adobe Plaster
    const adobe = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#d9b589';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 600; i++) {
        ctx.fillStyle = rng() < 0.5 ? 'rgba(130,85,45,0.09)' : 'rgba(255,244,220,0.12)';
        ctx.fillRect(rng() * s, rng() * s, 4 + rng() * 8, 3 + rng() * 5);
      }
    }, 2, 2);

    // 6. Roof Shingles
    const shingles = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#3c4552';
      ctx.fillRect(0, 0, s, s);
      for (let r = 0; r < 8; r++) {
        const y = r * 16;
        for (let c = 0; c < 6; c++) {
          const x = c * 22 + (r % 2) * 11;
          ctx.fillStyle = rng() < 0.5 ? '#4a5565' : '#313a47';
          ctx.fillRect(x, y, 20, 14);
          ctx.fillStyle = '#1e242d';
          ctx.fillRect(x, y + 14, 20, 2);
        }
      }
    }, 3, 2);

    // 7. Asphalt Street
    const asphalt = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#2d333d';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 900; i++) {
        const v = 36 + Math.floor(rng() * 34);
        ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
        ctx.fillRect(rng() * s, rng() * s, 2, 2);
      }
    }, 4, 4);

    // 8. Temple / Pyramid Stone Blocks
    const stone = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#8b8578';
      ctx.fillRect(0, 0, s, s);
      for (let r = 0; r < 4; r++) {
        const y = r * 32;
        const off = (r % 2) * 24;
        for (let c = -1; c <= 4; c++) {
          const v = 135 + Math.floor(rng() * 34);
          ctx.fillStyle = `rgb(${v},${v - 4},${v - 14})`;
          ctx.fillRect(c * 42 + off + 2, y + 2, 38, 28);
        }
      }
    }, 4, 4);

    // 9. Animated Water Caustic Ripple Map
    const water = makeCanvasTex(256, (ctx, s) => {
      ctx.fillStyle = '#1d78a6';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(186, 238, 255, 0.32)';
      ctx.lineWidth = 3;
      for (let i = 0; i < 36; i++) {
        const x = rng() * s, y = rng() * s, r = 10 + rng() * 24;
        ctx.beginPath();
        ctx.ellipse(x, y, r, r * 0.45, rng() * Math.PI, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < 160; i++) {
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        ctx.fillRect(rng() * s, rng() * s, 6 + rng() * 14, 2);
      }
    }, 18, 26);

    return { terrainDetail, bark, brick, planks, adobe, shingles, asphalt, stone, water };
  }

  // =========================================================================
  // BUILD FULL REAL-WORLD 3D SCENE GEOMETRY
  // =========================================================================
  function buildWorld(scene) {
    const tex = createTextures();
    const rng = makeRng(20261228);
    const colliders = []; // { x, z, r } solid world obstacles
    const nightGlowMats = [];
    const cityLights = [];
    const berries = [];

    // 1. SCULPTED 3D HEIGHTMAP TERRAIN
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

      tmp.setRGB(
        mCol.r * bw.meadow + cJungle.r * bw.jungle + aCol.r * bw.arctic + dCol.r * bw.desert,
        mCol.g * bw.meadow + cJungle.g * bw.jungle + aCol.g * bw.arctic + dCol.g * bw.desert,
        mCol.b * bw.meadow + cJungle.b * bw.jungle + aCol.b * bw.arctic + dCol.b * bw.desert
      );

      // Sandy / pebble shoreline near water
      if (h < WATER_Y + 1.15) {
        const shoreT = 1 - smoothstep(WATER_Y - 0.5, WATER_Y + 1.15, h);
        tmp.lerp(cSand, shoreT * 0.78);
      }
      // Steep outer mountain rock & snowcaps
      if (h > 15) {
        const rockT = smoothstep(15, 22, h);
        tmp.lerp(cRock, rockT * 0.6);
      }
      if (h > 23) {
        tmp.lerp(cArctic, smoothstep(23, 30, h) * 0.85);
      }

      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    tGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    tGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: tex.terrainDetail,
      roughness: 0.92,
      metalness: 0.02
    });
    const terrain = new THREE.Mesh(tGeo, terrainMat);
    terrain.receiveShadow = true;
    scene.add(terrain);

    // 2. ANIMATED REALISTIC 3D WATER PLANE (Winding River + Oasis Pond)
    const waterGeo = new THREE.PlaneGeometry(HALF_W * 2, HALF_D * 2, 1, 1);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshStandardMaterial({
      color: '#1b8cc4',
      map: tex.water,
      roughness: 0.14,
      metalness: 0.35,
      transparent: true,
      opacity: 0.86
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
      g.addColorStop(0, top);
      g.addColorStop(0.48, mid);
      g.addColorStop(0.75, horizon);
      g.addColorStop(1, horizon);
      skyCtx.fillStyle = g;
      skyCtx.fillRect(0, 0, 16, 256);
      skyTex.needsUpdate = true;
    }
    paintSkyGrad('#1d4ed8', '#60a5fa', '#dbeafe');

    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(560, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false })
    );
    scene.add(skyDome);

    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(18, 16, 16),
      new THREE.MeshBasicMaterial({ color: '#fff6c2', fog: false })
    );
    scene.add(sunMesh);

    const moonMesh = new THREE.Mesh(
      new THREE.SphereGeometry(12, 16, 16),
      new THREE.MeshBasicMaterial({ color: '#e2e8f0', fog: false })
    );
    scene.add(moonMesh);

    // Night Starfield
    const starPts = [];
    for (let i = 0; i < 420; i++) {
      const th = rng() * Math.PI * 2;
      const ph = Math.acos(0.15 + rng() * 0.85);
      const r = 490;
      starPts.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th));
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPts, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: '#ffffff', size: 2.8, transparent: true, opacity: 0, fog: false })
    );
    scene.add(stars);

    // Volumetric 3D Fluffy Clouds
    const clouds = [];
    const cloudMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, metalness: 0, transparent: true, opacity: 0.9 });
    const puffGeo = new THREE.SphereGeometry(1, 10, 8);
    for (let i = 0; i < 28; i++) {
      const cg = new THREE.Group();
      const puffs = 3 + Math.floor(rng() * 4);
      for (let p = 0; p < puffs; p++) {
        const m = new THREE.Mesh(puffGeo, cloudMat);
        const s = 6 + rng() * 7;
        m.scale.set(s * 1.4, s * 0.65, s);
        m.position.set((p - puffs * 0.5) * 7.5 + rng() * 3, rng() * 2.5, (rng() - 0.5) * 6);
        cg.add(m);
      }
      cg.position.set((rng() - 0.5) * 640, 62 + rng() * 26, (rng() - 0.5) * 480);
      cg.userData.speed = 1.4 + rng() * 2.2;
      scene.add(cg);
      clouds.push(cg);
    }

    // 4. SHARED MATERIALS FOR STRUCTURES & NATURE
    const matBark = new THREE.MeshStandardMaterial({ map: tex.bark, roughness: 0.92 });
    const matBrick = new THREE.MeshStandardMaterial({ map: tex.brick, roughness: 0.85 });
    const matPlanks = new THREE.MeshStandardMaterial({ map: tex.planks, roughness: 0.86 });
    const matAdobe = new THREE.MeshStandardMaterial({ map: tex.adobe, roughness: 0.9 });
    const matRoofSlate = new THREE.MeshStandardMaterial({ map: tex.shingles, roughness: 0.8 });
    const matRoofRed = new THREE.MeshStandardMaterial({ map: tex.shingles, color: '#c45b45', roughness: 0.8 });
    const matRoofSnow = new THREE.MeshStandardMaterial({ color: '#edf4fa', roughness: 0.72 });
    const matAsphalt = new THREE.MeshStandardMaterial({ map: tex.asphalt, roughness: 0.95 });
    const matStone = new THREE.MeshStandardMaterial({ map: tex.stone, roughness: 0.88 });
    const matSandstone = new THREE.MeshStandardMaterial({ map: tex.stone, color: '#dfb46a', roughness: 0.9 });
    const matIce = new THREE.MeshStandardMaterial({ color: '#8ee4ff', roughness: 0.18, metalness: 0.15, transparent: true, opacity: 0.86 });
    const matDarkMetal = new THREE.MeshStandardMaterial({ color: '#272c35', roughness: 0.5, metalness: 0.65 });
    const matDoor = new THREE.MeshStandardMaterial({ color: '#5b341b', roughness: 0.85 });
    const matWindow = new THREE.MeshStandardMaterial({ color: '#93c5fd', emissive: '#f59e0b', emissiveIntensity: 0.18, roughness: 0.2, metalness: 0.3 });
    const matLampBulb = new THREE.MeshStandardMaterial({ color: '#fef08a', emissive: '#fbbf24', emissiveIntensity: 0.6, roughness: 0.2 });
    nightGlowMats.push(matWindow, matLampBulb);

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

      // Foundation stone plinth
      const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.7, d + 0.5), matStone);
      base.position.y = 0.25;
      base.receiveShadow = true; base.castShadow = true;
      grp.add(base);

      // Main walls
      const walls = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), wallMat);
      walls.position.y = 0.5 + wallH / 2;
      walls.castShadow = true; walls.receiveShadow = true;
      grp.add(walls);

      // Roof
      if (style === 'adobe') {
        // Flat desert adobe roof with parapet wall & wooden vigas beams
        const par = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.55, d + 0.3), matAdobe);
        par.position.y = 0.5 + wallH + 0.2;
        par.castShadow = true;
        grp.add(par);
        for (let b = -2; b <= 2; b++) {
          const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, d + 1.0, 6), matBark);
          beam.rotation.x = Math.PI / 2;
          beam.position.set(b * 1.05, 0.5 + wallH - 0.25, 0);
          grp.add(beam);
        }
        // Colorful fabric sun awning
        const awn = new THREE.Mesh(
          new THREE.BoxGeometry(2.8, 0.14, 1.5),
          new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.9 })
        );
        awn.position.set(0, 2.75, d / 2 + 0.65);
        awn.rotation.x = 0.25;
        grp.add(awn);
      } else {
        // Pitched 3D gable roof using a 4-sided pyramid/prism
        const roofH = style === 'cabin' ? 3.2 : 2.5;
        const roofMat = style === 'cabin' ? matRoofSnow : (rng() < 0.55 ? matRoofRed : matRoofSlate);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.78, roofH, 4), roofMat);
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 0.5 + wallH + roofH / 2 - 0.1;
        roof.castShadow = true; roof.receiveShadow = true;
        grp.add(roof);

        // Stone Chimney
        const chim = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.2, 0.95), matStone);
        chim.position.set(w * 0.28, 0.5 + wallH + roofH * 0.45, -d * 0.18);
        chim.castShadow = true;
        grp.add(chim);
      }

      // Front Door + Porch Step
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.15, 0.16), matDoor);
      door.position.set(0, 1.55, d / 2 + 0.04);
      grp.add(door);

      // Glowing Framed Windows (front & sides)
      const winGeo = new THREE.BoxGeometry(1.1, 1.1, 0.16);
      const winPositions = [
        [-w * 0.28, 2.7, d / 2 + 0.04, 0],
        [w * 0.28, 2.7, d / 2 + 0.04, 0],
        [w / 2 + 0.04, 2.7, 0, Math.PI / 2],
        [-w / 2 - 0.04, 2.7, 0, Math.PI / 2]
      ];
      winPositions.forEach(([wx, wy, wz, ry]) => {
        const win = new THREE.Mesh(winGeo, matWindow);
        win.position.set(wx, wy, wz);
        win.rotation.y = ry;
        grp.add(win);
      });

      scene.add(grp);
      colliders.push({ x, z, r: Math.max(w, d) * 0.54 * scale });
    }

    function buildStreetLamp(x, z) {
      const h = getHeight(x, z);
      const grp = new THREE.Group();
      grp.position.set(x, h, z);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 4.6, 8), matDarkMetal);
      pole.position.y = 2.3;
      pole.castShadow = true;
      grp.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.12, 0.12), matDarkMetal);
      arm.position.set(0.45, 4.5, 0);
      grp.add(arm);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), matLampBulb);
      bulb.position.set(0.9, 4.35, 0);
      grp.add(bulb);
      scene.add(grp);
      colliders.push({ x, z, r: 0.45 });
    }

    CITIES.forEach(c => {
      const y = c.baseH + 0.06;
      const roadMat = c.biome === 'desert' ? matSandstone : matAsphalt;

      // Main paved cross-streets + town square plaza
      const road1 = new THREE.Mesh(new THREE.BoxGeometry(c.rx * 1.9, 0.14, 5.4), roadMat);
      road1.position.set(c.x, y, c.z); road1.receiveShadow = true;
      scene.add(road1);
      const road2 = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.14, c.rz * 1.9), roadMat);
      road2.position.set(c.x, y, c.z); road2.receiveShadow = true;
      scene.add(road2);

      // Painted yellow centerlines on Pawville & Frostport roads
      if (c.biome !== 'desert') {
        const dashMat = new THREE.MeshBasicMaterial({ color: '#facc15' });
        for (let d = -c.rx + 4; d <= c.rx - 4; d += 4.5) {
          if (Math.abs(d) < 4) continue;
          const dash = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.03, 0.24), dashMat);
          dash.position.set(c.x + d, y + 0.08, c.z);
          scene.add(dash);
        }
      }

      // Cozy town houses tucked neatly around the tiny cross-streets
      const style = c.biome === 'arctic' ? 'cabin' : c.biome === 'desert' ? 'adobe' : 'brick';
      const slots = [
        [-11, -9.5, 0], [10.5, -9.5, 0], [-11, 9.5, Math.PI],
        [10.5, 9.5, Math.PI], [-16, 0, Math.PI / 2], [16, 0, -Math.PI / 2]
      ];
      slots.forEach(([ox, oz, rot], idx) => {
        if (idx === 5 && c.biome !== 'meadow') return; // 5-6 houses per tiny town
        buildHouse(c.x + ox, c.z + oz, style, rot, 0.92 + (idx % 2) * 0.12);
      });

      // Streetlamps + warm town PointLight (intensifies at Sunset/Night!)
      buildStreetLamp(c.x - 4.2, c.z - 4.2);
      buildStreetLamp(c.x + 4.2, c.z + 4.2);
      const pt = new THREE.PointLight('#fbbf24', 0.2, 46, 1.5);
      pt.position.set(c.x, c.baseH + 7, c.z);
      scene.add(pt);
      cityLights.push(pt);

      // Town Centerpiece
      if (c.id === 'pawville') {
        // Stone Water Fountain
        const fg = new THREE.Group();
        fg.position.set(c.x, c.baseH, c.z);
        const basin = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.7, 0.9, 12), matStone);
        basin.position.y = 0.45; basin.castShadow = true; fg.add(basin);
        const fWater = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.12, 12), waterMat);
        fWater.position.y = 0.86; fg.add(fWater);
        const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.65, 2.2, 10), matStone);
        spire.position.y = 1.4; spire.castShadow = true; fg.add(spire);
        scene.add(fg);
        colliders.push({ x: c.x, z: c.z, r: 2.7 });
      } else if (c.id === 'frostport') {
        // Arctic Harbor Lighthouse
        const lg = new THREE.Group();
        lg.position.set(c.x + 15, getHeight(c.x + 15, c.z - 12), c.z - 12);
        const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.8, 10.5, 12), matRoofRed);
        tower.position.y = 5.25; tower.castShadow = true; lg.add(tower);
        const band = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.55, 2.4, 12), matRoofSnow);
        band.position.y = 5.25; lg.add(band);
        const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.6, 10), matLampBulb);
        lantern.position.y = 11.2; lg.add(lantern);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.5, 10), matDarkMetal);
        cap.position.y = 12.6; lg.add(cap);
        scene.add(lg);
        colliders.push({ x: c.x + 15, z: c.z - 12, r: 2.0 });
      }
    });

    // 6. PLAYER'S COZY 3D ANIMAL DEN (Mossy Timber & Stone Shelter)
    {
      const dh = getHeight(DEN_POS.x, DEN_POS.z);
      const dg = new THREE.Group();
      dg.position.set(DEN_POS.x, dh, DEN_POS.z);
      const mound = new THREE.Mesh(new THREE.SphereGeometry(3.4, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), matStone);
      mound.scale.set(1.2, 0.88, 1.1);
      mound.castShadow = true; mound.receiveShadow = true;
      dg.add(mound);
      const mossCap = new THREE.Mesh(
        new THREE.SphereGeometry(3.25, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.34),
        new THREE.MeshStandardMaterial({ color: '#3b8234', roughness: 0.95 })
      );
      mossCap.scale.set(1.22, 0.9, 1.12);
      mossCap.position.y = 0.2;
      dg.add(mossCap);
      const arch = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.0, 1.2), new THREE.MeshBasicMaterial({ color: '#111827' }));
      arch.position.set(0, 1.0, 2.8);
      dg.add(arch);
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), matLampBulb);
      lantern.position.set(1.5, 2.1, 3.2);
      dg.add(lantern);
      scene.add(dg);
      colliders.push({ x: DEN_POS.x, z: DEN_POS.z, r: 3.4 });
    }

    // 7. BUILD 3 GIANT REAL-WORLD 3D LANDMARKS + ARCTIC AURORA BOREALIS
    // 7a. Ancient Mossy Jungle Ziggurat Temple
    {
      const lm = LANDMARKS[0];
      const y = getHeight(lm.x, lm.z);
      const tg = new THREE.Group();
      tg.position.set(lm.x, y, lm.z);
      const mossStone = new THREE.MeshStandardMaterial({ map: tex.stone, color: '#6b7d64', roughness: 0.92 });
      for (let tier = 0; tier < 5; tier++) {
        const s = 26 - tier * 4.4;
        const m = new THREE.Mesh(new THREE.BoxGeometry(s, 2.8, s), mossStone);
        m.position.y = 1.4 + tier * 2.8;
        m.castShadow = true; m.receiveShadow = true;
        tg.add(m);
      }
      // Grand stone staircase
      const stair = new THREE.Mesh(new THREE.BoxGeometry(5.6, 14, 12), matStone);
      stair.position.set(0, 6.2, 9.2);
      stair.rotation.x = -0.58;
      tg.add(stair);
      // Glowing emerald altar crystal
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(2.2, 0),
        new THREE.MeshStandardMaterial({ color: '#34d399', emissive: '#10b981', emissiveIntensity: 0.9, roughness: 0.15 })
      );
      crystal.position.y = 17.5;
      tg.add(crystal);
      scene.add(tg);
      colliders.push({ x: lm.x, z: lm.z, r: 13.5 });
    }

    // 7b. Arctic Aurora Ice Citadel + Shimmering Northern Lights Ribbons
    let aurora = null;
    {
      const lm = LANDMARKS[1];
      const y = getHeight(lm.x, lm.z);
      const sg = new THREE.Group();
      sg.position.set(lm.x, y, lm.z);
      const mainSpire = new THREE.Mesh(new THREE.ConeGeometry(6.5, 28, 6), matIce);
      mainSpire.position.y = 14; mainSpire.castShadow = true;
      sg.add(mainSpire);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const sub = new THREE.Mesh(new THREE.ConeGeometry(3.1, 14 + (i % 2) * 4, 5), matIce);
        sub.position.set(Math.cos(a) * 8.2, 7, Math.sin(a) * 8.2);
        sub.rotation.z = Math.cos(a) * -0.18;
        sub.rotation.x = Math.sin(a) * 0.18;
        sub.castShadow = true;
        sg.add(sub);
      }
      scene.add(sg);
      colliders.push({ x: lm.x, z: lm.z, r: 9.5 });

      // Shimmering Aurora Borealis Ribbon high over the Arctic
      const aGeo = new THREE.PlaneGeometry(240, 42, 32, 4);
      const aMat = new THREE.MeshBasicMaterial({
        color: '#2dd4bf', transparent: true, opacity: 0.34, side: THREE.DoubleSide, fog: false, depthWrite: false
      });
      aurora = new THREE.Mesh(aGeo, aMat);
      aurora.position.set(175, 76, -185);
      aurora.rotation.y = -0.35;
      scene.add(aurora);
    }

    // 7c. Great Golden Desert Pyramid + Twin Obelisks
    {
      const lm = LANDMARKS[2];
      const y = getHeight(lm.x, lm.z);
      const pg = new THREE.Group();
      pg.position.set(lm.x, y, lm.z);
      const pyr = new THREE.Mesh(new THREE.ConeGeometry(22, 26, 4), matSandstone);
      pyr.rotation.y = Math.PI / 4;
      pyr.position.y = 13;
      pyr.castShadow = true; pyr.receiveShadow = true;
      pg.add(pyr);
      const goldCap = new THREE.Mesh(
        new THREE.ConeGeometry(4.2, 5.0, 4),
        new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.25, metalness: 0.7 })
      );
      goldCap.rotation.y = Math.PI / 4;
      goldCap.position.y = 23.6;
      pg.add(goldCap);
      [-12, 12].forEach(ox => {
        const ob = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.5, 11, 4), matSandstone);
        ob.position.set(ox, 5.5, 19);
        ob.castShadow = true;
        pg.add(ob);
      });
      scene.add(pg);
      colliders.push({ x: lm.x, z: lm.z, r: 16 });
    }

    // 8. REALISTIC 3D NATURE PROPS (Trees, Pine Conifers, Icebergs, Cacti, Red Mesas, Boulders, Berries)
    const matLeafMeadow = new THREE.MeshStandardMaterial({ color: '#3b8c32', roughness: 0.88 });
    const matLeafGold = new THREE.MeshStandardMaterial({ color: '#c48a28', roughness: 0.88 });
    const matLeafJungle = new THREE.MeshStandardMaterial({ color: '#1b6e35', roughness: 0.86 });
    const matLeafPine = new THREE.MeshStandardMaterial({ color: '#1f4e3c', roughness: 0.88 });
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
      if (Math.abs(x - riverX(z)) < riverHalfWidth(z) + 5) return false;
      if (Math.hypot(x - 144, z - 168) < 13) return false;
      if (Math.hypot(x - DEN_POS.x, z - DEN_POS.z) < 12) return false;
      for (const c of CITIES) {
        if (Math.abs(x - c.x) < c.rx + minPad && Math.abs(z - c.z) < c.rz + minPad) return false;
      }
      for (const lm of LANDMARKS) {
        if (Math.hypot(x - lm.x, z - lm.z) < lm.r + 8) return false;
      }
      return true;
    }

    function addTree(x, z, biome) {
      const y = getHeight(x, z);
      if (y < WATER_Y + 0.5) return;
      const g = new THREE.Group();
      g.position.set(x, y, z);
      const s = 0.85 + rng() * 0.65;
      g.scale.setScalar(s);

      if (biome === 'arctic') {
        const trunk = new THREE.Mesh(trunkGeo, matBark);
        trunk.position.y = 2.0; trunk.castShadow = true; g.add(trunk);
        for (let k = 0; k < 4; k++) {
          const r = 2.8 - k * 0.52;
          const tier = new THREE.Mesh(coneGeo, matLeafPine);
          tier.scale.set(r, 2.8, r);
          tier.position.y = 2.9 + k * 1.65;
          tier.castShadow = true; tier.receiveShadow = true;
          g.add(tier);
          // Snow dust cap on pine branches
          const cap = new THREE.Mesh(coneGeo, matRoofSnow);
          cap.scale.set(r * 0.72, 1.1, r * 0.72);
          cap.position.y = 3.7 + k * 1.65;
          g.add(cap);
        }
      } else if (biome === 'jungle') {
        const trunk = new THREE.Mesh(trunkGeo, matBark);
        trunk.scale.set(1.25, 1.75, 1.25);
        trunk.position.y = 3.7; trunk.castShadow = true; g.add(trunk);
        const offsets = [[0, 7.6, 0, 3.6], [-2.1, 6.6, 1.2, 2.6], [2.2, 6.7, -1.0, 2.7], [0.4, 8.6, 0.8, 2.4]];
        offsets.forEach(([ox, oy, oz, rad]) => {
          const leaf = new THREE.Mesh(sphereGeo, matLeafJungle);
          leaf.scale.set(rad * 1.15, rad * 0.72, rad * 1.15);
          leaf.position.set(ox, oy, oz);
          leaf.castShadow = true; leaf.receiveShadow = true;
          g.add(leaf);
        });
      } else if (biome === 'desert') {
        // Tall Saguaro Cactus with curved side arms
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 5.2, 8), matCactus);
        body.position.y = 2.6; body.castShadow = true; g.add(body);
        const top = new THREE.Mesh(sphereGeo, matCactus);
        top.scale.setScalar(0.46); top.position.y = 5.2; g.add(top);
        const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 2.2, 7), matCactus);
        arm1.position.set(0.95, 3.3, 0); g.add(arm1);
        const join1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.0, 7), matCactus);
        join1.rotation.z = Math.PI / 2; join1.position.set(0.55, 2.35, 0); g.add(join1);
        if (rng() < 0.75) {
          const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 1.9, 7), matCactus);
          arm2.position.set(-0.92, 3.8, 0.1); g.add(arm2);
          const join2 = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.95, 7), matCactus);
          join2.rotation.z = Math.PI / 2; join2.position.set(-0.52, 2.95, 0.1); g.add(join2);
        }
        g.rotation.y = rng() * Math.PI * 2;
      } else {
        // Meadow lush deciduous oak / autumn maple
        const trunk = new THREE.Mesh(trunkGeo, matBark);
        trunk.position.y = 2.1; trunk.castShadow = true; g.add(trunk);
        const leafMat = rng() < 0.16 ? matLeafGold : matLeafMeadow;
        const blobs = [[0, 5.2, 0, 2.5], [-1.5, 4.4, 0.9, 1.85], [1.6, 4.5, -0.8, 1.9], [0.2, 6.2, -0.4, 1.7]];
        blobs.forEach(([ox, oy, oz, rad]) => {
          const leaf = new THREE.Mesh(sphereGeo, leafMat);
          leaf.scale.set(rad, rad * 0.86, rad);
          leaf.position.set(ox, oy, oz);
          leaf.castShadow = true; leaf.receiveShadow = true;
          g.add(leaf);
        });
      }
      scene.add(g);
      colliders.push({ x, z, r: 0.95 * s });
    }

    // Place ~280 realistic 3D trees & cacti across the massive 720x540 world
    let placed = 0;
    for (let tries = 0; tries < 950 && placed < 280; tries++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 48);
      const z = (rng() - 0.5) * (HALF_D * 2 - 44);
      if (!isClearForProp(x, z, 5)) continue;
      const b = getBiome(x, z);
      if (b === 'desert' && rng() > 0.45) continue;
      addTree(x, z, b);
      placed++;
    }

    // Palm Trees ringing the Desert Oasis Pond!
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const px = 144 + Math.cos(a) * 12.5;
      const pz = 168 + Math.sin(a) * 12.5;
      const py = getHeight(px, pz);
      const pg = new THREE.Group();
      pg.position.set(px, py, pz);
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.44, 6.8, 7), matBark);
      tr.position.y = 3.3; tr.rotation.z = 0.14; tr.castShadow = true; pg.add(tr);
      for (let f = 0; f < 6; f++) {
        const fa = (f / 6) * Math.PI * 2;
        const frond = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 0.72), matLeafMeadow);
        frond.position.set(Math.cos(fa) * 1.4 + 0.4, 6.4, Math.sin(fa) * 1.4);
        frond.rotation.y = -fa;
        frond.rotation.z = -0.35;
        pg.add(frond);
      }
      scene.add(pg);
      colliders.push({ x: px, z: pz, r: 0.7 });
    }

    // Faceted 3D Arctic Icebergs, Desert Red-Rock Mesas & Boulders
    for (let i = 0; i < 65; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 52);
      const z = (rng() - 0.5) * (HALF_D * 2 - 48);
      if (!isClearForProp(x, z, 6)) continue;
      const b = getBiome(x, z);
      const y = getHeight(x, z);
      if (y < WATER_Y + 0.3) continue;

      if (b === 'arctic' && rng() < 0.65) {
        const s = 2.4 + rng() * 3.8;
        const ice = new THREE.Mesh(rockGeo, matIce);
        ice.scale.set(s, s * 1.4, s * 0.9);
        ice.position.set(x, y + s * 0.5, z);
        ice.rotation.set(rng() * 0.3, rng() * Math.PI, rng() * 0.3);
        ice.castShadow = true; ice.receiveShadow = true;
        scene.add(ice);
        colliders.push({ x, z, r: s * 0.75 });
      } else if (b === 'desert' && rng() < 0.55) {
        // Dramatic flat-topped red sandstone mesa
        const s = 4.5 + rng() * 5.5;
        const hMesa = 4.5 + rng() * 6.5;
        const mesa = new THREE.Mesh(new THREE.CylinderGeometry(s * 0.72, s, hMesa, 7), matMesa);
        mesa.position.set(x, y + hMesa * 0.45, z);
        mesa.castShadow = true; mesa.receiveShadow = true;
        scene.add(mesa);
        colliders.push({ x, z, r: s * 0.85 });
      } else {
        const s = 1.2 + rng() * 2.2;
        const rk = new THREE.Mesh(rockGeo, matRock);
        rk.scale.set(s * 1.2, s * 0.78, s);
        rk.position.set(x, y + s * 0.3, z);
        rk.rotation.set(rng(), rng(), rng());
        rk.castShadow = true; rk.receiveShadow = true;
        scene.add(rk);
        colliders.push({ x, z, r: s * 0.85 });
      }
    }

    // 9. WILD BERRY BUSHES (Energy Forage Pickups across the 3D World)
    for (let i = 0; i < 42; i++) {
      const x = (rng() - 0.5) * (HALF_W * 2 - 58);
      const z = (rng() - 0.5) * (HALF_D * 2 - 54);
      if (!isClearForProp(x, z, 3)) continue;
      const y = getHeight(x, z);
      if (y < WATER_Y + 0.5) continue;

      const bg = new THREE.Group();
      bg.position.set(x, y, z);
      const bush = new THREE.Mesh(sphereGeo, matLeafJungle);
      bush.scale.set(1.15, 0.85, 1.15);
      bush.position.y = 0.6; bush.castShadow = true;
      bg.add(bush);
      const berryMeshes = [];
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        const bm = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), matBerry);
        bm.position.set(Math.cos(a) * 0.85, 0.75 + (k % 2) * 0.25, Math.sin(a) * 0.85);
        bg.add(bm);
        berryMeshes.push(bm);
      }
      scene.add(bg);
      berries.push({ x, y, z, mesh: bg, berryMeshes, cooldown: 0 });
    }

    // 10. REAL-TIME ATMOSPHERE & TIME-OF-DAY UPDATER
    const fogDayColors = {
      meadow: new THREE.Color('#9ecdf2'),
      jungle: new THREE.Color('#7db59b'),
      arctic: new THREE.Color('#d2e4f5'),
      desert: new THREE.Color('#e6c997')
    };
    const fogSunset = new THREE.Color('#d9845b');
    const fogNight = new THREE.Color('#0c1528');
    let lastSkyKey = '';

    function updateEnvironment(t, dt, dayPhase, playerBiome, playerPos, sunLight, hemiLight, fog) {
      // Animate water caustics
      tex.water.offset.y = (t * 0.14) % 1;
      tex.water.offset.x = Math.sin(t * 0.22) * 0.08;

      // Drift 3D clouds smoothly across the sky
      for (let i = 0; i < clouds.length; i++) {
        const cl = clouds[i];
        cl.position.x += cl.userData.speed * dt;
        if (cl.position.x > 360) cl.position.x = -360;
      }

      // Shimmer Arctic Aurora
      if (aurora) {
        const p = aurora.geometry.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const px = p.getX(i);
          p.setZ(i, Math.sin(px * 0.05 + t * 1.4) * 14);
        }
        p.needsUpdate = true;
      }

      // Compute lighting from dayPhase: 0=Noon Day, 1=Golden Sunset, 2=Moonlit Night
      let sunElev = 0.88, sunAzim = 0.55;
      let sunInt = 1.35, hemiInt = 0.72;
      let sunCol = '#fff7e0', hemiSky = '#93c5fd', hemiGnd = '#4b5e3c';
      let nightFactor = 0;
      let skyColors = ['#1d56c4', '#65acf5', '#d4ecff'];

      if (dayPhase === 1) { // Golden Hour Sunset
        sunElev = 0.24; sunAzim = -0.85;
        sunInt = 1.18; hemiInt = 0.55;
        sunCol = '#ff9a52'; hemiSky = '#fb923c'; hemiGnd = '#3b2b38';
        nightFactor = 0.45;
        skyColors = ['#1e1b4b', '#c2410c', '#fde08d'];
      } else if (dayPhase === 2) { // Moonlit Night
        sunElev = 0.55; sunAzim = 2.3;
        sunInt = 0.48; hemiInt = 0.34;
        sunCol = '#93c5fd'; hemiSky = '#1e3a8a'; hemiGnd = '#0f172a';
        nightFactor = 1.0;
        skyColors = ['#040712', '#0d1b36', '#1e2f4f'];
      }

      const skyKey = skyColors.join('|') + '|' + playerBiome;
      if (skyKey !== lastSkyKey) {
        lastSkyKey = skyKey;
        const horiz = dayPhase === 0
          ? (playerBiome === 'desert' ? '#f5dca8' : playerBiome === 'arctic' ? '#e0f0ff' : playerBiome === 'jungle' ? '#b3dec4' : '#d4ecff')
          : skyColors[2];
        paintSkyGrad(skyColors[0], skyColors[1], horiz);
      }

      // Position sun / moon relative to player so sky always feels vast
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

      // Keep shadow-casting directional light centered on the player for razor-sharp shadows everywhere!
      sunLight.position.set(playerPos.x + sx * 0.22, Math.max(25, sy * 0.25), playerPos.z + sz * 0.22);
      sunLight.target.position.set(playerPos.x, playerPos.y, playerPos.z);
      sunLight.target.updateMatrixWorld();
      sunLight.intensity = sunInt;
      sunLight.color.set(sunCol);

      hemiLight.intensity = hemiInt;
      hemiLight.color.set(hemiSky);
      hemiLight.groundColor.set(hemiGnd);

      // Smooth biome-aware atmospheric fog
      const targetFog = dayPhase === 2 ? fogNight : dayPhase === 1 ? fogSunset : (fogDayColors[playerBiome] || fogDayColors.meadow);
      fog.color.lerp(targetFog, Math.min(1, dt * 3.0));
      fog.density = dayPhase === 2 ? 0.0052 : (playerBiome === 'jungle' ? 0.0046 : 0.0036);

      // Warm window & streetlamp glow at Sunset & Night
      matWindow.emissiveIntensity = 0.14 + nightFactor * 1.1;
      matLampBulb.emissiveIntensity = 0.4 + nightFactor * 1.5;
      cityLights.forEach(pt => { pt.intensity = 0.15 + nightFactor * 2.1; });
      cloudMat.color.set(dayPhase === 2 ? '#334155' : dayPhase === 1 ? '#fed7aa' : '#ffffff');
    }

    return {
      HALF_W, HALF_D, WATER_Y, CITIES, LANDMARKS, DEN_POS,
      terrain, water, clouds, aurora, colliders, berries,
      getHeight, getBiome, riverX, riverHalfWidth, isInRiver, updateEnvironment
    };
  }

  return {
    HALF_W, HALF_D, WATER_Y, CITIES, LANDMARKS, DEN_POS,
    getHeight, getBiome, riverX, riverHalfWidth, isInRiver, buildWorld
  };
})();
