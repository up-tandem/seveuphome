/* helpers.js — shared art direction + builders for the Ruth 3D story.
   Loaded after three.min.js (global THREE). Exposes window.H. */
(function () {
  const H = {};

  /* ---------- palette (keep every scene inside these tones) ---------- */
  H.C = {
    sand: 0xd9b98c, sandDark: 0xb99a6b, earth: 0x9c7a52, road: 0xcbb492,
    barley: 0xd9a441, barleyLight: 0xe8c46a, wheat: 0xc98f3d,
    olive: 0x7d8f5a, oliveDark: 0x5c6b40, cypress: 0x4a5d3a,
    stone: 0xb7a98f, stoneDark: 0x8f826b, wall: 0xcfc0a2,
    naomi: 0x4a4e69, ruth: 0xb5654a, ruthShawl: 0xd88c5a, boaz: 0x7a4326,
    worker: 0xcdbb97, elder: 0x8d8371, skin: 0xd8a77e,
    night: 0x141a2e, moon: 0xf4ecd8, fire: 0xffa94d,
  };

  /* ---------- materials ---------- */
  H.mat = (color, opts = {}) =>
    new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.9, metalness: 0.0, flatShading: true }, opts));

  /* ---------- lighting rig ---------- */
  // H.lighting(scene, {skyTop, skyBottom, sun:{pos,color,intensity}, hemi, fog:{color,near,far}, ambient})
  H.lighting = function (scene, o) {
    scene.background = H.gradientTexture(o.skyTop, o.skyBottom);
    if (o.fog) scene.fog = new THREE.Fog(o.fog.color, o.fog.near, o.fog.far);
    const hemi = new THREE.HemisphereLight(o.hemi?.sky ?? 0xffffff, o.hemi?.ground ?? 0x8f826b, o.hemi?.intensity ?? 0.5);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(o.sun?.color ?? 0xffffff, o.sun?.intensity ?? 1.2);
    sun.position.fromArray(o.sun?.pos ?? [30, 40, 20]);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const s = 45;
    Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 140 });
    sun.shadow.bias = -0.0006;
    scene.add(sun);
    if (o.ambient) scene.add(new THREE.AmbientLight(o.ambient.color, o.ambient.intensity));
    return { hemi, sun };
  };

  H.gradientTexture = function (top, bottom) {
    const cv = document.createElement('canvas'); cv.width = 2; cv.height = 256;
    const g = cv.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, '#' + new THREE.Color(top).getHexString());
    gr.addColorStop(1, '#' + new THREE.Color(bottom).getHexString());
    g.fillStyle = gr; g.fillRect(0, 0, 2, 256);
    const t = new THREE.CanvasTexture(cv); t.magFilter = THREE.LinearFilter;
    t.encoding = THREE.sRGBEncoding;
    return t;
  };

  /* ---------- terrain ---------- */
  // Rolling ground. noise(x,z) small deterministic bumps. holes: keep center flat.
  H.makeGround = function (size = 220, color = H.C.sand, opts = {}) {
    const seg = opts.seg ?? 80;
    const geo = new THREE.PlaneGeometry(size, size, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const amp = opts.amp ?? 1.6, flat = opts.flatRadius ?? 18;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const d = Math.hypot(x, z);
      const f = THREE.MathUtils.smoothstep(d, flat, flat + 30);
      const h = (Math.sin(x * 0.11) * Math.cos(z * 0.13) + Math.sin(x * 0.031 + z * 0.045) * 2.2) * amp * f;
      pos.setY(i, h);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, H.mat(color));
    m.receiveShadow = true;
    return m;
  };

  // A dirt road strip laid slightly above ground level, along Z axis.
  H.makeRoad = function (length = 160, width = 4.6, color = H.C.road) {
    const geo = new THREE.PlaneGeometry(width, length, 1, 24);
    geo.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geo, H.mat(color, { roughness: 1 }));
    m.position.y = 0.06;
    m.receiveShadow = true;
    return m;
  };

  /* ---------- people (low-poly, ~1.7 units tall) ---------- */
  // H.makePerson({robe, shawl, skin, scale, arms}) → group; userData.animate(t) bobs it.
  H.makePerson = function (o = {}) {
    const g = new THREE.Group();
    const robe = o.robe ?? H.C.worker, scale = o.scale ?? 1;
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.3, 7), H.mat(robe));
    body.position.y = 0.65; body.castShadow = true; g.add(body);
    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 6), H.mat(robe));
    chest.position.y = 1.28; chest.castShadow = true; g.add(chest);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 7), H.mat(o.skin ?? H.C.skin));
    head.position.y = 1.62; head.castShadow = true; g.add(head);
    if (o.shawl) {
      const sh = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.42, 7), H.mat(o.shawl));
      sh.position.y = 1.72; sh.castShadow = true; g.add(sh);
    }
    if (o.arms !== false) {
      [-1, 1].forEach(s => {
        const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.42, 2, 6), H.mat(robe));
        a.position.set(0.3 * s, 1.15, 0.05); a.rotation.z = s * 0.5; a.castShadow = true; g.add(a);
      });
    }
    g.scale.setScalar(scale);
    g.userData.baseY = 0;
    g.userData.animate = (t, speed = 1) => { g.position.y = g.userData.baseY + Math.abs(Math.sin(t * 3 * speed)) * 0.035 * speed; };
    return g;
  };

  /* ---------- flora ---------- */
  H.makeTree = function (type = 'olive') {
    const g = new THREE.Group();
    if (type === 'dead') {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, 2.2, 6), H.mat(0x6e5b44));
      t.position.y = 1.1; t.castShadow = true; g.add(t);
      [[0.5, 1.9, 0.5], [-0.45, 1.7, -0.5], [0.15, 2.2, 0.75]].forEach(([rx, y, rz], i) => {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 1.1, 5), H.mat(0x6e5b44));
        b.position.set(rx * 0.5, y, 0); b.rotation.z = rx; b.rotation.x = rz * (i % 2 ? 1 : -1); b.castShadow = true; g.add(b);
      });
    } else if (type === 'cypress') {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, 0.8, 6), H.mat(0x6e5b44));
      t.position.y = 0.4; g.add(t);
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.55, 3.2, 8), H.mat(H.C.cypress));
      c.position.y = 2.2; c.castShadow = true; g.add(c);
    } else { // olive
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.2, 6), H.mat(0x7a664c));
      t.position.y = 0.6; t.castShadow = true; g.add(t);
      const puffs = [[0, 1.7, 0, 0.75], [0.55, 1.5, 0.2, 0.5], [-0.5, 1.55, -0.15, 0.55], [0.1, 1.95, -0.4, 0.45]];
      puffs.forEach(([x, y, z, r]) => {
        const p = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), H.mat(H.C.olive));
        p.position.set(x, y, z); p.castShadow = true; g.add(p);
      });
    }
    return g;
  };

  H.makeRock = function (r = 0.6, color = H.C.stone) {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), H.mat(color));
    m.scale.y = 0.7; m.castShadow = true; m.receiveShadow = true;
    return m;
  };

  /* ---------- architecture ---------- */
  H.makeHouse = function (w = 3, h = 2.2, d = 3, color = H.C.wall) {
    const g = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), H.mat(color));
    box.position.y = h / 2; box.castShadow = true; box.receiveShadow = true; g.add(box);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w * 1.08, 0.18, d * 1.08), H.mat(H.C.stoneDark));
    roof.position.y = h + 0.09; roof.castShadow = true; g.add(roof);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.2, 0.1), H.mat(0x5c4a33));
    door.position.set(0, 0.6, d / 2 + 0.03); g.add(door);
    return g;
  };

  // Cluster of houses on a low hill — reads as "town" from a distance.
  H.makeTown = function (n = 9, radius = 12) {
    const g = new THREE.Group();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + (i % 3) * 0.4;
      const r = radius * (0.3 + 0.7 * ((i * 37) % 10) / 10);
      const hse = H.makeHouse(2 + (i % 3), 1.6 + (i % 2) * 0.9, 2 + ((i + 1) % 3));
      hse.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      hse.rotation.y = a + 1.2;
      g.add(hse);
    }
    return g;
  };

  // City gate: two square towers + lintel + wall stubs. Opening faces +Z.
  H.makeGate = function () {
    const g = new THREE.Group();
    const mat = H.mat(H.C.wall);
    [-1, 1].forEach(s => {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(2.2, 5.2, 2.6), mat);
      tower.position.set(3.1 * s, 2.6, 0); tower.castShadow = true; tower.receiveShadow = true; g.add(tower);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.4, 3.0), H.mat(H.C.stoneDark));
      cap.position.set(3.1 * s, 5.35, 0); cap.castShadow = true; g.add(cap);
      const wall = new THREE.Mesh(new THREE.BoxGeometry(9, 3.4, 1.6), mat);
      wall.position.set(8.6 * s, 1.7, 0); wall.castShadow = true; wall.receiveShadow = true; g.add(wall);
    });
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.1, 2.2), mat);
    lintel.position.set(0, 4.4, 0); lintel.castShadow = true; g.add(lintel);
    return g;
  };

  /* ---------- harvest props ---------- */
  H.makeSheaf = function () {
    const g = new THREE.Group();
    for (let i = 0; i < 7; i++) {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 1.0, 4), H.mat(H.C.barleyLight));
      const a = (i / 7) * Math.PI * 2;
      st.position.set(Math.cos(a) * 0.09, 0.5, Math.sin(a) * 0.09);
      st.rotation.z = Math.cos(a) * 0.35; st.rotation.x = Math.sin(a) * 0.35;
      g.add(st);
    }
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 6, 10), H.mat(0x9c7a52));
    tie.position.y = 0.42; tie.rotation.x = Math.PI / 2; g.add(tie);
    return g;
  };

  H.makeGrainHeap = function (r = 2.4, color = H.C.barley) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(r, r * 0.62, 24), H.mat(color));
    m.position.y = r * 0.31; m.castShadow = true; m.receiveShadow = true;
    return m;
  };

  /* Wind-swaying instanced grain field (GPU sway — cheap).
     H.makeGrainField({count, area:[w,d], center:[x,z], color, height}) → mesh (+ mesh.userData.setTime(t)) */
  H.makeGrainField = function (o = {}) {
    const count = o.count ?? 2600;
    const [aw, ad] = o.area ?? [60, 40];
    const [cx, cz] = o.center ?? [0, 0];
    const h = o.height ?? 1.25;
    const geo = new THREE.CylinderGeometry(0.012, 0.028, h, 3, 2);
    geo.translate(0, h / 2, 0);
    const mat = H.mat(o.color ?? H.C.barley, { flatShading: false });
    mat.userData.uTime = { value: 0 };
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = mat.userData.uTime;
      sh.vertexShader = ('uniform float uTime;\n' + sh.vertexShader).replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float wPh = float(gl_InstanceID) * 0.37;
         float bend = sin(uTime * 1.6 + wPh) * 0.5 + sin(uTime * 0.53 + wPh * 1.7) * 0.5;
         transformed.x += bend * 0.16 * (position.y / ${h.toFixed(2)});`
      );
    };
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      dummy.position.set(cx + (Math.random() - 0.5) * aw, 0, cz + (Math.random() - 0.5) * ad);
      dummy.rotation.y = Math.random() * Math.PI;
      const s = 0.75 + Math.random() * 0.5;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.castShadow = false; mesh.receiveShadow = true;
    mesh.userData.setTime = (t) => { mat.userData.uTime.value = t; };
    return mesh;
  };

  /* ---------- sky props ---------- */
  H.makeSun = function (color = 0xffe9b0, r = 4) {
    const g = new THREE.Group();
    const core = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshBasicMaterial({ color }));
    g.add(core);
    g.add(H.makeGlowSprite(color, r * 6));
    return g;
  };
  H.makeMoon = function (r = 2.4) {
    const g = new THREE.Group();
    const core = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshBasicMaterial({ color: H.C.moon }));
    g.add(core);
    g.add(H.makeGlowSprite(0xdfe8ff, r * 5));
    return g;
  };
  H.makeGlowSprite = function (color, size) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    const g2 = cv.getContext('2d');
    const gr = g2.createRadialGradient(64, 64, 4, 64, 64, 64);
    const c = '#' + new THREE.Color(color).getHexString();
    gr.addColorStop(0, c + 'cc'); gr.addColorStop(0.4, c + '44'); gr.addColorStop(1, c + '00');
    g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128);
    const glowTex = new THREE.CanvasTexture(cv); glowTex.encoding = THREE.sRGBEncoding;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false }));
    sp.scale.setScalar(size);
    return sp;
  };

  H.makeStars = function (count = 900, radius = 160) {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(radius);
      v.y = Math.abs(v.y) * 0.9 + 8;
      pos.set([v.x, v.y, v.z], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const m = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.7, sizeAttenuation: true, transparent: true, opacity: 0.9, map: H.dotTexture(), alphaTest: 0.02, depthWrite: false }));
    m.userData.twinkle = (t) => { m.material.opacity = 0.75 + Math.sin(t * 0.8) * 0.15; };
    return m;
  };

  H.makeClouds = function (n = 5, y = 26, spread = 90) {
    const g = new THREE.Group();
    for (let i = 0; i < n; i++) {
      const c = new THREE.Group();
      const k = 2 + (i % 3);
      for (let j = 0; j < k + 2; j++) {
        const s = new THREE.Mesh(new THREE.SphereGeometry(2 + (j % 3), 8, 6),
          new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, transparent: true, opacity: 0.85, flatShading: true }));
        s.position.set(j * 2.2 - k, (j % 2) * 0.8, (j % 3) * 0.9);
        c.add(s);
      }
      // keep clouds on an outer ring so camera paths never clip through them
      const ang = Math.random() * Math.PI * 2;
      const rad = spread * 0.35 + Math.random() * spread * 0.25;
      c.position.set(Math.cos(ang) * rad, y + (Math.random() - 0.5) * 6, Math.sin(ang) * rad);
      c.userData.speed = 0.25 + Math.random() * 0.3;
      g.add(c);
    }
    g.userData.drift = (dt) => g.children.forEach(c => {
      c.position.x += c.userData.speed * dt;
      if (c.position.x > spread / 2 + 15) c.position.x = -spread / 2 - 15;
    });
    return g;
  };

  /* soft round dot texture shared by all point clouds (kills the square-pixel look) */
  H._dotTex = null;
  H.dotTexture = function () {
    if (H._dotTex) return H._dotTex;
    const cv = document.createElement('canvas'); cv.width = cv.height = 64;
    const g = cv.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.5, 'rgba(255,255,255,.6)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    H._dotTex = new THREE.CanvasTexture(cv);
    return H._dotTex;
  };

  /* Floating particles (dust motes / fireflies). update(dt) drifts them in a box. */
  H.makeParticles = function (o = {}) {
    const count = o.count ?? 120;
    const box = o.box ?? [30, 8, 30];
    const center = o.center ?? [0, 3, 0];
    const pos = new Float32Array(count * 3);
    const vel = [];
    for (let i = 0; i < count; i++) {
      pos.set([center[0] + (Math.random() - 0.5) * box[0], center[1] + (Math.random() - 0.5) * box[1], center[2] + (Math.random() - 0.5) * box[2]], i * 3);
      vel.push(new THREE.Vector3((Math.random() - 0.5) * 0.3, (Math.random() - 0.2) * 0.15, (Math.random() - 0.5) * 0.3));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const m = new THREE.Points(geo, new THREE.PointsMaterial({
      color: o.color ?? 0xfff2cc, size: o.size ?? 0.16, transparent: true, opacity: o.opacity ?? 0.7, sizeAttenuation: true, depthWrite: false,
      map: H.dotTexture(), alphaTest: 0.02,
    }));
    m.userData.update = (dt, t) => {
      const p = geo.attributes.position;
      for (let i = 0; i < count; i++) {
        let x = p.getX(i) + vel[i].x * dt, y = p.getY(i) + vel[i].y * dt + Math.sin(t + i) * 0.002, z = p.getZ(i) + vel[i].z * dt;
        if (x < center[0] - box[0] / 2) x = center[0] + box[0] / 2; if (x > center[0] + box[0] / 2) x = center[0] - box[0] / 2;
        if (y < center[1] - box[1] / 2) y = center[1] + box[1] / 2; if (y > center[1] + box[1] / 2) y = center[1] - box[1] / 2;
        if (z < center[2] - box[2] / 2) z = center[2] + box[2] / 2; if (z > center[2] + box[2] / 2) z = center[2] - box[2] / 2;
        p.setXYZ(i, x, y, z);
      }
      p.needsUpdate = true;
    };
    return m;
  };

  /* ---------- misc ---------- */
  H.makeGrave = function () {
    const g = new THREE.Group();
    const mound = new THREE.Mesh(new THREE.SphereGeometry(0.8, 10, 8), H.mat(H.C.earth));
    mound.scale.set(1, 0.32, 0.62); mound.position.y = 0.1; mound.castShadow = true; g.add(mound);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.85, 0.14), H.mat(H.C.stoneDark));
    slab.position.set(0, 0.5, -0.55); slab.rotation.x = -0.12; slab.castShadow = true; g.add(slab);
    return g;
  };

  H.makeCampfireLight = function (color = 0xffa94d, intensity = 1.6, dist = 12) {
    const l = new THREE.PointLight(color, intensity, dist, 2);
    l.userData.flicker = (t) => { l.intensity = intensity * (0.85 + Math.sin(t * 9.7) * 0.08 + Math.sin(t * 23.3) * 0.07); };
    return l;
  };

  /* ---------- animated GLB characters (Quaternius, CC0/CC-BY via poly.pizza) ---------- */
  // Cast keys → model files. Each GLB is rigged with embedded animation clips.
  H.CHARS = {
    womanA: 'models/woman-a.glb',   // CharacterArmature set (Idle_Neutral, Walk, Wave, ...)
    womanB: 'models/woman-b.glb',   // CharacterArmature set (Idle_Neutral, Walk, Wave, ...)
    womanC: 'models/woman-c.glb',   // Armature set (Idle, Walking, PickUp, SitIdle, Sitting)
    man:    'models/man-a.glb',     // Armature set (Idle, Walk, Run, Working)
    wizard: 'models/wizard.glb',    // robed male (Idle_Neutral, Walk, Spell, ...)
    hooded: 'models/hooded.glb',    // hooded traveler (Idle_Neutral, Walk, ...)
  };
  H._chars = {};   // key → { scene, clips, norm }  (norm scales model to ~1.7 world units)

  // Preload every cast model. Returns a promise; safe to call once at startup.
  H.preloadCharacters = function (onProgress) {
    const loader = new THREE.GLTFLoader();
    const keys = Object.keys(H.CHARS);
    let done = 0;
    return Promise.all(keys.map(key => new Promise((resolve) => {
      const finish = (gltf) => {
        if (gltf) {
          const root = gltf.scene;
          const box = new THREE.Box3().setFromObject(root);
          const h = Math.max(0.001, box.max.y - box.min.y);
          H._chars[key] = { scene: root, clips: gltf.animations || [], norm: 1.7 / h };
        }
        done++; onProgress && onProgress(done, keys.length);
        resolve();
      };
      const src = (window.RUTH_MODELS_INLINE && window.RUTH_MODELS_INLINE[key]) || H.CHARS[key];
      loader.load(src, finish, undefined, () => finish(null)); // missing model → procedural fallback
    })));
  };

  /* Floating name tag above a character's head (Thai text, soft pill). */
  H.makeNameTag = function (text, o = {}) {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 160;
    const g = cv.getContext('2d');
    g.font = '600 62px "Sukhumvit Set", "Thonburi", sans-serif';
    const w = Math.min(480, g.measureText(text).width + 70);
    g.fillStyle = 'rgba(8,8,14,0.55)';
    g.beginPath(); g.roundRect((512 - w) / 2, 28, w, 104, 52); g.fill();
    g.fillStyle = o.color || '#ffe2a0';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, 256, 82);
    const tex = new THREE.CanvasTexture(cv); tex.encoding = THREE.sRGBEncoding;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: o.opacity ?? 0.92 }));
    sp.scale.set(1.35, 0.42, 1);
    return sp;
  };

  // Instantiate a cast member. Falls back to makePerson if the GLB didn't load.
  // opts: { clip: /regex or string/, scale, once, timeScale, name: 'ชื่อ' (floating label),
  //         tint: 0xrrggbb (cloth only), tintAll: {color, amount} (whole model, weak) }
  H.makeCharacter = function (key, opts = {}) {
    const src = H._chars[key];
    if (!src) {
      const p = H.makePerson(opts.fallback || {});
      p.userData.tick = (dt, t) => p.userData.animate(t || 0, 1);
      p.userData.play = () => {};
      return p;
    }
    const inst = THREE.SkeletonUtils.clone(src.scene);
    const stripRe = opts.strip === false ? null
      : (opts.strip || /sword|staff|weapon|axe|shield|bow_|gun|knife|hat|shoulderpad/i);
    inst.traverse(o => {
      if (o.isMesh || o.isSkinnedMesh) {
        o.castShadow = true;
        o.frustumCulled = false; // skinned bounds are unreliable; scenes are small
        if (stripRe && stripRe.test(o.name)) { o.visible = false; return; }
        // tint cloth only — never skin/hair/face, never single-texture materials
        if (opts.tint && o.material && !/skin|hair|face|texture|material/i.test(o.material.name || '')) {
          o.material = o.material.clone();
          o.material.color.lerp(new THREE.Color(opts.tint), 0.7);
        }
        // weak whole-model wash (for single-material models like womanC/man)
        if (opts.tintAll && o.material) {
          o.material = o.material.clone();
          o.material.color.lerp(new THREE.Color(opts.tintAll.color ?? opts.tintAll), opts.tintAll.amount ?? 0.3);
        }
      }
    });
    const g = new THREE.Group();
    g.add(inst);
    const s = src.norm * (opts.scale ?? 1);
    inst.scale.setScalar(s);
    const mixer = new THREE.AnimationMixer(inst);
    g.userData.mixer = mixer;
    g.userData.play = (pattern, o2 = {}) => {
      const re = pattern instanceof RegExp ? pattern : new RegExp(pattern, 'i');
      const clip = src.clips.find(c => re.test(c.name));
      if (!clip) return null;
      mixer.stopAllAction();
      const action = mixer.clipAction(clip);
      if (o2.once) { action.setLoop(THREE.LoopOnce); action.clampWhenFinished = true; }
      action.timeScale = o2.timeScale ?? 1;
      if (o2.startAt) { action.play(); mixer.update(o2.startAt); return action; }
      action.play();
      return action;
    };
    g.userData.tick = (dt) => mixer.update(dt);
    if (opts.clip) g.userData.play(opts.clip, opts);
    if (opts.name) {
      const tag = H.makeNameTag(opts.name);
      tag.position.y = 2.02 * (opts.scale ?? 1);
      g.add(tag);
    }
    return g;
  };

  /* scatter(fn, n, area, [cx, cz], avoidRadius) — place n copies of fn() randomly */
  H.scatter = function (parent, fn, n, area, center = [0, 0], avoid = 0) {
    for (let i = 0; i < n; i++) {
      let x, z, tries = 0;
      do {
        x = center[0] + (Math.random() - 0.5) * area[0];
        z = center[1] + (Math.random() - 0.5) * area[1];
        tries++;
      } while (Math.hypot(x - center[0], z - center[1]) < avoid && tries < 20);
      const o = fn(i);
      o.position.x = x; o.position.z = z;
      o.rotation.y = Math.random() * Math.PI * 2;
      parent.add(o);
    }
  };

  window.H = H;
})();
