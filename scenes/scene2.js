/* Scene 2 — moab: สิบปีในโมอับ สามีและบุตรตาย เหลือหญิงม่ายสามคน (นางรูธ 1:5) */
(function () {
  'use strict';
  window.RUTH_SCENES = window.RUTH_SCENES || [];
  window.RUTH_SCENES.push({
    order: 2,
    id: 'moab',
    title: 'สิบปีในโมอับ',
    ref: 'นางรูธ 1:5',
    verse: 'แล้วมาห์โลนและคิลิโอนก็ตาย เหลือแต่นาโอมีที่ต้องอยู่อย่างไม่มีสามีและบุตรชายทั้งสอง',
    narration: 'สิบปีในโมอับจบลงด้วยหลุมศพสามหลุม เหลือหญิงม่ายสามคนกับอนาคตที่ว่างเปล่า',
    duration: 24,

    build() {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(46, innerWidth / innerHeight, 0.1, 400);
      camera.position.set(-18, 13, 24);

      // cold overcast grief
      H.lighting(scene, {
        skyTop: 0x3e4a63, skyBottom: 0x76839a,
        fog: { color: 0x76839a, near: 55, far: 185 },
        sun: { pos: [-20, 30, 25], color: 0xaebad2, intensity: 0.95 },
        hemi: { sky: 0x76839a, ground: 0x4e4c42, intensity: 0.33 },
      });

      // colder earth, higher lonely hills all around
      scene.add(H.makeGround(220, 0x847e66, { amp: 2.4, flatRadius: 16 }));

      // gentle rise the graves rest on
      const rise = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), H.mat(0x7a745e));
      rise.scale.set(1.15, 0.045, 0.85);
      rise.position.set(0, 0, -3.5);
      rise.receiveShadow = true;
      scene.add(rise);

      // three graves in a neat row, headstones facing the women
      const graves = [];
      [-2.1, 0, 2.1].forEach((x, i) => {
        const gr = H.makeGrave();
        gr.position.set(x, 0.5, -5);
        gr.rotation.y = Math.PI + (i - 1) * 0.04;
        scene.add(gr); graves.push(gr);
      });

      // three widows standing before them, backs mostly to camera
      const naomi = H.makeCharacter('womanA', { clip: /Idle_Neutral/, timeScale: 0.62, tint: H.C.naomi, scale: 0.95, name: 'นาโอมี' });
      naomi.position.set(0, 0.54, -1.5);
      naomi.rotation.y = Math.PI;
      const ruth = H.makeCharacter('womanB', { clip: /Idle_Neutral/, timeScale: 0.68, startAt: 0.7, tint: H.C.ruth, scale: 0.96, name: 'รูธ' });
      ruth.position.set(2.0, 0.53, -1.2);
      ruth.rotation.y = Math.PI - 0.18;
      const orpah = H.makeCharacter('womanB', { clip: /Idle_Neutral/, timeScale: 0.65, startAt: 1.3, tint: 0x7d6b57, scale: 0.94, name: 'โอรปาห์' });
      orpah.position.set(-2.0, 0.53, -1.2);
      orpah.rotation.y = Math.PI + 0.2;
      const widows = [naomi, ruth, orpah];
      widows.forEach(w => scene.add(w));

      // memorial grove of cypresses behind the graves
      H.scatter(scene, () => H.makeTree('cypress'), 7, [30, 9], [0, -17], 3);

      // a few grey rocks — near frame edge and scattered on the slopes
      const rockNear = H.makeRock(0.7, 0x8f8b80); rockNear.position.set(4.6, 0.1, 2.8); scene.add(rockNear);
      const rockFar = H.makeRock(1.0, 0x877f70); rockFar.position.set(-6.5, 0, -9); scene.add(rockFar);
      H.scatter(scene, (i) => H.makeRock(0.35 + (i % 3) * 0.2, 0x8f8b80), 10, [70, 60], [0, -6], 9);

      // slow drizzle in a tall box — pulled down each frame so wraparound reads as rain
      const drizzle = H.makeParticles({
        count: 200, box: [44, 14, 44], center: [0, 6.5, -2],
        color: 0xcfd8e0, size: 0.07, opacity: 0.45,
      });
      scene.add(drizzle);
      const drizzlePos = drizzle.geometry.attributes.position;

      // faint mist clinging to the ground
      const mist = H.makeParticles({
        count: 90, box: [52, 2.2, 52], center: [0, 1.0, -4],
        color: 0xd8dee6, size: 0.55, opacity: 0.14,
      });
      scene.add(mist);

      // heavy grey clouds drifting over the valley
      const clouds = H.makeClouds(4, 24, 100);
      clouds.traverse(o => {
        if (o.isMesh) { o.material.color.setHex(0xb4bbc7); o.material.opacity = 0.75; }
      });
      scene.add(clouds);

      return {
        scene, camera,
        path: [
          { p: [-18, 13, 24], l: [0, 1.5, -10] },   // far high wide: the empty valley
          { p: [-7, 7, 12], l: [0, 1, -5] },        // slow push toward the rise
          { p: [2.6, 3.4, 2.6], l: [0, 1, -5] },    // drifting in over the graves
          { p: [1.4, 2.1, 1.9], l: [-0.3, 1.1, -5] }, // close beside the widows, still
        ],
        update(t, dt) {
          // the three women barely move — slow grieving idles
          widows.forEach(w => w.userData.tick(dt, t));
          // drizzle: constant fall + built-in drift/wrap
          for (let i = 0; i < 200; i++) drizzlePos.setY(i, drizzlePos.getY(i) - 2.4 * dt);
          drizzle.userData.update(dt, t);
          mist.userData.update(dt, t * 0.5);
          clouds.userData.drift(dt);
        },
      };
    },
  });
})();
