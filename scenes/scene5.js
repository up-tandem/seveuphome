/* Scene 5 — gleaning: รูธเก็บข้าวตกในนาของโบอาส (นางรูธ 2:8-12) */
(function () {
  'use strict';
  window.RUTH_SCENES = window.RUTH_SCENES || [];
  window.RUTH_SCENES.push({
    order: 5,
    id: 'gleaning',
    title: 'ทุ่งนาของโบอาส',
    ref: 'นางรูธ 2:12',
    verse: 'ขอพระยาห์เวห์ทรงตอบแทนการกระทำของเจ้า และขอให้พระยาห์เวห์พระเจ้าของอิสราเอล ซึ่งเจ้าเข้ามาพึ่งพระบารมีของพระองค์นั้น ประทานบำเหน็จบริบูรณ์แก่เจ้า',
    narration: '"เผอิญ" รูธเข้ามาในนาของโบอาส ญาติของนาโอมี — ในเรื่องนี้ไม่มีคำว่าบังเอิญ มีแต่การทรงนำที่มองไม่เห็น',
    duration: 28,

    build() {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 400);
      camera.position.set(0, 8, 26);

      // saturated harvest noon
      H.lighting(scene, {
        skyTop: 0x3579c2, skyBottom: 0xa8cbe2,
        fog: { color: 0xa8cbe2, near: 90, far: 250 },
        sun: { pos: [24, 48, 18], color: 0xffedc0, intensity: 1.6 },
        hemi: { sky: 0xa8cbe2, ground: 0x9a7638, intensity: 0.45 },
      });

      scene.add(H.makeGround(220, H.C.sand, { amp: 1.4, flatRadius: 26 }));

      // the golden field — main character of the frame
      const field = H.makeGrainField({ count: 3200, area: [80, 55], center: [0, -16], color: H.C.barley, height: 1.25 });
      scene.add(field);

      // stubble strip where reapers already passed (short pale rows)
      const stubble = H.makeGrainField({ count: 900, area: [60, 14], center: [0, 6], color: 0xd8c48a, height: 0.35 });
      scene.add(stubble);

      // sheaves standing along the cut line
      H.scatter(scene, () => H.makeSheaf(), 14, [52, 10], [0, 3], 2);

      // olive trees at the field edge + a rock for Boaz's lookout
      H.scatter(scene, () => H.makeTree('olive'), 7, [90, 20], [0, 26], 12);
      const rock = H.makeRock(1.1); rock.position.set(9, 0, 9); scene.add(rock);

      // clouds drifting
      const clouds = H.makeClouds(6, 36, 150);
      scene.add(clouds);

      // Ruth gleaning (PickUp loop), workers reaping ahead (Working), Boaz watching
      const ruth = H.makeCharacter('womanC', { clip: /PickUp/, timeScale: 0.55, tintAll: { color: H.C.ruth, amount: 0.3 }, name: 'รูธ' });
      ruth.position.set(2.5, 0, 4.5);
      ruth.rotation.y = 0.6;
      scene.add(ruth);

      const boaz = H.makeCharacter('wizard', { clip: /Idle_Neutral/, timeScale: 0.8, scale: 1.06, name: 'โบอาส' });
      boaz.position.set(8.2, 0, 7.5);
      boaz.rotation.y = -2.4; // facing Ruth
      scene.add(boaz);

      const workers = [];
      for (let i = 0; i < 5; i++) {
        const w = H.makeCharacter('man', { clip: /Working/, timeScale: 0.85 + (i % 3) * 0.1, startAt: i * 0.7, scale: 0.96 + (i % 2) * 0.06 });
        w.position.set(-14 + i * 6.4, 0, -6 - (i % 2) * 2.5);
        w.rotation.y = Math.PI + 0.3 * (i % 3 - 1);
        scene.add(w); workers.push(w);
      }
      const cast = [ruth, boaz, ...workers];

      // floating chaff/dust sparkle in the sunlight
      const chaff = H.makeParticles({ count: 140, box: [46, 5, 30], center: [0, 2, -2], color: 0xfff0b8, size: 0.12, opacity: 0.65 });
      scene.add(chaff);

      return {
        scene, camera,
        path: [
          { p: [-20, 11, 26], l: [0, 1, -12] },     // wide golden vista
          { p: [-8, 4.5, 15], l: [1, 1, 0] },       // sweep across the stubble line
          { p: [5.5, 2.1, 9.5], l: [2.5, 1.1, 4.5] }, // close: Ruth gleaning
          { p: [9.5, 2.6, 11.5], l: [5, 1.3, 6] },  // Boaz + Ruth in one frame — the blessing
        ],
        update(t, dt) {
          field.userData.setTime(t);
          stubble.userData.setTime(t * 0.8);
          clouds.userData.drift(dt);
          chaff.userData.update(dt, t);
          cast.forEach(c => c.userData.tick(dt, t));
        },
      };
    },
  });
})();
