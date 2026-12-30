// Articulated Real-World 3D Animal Models (All 12 Playable Species + Wild NPCs + Alpha Bosses),
// 3D Humans (Citizens & City Guards), 3D Meat Pickups & Floating Health Bar Sprites!
window.HH = window.HH || {};

window.HH.MODELS3D = (() => {
  // Subtle procedural fur/scale micro-texture so 3D animals look tactile & realistic
  function makeFurTex(spotted = false, striped = false) {
    const cv = document.createElement('canvas');
    cv.width = 128; cv.height = 128;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#f2f2f2';
    ctx.fillRect(0, 0, 128, 128);
    let s = 918273;
    const rng = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    for (let i = 0; i < 1400; i++) {
      const v = 215 + Math.floor(rng() * 40);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(rng() * 128, rng() * 128, 1.5, 5 + rng() * 6);
    }
    if (spotted) {
      ctx.fillStyle = 'rgba(35, 22, 10, 0.72)';
      for (let i = 0; i < 28; i++) {
        const x = rng() * 128, y = rng() * 128, r = 4 + rng() * 5;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (striped) {
      ctx.fillStyle = 'rgba(20, 18, 16, 0.62)';
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(0, i * 22 + 4, 128, 7);
      }
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  let texCache = null;
  function getTexCache() {
    if (!texCache) {
      texCache = {
        fur: makeFurTex(false, false),
        spots: makeFurTex(true, false),
        stripes: makeFurTex(false, true)
      };
    }
    return texCache;
  }

  function makeMat(color, opts = {}) {
    return new THREE.MeshStandardMaterial({
      color,
      map: opts.map || null,
      roughness: opts.roughness ?? 0.76,
      metalness: opts.metalness ?? 0.04,
      emissive: opts.emissive || '#000000',
      emissiveIntensity: opts.emissiveIntensity || 0
    });
  }

  // Shared geometries for fast instancing
  let geos = null;
  function getGeos() {
    if (!geos) {
      geos = {
        sphere: new THREE.SphereGeometry(1, 14, 10),
        box: new THREE.BoxGeometry(1, 1, 1),
        cyl: new THREE.CylinderGeometry(1, 1, 1, 10),
        cone: new THREE.ConeGeometry(1, 1, 10)
      };
    }
    return geos;
  }

  function addEyes(headGrp, xOff, yOff, zOff, eyeR = 0.075, angry = false) {
    const g = getGeos();
    const eyeMat = makeMat('#0f172a', { roughness: 0.12, metalness: 0.25 });
    const glintMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    [-xOff, xOff].forEach((sx, idx) => {
      const eye = new THREE.Mesh(g.sphere, eyeMat);
      eye.scale.setScalar(eyeR);
      eye.position.set(sx, yOff, zOff);
      headGrp.add(eye);
      const gl = new THREE.Mesh(g.sphere, glintMat);
      gl.scale.setScalar(eyeR * 0.36);
      gl.position.set(sx + 0.015, yOff + eyeR * 0.35, zOff + eyeR * 0.78);
      headGrp.add(gl);
      if (angry) {
        const brow = new THREE.Mesh(g.box, eyeMat);
        brow.scale.set(eyeR * 2.4, eyeR * 0.6, eyeR * 0.8);
        brow.position.set(sx, yOff + eyeR * 1.15, zOff + eyeR * 0.3);
        brow.rotation.z = idx === 0 ? -0.35 : 0.35;
        headGrp.add(brow);
      }
    });
  }

  // =========================================================================
  // CREATE ARTICULATED 3D ANIMAL RIG (Faces +Z local forward!)
  // =========================================================================
  function createAnimalRig(speciesId, opts = {}) {
    const g = getGeos();
    const tc = getTexCache();
    const root = new THREE.Group();
    const bodyPivot = new THREE.Group();
    root.add(bodyPivot);

    const bodyCol = opts.bodyCol || '#d97706';
    const bellyCol = opts.bellyCol || '#fef3c7';
    const earCol = opts.earCol || '#92400e';
    const scale = opts.scale ?? 1.0;
    const isBoss = !!opts.boss;
    const angry = !!opts.angry || isBoss;

    const furMap = ['jaguar', 'cheetah', 'snowleopard', 'giraffe', 'hyena', 'ocelot', 'serval', 'cloudleopard', 'leopardseal', 'whaleshark', 'wilddog'].includes(speciesId) ? tc.spots
      : ['boss_jungle', 'raccoon', 'redpanda', 'tiger', 'whitetiger', 'liger', 'zebra', 'lemur', 'armadillo', 'pangolin', 'chipmunk', 'clownfish', 'tigershark', 'skunk', 'honeybadger'].includes(speciesId) ? tc.stripes
      : tc.fur;

    const matBody = makeMat(bodyCol, { map: furMap, roughness: 0.78 });
    const matBelly = makeMat(bellyCol, { map: tc.fur, roughness: 0.82 });
    const matEar = makeMat(earCol, { roughness: 0.8 });
    const matNose = makeMat('#18181b', { roughness: 0.2, metalness: 0.15 });
    const matPaw = makeMat(earCol, { roughness: 0.85 });

    const legs = [];
    const wings = [];
    let tailPivot = null;
    let headPivot = new THREE.Group();

    const isBird = ['eagle', 'owl', 'toucan', 'falcon', 'phoenix', 'hawk', 'parrot', 'dragon',
      'raven', 'flamingo', 'peacock', 'pelican', 'albatross', 'condor', 'bat', 'griffin', 'hummingbird', 'swan',
      'puffin', 'flyingsquirrel', 'baldeagle', 'harpyeagle', 'osprey', 'bluejay', 'cardinal', 'cockatoo',
      'kingfisher', 'stork', 'heron', 'crane', 'hornbill', 'pterodactyl', 'frostdragon', 'thunderroc'].includes(speciesId);
    if (isBird) {
      // --- ARTICULATED 3D FLYING BIRDS, GRIFFIN, BAT, PTERODACTYL & DRAGONS (34 Fliers!) ---
      const isPhoenix = speciesId === 'phoenix';
      const isDragon = speciesId === 'dragon' || speciesId === 'frostdragon' || speciesId === 'pterodactyl';
      const isGriffin = speciesId === 'griffin' || speciesId === 'thunderroc';
      const isBat = speciesId === 'bat' || speciesId === 'flyingsquirrel';
      const isPeacock = speciesId === 'peacock';
      const isLongNeckBird = ['flamingo', 'swan', 'stork', 'heron', 'crane'].includes(speciesId);
      const isOwl = speciesId === 'owl';
      const isToucan = ['toucan', 'parrot', 'pelican', 'hornbill', 'puffin', 'cockatoo'].includes(speciesId);
      const isFalcon = ['falcon', 'hawk', 'raven', 'albatross', 'condor', 'hummingbird', 'baldeagle', 'harpyeagle', 'osprey', 'bluejay', 'cardinal', 'kingfisher'].includes(speciesId);
      const matWingTip = isPhoenix
        ? makeMat('#facc15', { emissive: '#f97316', emissiveIntensity: 0.75, roughness: 0.35 })
        : isDragon
        ? makeMat('#facc15', { emissive: '#10b981', emissiveIntensity: 0.55, roughness: 0.35 })
        : isGriffin
        ? makeMat('#fef08a', { emissive: '#d97706', emissiveIntensity: 0.35, roughness: 0.35 })
        : matEar;

      const torso = new THREE.Mesh(g.sphere, isPhoenix ? makeMat(bodyCol, { map: tc.fur, emissive: '#991b1b', emissiveIntensity: 0.25 }) : matBody);
      torso.scale.set(isDragon || isGriffin ? 0.58 : isOwl ? 0.56 : 0.46, isDragon || isGriffin ? 0.48 : isOwl ? 0.50 : 0.42, isDragon || isGriffin ? 1.15 : isFalcon ? 0.88 : 0.78);
      torso.position.set(0, 1.05, 0);
      torso.castShadow = true;
      bodyPivot.add(torso);

      const chest = new THREE.Mesh(g.sphere, matBelly);
      chest.scale.set(isOwl ? 0.48 : 0.40, 0.38, isDragon || isGriffin ? 0.82 : 0.52);
      chest.position.set(0, 0.96, 0.26);
      bodyPivot.add(chest);

      if (isLongNeckBird) {
        const neck = new THREE.Mesh(g.cyl, matBody);
        neck.scale.set(0.11, 0.85, 0.11); neck.position.set(0, 1.52, 0.52); neck.rotation.x = 0.25;
        bodyPivot.add(neck);
      }
      if (isPeacock) {
        const fan = new THREE.Mesh(g.cyl, makeMat('#0d9488', { emissive: '#0284c7', emissiveIntensity: 0.28, roughness: 0.4 }));
        fan.scale.set(1.15, 0.08, 0.88); fan.rotation.x = Math.PI / 2 - 0.35; fan.position.set(0, 1.55, -0.78);
        bodyPivot.add(fan);
      }

      headPivot.position.set(0, isLongNeckBird ? 1.92 : isDragon || isGriffin ? 1.48 : isOwl ? 1.40 : 1.38, isDragon || isGriffin ? 0.88 : isOwl ? 0.44 : 0.58);
      const headMat = speciesId === 'eagle' ? makeMat('#f8fafc', { map: tc.fur }) : matBody;
      const head = new THREE.Mesh(g.sphere, headMat);
      head.scale.set(isDragon || isGriffin ? 0.38 : isOwl ? 0.40 : 0.32, isOwl ? 0.36 : 0.30, isDragon || isGriffin ? 0.52 : isOwl ? 0.36 : 0.34);
      head.castShadow = true;
      headPivot.add(head);

      // Species-specific Beak / Dragon Horns / Griffin Ears / Bat Ears
      if (isDragon) {
        const snout = new THREE.Mesh(g.box, matBody);
        snout.scale.set(0.32, 0.22, 0.46); snout.position.set(0, -0.04, 0.44); headPivot.add(snout);
        [-0.22, 0.22].forEach(hx => {
          const horn = new THREE.Mesh(g.cone, makeMat('#facc15', { roughness: 0.3 }));
          horn.scale.set(0.08, 0.55, 0.08); horn.position.set(hx, 0.32, -0.18); horn.rotation.x = -0.55; horn.rotation.z = hx > 0 ? -0.25 : 0.25;
          headPivot.add(horn);
        });
      } else if (isBat) {
        [-0.22, 0.22].forEach(bx => {
          const ear = new THREE.Mesh(g.cone, matEar);
          ear.scale.set(0.12, 0.42, 0.10); ear.position.set(bx, 0.32, -0.04); ear.rotation.z = bx > 0 ? -0.2 : 0.2;
          headPivot.add(ear);
        });
      } else if (isToucan) {
        const b1 = new THREE.Mesh(g.box, makeMat('#f97316', { roughness: 0.3 }));
        b1.scale.set(0.18, speciesId === 'pelican' ? 0.32 : 0.22, speciesId === 'parrot' ? 0.38 : 0.68); b1.position.set(0, 0.0, speciesId === 'parrot' ? 0.38 : 0.52); headPivot.add(b1);
        const bTip = new THREE.Mesh(g.cone, makeMat('#facc15', { roughness: 0.3 }));
        bTip.scale.set(0.14, 0.26, 0.14); bTip.rotation.x = Math.PI / 2 + 0.35; bTip.position.set(0, -0.04, speciesId === 'parrot' ? 0.60 : 0.92); headPivot.add(bTip);
      } else {
        const beak = new THREE.Mesh(g.cone, makeMat(isFalcon ? '#334155' : '#f59e0b', { roughness: 0.35 }));
        beak.scale.set(speciesId === 'hummingbird' ? 0.05 : isOwl ? 0.12 : 0.14, speciesId === 'hummingbird' ? 0.68 : isOwl ? 0.24 : 0.36, speciesId === 'hummingbird' ? 0.05 : 0.14);
        beak.rotation.x = Math.PI / 2 + 0.22;
        if (isGriffin) {
          [-0.22, 0.22].forEach(gx => {
            const ear = new THREE.Mesh(g.cone, matEar);
            ear.scale.set(0.10, 0.34, 0.10); ear.position.set(gx, 0.30, -0.10); headPivot.add(ear);
          });
        }
        beak.position.set(0, -0.03, isOwl ? 0.34 : 0.36);
        headPivot.add(beak);
      }

      if (isOwl) {
        [-0.26, 0.26].forEach(tx => {
          const tuft = new THREE.Mesh(g.cone, matBody);
          tuft.scale.set(0.12, 0.26, 0.10); tuft.position.set(tx, 0.32, 0.04); tuft.rotation.z = tx > 0 ? -0.35 : 0.35;
          headPivot.add(tuft);
        });
      } else if (isPhoenix) {
        for (let c = 0; c < 3; c++) {
          const cr = new THREE.Mesh(g.cone, matWingTip);
          cr.scale.set(0.08, 0.44 - c * 0.07, 0.08);
          cr.position.set(0, 0.34 - c * 0.04, -0.05 - c * 0.16);
          cr.rotation.x = -0.5 - c * 0.2;
          headPivot.add(cr);
        }
      }
      addEyes(headPivot, isOwl ? 0.20 : 0.17, 0.06, isOwl ? 0.28 : 0.22, isOwl ? 0.085 : 0.065, angry || isDragon);
      bodyPivot.add(headPivot);

      // Large Articulated Flapping Wings
      const span = isDragon ? 1.42 : isFalcon ? 1.18 : isPhoenix ? 1.25 : 1.08;
      [-1, 1].forEach(side => {
        const wPiv = new THREE.Group();
        wPiv.position.set(side * 0.4, 1.18, 0.06);
        const inner = new THREE.Mesh(g.box, matBody);
        inner.scale.set(span, 0.10, isFalcon ? 0.54 : 0.64);
        inner.position.set(side * (span * 0.5), 0, isFalcon ? -0.10 : -0.04);
        inner.rotation.y = isFalcon ? side * -0.22 : 0;
        inner.castShadow = true;
        wPiv.add(inner);
        const tip = new THREE.Mesh(g.box, matWingTip);
        tip.scale.set(0.82, 0.07, 0.46);
        tip.position.set(side * (span + 0.32), -0.02, isFalcon ? -0.30 : -0.14);
        tip.rotation.y = side * (isFalcon ? -0.36 : -0.18);
        tip.castShadow = true;
        wPiv.add(tip);
        bodyPivot.add(wPiv);
        wings.push({ pivot: wPiv, side });
      });

      // Tail feathers / Dragon Tail & Talons
      tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0.96, isDragon ? -1.05 : -0.72);
      if (isPhoenix || isDragon) {
        [-0.22, 0, 0.22].forEach((tx, idx) => {
          const pl = new THREE.Mesh(g.box, idx === 1 ? matWingTip : matBody);
          pl.scale.set(0.18, 0.06, 1.55 - Math.abs(tx) * 1.2);
          pl.position.set(tx, -0.04, -0.72);
          pl.rotation.y = tx * 0.45;
          tailPivot.add(pl);
        });
      } else {
        const tailFan = new THREE.Mesh(g.box, matBody);
        tailFan.scale.set(0.68, 0.08, 0.68);
        tailFan.position.set(0, -0.06, -0.30);
        tailFan.rotation.x = -0.18;
        tailPivot.add(tailFan);
      }
      bodyPivot.add(tailPivot);

      [-0.18, 0.18].forEach(lx => {
        const leg = new THREE.Mesh(g.cyl, makeMat('#f59e0b'));
        leg.scale.set(0.06, 0.46, 0.06);
        leg.position.set(lx, 0.52, 0.08);
        bodyPivot.add(leg);
      });
    } else if (['croc', 'komodo', 'alligator'].includes(speciesId)) {
      // --- ARMORED RIVER CROC / ALLIGATOR / KOMODO ---
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(0.58, 0.34, 1.25);
      torso.position.set(0, 0.48, 0);
      torso.castShadow = true;
      bodyPivot.add(torso);

      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(0.50, 0.24, 1.15);
      belly.position.set(0, 0.36, 0);
      bodyPivot.add(belly);

      // Dorsal armored scute ridges along back
      for (let i = 0; i < 6; i++) {
        const ridge = new THREE.Mesh(g.cone, matEar);
        ridge.scale.set(0.12, 0.18, 0.16);
        ridge.position.set(0, 0.76, 0.85 - i * 0.34);
        bodyPivot.add(ridge);
      }

      // Long Jaw Snout
      headPivot.position.set(0, 0.54, 1.12);
      const skull = new THREE.Mesh(g.box, matBody);
      skull.scale.set(0.68, 0.36, 0.65);
      skull.castShadow = true;
      headPivot.add(skull);
      const snout = new THREE.Mesh(g.box, matBody);
      snout.scale.set(0.48, 0.26, 0.92);
      snout.position.set(0, -0.04, 0.68);
      snout.castShadow = true;
      headPivot.add(snout);
      addEyes(headPivot, 0.24, 0.20, 0.16, 0.075, angry);
      bodyPivot.add(headPivot);

      // Long Armored Tail
      tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0.44, -1.12);
      const t1 = new THREE.Mesh(g.cone, matBody);
      t1.scale.set(0.42, 1.65, 0.34);
      t1.rotation.x = -Math.PI / 2;
      t1.position.set(0, -0.02, -0.82);
      t1.castShadow = true;
      tailPivot.add(t1);
      bodyPivot.add(tailPivot);

      // 4 Splayed Croc Legs
      const legCoords = [[-0.56, 0.34, 0.68, 0], [0.56, 0.34, 0.68, Math.PI], [-0.56, 0.34, -0.68, Math.PI], [0.56, 0.34, -0.68, 0]];
      legCoords.forEach(([lx, ly, lz, ph]) => {
        const lp = new THREE.Group();
        lp.position.set(lx, ly, lz);
        const lm = new THREE.Mesh(g.cyl, matBody);
        lm.scale.set(0.16, 0.46, 0.16);
        lm.position.y = -0.18;
        lm.castShadow = true;
        lp.add(lm);
        bodyPivot.add(lp);
        legs.push({ pivot: lp, phase: ph });
      });
    } else if (['dolphin', 'shark', 'orca', 'fish', 'bluewhale', 'hammerhead', 'narwhal', 'swordfish', 'seahorse',
        'tigershark', 'whaleshark', 'megalodon', 'beluga', 'electriceel', 'barracuda', 'sailfish', 'clownfish', 'pufferfish', 'anglerfish', 'manatee'].includes(speciesId)) {
      // --- STREAMLINED 3D MARINE SWIMMERS ---
      const isShark = ['shark', 'hammerhead', 'tigershark', 'megalodon'].includes(speciesId);
      const isOrca = ['orca', 'bluewhale', 'whaleshark', 'megalodon', 'beluga', 'manatee'].includes(speciesId);
      const isBlueWhale = ['bluewhale', 'whaleshark', 'megalodon'].includes(speciesId);
      const isPuffer = speciesId === 'pufferfish';
      const isFish = ['fish', 'swordfish', 'sailfish', 'seahorse', 'barracuda', 'clownfish', 'pufferfish', 'anglerfish', 'electriceel'].includes(speciesId);
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(
        isPuffer ? 0.72 : isBlueWhale ? 0.94 : isFish ? 0.34 : isOrca ? 0.68 : isShark ? 0.56 : 0.46,
        isPuffer ? 0.70 : isBlueWhale ? 0.80 : isFish ? 0.48 : isOrca ? 0.62 : isShark ? 0.52 : 0.44,
        isPuffer ? 0.82 : isBlueWhale ? 2.38 : speciesId === 'electriceel' ? 1.85 : isFish ? 0.92 : isOrca ? 1.85 : isShark ? 1.58 : 1.38
      );
      torso.position.set(0, 0.78, 0);
      torso.castShadow = true;
      bodyPivot.add(torso);

      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(isPuffer ? 0.58 : isBlueWhale ? 0.76 : isFish ? 0.26 : isOrca ? 0.56 : isShark ? 0.48 : 0.40, isOrca ? 0.42 : 0.32, isPuffer ? 0.68 : isBlueWhale ? 1.95 : isFish ? 0.74 : isOrca ? 1.52 : 1.25);
      belly.position.set(0, 0.60, 0.08);
      bodyPivot.add(belly);

      if (isPuffer) {
        for (let s = 0; s < 10; s++) {
          const a = (s / 10) * Math.PI * 2;
          const spk = new THREE.Mesh(g.cone, matEar);
          spk.scale.set(0.08, 0.34, 0.08);
          spk.position.set(Math.cos(a) * 0.76, 0.78 + Math.sin(a) * 0.48, Math.sin(a * 2) * 0.38);
          spk.rotation.z = -a + Math.PI / 2;
          bodyPivot.add(spk);
        }
      } else {
        const dorsal = new THREE.Mesh(g.cone, isShark ? matEar : matBody);
        dorsal.scale.set(0.11, speciesId === 'orca' || speciesId === 'sailfish' ? 1.25 : isShark ? 0.88 : isBlueWhale ? 0.52 : isFish ? 0.44 : 0.52, speciesId === 'sailfish' ? 1.05 : isOrca ? 0.52 : isShark ? 0.46 : 0.36);
        dorsal.rotation.x = -0.28;
        dorsal.position.set(0, speciesId === 'orca' || speciesId === 'sailfish' ? 1.58 : 1.28, -0.05);
        bodyPivot.add(dorsal);
      }

      // Pectoral Side Flippers
      [-1, 1].forEach(side => {
        const fin = new THREE.Mesh(g.box, matEar);
        fin.scale.set(isBlueWhale ? 1.25 : isOrca ? 0.92 : isShark ? 0.78 : 0.58, 0.09, isOrca ? 0.48 : 0.36);
        fin.position.set(side * (isBlueWhale ? 1.05 : isOrca ? 0.78 : isShark ? 0.64 : 0.48), 0.64, 0.22);
        fin.rotation.y = side * -0.35; fin.rotation.z = side * -0.25;
        bodyPivot.add(fin);
      });

      // Head / Snout / Hammerhead Bar / Narwhal-Swordfish-Sailfish Spear / Anglerfish Glowing Lure!
      headPivot.position.set(0, 0.78, isPuffer ? 0.62 : isBlueWhale ? 1.92 : isFish ? 0.64 : isOrca ? 1.48 : isShark ? 1.22 : 1.12);
      if (speciesId === 'dolphin') {
        const rostrum = new THREE.Mesh(g.cyl, matBody);
        rostrum.scale.set(0.14, 0.55, 0.14); rostrum.rotation.x = Math.PI / 2; rostrum.position.set(0, -0.06, 0.36);
        headPivot.add(rostrum);
      } else if (['narwhal', 'swordfish', 'sailfish'].includes(speciesId)) {
        const spear = new THREE.Mesh(g.cone, makeMat(speciesId === 'narwhal' ? '#fef3c7' : '#bae6fd', { roughness: 0.25 }));
        spear.scale.set(0.08, 1.65, 0.08); spear.rotation.x = Math.PI / 2; spear.position.set(0, 0.04, 0.95);
        headPivot.add(spear);
      } else if (speciesId === 'anglerfish') {
        const rod = new THREE.Mesh(g.cyl, matEar);
        rod.scale.set(0.04, 0.85, 0.04); rod.rotation.x = 0.7; rod.position.set(0, 0.42, 0.35); headPivot.add(rod);
        const lure = new THREE.Mesh(g.sphere, makeMat('#22d3ee', { emissive: '#06b6d4', emissiveIntensity: 1.2 }));
        lure.scale.setScalar(0.18); lure.position.set(0, 0.68, 0.66); headPivot.add(lure);
      } else if (speciesId === 'hammerhead') {
        const bar = new THREE.Mesh(g.box, matBody);
        bar.scale.set(1.55, 0.22, 0.34); bar.position.set(0, 0.04, 0.35);
        headPivot.add(bar);
      } else if (speciesId === 'orca') {
        [-0.44, 0.44].forEach(ex => {
          const patch = new THREE.Mesh(g.sphere, makeMat('#ffffff'));
          patch.scale.set(0.10, 0.14, 0.28); patch.position.set(ex, 0.14, -0.18);
          headPivot.add(patch);
        });
      } else if (isShark) {
        const snout = new THREE.Mesh(g.cone, matBody);
        snout.scale.set(0.38, 0.68, 0.34); snout.rotation.x = Math.PI / 2; snout.position.set(0, 0.02, 0.32);
        headPivot.add(snout);
        const teeth = new THREE.Mesh(g.box, makeMat('#ffffff'));
        teeth.scale.set(0.42, 0.10, 0.18); teeth.position.set(0, -0.16, 0.18);
        headPivot.add(teeth);
      }
      addEyes(headPivot, speciesId === 'hammerhead' ? 0.72 : isFish ? 0.22 : isOrca ? 0.42 : 0.32, 0.10, speciesId === 'hammerhead' ? 0.38 : 0.05, isFish ? 0.08 : 0.075, angry || isShark);
      bodyPivot.add(headPivot);

      // Sweeping Tail Fin / Flukes!
      tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0.78, isPuffer ? -0.72 : isBlueWhale ? -2.05 : isFish ? -0.72 : isOrca ? -1.58 : -1.28);
      const tStem = new THREE.Mesh(g.cone, matBody);
      tStem.scale.set(0.28, 0.84, 0.24); tStem.rotation.x = -Math.PI / 2; tStem.position.set(0, 0, -0.34);
      tailPivot.add(tStem);
      const fluke = new THREE.Mesh(g.box, matEar);
      if (['dolphin', 'orca', 'bluewhale', 'narwhal', 'beluga', 'manatee'].includes(speciesId)) {
        fluke.scale.set(isBlueWhale ? 1.75 : isOrca ? 1.25 : 0.95, 0.09, 0.48);
      } else {
        fluke.scale.set(0.10, 0.96, 0.42);
      }
      fluke.position.set(0, 0, -0.74);
      tailPivot.add(fluke);
      bodyPivot.add(tailPivot);
    } else if (speciesId === 'turtle') {
      // --- ARMORED 3D SEA TURTLE ---
      const shell = new THREE.Mesh(g.sphere, matBody);
      shell.scale.set(0.84, 0.46, 1.02); shell.position.set(0, 0.66, 0); shell.castShadow = true;
      bodyPivot.add(shell);
      const plastron = new THREE.Mesh(g.sphere, matBelly);
      plastron.scale.set(0.76, 0.22, 0.92); plastron.position.set(0, 0.46, 0);
      bodyPivot.add(plastron);

      headPivot.position.set(0, 0.56, 1.04);
      const hd = new THREE.Mesh(g.sphere, makeMat('#22c55e', { map: tc.fur }));
      hd.scale.set(0.28, 0.24, 0.34); hd.castShadow = true; headPivot.add(hd);
      addEyes(headPivot, 0.16, 0.08, 0.22, 0.065, angry);
      bodyPivot.add(headPivot);

      [[-0.78, 0.54, 0.48, 0, -1], [0.78, 0.54, 0.48, Math.PI, 1], [-0.64, 0.50, -0.62, Math.PI, -1], [0.64, 0.50, -0.62, 0, 1]]
        .forEach(([lx, ly, lz, ph, side]) => {
          const lp = new THREE.Group(); lp.position.set(lx, ly, lz);
          const fl = new THREE.Mesh(g.box, makeMat('#16a34a'));
          fl.scale.set(0.68, 0.10, 0.32); fl.position.set(side * 0.28, -0.06, 0);
          lp.add(fl); bodyPivot.add(lp); legs.push({ pivot: lp, phase: ph });
        });
    } else if (speciesId === 'octopus' || speciesId === 'squid') {
      // --- 8-TENTACLE DEEP-SEA OCTOPUS / GIANT KRAKEN SQUID ---
      const isSquid = speciesId === 'squid';
      const mantle = new THREE.Mesh(isSquid ? g.cone : g.sphere, matBody);
      mantle.scale.set(isSquid ? 0.55 : 0.68, isSquid ? 1.35 : 0.78, isSquid ? 0.55 : 0.72); mantle.position.set(0, isSquid ? 1.48 : 1.25, -0.05); mantle.castShadow = true;
      bodyPivot.add(mantle);
      headPivot.position.set(0, 0.88, 0.38);
      addEyes(headPivot, 0.26, 0.12, 0.26, 0.095, angry || isBoss);
      bodyPivot.add(headPivot);

      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const tp = new THREE.Group();
        tp.position.set(Math.cos(a) * 0.42, 0.68, Math.sin(a) * 0.42);
        const tent = new THREE.Mesh(g.cone, i % 2 ? matBody : matEar);
        tent.scale.set(0.16, isSquid ? 1.55 : 1.25, 0.16);
        tent.rotation.x = Math.PI - 0.52;
        tent.rotation.z = Math.cos(a) * -0.45;
        tent.position.set(Math.cos(a) * 0.32, -0.42, Math.sin(a) * 0.32);
        tp.add(tent);
        bodyPivot.add(tp);
        legs.push({ pivot: tp, phase: i * 0.8 });
      }
    } else if (speciesId === 'jellyfish') {
      const bell = new THREE.Mesh(
        new THREE.SphereGeometry(0.75, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58),
        makeMat(bodyCol, { emissive: bodyCol, emissiveIntensity: 0.65, roughness: 0.2 })
      );
      bell.position.y = 1.25; bodyPivot.add(bell);
      const glowMat = makeMat(bellyCol, { emissive: bellyCol, emissiveIntensity: 0.8 });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const tp = new THREE.Group(); tp.position.set(Math.cos(a) * 0.34, 1.1, Math.sin(a) * 0.34);
        const tMesh = new THREE.Mesh(g.cyl, glowMat);
        tMesh.scale.set(0.05, 1.15, 0.05); tMesh.position.y = -0.58; tp.add(tMesh);
        bodyPivot.add(tp); legs.push({ pivot: tp, phase: i * 1.1 });
      }
    } else if (speciesId === 'manta' || speciesId === 'mantaray') {
      // --- GIANT GLIDING MANTA RAY ---
      const body = new THREE.Mesh(g.sphere, matBody);
      body.scale.set(0.78, 0.20, 1.02); body.position.set(0, 0.85, 0); bodyPivot.add(body);
      [-1, 1].forEach(side => {
        const wp = new THREE.Group(); wp.position.set(side * 0.55, 0.85, 0.05);
        const wing = new THREE.Mesh(g.cone, matBody);
        wing.scale.set(0.88, 1.55, 0.14); wing.rotation.z = side * -Math.PI / 2; wing.position.set(side * 0.72, 0, 0);
        wp.add(wing); bodyPivot.add(wp); wings.push({ pivot: wp, side });
      });
      tailPivot = new THREE.Group(); tailPivot.position.set(0, 0.82, -0.95);
      const whip = new THREE.Mesh(g.cyl, matEar); whip.scale.set(0.04, 1.5, 0.04); whip.rotation.x = Math.PI / 2; whip.position.z = -0.75;
      tailPivot.add(whip); bodyPivot.add(tailPivot);
    } else if (['scorpion', 'kingcrab', 'lobster'].includes(speciesId)) {
      // --- GIANT SCORPION / ARMORED KING CRAB / REEF LOBSTER ---
      const isCrab = speciesId === 'kingcrab';
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(isCrab ? 0.95 : 0.68, 0.34, isCrab ? 0.72 : 0.95);
      torso.position.set(0, 0.48, 0);
      torso.castShadow = true;
      bodyPivot.add(torso);
      headPivot.position.set(0, 0.52, isCrab ? 0.65 : 0.85);
      addEyes(headPivot, 0.20, 0.16, 0.1, 0.075, true);
      [-1, 1].forEach(side => {
        const claw = new THREE.Mesh(g.sphere, matBody);
        claw.scale.set(0.32, 0.22, 0.62);
        claw.position.set(side * 0.64, 0, 0.45);
        claw.rotation.y = side * -0.35;
        claw.castShadow = true;
        headPivot.add(claw);
      });
      bodyPivot.add(headPivot);
      if (speciesId === 'scorpion') {
        tailPivot = new THREE.Group();
        tailPivot.position.set(0, 0.56, -0.78);
        for (let i = 0; i < 4; i++) {
          const seg = new THREE.Mesh(g.sphere, matBody);
          seg.scale.setScalar(0.24 - i * 0.025);
          seg.position.set(0, 0.32 * (i + 1), -0.25 + i * 0.22);
          tailPivot.add(seg);
        }
        const stinger = new THREE.Mesh(g.cone, makeMat('#facc15', { emissive: '#ca8a04', emissiveIntensity: 0.4 }));
        stinger.scale.set(0.14, 0.42, 0.14);
        stinger.rotation.x = Math.PI / 2 + 0.5;
        stinger.position.set(0, 1.38, 0.72);
        tailPivot.add(stinger);
        bodyPivot.add(tailPivot);
      }
      for (let s = -1; s <= 1; s += 2) {
        for (let k = -1; k <= 1; k++) {
          const lp = new THREE.Group();
          lp.position.set(s * 0.66, 0.36, k * 0.42);
          const lm = new THREE.Mesh(g.cyl, matEar);
          lm.scale.set(0.08, 0.54, 0.08);
          lm.rotation.z = s * 0.48;
          lm.position.y = -0.18;
          lp.add(lm);
          bodyPivot.add(lp);
          legs.push({ pivot: lp, phase: (k + s) * 1.2 });
        }
      }
    } else if (speciesId === 'viper') {
      for (let i = 0; i < 6; i++) {
        const seg = new THREE.Mesh(g.sphere, i % 2 ? matBody : matBelly);
        const r = 0.28 - i * 0.028;
        seg.scale.set(r, r * 0.85, r * 1.35);
        seg.position.set(Math.sin(i * 0.9) * 0.26, 0.24, 0.65 - i * 0.36);
        seg.castShadow = true;
        bodyPivot.add(seg);
      }
      headPivot.position.set(0, 0.42, 0.88);
      const h = new THREE.Mesh(g.cone, matBody);
      h.scale.set(0.32, 0.55, 0.24);
      h.rotation.x = Math.PI / 2;
      headPivot.add(h);
      addEyes(headPivot, 0.14, 0.1, 0.1, 0.06, true);
      bodyPivot.add(headPivot);
    } else if (['penguin', 'kingpenguin', 'rockhopper', 'adelie', 'gentoo'].includes(speciesId)) {
      // --- UPRIGHT TUXEDO PENGUINS (Capable of Turbo Belly-Slide!) ---
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(0.46, 0.68, 0.44);
      torso.position.set(0, 0.74, 0);
      torso.castShadow = true;
      bodyPivot.add(torso);
      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(0.36, 0.55, 0.28);
      belly.position.set(0, 0.70, 0.22);
      bodyPivot.add(belly);
      headPivot.position.set(0, 1.36, 0.04);
      const hd = new THREE.Mesh(g.sphere, matBody);
      hd.scale.setScalar(0.34); headPivot.add(hd);
      if (speciesId === 'rockhopper') {
        [-0.22, 0.22].forEach(cx => {
          const cr = new THREE.Mesh(g.cone, makeMat('#facc15'));
          cr.scale.set(0.08, 0.32, 0.08); cr.rotation.z = cx > 0 ? -0.6 : 0.6; cr.position.set(cx, 0.24, 0.08);
          headPivot.add(cr);
        });
      }
      const beak = new THREE.Mesh(g.cone, makeMat('#f97316'));
      beak.scale.set(0.11, 0.26, 0.11); beak.rotation.x = Math.PI / 2; beak.position.set(0, -0.02, 0.36);
      headPivot.add(beak);
      addEyes(headPivot, 0.15, 0.07, 0.26, 0.055, angry);
      bodyPivot.add(headPivot);
      [-1, 1].forEach(side => {
        const fl = new THREE.Mesh(g.box, matBody);
        fl.scale.set(0.12, 0.48, 0.22); fl.position.set(side * 0.48, 0.76, 0); fl.rotation.z = side * 0.25;
        bodyPivot.add(fl);
      });
    } else if (['trex', 'spinosaurus', 'velociraptor'].includes(speciesId)) {
      // --- APEX BIPEDAL 3D DINOSAURS (T-Rex, Sail Spinosaurus, Feathered Velociraptor!) ---
      const isRaptor = speciesId === 'velociraptor';
      const isSpino = speciesId === 'spinosaurus';
      const scD = isRaptor ? 0.66 : 1.0;
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(0.76 * scD, 0.82 * scD, 1.38 * scD); torso.position.set(0, 1.75 * scD, 0); torso.rotation.x = -0.22; torso.castShadow = true;
      bodyPivot.add(torso);
      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(0.62 * scD, 0.62 * scD, 1.15 * scD); belly.position.set(0, 1.56 * scD, 0.14 * scD);
      bodyPivot.add(belly);
      if (isSpino) {
        const sail = new THREE.Mesh(g.sphere, makeMat(earCol, { emissive: '#991b1b', emissiveIntensity: 0.25 }));
        sail.scale.set(0.14, 1.25, 1.35); sail.position.set(0, 2.55, -0.15); sail.castShadow = true;
        bodyPivot.add(sail);
      } else {
        for (let i = 0; i < 6; i++) {
          const sp = new THREE.Mesh(g.cone, matEar);
          sp.scale.set(0.10 * scD, 0.34 * scD, 0.16 * scD); sp.position.set(0, (2.48 - i * 0.14) * scD, (0.72 - i * 0.38) * scD);
          bodyPivot.add(sp);
        }
      }
      headPivot.position.set(0, 2.68 * scD, 1.12 * scD);
      const skull = new THREE.Mesh(g.box, matBody);
      skull.scale.set(0.78 * scD, 0.64 * scD, (isSpino ? 1.58 : 1.28) * scD); skull.position.set(0, 0.12 * scD, 0.36 * scD); skull.castShadow = true; headPivot.add(skull);
      const jaw = new THREE.Mesh(g.box, matBelly);
      jaw.scale.set(0.68 * scD, 0.24 * scD, 1.05 * scD); jaw.position.set(0, -0.24 * scD, 0.42 * scD); headPivot.add(jaw);
      const teeth = new THREE.Mesh(g.box, makeMat('#ffffff'));
      teeth.scale.set(0.62 * scD, 0.12 * scD, 0.85 * scD); teeth.position.set(0, -0.10 * scD, 0.48 * scD); headPivot.add(teeth);
      addEyes(headPivot, 0.38 * scD, 0.28 * scD, 0.32 * scD, 0.10 * scD, true);
      bodyPivot.add(headPivot);
      [-0.56 * scD, 0.56 * scD].forEach(ax => {
        const arm = new THREE.Mesh(g.cyl, matBody);
        arm.scale.set(0.10 * scD, (isRaptor ? 0.68 : 0.42) * scD, 0.10 * scD); arm.rotation.x = 0.8; arm.position.set(ax, 1.68 * scD, 0.92 * scD);
        bodyPivot.add(arm);
      });
      [-0.52 * scD, 0.52 * scD].forEach((lx, idx) => {
        const lp = new THREE.Group(); lp.position.set(lx, 1.32 * scD, -0.12 * scD);
        const leg = new THREE.Mesh(g.cyl, matBody); leg.scale.set(0.28 * scD, 1.32 * scD, 0.32 * scD); leg.position.y = -0.66 * scD; leg.castShadow = true; lp.add(leg);
        const foot = new THREE.Mesh(g.box, matPaw); foot.scale.set(0.46 * scD, 0.18 * scD, 0.66 * scD); foot.position.set(0, -1.26 * scD, 0.16 * scD); lp.add(foot);
        bodyPivot.add(lp); legs.push({ pivot: lp, phase: idx * Math.PI });
      });
      tailPivot = new THREE.Group(); tailPivot.position.set(0, 1.65 * scD, -1.18 * scD);
      const tMesh = new THREE.Mesh(g.cone, matBody);
      tMesh.scale.set(0.55 * scD, 2.35 * scD, 0.55 * scD); tMesh.rotation.x = -Math.PI / 2 + 0.12; tMesh.position.set(0, 0.08 * scD, -1.15 * scD); tMesh.castShadow = true;
      tailPivot.add(tMesh); bodyPivot.add(tailPivot);
    } else {
      // --- REALISTIC 3D ARTICULATED QUADRUPEDS & LAND CREATURES ---
      const isElephant = speciesId === 'elephant' || speciesId === 'mammoth';
      const isRhino = speciesId === 'rhino';
      const isHippo = speciesId === 'hippo';
      const isBuffalo = ['buffalo', 'bison', 'yak', 'muskox', 'triceratops', 'gazelle'].includes(speciesId);
      const isMoose = speciesId === 'moose' || speciesId === 'reindeer';
      const isCamel = speciesId === 'camel';
      const isWalrus = speciesId === 'walrus' || speciesId === 'sabertooth';
      const isSpiky = ['hedgehog', 'porcupine', 'echidna', 'stegosaurus', 'ankylosaurus'].includes(speciesId);
      const isArmadillo = speciesId === 'armadillo' || speciesId === 'pangolin';
      const isGiraffe = speciesId === 'giraffe';
      const isTallNeck = isGiraffe || ['ostrich', 'llama', 'cassowary'].includes(speciesId);
      const isGorilla = ['gorilla', 'chimpanzee', 'orangutan', 'mandrill', 'baboon', 'gibbon'].includes(speciesId);
      const isPanda = speciesId === 'panda';
      const isKangaroo = speciesId === 'kangaroo';
      const isBear = ['bear', 'grizzlybear', 'panda', 'sloth'].includes(speciesId);
      const isLion = ['lion', 'whitelion', 'liger'].includes(speciesId);
      const isStag = speciesId === 'stag' || isMoose;
      const isHamster = ['hamster', 'goldenhamster', 'robohamster', 'bunny', 'rabbit', 'dwarfrabbit', 'arctichare', 'jackrabbit',
        'hedgehog', 'echidna', 'meerkat', 'squirrel', 'redsquirrel', 'chipmunk', 'prairiedog', 'groundhog', 'mole',
        'guineapig', 'chinchilla', 'gerbil', 'gopher', 'wombat', 'capybara', 'quokka', 'jerboa', 'marmot', 'pika',
        'frog', 'koala', 'skunk', 'honeybadger', 'tasdevil'].includes(speciesId);
      const isOtter = ['otter', 'seaotter', 'ferret', 'beaver', 'platypus', 'seal', 'harpseal', 'leopardseal', 'elephantseal', 'weddellseal', 'furseal', 'sealion', 'walrus', 'chameleon', 'axolotl', 'mongoose'].includes(speciesId);
      const isGiant = isElephant || isRhino || isHippo || isBuffalo || speciesId === 'stegosaurus' || speciesId === 'ankylosaurus';
      const isLong = ['wolf', 'direwolf', 'manedwolf', 'dingo', 'wilddog', 'jaguar', 'fox', 'arcticfox', 'fennec', 'dog',
        'tiger', 'whitetiger', 'cheetah', 'snowleopard', 'zebra', 'ocelot', 'serval', 'cloudleopard', 'sabertooth',
        'panther', 'cougar', 'lynx', 'hyena', 'coyote', 'jackal', 'bobcat', 'caracal', 'wolverine', 'boar', 'camel', 'anteater'].includes(speciesId) || isLion || isStag || isGiraffe;

      const bodyW = isElephant ? 1.02 : (isRhino || isHippo || isBuffalo) ? 0.88 : isWalrus ? 0.78 : isGorilla ? 0.84 : isBear ? 0.76 : isLion ? 0.60 : isHamster ? 0.56 : isOtter ? 0.46 : 0.52;
      const bodyH = isElephant ? 0.96 : (isRhino || isHippo || isBuffalo) ? 0.78 : isWalrus ? 0.62 : isGorilla ? 0.82 : isBear ? 0.68 : isLion ? 0.56 : isHamster ? 0.52 : isOtter ? 0.38 : 0.48;
      const bodyL = isElephant ? 1.48 : (isRhino || isHippo || isBuffalo || isCamel) ? 1.38 : isBear ? 1.18 : isLion ? 1.10 : isStag || isGiraffe ? 1.08 : isHamster ? 0.72 : isOtter ? 1.12 : isLong ? 1.02 : 0.88;
      const legH  = isGiraffe ? 1.45 : isElephant ? 1.12 : speciesId === 'ostrich' ? 1.18 : isStag || isCamel ? 0.96 : isKangaroo || speciesId === 'llama' ? 0.84 : isRhino || isBuffalo ? 0.72 : isHippo ? 0.56 : isBear || isGorilla ? 0.68 : isLion ? 0.66 : isHamster ? 0.28 : isOtter ? 0.32 : 0.58;
      const torsoY = legH + bodyH * 0.65;

      // Sculpted Torso + Underbelly
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(bodyW, bodyH, bodyL);
      torso.position.set(0, torsoY, 0);
      torso.castShadow = true; torso.receiveShadow = true;
      bodyPivot.add(torso);

      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(bodyW * 0.82, bodyH * 0.74, bodyL * 0.82);
      belly.position.set(0, torsoY - bodyH * 0.22, bodyL * 0.08);
      bodyPivot.add(belly);

      // Camel Twin Humps / Spiky Quills / Armadillo Armor Shell!
      if (isCamel) {
        [-0.36, 0.32].forEach(hz => {
          const hump = new THREE.Mesh(g.sphere, matBody);
          hump.scale.set(0.46, 0.56, 0.42); hump.position.set(0, torsoY + bodyH * 0.82, hz); hump.castShadow = true;
          bodyPivot.add(hump);
        });
      } else if (isSpiky) {
        for (let k = 0; k < 10; k++) {
          const q = new THREE.Mesh(g.cone, matEar);
          const a = (k / 10) * Math.PI * 2;
          q.scale.set(0.08, speciesId === 'porcupine' ? 0.72 : 0.42, 0.08);
          q.position.set(Math.cos(a) * bodyW * 0.75, torsoY + bodyH * 0.78, Math.sin(a) * bodyL * 0.65 - 0.15);
          q.rotation.x = -0.55; q.rotation.z = Math.cos(a) * -0.5;
          bodyPivot.add(q);
        }
      } else if (isArmadillo) {
        for (let k = -2; k <= 2; k++) {
          const band = new THREE.Mesh(g.cyl, matEar);
          band.scale.set(bodyW * 1.06, 0.14, bodyH * 1.04); band.rotation.x = Math.PI / 2;
          band.position.set(0, torsoY + 0.08, k * 0.26);
          bodyPivot.add(band);
        }
      }

      // Stag / Moose / Giraffe / Ostrich / Llama Towering Neck!
      if (isStag || isTallNeck) {
        const neckH = isGiraffe ? 1.95 : speciesId === 'ostrich' ? 1.25 : speciesId === 'llama' ? 1.05 : 0.78;
        const neck = new THREE.Mesh(g.cyl, matBody);
        neck.scale.set(isGiraffe ? 0.24 : speciesId === 'ostrich' ? 0.13 : 0.22, neckH, isGiraffe ? 0.26 : speciesId === 'ostrich' ? 0.14 : 0.24);
        neck.position.set(0, torsoY + neckH * 0.55, bodyL * 0.66);
        neck.rotation.x = isGiraffe ? 0.16 : 0.26;
        neck.castShadow = true;
        bodyPivot.add(neck);
      }

      // Articulated Head + Muzzle + Ears
      headPivot.position.set(0, torsoY + (isGiraffe ? 2.15 : speciesId === 'ostrich' ? 1.38 : speciesId === 'llama' ? 1.18 : isStag ? 0.92 : bodyH * 0.38), bodyL * 0.80);
      if (isBuffalo) {
        [-1, 1].forEach(side => {
          const horn = new THREE.Mesh(g.cone, makeMat('#e7e5e4', { roughness: 0.4 }));
          horn.scale.set(0.11, 0.72, 0.11); horn.position.set(side * 0.46, 0.32, 0.06); horn.rotation.z = side * -0.82;
          headPivot.add(horn);
        });
      }
      if (isWalrus) {
        [-0.18, 0.18].forEach(tx => {
          const tusk = new THREE.Mesh(g.cone, makeMat('#fefce8', { roughness: 0.28 }));
          tusk.scale.set(0.06, 0.65, 0.06); tusk.rotation.x = Math.PI; tusk.position.set(tx, -0.34, 0.36);
          headPivot.add(tusk);
        });
      }
      const headR = isElephant ? 0.62 : (isRhino || isHippo) ? 0.54 : isBear || isGorilla ? 0.48 : isLion ? 0.44 : isHamster ? 0.42 : 0.38;
      const head = new THREE.Mesh(g.sphere, matBody);
      head.scale.set(headR * 1.05, headR * 0.96, headR * 1.08);
      head.castShadow = true;
      headPivot.add(head);

      // Elephant Sculpted 3D Trunk, Curved Ivory Tusks & Giant Flapping Ears!
      if (isElephant) {
        const tr1 = new THREE.Mesh(g.cyl, matBody);
        tr1.scale.set(0.18, 0.95, 0.18); tr1.position.set(0, -0.38, headR + 0.18); tr1.rotation.x = 0.24; headPivot.add(tr1);
        const tr2 = new THREE.Mesh(g.cyl, matBody);
        tr2.scale.set(0.13, 0.68, 0.13); tr2.position.set(0, -0.96, headR + 0.32); tr2.rotation.x = -0.35; headPivot.add(tr2);
        [-0.28, 0.28].forEach(tx => {
          const tusk = new THREE.Mesh(g.cone, makeMat('#fefce8', { roughness: 0.3 }));
          tusk.scale.set(0.08, 0.82, 0.08); tusk.rotation.x = Math.PI / 2 - 0.38; tusk.position.set(tx, -0.22, headR + 0.42);
          headPivot.add(tusk);
        });
        [-1, 1].forEach(side => {
          const ear = new THREE.Mesh(g.box, matEar);
          ear.scale.set(0.10, 0.92, 0.72); ear.position.set(side * (headR + 0.26), 0.04, -0.10); ear.rotation.y = side * -0.45;
          headPivot.add(ear);
        });
      }

      // Armored Rhino Twin Sculpted 3D Nose Horns!
      if (isRhino) {
        const h1 = new THREE.Mesh(g.cone, makeMat('#e7e5e4', { roughness: 0.45 }));
        h1.scale.set(0.14, 0.78, 0.14); h1.rotation.x = 0.38; h1.position.set(0, 0.18, headR + 0.42); headPivot.add(h1);
        const h2 = new THREE.Mesh(g.cone, makeMat('#d6d3d1', { roughness: 0.45 }));
        h2.scale.set(0.10, 0.42, 0.10); h2.rotation.x = 0.25; h2.position.set(0, 0.16, headR + 0.12); headPivot.add(h2);
      }

      // Giraffe Twin Ossicones!
      if (isGiraffe) {
        [-0.14, 0.14].forEach(gx => {
          const oss = new THREE.Mesh(g.cyl, matEar);
          oss.scale.set(0.04, 0.36, 0.04); oss.position.set(gx, 0.44, -0.02); headPivot.add(oss);
        });
      }

      // Lion Majestic 3D Fluffy Mane!
      if (isLion) {
        const maneMat = makeMat(earCol, { map: tc.fur, roughness: 0.9 });
        for (let m = 0; m < 10; m++) {
          const a = (m / 10) * Math.PI * 2;
          const tuft = new THREE.Mesh(g.sphere, maneMat);
          tuft.scale.set(0.28, 0.28, 0.26);
          tuft.position.set(Math.cos(a) * 0.42, Math.sin(a) * 0.40, -0.14);
          tuft.castShadow = true;
          headPivot.add(tuft);
        }
      }

      // Forest Stag Sculpted Branching 3D Antlers!
      if (isStag) {
        const antMat = makeMat('#d6c6a8', { roughness: 0.7 });
        [-1, 1].forEach(side => {
          const main = new THREE.Mesh(g.cyl, antMat);
          main.scale.set(0.045, 0.88, 0.045);
          main.position.set(side * 0.26, 0.62, -0.04);
          main.rotation.z = side * -0.42;
          main.castShadow = true;
          headPivot.add(main);
          const tine1 = new THREE.Mesh(g.cyl, antMat);
          tine1.scale.set(0.035, 0.44, 0.035);
          tine1.position.set(side * 0.42, 0.78, 0.14);
          tine1.rotation.x = 0.55; tine1.rotation.z = side * -0.2;
          headPivot.add(tine1);
          const tine2 = new THREE.Mesh(g.cyl, antMat);
          tine2.scale.set(0.032, 0.38, 0.032);
          tine2.position.set(side * 0.52, 0.98, -0.04);
          tine2.rotation.z = side * 0.22;
          headPivot.add(tine2);
        });
      }

      // Raccoon Bandit Mask / Panda Eye Patches / Red Panda Cheeks
      if (speciesId === 'raccoon') {
        const mask = new THREE.Mesh(g.box, matNose);
        mask.scale.set(headR * 1.7, headR * 0.52, headR * 0.6);
        mask.position.set(0, 0.04, headR * 0.65);
        headPivot.add(mask);
      } else if (isPanda) {
        [-0.22, 0.22].forEach(cx => {
          const patch = new THREE.Mesh(g.sphere, matNose);
          patch.scale.set(0.16, 0.13, 0.12); patch.position.set(cx, 0.06, headR * 0.72);
          headPivot.add(patch);
        });
      } else if (speciesId === 'redpanda') {
        [-0.22, 0.22].forEach(cx => {
          const ch = new THREE.Mesh(g.sphere, makeMat('#ffffff'));
          ch.scale.set(0.14, 0.11, 0.12);
          ch.position.set(cx, -0.05, headR * 0.72);
          headPivot.add(ch);
        });
      }

      // Snout / Muzzle
      if (!isElephant) {
        const snoutLen = isHippo ? 0.54 : ['wolf', 'fox', 'dog', 'zebra'].includes(speciesId) ? 0.36
          : isBear || isRhino ? 0.34 : isHamster ? 0.16 : 0.24;
        const muzzle = new THREE.Mesh(g.sphere, isHippo ? matBody : matBelly);
        muzzle.scale.set(headR * (isHippo ? 0.86 : 0.58), headR * (isHippo ? 0.66 : 0.44), snoutLen);
        muzzle.position.set(0, -headR * 0.16, headR * 0.85);
        headPivot.add(muzzle);

        const nose = new THREE.Mesh(g.sphere, ['hamster', 'bunny', 'rabbit'].includes(speciesId) ? makeMat('#fb7185') : matNose);
        nose.scale.set(0.09, 0.075, 0.08);
        nose.position.set(0, -headR * 0.08, headR * 0.85 + snoutLen * 0.88);
        headPivot.add(nose);
      }

      // Boar / Hippo Tusks
      if (speciesId === 'boar' || isHippo) {
        [-0.20, 0.20].forEach(tx => {
          const tusk = new THREE.Mesh(g.cone, makeMat('#fefce8'));
          tusk.scale.set(0.06, 0.28, 0.06);
          tusk.rotation.x = 0.45;
          tusk.position.set(tx, -0.14, headR * 1.18);
          headPivot.add(tusk);
        });
      }

      // Glossy Eyes
      addEyes(headPivot, headR * 0.52, headR * 0.16, headR * 0.78, headR * 0.17, angry);

      // Species-Accurate Ears
      if (!isElephant) {
        [-1, 1].forEach(side => {
          if (speciesId === 'dog') {
            const ear = new THREE.Mesh(g.sphere, matEar);
            ear.scale.set(0.13, 0.28, 0.16);
            ear.position.set(side * (headR * 0.92), -0.02, 0.02);
            ear.rotation.z = side * 0.22;
            headPivot.add(ear);
          } else if (['bunny', 'rabbit', 'dwarfrabbit', 'arctichare', 'jackrabbit', 'jerboa', 'fennec'].includes(speciesId) || isKangaroo) {
            const ear = new THREE.Mesh(g.sphere, matBody);
            ear.scale.set(0.11, 0.46, 0.11);
            ear.position.set(side * 0.18, headR * 1.18, -0.04);
            headPivot.add(ear);
          } else if (['cat', 'fox', 'arcticfox', 'wolf', 'direwolf', 'manedwolf', 'dingo', 'wilddog', 'jaguar', 'raccoon', 'tiger', 'whitetiger', 'cheetah', 'snowleopard', 'zebra', 'ocelot', 'serval', 'cloudleopard', 'panther', 'cougar', 'lynx', 'bobcat', 'caracal', 'hyena', 'coyote', 'jackal', 'sabertooth'].includes(speciesId)) {
            const ear = new THREE.Mesh(g.cone, matEar);
            ear.scale.set(0.16, 0.34, 0.14);
            ear.position.set(side * (headR * 0.62), headR * 0.88, -0.04);
            ear.rotation.z = side * -0.22;
            headPivot.add(ear);
          } else {
            const ear = new THREE.Mesh(g.sphere, matEar);
            ear.scale.set(0.16, 0.16, 0.11);
            ear.position.set(side * (headR * 0.72), headR * 0.78, -0.02);
            headPivot.add(ear);
          }
        });
      }
      bodyPivot.add(headPivot);

      // 4 Articulated Legs with Paws
      const lx = bodyW * 0.62;
      const lzF = bodyL * 0.52;
      const lzB = -bodyL * 0.54;
      const legR = isGiant ? 0.26 : isBear || isGorilla ? 0.20 : isHamster ? 0.11 : 0.13;
      const legSpecs = [
        [-lx, legH, lzF, 0],
        [ lx, legH, lzF, Math.PI],
        [-lx, legH, lzB, Math.PI],
        [ lx, legH, lzB, 0]
      ];
      legSpecs.forEach(([x, y, z, ph]) => {
        const lp = new THREE.Group();
        lp.position.set(x, y, z);
        const limb = new THREE.Mesh(g.cyl, matBody);
        limb.scale.set(legR, legH, legR);
        limb.position.y = -legH * 0.5;
        limb.castShadow = true;
        lp.add(limb);
        const paw = new THREE.Mesh(g.sphere, matPaw);
        paw.scale.set(legR * 1.15, legR * 0.75, legR * 1.38);
        paw.position.set(0, -legH + legR * 0.4, legR * 0.3);
        lp.add(paw);
        bodyPivot.add(lp);
        legs.push({ pivot: lp, phase: ph });
      });

      // Species-Specific Articulated Tail
      tailPivot = new THREE.Group();
      tailPivot.position.set(0, torsoY + 0.04, -bodyL * 0.88);
      if (isBear || isHamster) {
        const nub = new THREE.Mesh(g.sphere, matBelly);
        nub.scale.setScalar(0.18);
        nub.position.set(0, 0, -0.14);
        tailPivot.add(nub);
      } else if (['fox', 'wolf', 'raccoon', 'redpanda', 'dog'].includes(speciesId)) {
        const bush = new THREE.Mesh(g.sphere, matBody);
        bush.scale.set(0.20, 0.22, 0.58);
        bush.position.set(0, 0.18, -0.44);
        bush.rotation.x = 0.45;
        bush.castShadow = true;
        tailPivot.add(bush);
        if (speciesId === 'fox') {
          const tip = new THREE.Mesh(g.sphere, makeMat('#ffffff'));
          tip.scale.set(0.18, 0.18, 0.24);
          tip.position.set(0, 0.36, -0.82);
          tailPivot.add(tip);
        }
      } else {
        // Sleek feline / otter tail
        const t = new THREE.Mesh(g.cyl, matEar);
        t.scale.set(0.10, 0.92, 0.10);
        t.rotation.x = Math.PI / 2 - 0.35;
        t.position.set(0, 0.16, -0.44);
        t.castShadow = true;
        tailPivot.add(t);
      }
      bodyPivot.add(tailPivot);
    }

    // Alpha Boss Golden Crown + Glowing Ground Ring!
    if (isBoss) {
      const crown = new THREE.Mesh(
        g.cyl,
        makeMat('#facc15', { roughness: 0.2, metalness: 0.8, emissive: '#ca8a04', emissiveIntensity: 0.4 })
      );
      crown.scale.set(0.26, 0.22, 0.26);
      crown.position.set(0, 0.54, 0);
      headPivot.add(crown);

      const aura = new THREE.Mesh(
        new THREE.RingGeometry(1.35, 1.65, 24),
        new THREE.MeshBasicMaterial({ color: '#ef4444', side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
      );
      aura.rotation.x = -Math.PI / 2;
      aura.position.y = 0.08;
      root.add(aura);
    }

    root.scale.setScalar(scale);

    return {
      root, bodyPivot, headPivot, tailPivot, legs, wings,
      speciesId, isBird, isEagle: isBird,
      runCycle: 0
    };
  }

  // =========================================================================
  // CREATE ARTICULATED 3D HUMAN (Peaceful Citizens & Armed City Guards!)
  // =========================================================================
  function createHumanRig(roleOrGuard = false, shirtCol = '#3b82f6') {
    const role = roleOrGuard === true ? 'guard' : roleOrGuard === 'hunter' ? 'hunter' : roleOrGuard === 'guard' ? 'guard' : 'citizen';
    const isGuard = role === 'guard';
    const isHunter = role === 'hunter';
    const g = getGeos();
    const root = new THREE.Group();
    const bodyPivot = new THREE.Group();
    root.add(bodyPivot);

    const matSkin = makeMat('#f1c29b', { roughness: 0.75 });
    const matShirt = makeMat(isHunter ? '#4d5d32' : isGuard ? '#1e3a8a' : shirtCol, { roughness: 0.82 });
    const matPants = makeMat(isHunter ? '#3f3524' : isGuard ? '#0f172a' : '#334155', { roughness: 0.88 });
    const matShoe = makeMat('#18181b', { roughness: 0.7 });
    const matHair = makeMat(isGuard ? '#1e293b' : '#451a03', { roughness: 0.85 });

    // Articulated Legs
    const legs = [];
    [-0.17, 0.17].forEach((lx, idx) => {
      const lp = new THREE.Group();
      lp.position.set(lx, 0.92, 0);
      const leg = new THREE.Mesh(g.box, matPants);
      leg.scale.set(0.22, 0.88, 0.24);
      leg.position.y = -0.44;
      leg.castShadow = true;
      lp.add(leg);
      const shoe = new THREE.Mesh(g.box, matShoe);
      shoe.scale.set(0.24, 0.14, 0.34);
      shoe.position.set(0, -0.86, 0.06);
      lp.add(shoe);
      bodyPivot.add(lp);
      legs.push({ pivot: lp, phase: idx * Math.PI });
    });

    // Torso / Jacket / Hunter Vest
    const torso = new THREE.Mesh(g.box, matShirt);
    torso.scale.set(0.62, 0.84, 0.34);
    torso.position.set(0, 1.34, 0);
    torso.castShadow = true;
    bodyPivot.add(torso);

    if (isGuard) {
      const badge = new THREE.Mesh(g.sphere, makeMat('#facc15', { roughness: 0.25, metalness: 0.8 }));
      badge.scale.setScalar(0.08);
      badge.position.set(0.16, 1.52, 0.18);
      bodyPivot.add(badge);
    } else if (isHunter) {
      // Tactical Hunter Vest & Glowing Dart Bandolier!
      const strap = new THREE.Mesh(g.box, makeMat('#78350f', { roughness: 0.7 }));
      strap.scale.set(0.66, 0.12, 0.38); strap.rotation.z = 0.55; strap.position.set(0, 1.38, 0);
      bodyPivot.add(strap);
      const dartPack = new THREE.Mesh(g.box, makeMat('#22d3ee', { emissive: '#06b6d4', emissiveIntensity: 0.75 }));
      dartPack.scale.set(0.18, 0.26, 0.10); dartPack.position.set(-0.18, 1.46, 0.20);
      bodyPivot.add(dartPack);
    }

    // Swinging Arms (Guard holds Baton, Hunter holds Glowing 3D Tranquilizer Rifle!)
    const arms = [];
    [-1, 1].forEach((side, idx) => {
      const ap = new THREE.Group();
      ap.position.set(side * 0.42, 1.66, 0);
      const arm = new THREE.Mesh(g.box, matShirt);
      arm.scale.set(0.18, 0.68, 0.20);
      arm.position.y = -0.30;
      arm.castShadow = true;
      ap.add(arm);
      const hand = new THREE.Mesh(g.sphere, matSkin);
      hand.scale.setScalar(0.10);
      hand.position.y = -0.68;
      ap.add(hand);

      if (isGuard && side === 1) {
        const baton = new THREE.Mesh(g.cyl, makeMat('#18181b', { roughness: 0.4, metalness: 0.5 }));
        baton.scale.set(0.045, 0.85, 0.045);
        baton.rotation.x = Math.PI / 2 - 0.3;
        baton.position.set(0, -0.68, 0.36);
        baton.castShadow = true;
        ap.add(baton);
      } else if (isHunter && side === 1) {
        // 3D Tranquilizer Rifle with Glowing Cyan/Violet Dart Chamber & Scope!
        const stock = new THREE.Mesh(g.box, makeMat('#78350f', { roughness: 0.75 }));
        stock.scale.set(0.10, 0.16, 0.58); stock.position.set(0, -0.60, 0.16);
        ap.add(stock);
        const barrel = new THREE.Mesh(g.cyl, makeMat('#1e293b', { roughness: 0.35, metalness: 0.75 }));
        barrel.scale.set(0.05, 1.05, 0.05); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, -0.56, 0.72);
        ap.add(barrel);
        const glowTip = new THREE.Mesh(g.cyl, makeMat('#c084fc', { emissive: '#a855f7', emissiveIntensity: 0.95 }));
        glowTip.scale.set(0.068, 0.24, 0.068); glowTip.rotation.x = Math.PI / 2; glowTip.position.set(0, -0.56, 1.24);
        ap.add(glowTip);
      }
      bodyPivot.add(ap);
      arms.push({ pivot: ap, phase: (1 - idx) * Math.PI });
    });

    // Head + Helmet / Ranger Safari Hat / Hair
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 2.02, 0);
    const head = new THREE.Mesh(g.sphere, matSkin);
    head.scale.set(0.28, 0.31, 0.28);
    head.castShadow = true;
    headPivot.add(head);
    addEyes(headPivot, 0.10, 0.04, 0.24, 0.038, isGuard || isHunter);

    if (isHunter) {
      // Wide-Brim Safari Ranger Hat with Orange Tracking Band!
      const brim = new THREE.Mesh(g.cyl, makeMat('#78522d', { roughness: 0.8 }));
      brim.scale.set(0.56, 0.06, 0.56); brim.position.set(0, 0.22, 0); headPivot.add(brim);
      const crown = new THREE.Mesh(g.cyl, makeMat('#5c3d1e', { roughness: 0.8 }));
      crown.scale.set(0.30, 0.22, 0.30); crown.position.set(0, 0.34, 0); headPivot.add(crown);
      const band = new THREE.Mesh(g.cyl, makeMat('#f97316', { emissive: '#ea580c', emissiveIntensity: 0.45 }));
      band.scale.set(0.315, 0.06, 0.315); band.position.set(0, 0.26, 0); headPivot.add(band);
    } else if (isGuard) {
      const helm = new THREE.Mesh(g.sphere, makeMat('#1e3a8a', { roughness: 0.4 }));
      helm.scale.set(0.32, 0.22, 0.33);
      helm.position.set(0, 0.16, 0);
      headPivot.add(helm);
      const visor = new THREE.Mesh(g.box, makeMat('#0f172a'));
      visor.scale.set(0.38, 0.05, 0.20);
      visor.position.set(0, 0.10, 0.24);
      headPivot.add(visor);
    } else {
      const hair = new THREE.Mesh(g.sphere, matHair);
      hair.scale.set(0.30, 0.22, 0.30);
      hair.position.set(0, 0.16, -0.02);
      headPivot.add(hair);
    }
    bodyPivot.add(headPivot);

    return { root, bodyPivot, headPivot, legs, arms, isHuman: true, isGuard, isHunter, role, runCycle: 0 };
  }

  // =========================================================================
  // 3D SPINNING JUICY MEAT PICKUP (Heals Health Bar!)
  // =========================================================================
  function createMeatMesh() {
    const g = getGeos();
    const grp = new THREE.Group();
    const meat = new THREE.Mesh(g.sphere, makeMat('#b91c1c', { roughness: 0.45 }));
    meat.scale.set(0.42, 0.34, 0.56);
    meat.position.y = 0.65;
    meat.castShadow = true;
    grp.add(meat);

    const fatRing = new THREE.Mesh(g.cyl, makeMat('#fecaca', { roughness: 0.55 }));
    fatRing.scale.set(0.34, 0.08, 0.34);
    fatRing.rotation.x = Math.PI / 2;
    fatRing.position.set(0, 0.65, 0.48);
    grp.add(fatRing);

    const bone = new THREE.Mesh(g.cyl, makeMat('#f8fafc', { roughness: 0.6 }));
    bone.scale.set(0.10, 1.35, 0.10);
    bone.rotation.x = Math.PI / 2;
    bone.position.y = 0.65;
    grp.add(bone);

    // Glowing emerald heal beacon ring on the ground
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.65, 0.88, 20),
      new THREE.MeshBasicMaterial({ color: '#4ade80', side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.08;
    grp.add(ring);

    return grp;
  }

  // =========================================================================
  // FLOATING 3D HEALTH BAR SPRITE (Above Wild NPCs, Bosses & Guards)
  // =========================================================================
  function createHealthBarSprite(labelText, isBoss = false) {
    const cv = document.createElement('canvas');
    cv.width = 256; cv.height = 64;
    const ctx = cv.getContext('2d');
    const tex = new THREE.CanvasTexture(cv);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(isBoss ? 4.4 : 2.8, isBoss ? 1.1 : 0.7, 1);

    function update(hp, maxHp, color = '#ef4444') {
      ctx.clearRect(0, 0, 256, 64);
      ctx.fillStyle = 'rgba(10,14,24,0.82)';
      ctx.fillRect(10, 6, 236, 52);
      ctx.strokeStyle = isBoss ? '#facc15' : 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 6, 236, 52);

      ctx.fillStyle = isBoss ? '#facc15' : '#f8fafc';
      ctx.font = 'bold 19px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(labelText, 128, 28);

      const pct = Math.max(0, Math.min(1, hp / Math.max(1, maxHp)));
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(22, 36, 212, 14);
      ctx.fillStyle = color;
      ctx.fillRect(22, 36, 212 * pct, 14);
      tex.needsUpdate = true;
    }
    update(1, 1);
    return { sprite, update };
  }

  // =========================================================================
  // REAL-TIME 3D PROCEDURAL ANIMATION
  // =========================================================================
  function animateRig(rig, dt, moveSpeed, zHeight, attackTimer, t, flyPitch = 0, flyBank = 0, climbing = false, poseMode = 'normal') {
    const moving = moveSpeed > 0.4;
    if (moving) rig.runCycle += dt * (4.5 + moveSpeed * 0.45);
    const amp = Math.min(0.85, moveSpeed * 0.065);

    if (poseMode === 'roll') {
      // --- CURL UP INTO A SPINNING 3D BALL & ROLL! ---
      rig.bodyPivot.scale.lerp(new THREE.Vector3(0.86, 0.86, 0.72), Math.min(1, dt * 14));
      rig.bodyPivot.position.y = 0.56;
      rig.bodyPivot.rotation.x += dt * (moving ? 15.5 : 8.5);
      rig.bodyPivot.rotation.z *= 0.85;
      if (rig.legs) rig.legs.forEach(l => { l.pivot.rotation.x = 1.1; });
      if (rig.headPivot) rig.headPivot.rotation.x = 0.55;
      return;
    }

    if (poseMode === 'slide') {
      // --- PENGUIN / SEAL / OTTER TURBO BELLY SLIDE! ---
      const isPenguin = ['penguin', 'kingpenguin', 'rockhopper', 'adelie', 'gentoo'].includes(rig.speciesId);
      rig.bodyPivot.scale.lerp(new THREE.Vector3(1.04, 0.86, 1.12), Math.min(1, dt * 12));
      const targetPitch = isPenguin ? 1.32 : 0.14;
      rig.bodyPivot.rotation.x += (targetPitch - rig.bodyPivot.rotation.x) * Math.min(1, dt * 12);
      rig.bodyPivot.position.y = isPenguin ? 0.36 + Math.sin(t * 16) * 0.04 : -0.18 + Math.sin(t * 16) * 0.03;
      rig.bodyPivot.rotation.z = Math.sin(t * 12) * 0.08;
      if (rig.legs) rig.legs.forEach(l => { l.pivot.rotation.x = 1.15; });
      if (rig.headPivot) rig.headPivot.rotation.x = isPenguin ? -0.95 : -0.22;
      if (rig.tailPivot) rig.tailPivot.rotation.y = Math.sin(t * 14) * 0.35;
      return;
    }

    // Smoothly restore normal scale & pitch when not sliding or rolling!
    rig.bodyPivot.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, dt * 12));

    if (rig.legs) {
      for (let i = 0; i < rig.legs.length; i++) {
        const l = rig.legs[i];
        l.pivot.rotation.x = moving ? Math.sin(rig.runCycle + l.phase) * amp : 0;
      }
    }
    if (rig.arms) {
      for (let i = 0; i < rig.arms.length; i++) {
        const a = rig.arms[i];
        if (attackTimer > 0 && i === 1) {
          a.pivot.rotation.x = -1.6 + Math.sin(attackTimer * 25) * 0.9;
        } else {
          a.pivot.rotation.x = moving ? Math.sin(rig.runCycle + a.phase) * amp * 0.85 : 0;
        }
      }
    }
    if (rig.wings && rig.wings.length) {
      const airborne = zHeight > 0.35;
      const flapFreq = climbing ? 15.5 : airborne ? (moving ? 9.5 : 11.5) : moving ? 8.5 : 4.2;
      const flapAmp = climbing ? 0.78 : airborne ? (moving ? 0.34 : 0.56) : moving ? 0.42 : 0.14;
      const fl = Math.sin(t * flapFreq) * flapAmp;
      rig.wings.forEach(w => { w.pivot.rotation.z = w.side * fl; });
      rig.bodyPivot.position.y = airborne ? Math.sin(t * 4.5) * 0.16 : 0.12 + Math.sin(t * 4) * 0.06;
      // Smooth 3D Flight Pitch & Turn Bank!
      rig.bodyPivot.rotation.x += (flyPitch - rig.bodyPivot.rotation.x) * Math.min(1, dt * 10);
      rig.bodyPivot.rotation.z += (flyBank - rig.bodyPivot.rotation.z) * Math.min(1, dt * 10);
    } else {
      // Natural running gallop bounce + smooth pitch reset
      rig.bodyPivot.position.y = moving && zHeight < 0.1 ? Math.abs(Math.sin(rig.runCycle)) * 0.16 : 0;
      rig.bodyPivot.rotation.x += (0 - rig.bodyPivot.rotation.x) * Math.min(1, dt * 12);
      rig.bodyPivot.rotation.z += (0 - rig.bodyPivot.rotation.z) * Math.min(1, dt * 12);
    }

    if (rig.tailPivot) {
      rig.tailPivot.rotation.y = Math.sin(t * 6.5 + rig.runCycle * 0.5) * 0.32;
    }
    if (rig.headPivot) {
      rig.headPivot.rotation.x = attackTimer > 0 ? 0.32 : Math.sin(t * 2.5) * 0.04;
    }
  }

  return { createAnimalRig, createHumanRig, createMeatMesh, createHealthBarSprite, animateRig };
})();
