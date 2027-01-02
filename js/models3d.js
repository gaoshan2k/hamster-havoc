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

    const furMap = ['jaguar', 'cheetah', 'snowleopard', 'giraffe', 'hyena', 'ocelot', 'margay', 'serval', 'cloudleopard', 'leopardseal', 'whaleshark', 'wilddog', 'fawn'].includes(speciesId) ? tc.spots
      : ['boss_jungle', 'raccoon', 'redpanda', 'tiger', 'whitetiger', 'liger', 'thylacine', 'zebra', 'okapi', 'lemur', 'armadillo', 'pangolin', 'chipmunk', 'clownfish', 'tigershark', 'skunk', 'honeybadger'].includes(speciesId) ? tc.stripes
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

    const isFlyingSquirrel = speciesId === 'flyingsquirrel' || speciesId === 'sugarglider';
    const isBird = ['eagle', 'owl', 'toucan', 'falcon', 'phoenix', 'hawk', 'parrot', 'dragon',
      'raven', 'flamingo', 'peacock', 'pelican', 'albatross', 'condor', 'bat', 'griffin', 'hummingbird', 'swan',
      'puffin', 'baldeagle', 'harpyeagle', 'osprey', 'bluejay', 'cardinal', 'cockatoo',
      'kingfisher', 'stork', 'heron', 'crane', 'hornbill', 'pterodactyl', 'quetzalcoatlus', 'frostdragon', 'thunderroc', 'robin'].includes(speciesId);
    if (isFlyingSquirrel) {
      // --- LIFELIKE 3D FLYING SQUIRREL & SUGAR GLIDER (Furry Rodent Body, 4 Paws, Stretched Gliding Patagia & Big Flat Fluffy Squirrel Tail — NOT a Bird!) ---
      const isSugar = speciesId === 'sugarglider';
      const matPatagium = makeMat(bodyCol, { map: tc.fur, roughness: 0.78 });
      const matTrim = makeMat(bellyCol, { roughness: 0.85 });
      const matPinkNose = makeMat('#f472b6', { roughness: 0.45 });
      const matWhisker = makeMat('#18181b', { roughness: 0.5 });

      // Plump horizontal squirrel torso & soft pale underside
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(0.46, 0.34, 0.82);
      torso.position.set(0, 0.56, 0);
      torso.castShadow = true;
      bodyPivot.add(torso);

      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(0.38, 0.24, 0.68);
      belly.position.set(0, 0.44, 0.04);
      bodyPivot.add(belly);

      // Characteristic dark dorsal stripe on Sugar Glider / subtle ridge on Flying Squirrel
      const stripe = new THREE.Mesh(g.box, matEar);
      stripe.scale.set(isSugar ? 0.14 : 0.10, 0.05, 1.12);
      stripe.position.set(0, 0.88, -0.02);
      bodyPivot.add(stripe);

      // Cute rounded furry squirrel head (chubby cheeks, rounded ears, pink button nose, whiskers, huge dark nocturnal eyes!)
      headPivot.position.set(0, 0.72, 0.74);
      const head = new THREE.Mesh(g.sphere, matBody);
      head.scale.set(0.36, 0.32, 0.38);
      head.castShadow = true;
      headPivot.add(head);

      // Cute soft cheeks & short furry rodent muzzle (ZERO bird beak!)
      [-0.20, 0.20].forEach(cx => {
        const cheek = new THREE.Mesh(g.sphere, matBelly);
        cheek.scale.set(0.18, 0.15, 0.16);
        cheek.position.set(cx, -0.06, 0.18);
        headPivot.add(cheek);
      });
      const muzzle = new THREE.Mesh(g.sphere, matBelly);
      muzzle.scale.set(0.15, 0.12, 0.16);
      muzzle.position.set(0, -0.05, 0.32);
      headPivot.add(muzzle);
      const nose = new THREE.Mesh(g.sphere, matPinkNose);
      nose.scale.set(0.065, 0.05, 0.055);
      nose.position.set(0, -0.02, 0.44);
      headPivot.add(nose);

      // Whiskers on left & right cheeks
      [-1, 1].forEach(side => {
        [-0.03, 0.02].forEach(wy => {
          const wh = new THREE.Mesh(g.cyl, matWhisker);
          wh.scale.set(0.012, 0.30, 0.012);
          wh.rotation.z = side * (Math.PI / 2 - wy * 3);
          wh.position.set(side * 0.26, -0.04 + wy, 0.32);
          headPivot.add(wh);
        });
      });

      // Rounded furry squirrel ears (outer fur + pale inner ear)
      [-0.22, 0.22].forEach(ex => {
        const ear = new THREE.Mesh(g.sphere, matBody);
        ear.scale.set(0.13, 0.18, 0.07);
        ear.position.set(ex, 0.29, -0.04);
        ear.rotation.z = ex > 0 ? -0.24 : 0.24;
        headPivot.add(ear);
        const innerEar = new THREE.Mesh(g.sphere, matPinkNose);
        innerEar.scale.set(0.075, 0.11, 0.04);
        innerEar.position.set(ex, 0.28, 0.01);
        innerEar.rotation.z = ex > 0 ? -0.24 : 0.24;
        headPivot.add(innerEar);
      });

      addEyes(headPivot, 0.18, 0.06, 0.26, 0.088, angry);
      bodyPivot.add(headPivot);

      // 4 Articulated Furry Squirrel Legs & Paws (scamper on ground, spread out to hold the gliding membrane in the air!)
      const legCoords = [
        [-0.32, 0.42,  0.46, 0],
        [ 0.32, 0.42,  0.46, Math.PI],
        [-0.34, 0.44, -0.46, Math.PI],
        [ 0.34, 0.44, -0.46, 0]
      ];
      legCoords.forEach(([lx, ly, lz, ph]) => {
        const lPiv = new THREE.Group();
        lPiv.position.set(lx, ly, lz);
        const limb = new THREE.Mesh(g.cyl, matBody);
        limb.scale.set(0.11, 0.34, 0.11);
        limb.position.y = -0.17;
        limb.castShadow = true;
        lPiv.add(limb);
        const paw = new THREE.Mesh(g.sphere, matBelly);
        paw.scale.set(0.12, 0.07, 0.15);
        paw.position.set(0, -0.35, 0.05);
        lPiv.add(paw);
        bodyPivot.add(lPiv);
        legs.push({ pivot: lPiv, phase: ph });
      });

      // Stretched Furry Gliding Patagia (Wing-Flaps spanning between front & hind legs — NOT feathered bird wings!)
      [-1, 1].forEach(side => {
        const pPiv = new THREE.Group();
        pPiv.position.set(side * 0.36, 0.56, 0.0);
        // Main furry membrane stretching from wrist to ankle along the flank
        const flap = new THREE.Mesh(g.box, matPatagium);
        flap.scale.set(0.86, 0.045, 1.08);
        flap.position.set(side * 0.42, 0, -0.02);
        flap.castShadow = true;
        pPiv.add(flap);
        // Soft pale outer fur border along the gliding membrane edge
        const edge = new THREE.Mesh(g.box, matTrim);
        edge.scale.set(0.10, 0.05, 1.02);
        edge.position.set(side * 0.85, -0.005, -0.02);
        pPiv.add(edge);
        bodyPivot.add(pPiv);
        wings.push({ pivot: pPiv, side, isGliderMembrane: true });
      });

      // Iconic Big Flat Fluffy Feathered-Fur Flying Squirrel Tail (curving gracefully behind as an aerodynamic rudder!)
      tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0.60, -0.74);
      const tBase = new THREE.Mesh(g.sphere, matBody);
      tBase.scale.set(0.32, 0.13, 0.55);
      tBase.position.set(0, 0.08, -0.38);
      tBase.rotation.x = 0.22;
      tBase.castShadow = true;
      tailPivot.add(tBase);
      const tMid = new THREE.Mesh(g.sphere, matBody);
      tMid.scale.set(0.38, 0.12, 0.62);
      tMid.position.set(0, 0.24, -0.86);
      tMid.rotation.x = 0.34;
      tMid.castShadow = true;
      tailPivot.add(tMid);
      const tTip = new THREE.Mesh(g.sphere, matBelly);
      tTip.scale.set(0.28, 0.10, 0.36);
      tTip.position.set(0, 0.38, -1.24);
      tTip.rotation.x = 0.26;
      tailPivot.add(tTip);
      bodyPivot.add(tailPivot);
    } else if (isBird) {
      // --- ARTICULATED 3D FLYING BIRDS, GRIFFIN, BAT, PTERODACTYL, QUETZALCOATLUS & DRAGONS ---
      const isPhoenix = speciesId === 'phoenix';
      const isPtero = speciesId === 'pterodactyl' || speciesId === 'quetzalcoatlus';
      const isDragon = speciesId === 'dragon' || speciesId === 'frostdragon' || isPtero;
      const isGriffin = speciesId === 'griffin' || speciesId === 'thunderroc';
      const isBat = speciesId === 'bat';
      const isPeacock = speciesId === 'peacock';
      const isLongNeckBird = ['flamingo', 'swan', 'stork', 'heron', 'crane', 'quetzalcoatlus'].includes(speciesId);
      const isOwl = speciesId === 'owl';
      const isToucan = ['toucan', 'parrot', 'pelican', 'hornbill', 'puffin', 'cockatoo'].includes(speciesId);
      const isFalcon = ['falcon', 'hawk', 'raven', 'albatross', 'condor', 'hummingbird', 'baldeagle', 'harpyeagle', 'osprey', 'bluejay', 'cardinal', 'kingfisher', 'robin'].includes(speciesId);
      const matWingTip = isPhoenix
        ? makeMat('#facc15', { emissive: '#f97316', emissiveIntensity: 0.75, roughness: 0.35 })
        : isPtero
        ? makeMat(earCol, { roughness: 0.55 })
        : isDragon
        ? makeMat('#facc15', { emissive: '#10b981', emissiveIntensity: 0.55, roughness: 0.35 })
        : isGriffin
        ? makeMat('#fef08a', { emissive: '#d97706', emissiveIntensity: 0.35, roughness: 0.35 })
        : matEar;

      const torso = new THREE.Mesh(g.sphere, isPhoenix ? makeMat(bodyCol, { map: tc.fur, emissive: '#991b1b', emissiveIntensity: 0.25 }) : matBody);
      torso.scale.set(isDragon || isGriffin ? 0.56 : isOwl ? 0.56 : 0.44, isDragon || isGriffin ? 0.46 : isOwl ? 0.50 : 0.40, isDragon || isGriffin ? 1.12 : isFalcon ? 0.90 : 0.80);
      torso.position.set(0, 1.05, 0);
      torso.castShadow = true;
      bodyPivot.add(torso);

      const chest = new THREE.Mesh(g.sphere, matBelly);
      chest.scale.set(isOwl ? 0.48 : 0.38, 0.36, isDragon || isGriffin ? 0.80 : 0.52);
      chest.position.set(0, 0.96, 0.26);
      bodyPivot.add(chest);

      if (isLongNeckBird) {
        const neck = new THREE.Mesh(g.cyl, matBody);
        neck.scale.set(isPtero ? 0.14 : 0.10, isPtero ? 1.12 : 0.92, isPtero ? 0.14 : 0.10);
        neck.position.set(0, 1.54, 0.58); neck.rotation.x = isPtero ? 0.45 : 0.22;
        bodyPivot.add(neck);
      }
      if (isPeacock) {
        const fan = new THREE.Mesh(g.cyl, makeMat('#0d9488', { emissive: '#0284c7', emissiveIntensity: 0.28, roughness: 0.4 }));
        fan.scale.set(1.22, 0.08, 0.92); fan.rotation.x = Math.PI / 2 - 0.35; fan.position.set(0, 1.55, -0.78);
        bodyPivot.add(fan);
      }

      headPivot.position.set(0, isLongNeckBird ? 1.98 : isDragon || isGriffin ? 1.48 : isOwl ? 1.40 : 1.38, isLongNeckBird ? 0.84 : isDragon || isGriffin ? 0.88 : isOwl ? 0.44 : 0.58);
      const headMat = ['eagle', 'baldeagle', 'osprey'].includes(speciesId) ? makeMat('#f8fafc', { map: tc.fur }) : matBody;
      const head = new THREE.Mesh(g.sphere, headMat);
      head.scale.set(isDragon || isGriffin ? 0.36 : isOwl ? 0.40 : 0.30, isOwl ? 0.36 : 0.28, isDragon || isGriffin ? 0.50 : isOwl ? 0.36 : 0.34);
      head.castShadow = true;
      headPivot.add(head);

      if (isPtero) {
        // Authentic Pterosaur long pointed beak + backward swept head crest!
        const pBeak = new THREE.Mesh(g.cone, makeMat('#f59e0b', { roughness: 0.4 }));
        pBeak.scale.set(0.14, 1.15, 0.16); pBeak.rotation.x = Math.PI / 2; pBeak.position.set(0, -0.02, 0.72); headPivot.add(pBeak);
        const crest = new THREE.Mesh(g.cone, matEar);
        crest.scale.set(0.10, 0.82, 0.18); crest.rotation.x = -Math.PI / 2 + 0.35; crest.position.set(0, 0.22, -0.45); headPivot.add(crest);
      } else if (isDragon) {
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
        const beak = new THREE.Mesh(g.cone, makeMat(speciesId === 'flamingo' ? '#18181b' : isFalcon ? '#f59e0b' : '#f59e0b', { roughness: 0.35 }));
        beak.scale.set(speciesId === 'hummingbird' ? 0.05 : isOwl ? 0.12 : 0.14, speciesId === 'hummingbird' ? 0.68 : isOwl ? 0.24 : 0.38, speciesId === 'hummingbird' ? 0.05 : 0.14);
        beak.rotation.x = Math.PI / 2 + (speciesId === 'flamingo' ? 0.55 : 0.22);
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
      } else if (isPhoenix || speciesId === 'cockatoo' || speciesId === 'crane') {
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

      // Large Sculpted Articulated Flapping Wings (extra huge span on Quetzalcoatlus/Albatross!)
      const span = speciesId === 'quetzalcoatlus' ? 1.85 : isDragon ? 1.45 : speciesId === 'albatross' ? 1.45 : isFalcon ? 1.20 : isPhoenix ? 1.28 : 1.08;
      [-1, 1].forEach(side => {
        const wPiv = new THREE.Group();
        wPiv.position.set(side * 0.4, 1.18, 0.06);
        const inner = new THREE.Mesh(g.box, matBody);
        inner.scale.set(span, 0.09, isFalcon ? 0.54 : 0.64);
        inner.position.set(side * (span * 0.5), 0, isFalcon ? -0.10 : -0.04);
        inner.rotation.y = isFalcon ? side * -0.22 : 0;
        inner.castShadow = true;
        wPiv.add(inner);
        const tip = new THREE.Mesh(g.box, matWingTip);
        tip.scale.set(0.86, 0.065, 0.44);
        tip.position.set(side * (span + 0.32), -0.02, isFalcon ? -0.30 : -0.14);
        tip.rotation.y = side * (isFalcon ? -0.36 : -0.18);
        tip.castShadow = true;
        wPiv.add(tip);
        bodyPivot.add(wPiv);
        wings.push({ pivot: wPiv, side });
      });

      tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0.96, isDragon ? -1.05 : -0.72);
      if (isPhoenix || (isDragon && !isPtero)) {
        [-0.22, 0, 0.22].forEach((tx, idx) => {
          const pl = new THREE.Mesh(g.box, idx === 1 ? matWingTip : matBody);
          pl.scale.set(0.18, 0.06, 1.55 - Math.abs(tx) * 1.2);
          pl.position.set(tx, -0.04, -0.72);
          pl.rotation.y = tx * 0.45;
          tailPivot.add(pl);
        });
      } else {
        const tailFan = new THREE.Mesh(g.box, matBody);
        tailFan.scale.set(isPtero ? 0.28 : 0.68, 0.08, isPtero ? 0.35 : 0.68);
        tailFan.position.set(0, -0.06, -0.30);
        tailFan.rotation.x = -0.18;
        tailPivot.add(tailFan);
      }
      bodyPivot.add(tailPivot);

      [-0.18, 0.18].forEach(lx => {
        const leg = new THREE.Mesh(g.cyl, makeMat(speciesId === 'flamingo' ? '#f472b6' : '#f59e0b'));
        leg.scale.set(0.055, isLongNeckBird ? 0.88 : 0.46, 0.055);
        leg.position.set(lx, isLongNeckBird ? 0.44 : 0.52, 0.08);
        bodyPivot.add(leg);
      });
    } else if (['dodo', 'terrorbird', 'ostrich', 'cassowary'].includes(speciesId)) {
      // --- LIFELIKE FLIGHTLESS BIRDS (Dodo, Terror Bird, Ostrich, Cassowary!) ---
      const isDodo = speciesId === 'dodo';
      const isTerror = speciesId === 'terrorbird';
      const isOstrich = speciesId === 'ostrich';
      const legH = isDodo ? 0.52 : isTerror ? 1.18 : 1.28;
      const torsoY = legH + 0.55;
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(isDodo ? 0.56 : 0.52, isDodo ? 0.52 : 0.54, isDodo ? 0.78 : 0.86);
      torso.position.set(0, torsoY, 0); torso.castShadow = true; bodyPivot.add(torso);
      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(0.42, 0.40, 0.62); belly.position.set(0, torsoY - 0.10, 0.16); bodyPivot.add(belly);
      // Small tucked wing stubs
      [-1, 1].forEach(s => {
        const w = new THREE.Mesh(g.sphere, matEar);
        w.scale.set(0.14, 0.28, 0.46); w.position.set(s * 0.52, torsoY + 0.05, -0.05); bodyPivot.add(w);
      });
      // Neck
      const neckH = isDodo ? 0.56 : isOstrich ? 1.32 : 0.88;
      const neck = new THREE.Mesh(g.cyl, isOstrich ? matBelly : matBody);
      neck.scale.set(isDodo ? 0.18 : 0.14, neckH, isDodo ? 0.18 : 0.14);
      neck.position.set(0, torsoY + neckH * 0.55, 0.52); neck.rotation.x = 0.22; bodyPivot.add(neck);
      // Head + Iconic Beak
      headPivot.position.set(0, torsoY + neckH + 0.18, 0.68);
      const hd = new THREE.Mesh(g.sphere, matBody);
      hd.scale.set(isTerror ? 0.34 : 0.28, isTerror ? 0.32 : 0.26, isTerror ? 0.42 : 0.34); headPivot.add(hd);
      if (isDodo || isTerror) {
        const bk = new THREE.Mesh(g.box, makeMat(isTerror ? '#dc2626' : '#f59e0b', { roughness: 0.35 }));
        bk.scale.set(0.18, isTerror ? 0.30 : 0.22, isTerror ? 0.62 : 0.52); bk.position.set(0, -0.02, 0.44); headPivot.add(bk);
        const hook = new THREE.Mesh(g.cone, makeMat('#18181b'));
        hook.scale.set(0.12, 0.26, 0.12); hook.rotation.x = Math.PI * 0.72; hook.position.set(0, -0.10, isTerror ? 0.72 : 0.68); headPivot.add(hook);
      } else {
        const bk = new THREE.Mesh(g.cone, makeMat('#f59e0b'));
        bk.scale.set(0.11, 0.38, 0.11); bk.rotation.x = Math.PI / 2; bk.position.set(0, -0.02, 0.38); headPivot.add(bk);
        if (speciesId === 'cassowary') {
          const casque = new THREE.Mesh(g.cone, makeMat('#334155'));
          casque.scale.set(0.14, 0.42, 0.24); casque.position.set(0, 0.32, 0.02); headPivot.add(casque);
        }
      }
      addEyes(headPivot, 0.18, 0.08, 0.18, 0.068, angry || isTerror);
      bodyPivot.add(headPivot);
      // Curly Dodo Tail Plume / Ostrich Plume
      tailPivot = new THREE.Group(); tailPivot.position.set(0, torsoY + 0.18, -0.76);
      const pl = new THREE.Mesh(g.sphere, makeMat('#f8fafc'));
      pl.scale.set(0.28, 0.32, 0.36); pl.position.set(0, 0.14, -0.12); tailPivot.add(pl);
      bodyPivot.add(tailPivot);
      // 2 Strong Bird Legs
      [-0.26, 0.26].forEach((lx, idx) => {
        const lp = new THREE.Group(); lp.position.set(lx, legH, 0.04);
        const leg = new THREE.Mesh(g.cyl, makeMat('#f59e0b'));
        leg.scale.set(0.08, legH, 0.08); leg.position.y = -legH * 0.5; leg.castShadow = true; lp.add(leg);
        const ft = new THREE.Mesh(g.box, makeMat('#d97706'));
        ft.scale.set(0.26, 0.08, 0.42); ft.position.set(0, -legH + 0.04, 0.14); lp.add(ft);
        bodyPivot.add(lp); legs.push({ pivot: lp, phase: idx * Math.PI });
      });
    } else if (['croc', 'komodo', 'alligator', 'dimetrodon', 'iguana', 'gecko', 'chameleon'].includes(speciesId)) {
      // --- ARMORED REPTILES (Croc, Alligator, Komodo, Sail Dimetrodon, Canopy Iguana, Gecko, Chameleon!) ---
      const isDimetro = speciesId === 'dimetrodon';
      const isSmallLiz = ['iguana', 'gecko', 'chameleon'].includes(speciesId);
      const scR = isSmallLiz ? 0.68 : 1.0;
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(0.56 * scR, 0.34 * scR, 1.28 * scR);
      torso.position.set(0, 0.48 * scR, 0);
      torso.castShadow = true;
      bodyPivot.add(torso);

      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(0.48 * scR, 0.24 * scR, 1.15 * scR);
      belly.position.set(0, 0.36 * scR, 0);
      bodyPivot.add(belly);

      if (isDimetro) {
        // Massive ribbed Permian sun-sail!
        const sail = new THREE.Mesh(g.sphere, makeMat(earCol, { roughness: 0.55 }));
        sail.scale.set(0.11, 1.32, 1.22); sail.position.set(0, 1.35, -0.05); sail.castShadow = true;
        bodyPivot.add(sail);
      } else {
        for (let i = 0; i < 7; i++) {
          const ridge = new THREE.Mesh(g.cone, matEar);
          ridge.scale.set(0.11 * scR, (speciesId === 'iguana' ? 0.28 : 0.18) * scR, 0.15 * scR);
          ridge.position.set(0, 0.76 * scR, (0.90 - i * 0.30) * scR);
          bodyPivot.add(ridge);
        }
      }

      headPivot.position.set(0, 0.54 * scR, 1.14 * scR);
      const skull = new THREE.Mesh(g.box, matBody);
      skull.scale.set(0.66 * scR, 0.36 * scR, 0.62 * scR); skull.castShadow = true; headPivot.add(skull);
      const snout = new THREE.Mesh(g.box, matBody);
      snout.scale.set(0.46 * scR, 0.24 * scR, (isSmallLiz ? 0.42 : 0.96) * scR);
      snout.position.set(0, -0.04 * scR, (isSmallLiz ? 0.42 : 0.68) * scR); snout.castShadow = true; headPivot.add(snout);
      if (!isSmallLiz) {
        const teeth = new THREE.Mesh(g.box, makeMat('#ffffff'));
        teeth.scale.set(0.44, 0.08, 0.78); teeth.position.set(0, -0.15, 0.64); headPivot.add(teeth);
      }
      addEyes(headPivot, 0.24 * scR, 0.20 * scR, 0.16 * scR, (speciesId === 'chameleon' ? 0.11 : 0.075) * scR, angry);
      bodyPivot.add(headPivot);

      tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0.44 * scR, -1.14 * scR);
      const t1 = new THREE.Mesh(g.cone, matBody);
      t1.scale.set(0.40 * scR, 1.75 * scR, 0.32 * scR);
      t1.rotation.x = -Math.PI / 2; t1.position.set(0, -0.02, -0.86 * scR); t1.castShadow = true;
      tailPivot.add(t1);
      bodyPivot.add(tailPivot);

      const legCoords = [[-0.56 * scR, 0.34 * scR, 0.68 * scR, 0], [0.56 * scR, 0.34 * scR, 0.68 * scR, Math.PI], [-0.56 * scR, 0.34 * scR, -0.68 * scR, Math.PI], [0.56 * scR, 0.34 * scR, -0.68 * scR, 0]];
      legCoords.forEach(([lx, ly, lz, ph]) => {
        const lp = new THREE.Group(); lp.position.set(lx, ly, lz);
        const lm = new THREE.Mesh(g.cyl, matBody);
        lm.scale.set(0.15 * scR, 0.46 * scR, 0.15 * scR); lm.position.y = -0.18 * scR; lm.castShadow = true;
        lp.add(lm); bodyPivot.add(lp); legs.push({ pivot: lp, phase: ph });
      });
    } else if (speciesId === 'plesiosaur') {
      // --- LONG-NECKED PREHISTORIC SEA PLESIOSAUR! ---
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(0.76, 0.50, 1.38); torso.position.set(0, 0.78, 0); torso.castShadow = true; bodyPivot.add(torso);
      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(0.64, 0.34, 1.18); belly.position.set(0, 0.60, 0.06); bodyPivot.add(belly);
      // Long Graceful S-Curved Sea Neck
      const n1 = new THREE.Mesh(g.cyl, matBody);
      n1.scale.set(0.22, 1.45, 0.22); n1.rotation.x = 0.65; n1.position.set(0, 1.25, 1.42); bodyPivot.add(n1);
      const n2 = new THREE.Mesh(g.cyl, matBody);
      n2.scale.set(0.17, 1.25, 0.17); n2.rotation.x = 0.28; n2.position.set(0, 2.02, 2.15); bodyPivot.add(n2);
      headPivot.position.set(0, 2.58, 2.42);
      const hd = new THREE.Mesh(g.sphere, matBody); hd.scale.set(0.26, 0.20, 0.48); headPivot.add(hd);
      addEyes(headPivot, 0.18, 0.08, 0.14, 0.065, angry);
      bodyPivot.add(headPivot);
      [[-0.78, 0.65, 0.58, 0, -1], [0.78, 0.65, 0.58, Math.PI, 1], [-0.72, 0.62, -0.68, Math.PI, -1], [0.72, 0.62, -0.68, 0, 1]]
        .forEach(([lx, ly, lz, ph, side]) => {
          const lp = new THREE.Group(); lp.position.set(lx, ly, lz);
          const fl = new THREE.Mesh(g.box, matEar);
          fl.scale.set(1.05, 0.10, 0.42); fl.position.set(side * 0.45, -0.05, 0); lp.add(fl);
          bodyPivot.add(lp); legs.push({ pivot: lp, phase: ph });
        });
      tailPivot = new THREE.Group(); tailPivot.position.set(0, 0.72, -1.28);
      const t = new THREE.Mesh(g.cone, matBody); t.scale.set(0.26, 1.45, 0.24); t.rotation.x = -Math.PI / 2; t.position.z = -0.68;
      tailPivot.add(t); bodyPivot.add(tailPivot);
    } else if (['dolphin', 'shark', 'orca', 'fish', 'bluewhale', 'hammerhead', 'narwhal', 'swordfish', 'seahorse',
        'tigershark', 'whaleshark', 'megalodon', 'mosasaurus', 'beluga', 'electriceel', 'barracuda', 'sailfish', 'clownfish', 'parrotfish', 'pufferfish', 'anglerfish', 'manatee', 'dugong'].includes(speciesId)) {
      // --- STREAMLINED 3D MARINE SWIMMERS (with Gill Slits, Curved Caudal Fins & Mosasaurus Jaws!) ---
      const isShark = ['shark', 'hammerhead', 'tigershark', 'megalodon'].includes(speciesId);
      const isMosa = speciesId === 'mosasaurus';
      const isOrca = ['orca', 'bluewhale', 'whaleshark', 'megalodon', 'mosasaurus', 'beluga', 'manatee', 'dugong'].includes(speciesId);
      const isBlueWhale = ['bluewhale', 'whaleshark', 'megalodon', 'mosasaurus'].includes(speciesId);
      const isPuffer = speciesId === 'pufferfish';
      const isFish = ['fish', 'swordfish', 'sailfish', 'seahorse', 'barracuda', 'clownfish', 'parrotfish', 'pufferfish', 'anglerfish', 'electriceel'].includes(speciesId);
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(
        isPuffer ? 0.72 : isBlueWhale ? 0.94 : isFish ? 0.34 : isOrca ? 0.68 : isShark ? 0.56 : 0.46,
        isPuffer ? 0.70 : isBlueWhale ? 0.80 : isFish ? 0.48 : isOrca ? 0.62 : isShark ? 0.52 : 0.44,
        isPuffer ? 0.82 : isBlueWhale ? 2.42 : speciesId === 'electriceel' ? 1.88 : isFish ? 0.92 : isOrca ? 1.85 : isShark ? 1.62 : 1.38
      );
      torso.position.set(0, 0.78, 0);
      torso.castShadow = true;
      bodyPivot.add(torso);

      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(isPuffer ? 0.58 : isBlueWhale ? 0.76 : isFish ? 0.26 : isOrca ? 0.56 : isShark ? 0.48 : 0.40, isOrca ? 0.42 : 0.32, isPuffer ? 0.68 : isBlueWhale ? 1.95 : isFish ? 0.74 : isOrca ? 1.52 : 1.25);
      belly.position.set(0, 0.60, 0.08);
      bodyPivot.add(belly);

      // Realistic Shark Gill Slits
      if (isShark) {
        const gillMat = makeMat('#0f172a');
        [-1, 1].forEach(side => {
          for (let gi = 0; gi < 3; gi++) {
            const gill = new THREE.Mesh(g.box, gillMat);
            gill.scale.set(0.05, 0.28, 0.04);
            gill.position.set(side * (isBlueWhale ? 0.88 : 0.52), 0.76, 0.68 - gi * 0.14);
            bodyPivot.add(gill);
          }
        });
      }

      if (isPuffer) {
        for (let s = 0; s < 10; s++) {
          const a = (s / 10) * Math.PI * 2;
          const spk = new THREE.Mesh(g.cone, matEar);
          spk.scale.set(0.08, 0.34, 0.08);
          spk.position.set(Math.cos(a) * 0.76, 0.78 + Math.sin(a) * 0.48, Math.sin(a * 2) * 0.38);
          spk.rotation.z = -a + Math.PI / 2;
          bodyPivot.add(spk);
        }
      } else if (!isMosa) {
        const dorsal = new THREE.Mesh(g.cone, isShark ? matEar : matBody);
        dorsal.scale.set(0.11, speciesId === 'orca' || speciesId === 'sailfish' ? 1.25 : isShark ? 0.92 : isBlueWhale ? 0.52 : isFish ? 0.44 : 0.52, speciesId === 'sailfish' ? 1.05 : isOrca ? 0.52 : isShark ? 0.48 : 0.36);
        dorsal.rotation.x = -0.32;
        dorsal.position.set(0, speciesId === 'orca' || speciesId === 'sailfish' ? 1.58 : 1.30, -0.05);
        bodyPivot.add(dorsal);
      }

      // Pectoral Side Flippers (+ Rear Flippers for Mosasaurus)
      [-1, 1].forEach(side => {
        const fin = new THREE.Mesh(g.box, matEar);
        fin.scale.set(isBlueWhale ? 1.28 : isOrca ? 0.94 : isShark ? 0.80 : 0.58, 0.09, isOrca ? 0.48 : 0.36);
        fin.position.set(side * (isBlueWhale ? 1.05 : isOrca ? 0.78 : isShark ? 0.64 : 0.48), 0.64, 0.28);
        fin.rotation.y = side * -0.35; fin.rotation.z = side * -0.25;
        bodyPivot.add(fin);
        if (isMosa) {
          const rFin = new THREE.Mesh(g.box, matEar);
          rFin.scale.set(0.95, 0.09, 0.40);
          rFin.position.set(side * 0.88, 0.62, -0.95); rFin.rotation.y = side * -0.4;
          bodyPivot.add(rFin);
        }
      });

      headPivot.position.set(0, 0.78, isPuffer ? 0.62 : isBlueWhale ? 1.92 : isFish ? 0.64 : isOrca ? 1.48 : isShark ? 1.24 : 1.12);
      if (speciesId === 'dolphin') {
        const rostrum = new THREE.Mesh(g.cyl, matBody);
        rostrum.scale.set(0.14, 0.58, 0.14); rostrum.rotation.x = Math.PI / 2; rostrum.position.set(0, -0.06, 0.38);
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
        bar.scale.set(1.58, 0.22, 0.34); bar.position.set(0, 0.04, 0.35);
        headPivot.add(bar);
      } else if (speciesId === 'orca') {
        [-0.44, 0.44].forEach(ex => {
          const patch = new THREE.Mesh(g.sphere, makeMat('#ffffff'));
          patch.scale.set(0.10, 0.14, 0.28); patch.position.set(ex, 0.14, -0.18);
          headPivot.add(patch);
        });
      } else if (isShark || isMosa) {
        const snout = new THREE.Mesh(isMosa ? g.box : g.cone, matBody);
        snout.scale.set(isMosa ? 0.68 : 0.40, isMosa ? 0.36 : 0.72, isMosa ? 1.25 : 0.34);
        if (!isMosa) snout.rotation.x = Math.PI / 2;
        snout.position.set(0, 0.02, isMosa ? 0.62 : 0.34);
        headPivot.add(snout);
        const teeth = new THREE.Mesh(g.box, makeMat('#ffffff'));
        teeth.scale.set(isMosa ? 0.60 : 0.44, 0.12, isMosa ? 1.05 : 0.20); teeth.position.set(0, -0.16, isMosa ? 0.58 : 0.20);
        headPivot.add(teeth);
      }
      addEyes(headPivot, speciesId === 'hammerhead' ? 0.72 : isFish ? 0.22 : isOrca ? 0.42 : 0.32, 0.10, speciesId === 'hammerhead' ? 0.38 : 0.05, isFish ? 0.08 : 0.075, angry || isShark || isMosa);
      bodyPivot.add(headPivot);

      // Sweeping Crescent Tail Fin / Flukes!
      tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0.78, isPuffer ? -0.72 : isBlueWhale ? -2.08 : isFish ? -0.72 : isOrca ? -1.58 : -1.30);
      const tStem = new THREE.Mesh(g.cone, matBody);
      tStem.scale.set(0.28, 0.88, 0.24); tStem.rotation.x = -Math.PI / 2; tStem.position.set(0, 0, -0.36);
      tailPivot.add(tStem);
      if (['dolphin', 'orca', 'bluewhale', 'narwhal', 'beluga', 'manatee', 'dugong'].includes(speciesId)) {
        const fluke = new THREE.Mesh(g.box, matEar);
        fluke.scale.set(isBlueWhale ? 1.78 : isOrca ? 1.28 : 0.98, 0.09, 0.48);
        fluke.position.set(0, 0, -0.76);
        tailPivot.add(fluke);
      } else {
        // Authentic crescent shark/fish vertical caudal fin (upper + lower lobes)
        const topLobe = new THREE.Mesh(g.cone, matEar);
        topLobe.scale.set(0.10, 0.76, 0.32); topLobe.rotation.x = -0.35; topLobe.position.set(0, 0.34, -0.76); tailPivot.add(topLobe);
        const botLobe = new THREE.Mesh(g.cone, matEar);
        botLobe.scale.set(0.09, 0.54, 0.26); botLobe.rotation.x = Math.PI + 0.35; botLobe.position.set(0, -0.24, -0.74); tailPivot.add(botLobe);
      }
      bodyPivot.add(tailPivot);
    } else if (['turtle', 'archelon', 'gianttortoise'].includes(speciesId)) {
      // --- ARMORED 3D SEA TURTLE, PREHISTORIC ARCHELON & GIANT TORTOISE ---
      const isTort = speciesId === 'gianttortoise';
      const shell = new THREE.Mesh(g.sphere, matBody);
      shell.scale.set(0.86, isTort ? 0.62 : 0.46, 1.04); shell.position.set(0, isTort ? 0.76 : 0.66, 0); shell.castShadow = true;
      bodyPivot.add(shell);
      const plastron = new THREE.Mesh(g.sphere, matBelly);
      plastron.scale.set(0.76, 0.22, 0.92); plastron.position.set(0, 0.46, 0);
      bodyPivot.add(plastron);

      headPivot.position.set(0, isTort ? 0.64 : 0.56, 1.08);
      const hd = new THREE.Mesh(g.sphere, makeMat(isTort ? '#78716c' : '#22c55e', { map: tc.fur }));
      hd.scale.set(0.28, 0.24, 0.36); hd.castShadow = true; headPivot.add(hd);
      addEyes(headPivot, 0.16, 0.08, 0.22, 0.065, angry);
      bodyPivot.add(headPivot);

      [[-0.74, 0.54, 0.52, 0, -1], [0.74, 0.54, 0.52, Math.PI, 1], [-0.64, 0.50, -0.60, Math.PI, -1], [0.64, 0.50, -0.60, 0, 1]]
        .forEach(([lx, ly, lz, ph, side]) => {
          const lp = new THREE.Group(); lp.position.set(lx, ly, lz);
          if (isTort) {
            const st = new THREE.Mesh(g.cyl, makeMat('#78716c'));
            st.scale.set(0.18, 0.52, 0.18); st.position.y = -0.24; lp.add(st);
          } else {
            const fl = new THREE.Mesh(g.box, makeMat('#16a34a'));
            fl.scale.set(speciesId === 'archelon' ? 0.92 : 0.68, 0.10, 0.34); fl.position.set(side * 0.32, -0.06, 0); lp.add(fl);
          }
          bodyPivot.add(lp); legs.push({ pivot: lp, phase: ph });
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
      const isCrab = speciesId === 'kingcrab';
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(isCrab ? 0.95 : 0.68, 0.34, isCrab ? 0.72 : 0.95);
      torso.position.set(0, 0.48, 0); torso.castShadow = true; bodyPivot.add(torso);
      headPivot.position.set(0, 0.52, isCrab ? 0.65 : 0.85);
      addEyes(headPivot, 0.20, 0.16, 0.1, 0.075, true);
      [-1, 1].forEach(side => {
        const claw = new THREE.Mesh(g.sphere, matBody);
        claw.scale.set(0.32, 0.22, 0.62); claw.position.set(side * 0.64, 0, 0.45); claw.rotation.y = side * -0.35; claw.castShadow = true;
        headPivot.add(claw);
      });
      bodyPivot.add(headPivot);
      if (speciesId === 'scorpion') {
        tailPivot = new THREE.Group(); tailPivot.position.set(0, 0.56, -0.78);
        for (let i = 0; i < 4; i++) {
          const seg = new THREE.Mesh(g.sphere, matBody);
          seg.scale.setScalar(0.24 - i * 0.025); seg.position.set(0, 0.32 * (i + 1), -0.25 + i * 0.22); tailPivot.add(seg);
        }
        const stinger = new THREE.Mesh(g.cone, makeMat('#facc15', { emissive: '#ca8a04', emissiveIntensity: 0.4 }));
        stinger.scale.set(0.14, 0.42, 0.14); stinger.rotation.x = Math.PI / 2 + 0.5; stinger.position.set(0, 1.38, 0.72);
        tailPivot.add(stinger); bodyPivot.add(tailPivot);
      }
      for (let s = -1; s <= 1; s += 2) {
        for (let k = -1; k <= 1; k++) {
          const lp = new THREE.Group(); lp.position.set(s * 0.66, 0.36, k * 0.42);
          const lm = new THREE.Mesh(g.cyl, matEar);
          lm.scale.set(0.08, 0.54, 0.08); lm.rotation.z = s * 0.48; lm.position.y = -0.18;
          lp.add(lm); bodyPivot.add(lp); legs.push({ pivot: lp, phase: (k + s) * 1.2 });
        }
      }
    } else if (speciesId === 'viper') {
      for (let i = 0; i < 6; i++) {
        const seg = new THREE.Mesh(g.sphere, i % 2 ? matBody : matBelly);
        const r = 0.28 - i * 0.028;
        seg.scale.set(r, r * 0.85, r * 1.35);
        seg.position.set(Math.sin(i * 0.9) * 0.26, 0.24, 0.65 - i * 0.36); seg.castShadow = true;
        bodyPivot.add(seg);
      }
      headPivot.position.set(0, 0.42, 0.88);
      const h = new THREE.Mesh(g.cone, matBody); h.scale.set(0.32, 0.55, 0.24); h.rotation.x = Math.PI / 2; headPivot.add(h);
      addEyes(headPivot, 0.14, 0.1, 0.1, 0.06, true);
      bodyPivot.add(headPivot);
    } else if (['penguin', 'kingpenguin', 'rockhopper', 'adelie', 'gentoo'].includes(speciesId)) {
      // --- LIFELIKE UPRIGHT TUXEDO PENGUINS (Orange Webbed Feet, Golden Ear Patches, Swept Flippers!) ---
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(0.46, 0.68, 0.42); torso.position.set(0, 0.78, 0); torso.castShadow = true; bodyPivot.add(torso);
      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(0.36, 0.56, 0.28); belly.position.set(0, 0.74, 0.22); bodyPivot.add(belly);
      headPivot.position.set(0, 1.40, 0.04);
      const hd = new THREE.Mesh(g.sphere, matBody); hd.scale.setScalar(0.33); headPivot.add(hd);
      if (speciesId === 'kingpenguin' || speciesId === 'penguin') {
        [-0.24, 0.24].forEach(px => {
          const patch = new THREE.Mesh(g.sphere, makeMat('#f59e0b'));
          patch.scale.set(0.11, 0.16, 0.14); patch.position.set(px, -0.06, 0.08); headPivot.add(patch);
        });
      }
      if (speciesId === 'rockhopper') {
        [-0.22, 0.22].forEach(cx => {
          const cr = new THREE.Mesh(g.cone, makeMat('#facc15'));
          cr.scale.set(0.08, 0.34, 0.08); cr.rotation.z = cx > 0 ? -0.6 : 0.6; cr.position.set(cx, 0.24, 0.08); headPivot.add(cr);
        });
      }
      const beak = new THREE.Mesh(g.cone, makeMat('#f97316'));
      beak.scale.set(0.11, 0.28, 0.11); beak.rotation.x = Math.PI / 2; beak.position.set(0, -0.02, 0.36); headPivot.add(beak);
      addEyes(headPivot, 0.15, 0.07, 0.26, 0.055, angry);
      bodyPivot.add(headPivot);
      [-1, 1].forEach(side => {
        const fl = new THREE.Mesh(g.box, matBody);
        fl.scale.set(0.11, 0.50, 0.22); fl.position.set(side * 0.48, 0.80, 0); fl.rotation.z = side * 0.25; bodyPivot.add(fl);
      });
      // Orange Webbed Penguin Feet!
      [-0.18, 0.18].forEach((fx, idx) => {
        const lp = new THREE.Group(); lp.position.set(fx, 0.18, 0.08);
        const ft = new THREE.Mesh(g.box, makeMat('#f97316'));
        ft.scale.set(0.18, 0.08, 0.30); ft.position.set(0, -0.10, 0.10); lp.add(ft);
        bodyPivot.add(lp); legs.push({ pivot: lp, phase: idx * Math.PI });
      });
    } else if (['seal', 'harpseal', 'leopardseal', 'elephantseal', 'weddellseal', 'furseal', 'sealion', 'walrus'].includes(speciesId)) {
      // --- LIFELIKE PINNIPEDS (Seals, Sea Lion & Walrus — Sleek Tapered Flipper Body, NOT 4 Dog Legs!) ---
      const isWalrus = speciesId === 'walrus';
      const isBig = isWalrus || speciesId === 'elephantseal';
      const scS = isBig ? 1.24 : 1.0;
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(0.58 * scS, 0.46 * scS, 1.32 * scS); torso.position.set(0, 0.46 * scS, 0); torso.castShadow = true; bodyPivot.add(torso);
      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(0.48 * scS, 0.34 * scS, 1.12 * scS); belly.position.set(0, 0.32 * scS, 0.08); bodyPivot.add(belly);
      // Front Swept Flippers
      [-1, 1].forEach((side, idx) => {
        const lp = new THREE.Group(); lp.position.set(side * 0.54 * scS, 0.32 * scS, 0.52 * scS);
        const fl = new THREE.Mesh(g.box, matEar);
        fl.scale.set(0.56 * scS, 0.10 * scS, 0.34 * scS); fl.position.set(side * 0.22 * scS, -0.10, 0.06);
        fl.rotation.y = side * -0.35; lp.add(fl); bodyPivot.add(lp); legs.push({ pivot: lp, phase: idx * Math.PI });
      });
      // Whiskered Seal/Walrus Head
      headPivot.position.set(0, 0.82 * scS, 1.08 * scS);
      const hd = new THREE.Mesh(g.sphere, matBody); hd.scale.set(0.38 * scS, 0.36 * scS, 0.44 * scS); headPivot.add(hd);
      const muz = new THREE.Mesh(g.sphere, matBelly); muz.scale.set(0.28 * scS, 0.20 * scS, 0.24 * scS); muz.position.set(0, -0.06 * scS, 0.34 * scS); headPivot.add(muz);
      const ns = new THREE.Mesh(g.sphere, matNose); ns.scale.setScalar(0.08 * scS); ns.position.set(0, 0.02 * scS, 0.52 * scS); headPivot.add(ns);
      if (isWalrus) {
        [-0.14 * scS, 0.14 * scS].forEach(tx => {
          const tusk = new THREE.Mesh(g.cone, makeMat('#fefce8', { roughness: 0.25 }));
          tusk.scale.set(0.06 * scS, 0.68 * scS, 0.06 * scS); tusk.rotation.x = Math.PI; tusk.position.set(tx, -0.36 * scS, 0.38 * scS);
          headPivot.add(tusk);
        });
      }
      addEyes(headPivot, 0.20 * scS, 0.10 * scS, 0.28 * scS, 0.072 * scS, angry);
      bodyPivot.add(headPivot);
      // Twin Rear Hind Flippers
      tailPivot = new THREE.Group(); tailPivot.position.set(0, 0.32 * scS, -1.24 * scS);
      [-0.22 * scS, 0.22 * scS].forEach(rx => {
        const rf = new THREE.Mesh(g.box, matEar);
        rf.scale.set(0.28 * scS, 0.09 * scS, 0.56 * scS); rf.position.set(rx, -0.06, -0.24 * scS); rf.rotation.y = rx > 0 ? 0.3 : -0.3;
        tailPivot.add(rf);
      });
      bodyPivot.add(tailPivot);
    } else if (['brachiosaurus', 'diplodocus'].includes(speciesId)) {
      // --- COLOSSAL LONG-NECKED SAUROPOD DINOSAURS (Brachiosaurus & Diplodocus!) ---
      const isBrach = speciesId === 'brachiosaurus';
      const legH = 1.55;
      const torsoY = legH + 0.85;
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(1.08, 1.05, 1.72); torso.position.set(0, torsoY, 0); torso.rotation.x = isBrach ? -0.18 : 0.02; torso.castShadow = true; bodyPivot.add(torso);
      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(0.88, 0.78, 1.45); belly.position.set(0, torsoY - 0.26, 0.10); bodyPivot.add(belly);
      // Towering Multi-Segment Sauropod Neck!
      const n1 = new THREE.Mesh(g.cyl, matBody);
      n1.scale.set(0.36, 2.05, 0.38); n1.position.set(0, torsoY + (isBrach ? 1.45 : 0.92), 1.58); n1.rotation.x = isBrach ? 0.32 : 0.72; n1.castShadow = true; bodyPivot.add(n1);
      const n2 = new THREE.Mesh(g.cyl, matBody);
      n2.scale.set(0.24, 1.85, 0.26); n2.position.set(0, torsoY + (isBrach ? 3.05 : 1.95), isBrach ? 2.15 : 2.85); n2.rotation.x = isBrach ? 0.18 : 0.58; n2.castShadow = true; bodyPivot.add(n2);
      headPivot.position.set(0, torsoY + (isBrach ? 3.95 : 2.65), isBrach ? 2.38 : 3.45);
      const hd = new THREE.Mesh(g.sphere, matBody); hd.scale.set(0.34, 0.32, 0.56); headPivot.add(hd);
      if (isBrach) {
        const dome = new THREE.Mesh(g.sphere, matEar); dome.scale.set(0.24, 0.28, 0.32); dome.position.set(0, 0.24, 0.08); headPivot.add(dome);
      }
      addEyes(headPivot, 0.22, 0.10, 0.20, 0.075, angry);
      bodyPivot.add(headPivot);
      // 4 Pillar Sauropod Legs
      [[-0.78, legH, 0.95, 0], [0.78, legH, 0.95, Math.PI], [-0.78, legH, -0.95, Math.PI], [0.78, legH, -0.95, 0]].forEach(([lx, ly, lz, ph]) => {
        const lp = new THREE.Group(); lp.position.set(lx, ly, lz);
        const lm = new THREE.Mesh(g.cyl, matBody); lm.scale.set(0.32, legH, 0.32); lm.position.y = -legH * 0.5; lm.castShadow = true; lp.add(lm);
        bodyPivot.add(lp); legs.push({ pivot: lp, phase: ph });
      });
      // Sweeping Counterweight Whip Tail!
      tailPivot = new THREE.Group(); tailPivot.position.set(0, torsoY - 0.10, -1.55);
      const tm = new THREE.Mesh(g.cone, matBody);
      tm.scale.set(0.54, isBrach ? 2.8 : 4.2, 0.54); tm.rotation.x = -Math.PI / 2; tm.position.z = isBrach ? -1.35 : -2.05; tm.castShadow = true;
      tailPivot.add(tm); bodyPivot.add(tailPivot);
    } else if (['trex', 'spinosaurus', 'velociraptor', 'carnotaurus', 'parasaurolophus'].includes(speciesId)) {
      // --- APEX BIPEDAL 3D DINOSAURS (T-Rex, Sail Spinosaurus, Carnotaurus, Parasaurolophus, Velociraptor!) ---
      const isRaptor = speciesId === 'velociraptor';
      const isSpino = speciesId === 'spinosaurus';
      const isCarno = speciesId === 'carnotaurus';
      const isPara = speciesId === 'parasaurolophus';
      const scD = isRaptor ? 0.68 : isPara ? 0.86 : 1.0;
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(0.76 * scD, 0.82 * scD, 1.38 * scD); torso.position.set(0, 1.75 * scD, 0); torso.rotation.x = -0.22; torso.castShadow = true;
      bodyPivot.add(torso);
      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(0.62 * scD, 0.62 * scD, 1.15 * scD); belly.position.set(0, 1.56 * scD, 0.14 * scD);
      bodyPivot.add(belly);
      if (isSpino) {
        const sail = new THREE.Mesh(g.sphere, makeMat(earCol, { emissive: '#991b1b', emissiveIntensity: 0.25 }));
        sail.scale.set(0.14, 1.35, 1.42); sail.position.set(0, 2.58, -0.15); sail.castShadow = true;
        bodyPivot.add(sail);
      } else if (!isPara) {
        for (let i = 0; i < 6; i++) {
          const sp = new THREE.Mesh(g.cone, matEar);
          sp.scale.set(0.10 * scD, 0.34 * scD, 0.16 * scD); sp.position.set(0, (2.48 - i * 0.14) * scD, (0.72 - i * 0.38) * scD);
          bodyPivot.add(sp);
        }
      }
      headPivot.position.set(0, 2.68 * scD, 1.12 * scD);
      const skull = new THREE.Mesh(g.box, matBody);
      skull.scale.set((isPara ? 0.56 : 0.78) * scD, (isPara ? 0.48 : 0.64) * scD, (isSpino ? 1.58 : 1.28) * scD); skull.position.set(0, 0.12 * scD, 0.36 * scD); skull.castShadow = true; headPivot.add(skull);
      const jaw = new THREE.Mesh(g.box, matBelly);
      jaw.scale.set((isPara ? 0.48 : 0.68) * scD, 0.24 * scD, 1.05 * scD); jaw.position.set(0, -0.24 * scD, 0.42 * scD); headPivot.add(jaw);
      if (!isPara) {
        const teeth = new THREE.Mesh(g.box, makeMat('#ffffff'));
        teeth.scale.set(0.62 * scD, 0.12 * scD, 0.85 * scD); teeth.position.set(0, -0.10 * scD, 0.48 * scD); headPivot.add(teeth);
      } else {
        // Iconic backward-sweeping Parasaurolophus tube crest!
        const pCrest = new THREE.Mesh(g.cyl, matEar);
        pCrest.scale.set(0.12 * scD, 1.35 * scD, 0.16 * scD); pCrest.rotation.x = -0.95; pCrest.position.set(0, 0.48 * scD, -0.45 * scD);
        headPivot.add(pCrest);
      }
      if (isCarno) {
        // Iconic Carnotaurus bull horns above eyes!
        [-0.32, 0.32].forEach(hx => {
          const horn = new THREE.Mesh(g.cone, makeMat('#fef3c7'));
          horn.scale.set(0.10, 0.52, 0.10); horn.position.set(hx, 0.58, 0.22); horn.rotation.z = hx > 0 ? -0.45 : 0.45;
          headPivot.add(horn);
        });
      }
      addEyes(headPivot, (isPara ? 0.28 : 0.38) * scD, 0.28 * scD, 0.32 * scD, 0.10 * scD, angry || !isPara);
      bodyPivot.add(headPivot);
      [-0.56 * scD, 0.56 * scD].forEach(ax => {
        const arm = new THREE.Mesh(g.cyl, matBody);
        arm.scale.set(0.10 * scD, (isRaptor || isPara ? 0.68 : 0.42) * scD, 0.10 * scD); arm.rotation.x = 0.8; arm.position.set(ax, 1.68 * scD, 0.92 * scD);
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
      // --- LIFELIKE 3D ARTICULATED QUADRUPEDS, PRIMATES, MARSUPIALS & PREHISTORIC BEASTS ---
      const isElephant = speciesId === 'elephant' || speciesId === 'mammoth';
      const isRhino = speciesId === 'rhino' || speciesId === 'woollyrhino';
      const isHippo = speciesId === 'hippo';
      const isTricera = speciesId === 'triceratops';
      const isStego = speciesId === 'stegosaurus';
      const isAnkylo = speciesId === 'ankylosaurus';
      const isBuffalo = ['buffalo', 'waterbuffalo', 'bison', 'yak', 'muskox', 'gazelle', 'impala', 'springbok'].includes(speciesId);
      const isMoose = speciesId === 'moose' || speciesId === 'reindeer' || speciesId === 'megaloceros';
      const isCamel = speciesId === 'camel';
      const isSaber = speciesId === 'sabertooth';
      const isSpiky = ['hedgehog', 'porcupine', 'treeporcupine', 'echidna'].includes(speciesId);
      const isArmadillo = speciesId === 'armadillo' || speciesId === 'pangolin';
      const isGiraffe = speciesId === 'giraffe';
      const isEquine = ['zebra', 'wildhorse', 'okapi'].includes(speciesId);
      const isTallNeck = isGiraffe || ['llama', 'alpaca', 'okapi'].includes(speciesId);
      const isGorilla = ['gorilla', 'chimpanzee', 'chimp', 'orangutan', 'mandrill', 'baboon', 'gibbon', 'monkey', 'spidermonkey', 'snowmonkey'].includes(speciesId);
      const isPanda = speciesId === 'panda';
      const isKoala = speciesId === 'koala';
      const isKangaroo = speciesId === 'kangaroo';
      const isBear = ['bear', 'grizzlybear', 'sunbear', 'spectacledbear', 'panda', 'sloth', 'giantgroundsloth', 'binturong'].includes(speciesId);
      const isLion = ['lion', 'whitelion', 'liger'].includes(speciesId);
      const isStag = speciesId === 'stag' || isMoose;
      const isBunny = ['bunny', 'rabbit', 'dwarfrabbit', 'arctichare', 'jackrabbit', 'cottontail'].includes(speciesId);
      const isSquirrel = ['squirrel', 'redsquirrel', 'chipmunk'].includes(speciesId);
      const isHamster = ['hamster', 'goldenhamster', 'robohamster', 'lemming', 'hedgehog', 'echidna', 'meerkat', 'prairiedog', 'groundhog', 'mole',
        'guineapig', 'chinchilla', 'gerbil', 'gopher', 'wombat', 'capybara', 'quokka', 'jerboa', 'marmot', 'pika',
        'frog', 'treefrog', 'koala', 'skunk', 'honeybadger', 'tasdevil', 'tarsier', 'bushbaby', 'opossum', 'fieldmouse', 'dormouse'].includes(speciesId) || isBunny || isSquirrel;
      const isOtter = ['otter', 'seaotter', 'ferret', 'beaver', 'platypus', 'axolotl', 'mongoose', 'pinemarten', 'kinkajou', 'tamandua'].includes(speciesId);
      const isGiant = isElephant || isRhino || isHippo || isBuffalo || isTricera || isStego || isAnkylo || speciesId === 'giantgroundsloth';
      const isLong = ['wolf', 'direwolf', 'manedwolf', 'dingo', 'wilddog', 'jaguar', 'fox', 'arcticfox', 'fennec', 'dog',
        'tiger', 'whitetiger', 'thylacine', 'cheetah', 'snowleopard', 'ocelot', 'margay', 'serval', 'cloudleopard', 'sabertooth', 'fossa',
        'panther', 'cougar', 'lynx', 'hyena', 'coyote', 'jackal', 'bobcat', 'caracal', 'wolverine', 'boar', 'warthog', 'tapir', 'camel', 'anteater', 'dikdik', 'fawn'].includes(speciesId) || isLion || isStag || isGiraffe || isEquine;

      const bodyW = isElephant ? 1.02 : (isRhino || isHippo || isBuffalo || isTricera || isAnkylo) ? 0.90 : isGorilla ? 0.72 : isBear ? 0.78 : isLion ? 0.58 : isKoala ? 0.54 : isHamster ? 0.52 : isOtter ? 0.44 : 0.50;
      const bodyH = isElephant ? 0.96 : (isRhino || isHippo || isBuffalo || isTricera) ? 0.78 : isAnkylo ? 0.58 : isGorilla ? 0.74 : isBear ? 0.68 : isLion ? 0.54 : isHamster ? 0.48 : isOtter ? 0.36 : 0.46;
      const bodyL = isElephant ? 1.48 : (isRhino || isHippo || isBuffalo || isCamel || isTricera || isStego || isAnkylo) ? 1.42 : isBear ? 1.18 : isLion ? 1.12 : isStag || isGiraffe || isEquine ? 1.12 : isHamster ? 0.68 : isOtter ? 1.12 : isLong ? 1.05 : 0.88;
      const legH  = isGiraffe ? 1.55 : isElephant ? 1.14 : isStag || isCamel || isEquine ? 1.02 : isKangaroo || isTallNeck ? 0.86 : isRhino || isBuffalo || isTricera || isStego ? 0.74 : isHippo || isAnkylo ? 0.54 : isBear || isGorilla ? 0.68 : isLion ? 0.68 : isHamster ? 0.28 : isOtter ? 0.32 : 0.60;
      const torsoY = legH + bodyH * 0.65;

      // Sculpted Torso + Underbelly
      const torso = new THREE.Mesh(g.sphere, matBody);
      torso.scale.set(bodyW, bodyH, bodyL);
      torso.position.set(0, torsoY, 0);
      if (isKangaroo) torso.rotation.x = -0.52;
      torso.castShadow = true; torso.receiveShadow = true;
      bodyPivot.add(torso);

      const belly = new THREE.Mesh(g.sphere, matBelly);
      belly.scale.set(bodyW * 0.80, bodyH * 0.72, bodyL * 0.80);
      belly.position.set(0, torsoY - bodyH * 0.22, bodyL * 0.10);
      bodyPivot.add(belly);

      // Authentic Bear Shoulder Hump / Panda Black Saddle / Sun Bear Golden Chest!
      if (isPanda) {
        const saddle = new THREE.Mesh(g.cyl, matNose);
        saddle.scale.set(bodyW * 0.98, 0.44, bodyH * 0.98); saddle.rotation.x = Math.PI / 2;
        saddle.position.set(0, torsoY + 0.04, 0.44); bodyPivot.add(saddle);
      } else if (speciesId === 'sunbear') {
        const cres = new THREE.Mesh(g.sphere, makeMat('#facc15'));
        cres.scale.set(0.46, 0.32, 0.22); cres.position.set(0, torsoY - 0.05, bodyL * 0.78); bodyPivot.add(cres);
      } else if (isBear && speciesId !== 'sloth') {
        const hump = new THREE.Mesh(g.sphere, matBody);
        hump.scale.set(bodyW * 0.76, bodyH * 0.56, 0.46); hump.position.set(0, torsoY + bodyH * 0.42, bodyL * 0.38); bodyPivot.add(hump);
      }

      // Horse / Zebra / Giraffe Dorsal Neck Mane!
      if (isEquine || isGiraffe) {
        const maneMat = makeMat('#18181b', { roughness: 0.9 });
        for (let m = 0; m < 5; m++) {
          const mf = new THREE.Mesh(g.box, maneMat);
          mf.scale.set(0.14, 0.26, 0.22);
          mf.position.set(0, torsoY + 0.48 + m * (isGiraffe ? 0.34 : 0.18), bodyL * 0.58 + m * 0.06);
          bodyPivot.add(mf);
        }
      }

      // Stegosaurus Twin Alternating Diamond Plates / Ankylosaurus Armored Carapace / Camel Humps / Quills / Armor!
      if (isStego) {
        for (let k = 0; k < 7; k++) {
          [-0.22, 0.22].forEach((sx, si) => {
            const plate = new THREE.Mesh(g.cone, matEar);
            const hPl = 0.72 - Math.abs(k - 3) * 0.10;
            plate.scale.set(0.08, hPl, 0.34);
            plate.position.set(sx, torsoY + bodyH * 0.88, 0.95 - k * 0.34 + si * 0.14);
            bodyPivot.add(plate);
          });
        }
      } else if (isAnkylo) {
        const shell = new THREE.Mesh(g.sphere, matEar);
        shell.scale.set(bodyW * 1.12, bodyH * 0.75, bodyL * 0.98); shell.position.set(0, torsoY + 0.20, 0); bodyPivot.add(shell);
        for (let k = 0; k < 6; k++) {
          [-1, 1].forEach(side => {
            const spk = new THREE.Mesh(g.cone, makeMat('#fef3c7'));
            spk.scale.set(0.10, 0.46, 0.10); spk.rotation.z = side * -1.25;
            spk.position.set(side * (bodyW * 1.08), torsoY + 0.12, 0.85 - k * 0.34);
            bodyPivot.add(spk);
          });
        }
      } else if (isCamel) {
        [-0.36, 0.32].forEach(hz => {
          const hump = new THREE.Mesh(g.sphere, matBody);
          hump.scale.set(0.46, 0.56, 0.42); hump.position.set(0, torsoY + bodyH * 0.82, hz); hump.castShadow = true;
          bodyPivot.add(hump);
        });
      } else if (isSpiky) {
        for (let k = 0; k < 12; k++) {
          const q = new THREE.Mesh(g.cone, matEar);
          const a = (k / 12) * Math.PI * 2;
          q.scale.set(0.075, speciesId === 'porcupine' || speciesId === 'treeporcupine' ? 0.76 : 0.44, 0.075);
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

      // Towering Neck for Giraffe, Stag, Moose, Horse, Zebra, Llama, Alpaca!
      if (isStag || isTallNeck || isEquine) {
        const neckH = isGiraffe ? 2.15 : isEquine ? 0.88 : 1.02;
        const neck = new THREE.Mesh(g.cyl, matBody);
        neck.scale.set(isGiraffe ? 0.23 : 0.21, neckH, isGiraffe ? 0.25 : 0.24);
        neck.position.set(0, torsoY + neckH * 0.55, bodyL * 0.68);
        neck.rotation.x = isGiraffe ? 0.16 : 0.30;
        neck.castShadow = true;
        bodyPivot.add(neck);
      }

      // Articulated Head + Species-Authentic Features!
      headPivot.position.set(0, torsoY + (isGiraffe ? 2.35 : isTallNeck ? 1.18 : isStag || isEquine ? 0.94 : isKangaroo ? 0.78 : bodyH * 0.42), bodyL * 0.82);

      // Triceratops Sculpted Bony Shield Frill + 3 Forward Horns!
      if (isTricera) {
        const frill = new THREE.Mesh(g.cyl, matEar);
        frill.scale.set(0.95, 0.16, 0.82); frill.rotation.x = Math.PI / 2 - 0.35; frill.position.set(0, 0.38, -0.28);
        headPivot.add(frill);
        [-0.36, 0.36].forEach(hx => {
          const bh = new THREE.Mesh(g.cone, makeMat('#fefce8'));
          bh.scale.set(0.11, 0.98, 0.11); bh.rotation.x = Math.PI / 2 - 0.28; bh.position.set(hx, 0.36, 0.62); headPivot.add(bh);
        });
        const nh = new THREE.Mesh(g.cone, makeMat('#fefce8'));
        nh.scale.set(0.10, 0.54, 0.10); nh.rotation.x = 0.42; nh.position.set(0, 0.18, 0.84); headPivot.add(nh);
      }
      if (isBuffalo) {
        [-1, 1].forEach(side => {
          const horn = new THREE.Mesh(g.cone, makeMat('#e7e5e4', { roughness: 0.4 }));
          horn.scale.set(0.10, speciesId === 'waterbuffalo' ? 0.96 : 0.72, 0.10);
          horn.position.set(side * 0.46, 0.34, 0.06); horn.rotation.z = side * -0.85;
          headPivot.add(horn);
        });
      }
      if (isSaber) {
        // Prominent Curved Smilodon Saber Fangs!
        [-0.16, 0.16].forEach(tx => {
          const fang = new THREE.Mesh(g.cone, makeMat('#ffffff', { roughness: 0.2 }));
          fang.scale.set(0.055, 0.54, 0.055); fang.rotation.x = Math.PI + 0.14; fang.position.set(tx, -0.30, 0.44);
          headPivot.add(fang);
        });
      }

      const headR = isElephant ? 0.62 : (isRhino || isHippo || isTricera) ? 0.54 : isBear || isGorilla ? 0.46 : isLion ? 0.44 : isHamster ? 0.40 : 0.38;
      const head = new THREE.Mesh(g.sphere, matBody);
      head.scale.set(headR * 1.05, headR * 0.94, headR * 1.08);
      head.castShadow = true;
      headPivot.add(head);

      // Chubby Hamster Cheek Pouches!
      if (['hamster', 'goldenhamster', 'robohamster', 'guineapig', 'chipmunk'].includes(speciesId)) {
        [-0.26, 0.26].forEach(cx => {
          const ch = new THREE.Mesh(g.sphere, matBelly);
          ch.scale.set(0.20, 0.18, 0.18); ch.position.set(cx, -0.08, 0.24); headPivot.add(ch);
        });
      }

      // Primate Expressive Lighter Face Mask
      if (isGorilla) {
        const fMask = new THREE.Mesh(g.sphere, makeMat(speciesId === 'mandrill' ? '#38bdf8' : speciesId === 'gorilla' ? '#1e293b' : '#f1c29b'));
        fMask.scale.set(headR * 0.72, headR * 0.68, headR * 0.44); fMask.position.set(0, -0.02, headR * 0.74);
        headPivot.add(fMask);
      }

      // Elephant & Woolly Mammoth Curved Trunk, Long Tusks & Giant Fan Ears!
      if (isElephant) {
        const isMam = speciesId === 'mammoth';
        const tr1 = new THREE.Mesh(g.cyl, matBody);
        tr1.scale.set(0.18, 0.98, 0.18); tr1.position.set(0, -0.38, headR + 0.18); tr1.rotation.x = 0.24; headPivot.add(tr1);
        const tr2 = new THREE.Mesh(g.cyl, matBody);
        tr2.scale.set(0.13, 0.72, 0.13); tr2.position.set(0, -0.98, headR + 0.34); tr2.rotation.x = -0.38; headPivot.add(tr2);
        [-0.28, 0.28].forEach(tx => {
          const tusk = new THREE.Mesh(g.cone, makeMat('#fefce8', { roughness: 0.3 }));
          tusk.scale.set(0.085, isMam ? 1.38 : 0.88, 0.085); tusk.rotation.x = Math.PI / 2 - (isMam ? 0.55 : 0.36); tusk.position.set(tx, -0.22, headR + (isMam ? 0.66 : 0.42));
          headPivot.add(tusk);
        });
        [-1, 1].forEach(side => {
          const ear = new THREE.Mesh(g.box, matEar);
          ear.scale.set(0.10, isMam ? 0.72 : 0.98, isMam ? 0.56 : 0.76); ear.position.set(side * (headR + 0.26), 0.04, -0.10); ear.rotation.y = side * -0.45;
          headPivot.add(ear);
        });
      }

      if (isRhino) {
        const h1 = new THREE.Mesh(g.cone, makeMat('#e7e5e4', { roughness: 0.45 }));
        h1.scale.set(0.14, speciesId === 'woollyrhino' ? 1.15 : 0.82, 0.14); h1.rotation.x = 0.42; h1.position.set(0, 0.20, headR + 0.46); headPivot.add(h1);
        const h2 = new THREE.Mesh(g.cone, makeMat('#d6d3d1', { roughness: 0.45 }));
        h2.scale.set(0.10, 0.46, 0.10); h2.rotation.x = 0.25; h2.position.set(0, 0.16, headR + 0.14); headPivot.add(h2);
      }

      if (isGiraffe || speciesId === 'okapi') {
        [-0.14, 0.14].forEach(gx => {
          const oss = new THREE.Mesh(g.cyl, matEar);
          oss.scale.set(0.04, 0.38, 0.04); oss.position.set(gx, 0.46, -0.02); headPivot.add(oss);
          const knob = new THREE.Mesh(g.sphere, matNose); knob.scale.setScalar(0.065); knob.position.set(gx, 0.66, -0.02); headPivot.add(knob);
        });
      }

      if (isLion) {
        const maneMat = makeMat(earCol, { map: tc.fur, roughness: 0.9 });
        for (let m = 0; m < 12; m++) {
          const a = (m / 12) * Math.PI * 2;
          const tuft = new THREE.Mesh(g.sphere, maneMat);
          tuft.scale.set(0.28, 0.28, 0.26);
          tuft.position.set(Math.cos(a) * 0.44, Math.sin(a) * 0.42, -0.14);
          tuft.castShadow = true; headPivot.add(tuft);
        }
      }

      if (isStag) {
        const isMega = speciesId === 'megaloceros' || speciesId === 'moose';
        const antMat = makeMat('#d6c6a8', { roughness: 0.65 });
        [-1, 1].forEach(side => {
          const main = new THREE.Mesh(g.cyl, antMat);
          main.scale.set(0.05, isMega ? 1.35 : 0.92, 0.05);
          main.position.set(side * (isMega ? 0.38 : 0.26), isMega ? 0.78 : 0.64, -0.04);
          main.rotation.z = side * (isMega ? -0.68 : -0.42);
          main.castShadow = true; headPivot.add(main);
          const tine1 = new THREE.Mesh(g.cyl, antMat);
          tine1.scale.set(0.038, isMega ? 0.64 : 0.46, 0.038);
          tine1.position.set(side * (isMega ? 0.62 : 0.42), isMega ? 0.96 : 0.80, 0.16);
          tine1.rotation.x = 0.55; tine1.rotation.z = side * -0.2; headPivot.add(tine1);
          const tine2 = new THREE.Mesh(g.cyl, antMat);
          tine2.scale.set(0.035, isMega ? 0.58 : 0.40, 0.035);
          tine2.position.set(side * (isMega ? 0.86 : 0.52), isMega ? 1.15 : 0.98, -0.04);
          tine2.rotation.z = side * 0.22; headPivot.add(tine2);
        });
      }

      if (speciesId === 'raccoon') {
        const mask = new THREE.Mesh(g.box, matNose);
        mask.scale.set(headR * 1.7, headR * 0.52, headR * 0.6); mask.position.set(0, 0.04, headR * 0.65); headPivot.add(mask);
      } else if (isPanda) {
        [-0.22, 0.22].forEach(cx => {
          const patch = new THREE.Mesh(g.sphere, matNose);
          patch.scale.set(0.16, 0.14, 0.12); patch.position.set(cx, 0.06, headR * 0.72); headPivot.add(patch);
        });
      } else if (speciesId === 'spectacledbear') {
        [-0.20, 0.20].forEach(cx => {
          const ring = new THREE.Mesh(g.sphere, makeMat('#fef3c7'));
          ring.scale.set(0.16, 0.14, 0.10); ring.position.set(cx, 0.07, headR * 0.74); headPivot.add(ring);
        });
      } else if (speciesId === 'redpanda') {
        [-0.22, 0.22].forEach(cx => {
          const ch = new THREE.Mesh(g.sphere, makeMat('#ffffff'));
          ch.scale.set(0.14, 0.11, 0.12); ch.position.set(cx, -0.05, headR * 0.72); headPivot.add(ch);
        });
      }

      // Species-Accurate Tapered Snout / Koala Big Oval Nose / Anteater Long Snout!
      if (!isElephant) {
        const isAnteater = speciesId === 'anteater' || speciesId === 'tamandua' || speciesId === 'tapir';
        const snoutLen = isAnteater ? 0.58 : isHippo ? 0.56 : ['wolf', 'direwolf', 'fox', 'arcticfox', 'dog', 'coyote', 'jackal', 'zebra', 'wildhorse', 'stag', 'moose', 'megaloceros'].includes(speciesId) ? 0.42
          : isBear || isRhino || isTricera ? 0.36 : isHamster ? 0.16 : 0.26;
        const muzzle = new THREE.Mesh(g.sphere, isHippo || isAnteater ? matBody : matBelly);
        muzzle.scale.set(headR * (isHippo ? 0.86 : isAnteater ? 0.32 : 0.56), headR * (isHippo ? 0.66 : isAnteater ? 0.28 : 0.42), snoutLen);
        muzzle.position.set(0, -headR * 0.16, headR * 0.86);
        headPivot.add(muzzle);

        const nose = new THREE.Mesh(g.sphere, (isBunny || ['hamster', 'goldenhamster', 'robohamster', 'guineapig', 'fieldmouse'].includes(speciesId)) ? makeMat('#fb7185') : matNose);
        nose.scale.set(isKoala ? 0.14 : 0.09, isKoala ? 0.18 : 0.075, isKoala ? 0.12 : 0.08);
        nose.position.set(0, isKoala ? -0.02 : -headR * 0.08, headR * 0.85 + snoutLen * 0.88);
        headPivot.add(nose);
      }

      if (speciesId === 'boar' || speciesId === 'warthog' || isHippo) {
        [-0.22, 0.22].forEach(tx => {
          const tusk = new THREE.Mesh(g.cone, makeMat('#fefce8'));
          tusk.scale.set(0.06, 0.34, 0.06); tusk.rotation.x = 0.45; tusk.position.set(tx, -0.14, headR * 1.18);
          headPivot.add(tusk);
        });
      }

      addEyes(headPivot, headR * 0.52, headR * 0.16, headR * 0.78, (speciesId === 'tarsier' || speciesId === 'bushbaby') ? headR * 0.28 : headR * 0.17, angry);

      // Species-Accurate Ears (Fluffy Koala Ears, Pink-Lined Bunny Ears, Pointed Feline/Canine Ears!)
      if (!isElephant && !isTricera) {
        [-1, 1].forEach(side => {
          if (speciesId === 'dog') {
            const ear = new THREE.Mesh(g.sphere, matEar);
            ear.scale.set(0.13, 0.28, 0.16); ear.position.set(side * (headR * 0.92), -0.02, 0.02); ear.rotation.z = side * 0.22; headPivot.add(ear);
          } else if (isKoala) {
            const ear = new THREE.Mesh(g.sphere, matBody);
            ear.scale.set(0.24, 0.24, 0.12); ear.position.set(side * (headR * 0.96), headR * 0.42, -0.02); headPivot.add(ear);
            const fluff = new THREE.Mesh(g.sphere, makeMat('#ffffff'));
            fluff.scale.set(0.16, 0.16, 0.08); fluff.position.set(side * (headR * 0.96), headR * 0.40, 0.05); headPivot.add(fluff);
          } else if (isBunny || ['jerboa', 'fennec'].includes(speciesId) || isKangaroo) {
            const ear = new THREE.Mesh(g.sphere, matBody);
            ear.scale.set(0.11, 0.48, 0.11); ear.position.set(side * 0.18, headR * 1.24, -0.04); ear.rotation.z = side * -0.14; headPivot.add(ear);
            const inner = new THREE.Mesh(g.sphere, makeMat('#fda4af'));
            inner.scale.set(0.065, 0.34, 0.06); inner.position.set(side * 0.18, headR * 1.22, 0.02); inner.rotation.z = side * -0.14; headPivot.add(inner);
          } else if (['cat', 'fox', 'arcticfox', 'wolf', 'direwolf', 'manedwolf', 'dingo', 'wilddog', 'jaguar', 'raccoon', 'tiger', 'whitetiger', 'thylacine', 'cheetah', 'snowleopard', 'zebra', 'wildhorse', 'ocelot', 'margay', 'serval', 'cloudleopard', 'panther', 'cougar', 'lynx', 'bobcat', 'caracal', 'hyena', 'coyote', 'jackal', 'sabertooth', 'fossa', 'pinemarten'].includes(speciesId)) {
            const ear = new THREE.Mesh(g.cone, matEar);
            ear.scale.set(0.16, 0.34, 0.14); ear.position.set(side * (headR * 0.62), headR * 0.88, -0.04); ear.rotation.z = side * -0.22; headPivot.add(ear);
          } else {
            const ear = new THREE.Mesh(g.sphere, matEar);
            ear.scale.set(0.16, 0.16, 0.11); ear.position.set(side * (headR * 0.72), headR * 0.78, -0.02); headPivot.add(ear);
          }
        });
      }
      bodyPivot.add(headPivot);

      // 4 Articulated Legs with Authentic Paws / Hooves (Panda has Black Legs, Equines/Deer have Black Hooves!)
      const lx = bodyW * 0.62;
      const lzF = bodyL * 0.52;
      const lzB = -bodyL * 0.54;
      const legR = isGiant ? 0.26 : isBear || isGorilla ? 0.20 : isHamster ? 0.11 : isEquine || isStag || isGiraffe ? 0.11 : 0.13;
      const legMat = isPanda ? matNose : matBody;
      const pawMat = (isEquine || isStag || isGiraffe || isBuffalo) ? matNose : matPaw;
      const legSpecs = [
        [-lx, isKangaroo ? legH * 0.68 : legH, lzF, 0],
        [ lx, isKangaroo ? legH * 0.68 : legH, lzF, Math.PI],
        [-lx, legH, lzB, Math.PI],
        [ lx, legH, lzB, 0]
      ];
      legSpecs.forEach(([x, y, z, ph], idx) => {
        const lp = new THREE.Group();
        lp.position.set(x, y, z);
        const hThis = (isKangaroo && idx < 2) ? legH * 0.52 : legH;
        const limb = new THREE.Mesh(g.cyl, legMat);
        limb.scale.set(legR, hThis, legR);
        limb.position.y = -hThis * 0.5;
        limb.castShadow = true;
        lp.add(limb);
        const paw = new THREE.Mesh(g.sphere, pawMat);
        paw.scale.set(legR * 1.15, legR * 0.75, (isKangaroo && idx >= 2) ? legR * 2.4 : legR * 1.38);
        paw.position.set(0, -hThis + legR * 0.4, legR * 0.35);
        lp.add(paw);
        bodyPivot.add(lp);
        legs.push({ pivot: lp, phase: ph });
      });

      // Species-Accurate Articulated Tail (Bushy S-Curved Squirrel Tail, Cottonball Bunny Tail, Ankylosaurus Mace Club, Stego Thagomizer Spikes!)
      tailPivot = new THREE.Group();
      tailPivot.position.set(0, torsoY + 0.04, -bodyL * 0.88);
      if (isAnkylo) {
        const st = new THREE.Mesh(g.cyl, matBody);
        st.scale.set(0.18, 1.35, 0.18); st.rotation.x = Math.PI / 2; st.position.z = -0.66; tailPivot.add(st);
        const club = new THREE.Mesh(g.sphere, matEar);
        club.scale.set(0.46, 0.34, 0.52); club.position.set(0, 0.02, -1.38); club.castShadow = true; tailPivot.add(club);
      } else if (isStego) {
        const st = new THREE.Mesh(g.cone, matBody);
        st.scale.set(0.32, 1.65, 0.30); st.rotation.x = -Math.PI / 2; st.position.z = -0.80; tailPivot.add(st);
        [-1, 1].forEach(side => {
          [-1.12, -1.36].forEach(tz => {
            const spk = new THREE.Mesh(g.cone, makeMat('#fefce8'));
            spk.scale.set(0.07, 0.54, 0.07); spk.rotation.z = side * -0.95; spk.position.set(side * 0.28, 0.14, tz);
            tailPivot.add(spk);
          });
        });
      } else if (isSquirrel) {
        // Iconic Huge Upright Fluffy Squirrel Tail!
        const sq1 = new THREE.Mesh(g.sphere, matBody);
        sq1.scale.set(0.28, 0.56, 0.28); sq1.position.set(0, 0.42, -0.28); sq1.rotation.x = -0.35; sq1.castShadow = true; tailPivot.add(sq1);
        const sq2 = new THREE.Mesh(g.sphere, matBelly);
        sq2.scale.set(0.30, 0.44, 0.30); sq2.position.set(0, 0.86, -0.14); sq2.rotation.x = 0.45; sq2.castShadow = true; tailPivot.add(sq2);
      } else if (isBunny) {
        // Fluffy White Cottonball Bunny Tail!
        const puff = new THREE.Mesh(g.sphere, makeMat('#ffffff'));
        puff.scale.setScalar(0.22); puff.position.set(0, 0.04, -0.16); tailPivot.add(puff);
      } else if (isBear || isKoala || isHamster) {
        const nub = new THREE.Mesh(g.sphere, matBelly);
        nub.scale.setScalar(0.16); nub.position.set(0, 0, -0.12); tailPivot.add(nub);
      } else if (['fox', 'arcticfox', 'fennec', 'wolf', 'direwolf', 'raccoon', 'redpanda', 'dog', 'skunk', 'anteater'].includes(speciesId)) {
        const bush = new THREE.Mesh(g.sphere, matBody);
        bush.scale.set(0.22, 0.24, 0.62); bush.position.set(0, 0.20, -0.46); bush.rotation.x = 0.45; bush.castShadow = true;
        tailPivot.add(bush);
        if (speciesId === 'fox' || speciesId === 'skunk') {
          const tip = new THREE.Mesh(g.sphere, makeMat('#ffffff'));
          tip.scale.set(0.19, 0.19, 0.26); tip.position.set(0, 0.38, -0.84); tailPivot.add(tip);
        }
      } else {
        const t = new THREE.Mesh(g.cyl, matEar);
        t.scale.set(isKangaroo ? 0.18 : 0.10, isKangaroo ? 1.45 : 0.96, isKangaroo ? 0.18 : 0.10);
        t.rotation.x = Math.PI / 2 - (isKangaroo ? 0.52 : 0.32);
        t.position.set(0, isKangaroo ? -0.12 : 0.16, -0.46);
        t.castShadow = true; tailPivot.add(t);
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

    if (poseMode === 'climb') {
      // --- TREE-HUGGING VERTICAL CLIMB SCRAMBLE (Koalas, Squirrels, Monkeys, Cats!) ---
      rig.bodyPivot.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, dt * 12));
      rig.bodyPivot.rotation.x += (-1.22 - rig.bodyPivot.rotation.x) * Math.min(1, dt * 14);
      rig.bodyPivot.rotation.z = moving ? Math.sin(rig.runCycle * 0.8) * 0.14 : 0;
      rig.bodyPivot.position.y = 0.25;
      if (rig.legs) {
        for (let i = 0; i < rig.legs.length; i++) {
          const l = rig.legs[i];
          l.pivot.rotation.x = moving ? Math.sin(rig.runCycle * 1.4 + l.phase) * 0.85 : 0.28;
        }
      }
      if (rig.headPivot) rig.headPivot.rotation.x = 0.55;
      if (rig.tailPivot) rig.tailPivot.rotation.y = Math.sin(t * 8) * 0.28;
      return;
    }

    // Smoothly restore normal scale & pitch when not sliding, rolling, or climbing!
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
      const isGlider = !!rig.wings[0].isGliderMembrane;
      if (isGlider) {
        // Flying Squirrel & Sugar Glider: fold patagia neatly on land, spread flat to glide smoothly in air!
        const targetFold = airborne ? 0.04 + Math.sin(t * 5.2) * 0.06 : -0.95;
        const targetScaleX = airborne ? 1.12 : 0.36;
        rig.wings.forEach(w => {
          w.pivot.rotation.z += (w.side * targetFold - w.pivot.rotation.z) * Math.min(1, dt * 10);
          w.pivot.scale.x += (targetScaleX - w.pivot.scale.x) * Math.min(1, dt * 10);
        });
        if (airborne && rig.legs) {
          rig.legs.forEach((l, li) => {
            const side = li % 2 === 0 ? -1 : 1;
            l.pivot.rotation.z = side * 0.55;
            l.pivot.rotation.x = li < 2 ? -0.35 : 0.35;
          });
        } else if (rig.legs) {
          rig.legs.forEach(l => { l.pivot.rotation.z *= 0.8; });
        }
        rig.bodyPivot.position.y = airborne ? 0.08 + Math.sin(t * 3.8) * 0.08 : (moving ? Math.abs(Math.sin(rig.runCycle)) * 0.14 : 0);
        rig.bodyPivot.rotation.x += ((airborne ? flyPitch : 0) - rig.bodyPivot.rotation.x) * Math.min(1, dt * 10);
        rig.bodyPivot.rotation.z += ((airborne ? flyBank : 0) - rig.bodyPivot.rotation.z) * Math.min(1, dt * 10);
      } else {
        const flapFreq = climbing ? 15.5 : airborne ? (moving ? 9.5 : 11.5) : moving ? 8.5 : 4.2;
        const flapAmp = climbing ? 0.78 : airborne ? (moving ? 0.34 : 0.56) : moving ? 0.42 : 0.14;
        const fl = Math.sin(t * flapFreq) * flapAmp;
        rig.wings.forEach(w => { w.pivot.rotation.z = w.side * fl; });
        rig.bodyPivot.position.y = airborne ? Math.sin(t * 4.5) * 0.16 : 0.12 + Math.sin(t * 4) * 0.06;
        // Smooth 3D Flight Pitch & Turn Bank!
        rig.bodyPivot.rotation.x += (flyPitch - rig.bodyPivot.rotation.x) * Math.min(1, dt * 10);
        rig.bodyPivot.rotation.z += (flyBank - rig.bodyPivot.rotation.z) * Math.min(1, dt * 10);
      }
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
