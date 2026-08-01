/* Scene 8 — blessing: โอเบดเกิด นาโอมีอิ่มเอม ลำดับพงศ์สู่ดาวิด (นางรูธ 4:13-17) */
(function () {
  'use strict';
  window.RUTH_SCENES = window.RUTH_SCENES || [];
  window.RUTH_SCENES.push({
    order: 8,
    id: 'blessing',
    title: 'พระพรบริบูรณ์',
    ref: 'นางรูธ 4:17',
    verse: 'มีบุตรชายคนหนึ่งเกิดให้แก่นาโอมี เขาตั้งชื่อเด็กนั้นว่า โอเบด ผู้เป็นบิดาของเจสซี ซึ่งเป็นบิดาของดาวิด',
    narration: 'นาโอมีผู้เคยว่างเปล่าได้อุ้มหลานไว้แนบอก เด็กชายโอเบด — ปู่ของดาวิด บรรพบุรุษของพระเมสสิยาห์',
    duration: 30,

    build() {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(46, innerWidth / innerHeight, 0.1, 400);
      camera.position.set(14, 6.5, 18);

      // golden hour — the emotional peak, everything bathed in gold
      H.lighting(scene, {
        skyTop: 0x6a4a72, skyBottom: 0xe8a85e,
        fog: { color: 0xe8a85e, near: 60, far: 200 },
        sun: { pos: [-35, 16, 20], color: 0xffb877, intensity: 1.35 },
        hemi: { sky: 0xd8a068, ground: 0x8a6a44, intensity: 0.4 },
      });

      const sun = H.makeSun(0xffd9a0, 4.5);
      sun.position.set(-60, 14, 60);
      scene.add(sun);

      scene.add(H.makeGround(220, H.C.sand, { amp: 1.4, flatRadius: 22 }));

      // the great olive tree — image of the family tree
      const tree = H.makeTree('olive');
      tree.position.set(-3, 0, -3);
      tree.scale.setScalar(2.6);
      scene.add(tree);

      // golden barley field behind — the harvest that fed them all
      const field = H.makeGrainField({ count: 2000, area: [90, 50], center: [0, -20], color: H.C.barley, height: 1.25 });
      scene.add(field);

      // Bethlehem on the horizon + edge trees: home, restored
      const town = H.makeTown(9, 10);
      town.position.set(20, 0.3, -48);
      scene.add(town);
      H.scatter(scene, () => H.makeTree('olive'), 5, [80, 16], [8, 24], 14);
      H.scatter(scene, () => H.makeSheaf(), 6, [24, 8], [3, 6], 3);

      // Naomi seated on a rock under the tree, holding baby Obed
      const rock = H.makeRock(0.5);
      rock.position.set(-2.6, 0.05, -1.2);
      scene.add(rock);
      const naomi = H.makeCharacter('womanC', { clip: /SitIdle/, timeScale: 0.7, scale: 0.95, tintAll: { color: 0x4a4e69, amount: 0.35 }, name: 'นาโอมี + โอเบด' });
      naomi.position.set(-2.6, 0.35, -1.2); // lifted so the seated pose rests on the rock
      naomi.rotation.y = 0.5; // turned toward the warm light
      scene.add(naomi);

      // baby Obed — a small bundle resting on her lap
      const baby = new THREE.Group();
      const bundle = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.2, 3, 8), H.mat(0xf0e2c8));
      bundle.rotation.z = 1.25; bundle.castShadow = true; baby.add(bundle);
      const babyHead = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), H.mat(H.C.skin));
      babyHead.position.set(-0.2, 0.02, 0.02); baby.add(babyHead);
      baby.position.set(0, 0.55, 0.35);
      naomi.add(baby); // rides on Naomi's lap

      // Ruth and Boaz close on either side, angled inward
      const ruth = H.makeCharacter('womanB', { clip: /Idle_Neutral/, timeScale: 0.85, startAt: 0.6, tint: H.C.ruth, scale: 0.96, name: 'รูธ' });
      ruth.position.set(-4.4, 0, -0.4);
      ruth.rotation.y = 0.9;
      scene.add(ruth);
      const boaz = H.makeCharacter('wizard', { clip: /Idle_Neutral/, timeScale: 0.75, startAt: 1.2, scale: 1.06, name: 'โบอาส' });
      boaz.position.set(-0.7, 0, -0.6);
      boaz.rotation.y = -0.9;
      scene.add(boaz);

      // townswomen in a loose arc behind — "ขอให้ทารกนี้มีชื่อเสียงในอิสราเอล"
      const women = [];
      const wSpots = [[-6.2, 2.4], [-3.8, 3.6], [-1.0, 3.4], [1.6, 2.0]];
      const wDefs = [
        ['womanB', { clip: /Wave/, timeScale: 0.8, startAt: 0.3, tint: 0xd8c8a8 }],
        ['womanA', { clip: /Idle_Neutral/, timeScale: 0.9, startAt: 0.8, tint: 0xc8b090 }],
        ['womanA', { clip: /Idle_Neutral/, timeScale: 0.85, startAt: 1.1, tint: 0xd0bd98 }],
        ['womanA', { clip: /Idle_Neutral/, timeScale: 0.75, startAt: 1.5, tint: 0xd8c8a8 }],
      ];
      for (let i = 0; i < 4; i++) {
        const [key, o] = wDefs[i];
        o.scale = 0.88 + (i % 2) * 0.06;
        const w = H.makeCharacter(key, o);
        w.position.set(wSpots[i][0], 0, wSpots[i][1]);
        w.rotation.y = Math.atan2(-2.6 - wSpots[i][0], -1.2 - wSpots[i][1]) + Math.PI;
        scene.add(w); women.push(w);
      }
      const cast = [naomi, ruth, boaz, ...women];

      // rising golden light-seeds — blessing ascending
      const seeds = H.makeParticles({ count: 90, color: 0xffd98a, size: 0.2, opacity: 0.9, box: [16, 10, 16], center: [0, 5, -1] });
      scene.add(seeds);

      // soft gold lift on the faces under the tree
      const glow = new THREE.PointLight(0xffd9a0, 0.5, 18, 2);
      glow.position.set(-2.6, 3, 1);
      scene.add(glow);

      const clouds = H.makeClouds(5, 28, 120);
      scene.add(clouds);

      // three names ascending above the tree: โอเบด → เจสซี → ดาวิด
      function makeNameSprite(text) {
        const cv = document.createElement('canvas'); cv.width = 512; cv.height = 192;
        const g = cv.getContext('2d');
        g.font = '600 64px "Sukhumvit Set", sans-serif';
        g.fillStyle = '#ffe2a0';
        g.textAlign = 'center'; g.textBaseline = 'middle';
        g.shadowColor = 'rgba(255,190,90,0.85)'; g.shadowBlur = 24;
        g.fillText(text, 256, 96);
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({
          map: new THREE.CanvasTexture(cv), transparent: true, opacity: 0, depthWrite: false,
        }));
        sp.scale.set(3.4, 1.28, 1);
        return sp;
      }
      const nameDefs = [
        { text: 'โอเบด', y: 6.5, start: 8 },
        { text: 'เจสซี', y: 8.2, start: 12 },
        { text: 'ดาวิด', y: 10.2, start: 16 },
      ];
      const names = nameDefs.map((d, i) => {
        const sp = makeNameSprite(d.text);
        sp.position.set(-3 + (i % 2 ? 0.4 : -0.3), d.y, -3);
        sp.userData.baseY = d.y;
        sp.userData.start = d.start;
        scene.add(sp);
        return sp;
      });

      return {
        scene, camera,
        path: [
          { p: [14, 6.5, 18], l: [-3, 2.2, -3] },     // warm wide: tree, family, golden field
          { p: [5, 3.4, 9.5], l: [-2.6, 1.4, -1.2] }, // drift in through the gathering
          { p: [-1.2, 1.9, 2.6], l: [-2.6, 1.0, -1.2] }, // close: Naomi and the child
          { p: [3.5, 4.5, 11], l: [-3, 9, -3] },      // pull back, tilt up — the names ascend
        ],
        update(t, dt) {
          field.userData.setTime(t);
          clouds.userData.drift(dt);
          seeds.userData.update(dt, t);
          cast.forEach(c => c.userData.tick(dt, t));
          // the genealogy rises: fade in at 8s / 12s / 16s, drifting upward 0.05/s
          for (let i = 0; i < names.length; i++) {
            const sp = names[i], start = sp.userData.start;
            sp.material.opacity = THREE.MathUtils.clamp((t - start) / 3, 0, 0.9);
            sp.position.y = sp.userData.baseY + Math.max(0, t - start) * 0.05;
          }
        },
      };
    },
  });
})();
