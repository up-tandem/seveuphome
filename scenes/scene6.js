/* Scene 6 — threshing: ลานนวดข้าวยามค่ำคืน "กางชายเสื้อคลุม" (นางรูธ 3:9) */
(function () {
  'use strict';
  window.RUTH_SCENES = window.RUTH_SCENES || [];
  window.RUTH_SCENES.push({
    order: 6,
    id: 'threshing',
    title: 'ลานนวดข้าวยามค่ำคืน',
    ref: 'นางรูธ 3:9',
    verse: 'ดิฉันคือรูธคนใช้ของท่านค่ะ ขอให้ท่านกางชายเสื้อคลุมของท่านห่มสาวใช้ของท่านด้วย เพราะท่านเป็นญาติสนิท',
    narration: 'กลางดึกที่ลานนวดข้าว รูธขอให้โบอาส "กางปีก" ปกป้องนาง — เหมือนที่นางเข้ามาพึ่งปีกของพระเจ้า',
    duration: 28,

    build() {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(46, innerWidth / innerHeight, 0.1, 400);
      camera.position.set(13, 12, 17);

      // deep still night — moonlight only
      H.lighting(scene, {
        skyTop: 0x0b1024, skyBottom: 0x1e2a4a,
        fog: { color: 0x1e2a4a, near: 40, far: 150 },
        sun: { pos: [-30, 35, -20], color: 0x8fa8d8, intensity: 0.35 },
        hemi: { sky: 0x33406a, ground: 0x14181f, intensity: 0.42 },
      });

      // stars + moon live beyond the fog — keep them crisp
      const stars = H.makeStars(1000);
      stars.material.fog = false;
      scene.add(stars);
      const moon = H.makeMoon();
      moon.position.set(-38, 34, -55);
      moon.traverse((o) => { if (o.material) o.material.fog = false; });
      scene.add(moon);

      // dark rolling land around the floor
      scene.add(H.makeGround(220, 0x37332c, { amp: 1.5, flatRadius: 16 }));

      // the threshing floor — a flat stone disc, stage of the whole scene
      const floor = new THREE.Mesh(new THREE.CylinderGeometry(9, 9.6, 0.35, 28), H.mat(H.C.stoneDark));
      floor.position.y = 0.17;
      floor.receiveShadow = true;
      scene.add(floor);

      // grain heaps of the winnowed harvest (built-in y offset + disc height)
      const heapBig = H.makeGrainHeap(2.6);
      heapBig.position.set(-3.5, 2.6 * 0.31 + 0.35, -2);
      scene.add(heapBig);
      const heapSmall = H.makeGrainHeap(1.8);
      heapSmall.position.set(3, 1.8 * 0.31 + 0.35, -4);
      scene.add(heapSmall);

      // Boaz asleep at the base of the big heap — Death clip clamped at its
      // final frame (startAt 8, once) reads as a man lying flat on his back
      const boaz = H.makeCharacter('man', { clip: /Death/, once: true, startAt: 8, name: 'โบอาส' });
      boaz.position.set(-1.15, 0.35, -0.15); // on the disc, where the bedroll lay
      // the Death fall drops him along local -Z; +PI/2 lays the body alongside
      // the heap's base (head toward the heap, feet toward the lamp)
      boaz.rotation.y = Math.PI / 2 - 0.3;
      scene.add(boaz);

      // Ruth kneeling near his feet — seated low on the floor, asking for the covering wing
      const ruth = H.makeCharacter('womanC', { clip: /SitIdle/, timeScale: 0.6, startAt: 0.5, scale: 0.9, tintAll: { color: H.C.ruth, amount: 0.3 }, name: 'รูธ' });
      ruth.position.set(0.75, 0.35, 0.9); // seated ON the disc near his feet, clear of the heap
      ruth.rotation.y = -2.0; // facing the sleeping Boaz
      scene.add(ruth);

      // a small oil lamp — the only warm point in the blue night
      const lamp = new THREE.Group();
      const lampBody = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.2, 8), H.mat(0x8a5a30));
      lampBody.position.y = 0.45;
      lamp.add(lampBody);
      const flameCone = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 6), new THREE.MeshBasicMaterial({ color: 0xffc76a }));
      flameCone.position.y = 0.61;
      lamp.add(flameCone);
      const flameGlow = H.makeGlowSprite(0xffb066, 1.0);
      flameGlow.position.y = 0.62;
      lamp.add(flameGlow);
      lamp.position.set(1.5, 0, 1);
      scene.add(lamp);
      const lampLight = H.makeCampfireLight(0xffb066, 1.3, 9);
      lampLight.position.set(1.5, 0.9, 1);
      scene.add(lampLight);

      // fireflies drifting over the floor
      const fireflies = H.makeParticles({ count: 60, color: 0xd8ffa0, size: 0.14, opacity: 0.8, box: [24, 4, 24], center: [0, 1.8, 0] });
      scene.add(fireflies);

      // olive trees as dark silhouettes ringing the floor
      [[-17, -9], [15, -12], [18, 6], [-14, 10], [10, -17]].forEach(([x, z], i) => {
        const tr = H.makeTree('olive');
        tr.traverse((o) => { if (o.isMesh) o.material.color.multiplyScalar(0.35); });
        tr.position.set(x, 0, z);
        tr.rotation.y = i * 1.7;
        tr.scale.setScalar(1.25 + (i % 3) * 0.2);
        scene.add(tr);
      });

      // barley left standing beyond the floor, swaying faintly in the night wind
      const nightField = H.makeGrainField({ count: 900, area: [90, 26], center: [0, -26], color: 0x6a5a30, height: 0.8 });
      scene.add(nightField);

      // foreground props: sheaves on the disc, worn rocks at the rim
      [[5.6, -2.8], [-5.2, 3.2], [6.2, 1.6]].forEach(([x, z], i) => {
        const sh = H.makeSheaf();
        sh.position.set(x, 0.35, z);
        sh.rotation.y = i * 2.1;
        scene.add(sh);
      });
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2 + 0.4;
        const rk = H.makeRock(0.28 + (i % 3) * 0.14, 0x6f6553);
        rk.position.set(Math.cos(a) * (10.2 + (i % 2) * 0.9), 0, Math.sin(a) * (10.2 + (i % 2) * 0.9));
        scene.add(rk);
      }

      return {
        scene, camera,
        path: [
          { p: [13, 12, 17], l: [0, 1, -3] },        // high wide: moonlit floor under stars
          { p: [10, 7.5, 10], l: [-0.5, 1, -2] },    // slow descending arc
          { p: [6.5, 3.6, 6.5], l: [-0.3, 0.9, -1.5] }, // gliding in past the heaps
          { p: [3.4, 1.6, 2.7], l: [-0.6, 0.7, -0.9] }, // low intimate: lamp-lit Ruth beside Boaz, moon beyond
        ],
        update(t, dt) {
          stars.userData.twinkle(t);
          lampLight.userData.flicker(t);
          fireflies.userData.update(dt, t);
          nightField.userData.setTime(t * 0.5);
          boaz.userData.tick(dt, t);
          ruth.userData.tick(dt, t);
          // the flame answers the light's flicker
          flameGlow.scale.setScalar(0.85 + Math.sin(t * 9.7) * 0.07 + Math.sin(t * 23.3) * 0.05);
          flameCone.scale.y = 1 + Math.sin(t * 9.7 + 1) * 0.12;
        },
      };
    },
  });
})();
