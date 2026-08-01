/* Scene 3 — road: โอรปาห์กลับ รูธปฏิญาณติดตามนาโอมี (นางรูธ 1:16-17) */
(function () {
  'use strict';
  window.RUTH_SCENES = window.RUTH_SCENES || [];
  window.RUTH_SCENES.push({
    order: 3,
    id: 'road',
    title: 'คำปฏิญาณบนถนน',
    ref: 'นางรูธ 1:16-17',
    verse: 'เพราะแม่จะไปไหนลูกจะไปด้วย และแม่จะอาศัยอยู่ที่ไหนลูกก็จะอยู่ที่นั่นด้วย ชนชาติของแม่จะเป็นชนชาติของลูก และพระเจ้าของแม่ก็จะเป็นพระเจ้าของลูก',
    narration: 'โอรปาห์จูบลาแล้วหันกลับ แต่รูธเกาะแม่สามีไว้ — คำปฏิญาณของนางเปลี่ยนประวัติศาสตร์',
    duration: 27,

    build() {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 400);
      camera.position.set(3.2, 1.7, -10.5);

      // sunrise hope after grief: violet dawn melting into warm gold
      H.lighting(scene, {
        skyTop: 0x53437a, skyBottom: 0xe89a52,
        fog: { color: 0xe89a52, near: 65, far: 195 },
        sun: { pos: [40, 12, -25], color: 0xffb877, intensity: 1.3 },
        hemi: { sky: 0xbf8a68, ground: 0x6f583f, intensity: 0.34 },
      });

      // low sun hanging just over the horizon — the promise of a new day
      const sun = H.makeSun(0xffd9a0, 5);
      sun.position.set(60, 10, -90);
      scene.add(sun);

      // gentle terrain with the dirt road running along Z
      scene.add(H.makeGround(220, 0xbb945f, { amp: 1.6, flatRadius: 16 }));
      scene.add(H.makeRoad(170, 4.6));

      // sparse olive trees + rocks off-road, both sides
      H.scatter(scene, () => H.makeTree('olive'), 6, [18, 90], [-14, -12], 4);
      H.scatter(scene, () => H.makeTree('olive'), 5, [16, 80], [13, -6], 4);
      H.scatter(scene, (i) => H.makeRock(0.35 + (i % 3) * 0.22, 0xb09a76), 10, [16, 110], [-11, 0], 3);
      H.scatter(scene, (i) => H.makeRock(0.3 + (i % 3) * 0.25, 0xb09a76), 9, [14, 100], [10, -4], 3);

      // hero olive framing the final close-up from the left
      const hero = H.makeTree('olive');
      hero.position.set(-6.2, 0, 1.5);
      hero.rotation.y = 0.7;
      scene.add(hero);

      // cypress silhouettes on the horizon for depth
      [[-30, -62], [-20, -70], [26, -66], [34, -58]].forEach(([x, z], i) => {
        const c = H.makeTree('cypress');
        c.position.set(x, 0, z);
        c.scale.setScalar(1.5 + (i % 2) * 0.35);
        scene.add(c);
      });

      // tiny grain field patch far off — first hint of Bethlehem's harvest ahead
      const far = H.makeGrainField({ count: 600, area: [30, 18], center: [-26, -44], color: 0xc9a45c, height: 0.85 });
      scene.add(far);

      // dawn clouds drifting, catching the gold
      const clouds = H.makeClouds(4, 28, 120);
      scene.add(clouds);

      // === the three widows ===
      // Ruth clings to Naomi at the origin — facing each other, very close
      const embrace = new THREE.Group();
      const naomi = H.makeCharacter('womanA', { clip: /Idle_Neutral/, timeScale: 0.72, startAt: 1.1, scale: 0.95, tint: H.C.naomi, name: 'นาโอมี' });
      naomi.position.set(0, 0, 0.275);
      naomi.rotation.y = Math.PI; // facing Ruth
      const ruth = H.makeCharacter('womanB', { clip: /Idle_Neutral/, timeScale: 0.78, startAt: 0.4, scale: 0.96, tint: H.C.ruth, name: 'รูธ' });
      ruth.position.set(0, 0, -0.275);
      ruth.rotation.x = 0.12; // bowed toward Naomi
      embrace.add(naomi, ruth);
      embrace.position.set(0.25, 0, 0.4);
      scene.add(embrace);

      // Orpah walks away down the road toward -Z — the road not taken
      const orpah = H.makeCharacter('womanC', { clip: /Walking/, timeScale: 0.8, scale: 0.94, tintAll: { color: 0x9a8468, amount: 0.35 }, name: 'โอรปาห์' });
      orpah.position.set(0.35, 0, -6);
      orpah.rotation.y = Math.PI; // facing -Z, back to the women
      scene.add(orpah);
      const cast = [naomi, ruth, orpah];

      // soft golden dust hanging in the dawn light
      const dust = H.makeParticles({ count: 150, box: [40, 6, 60], center: [0, 2.2, -6], color: 0xffd9a0, size: 0.14, opacity: 0.5 });
      scene.add(dust);

      // small waymark stones by the roadside — the fork of decision
      const way = H.makeRock(0.45, H.C.stone);
      way.position.set(2.9, 0, -2.2);
      scene.add(way);
      const way2 = H.makeRock(0.28, H.C.stoneDark);
      way2.position.set(3.2, 0.3, -2.1);
      scene.add(way2);

      return {
        scene, camera,
        path: [
          { p: [2.8, 2.5, 7.5], l: [0.2, 1.3, -6] },      // over the embrace — Orpah receding down the road
          { p: [-5.5, 4.8, 4.8], l: [0, 1.3, -1.5] },     // rise and begin the arc
          { p: [-7.6, 2.9, 1.0], l: [0.1, 1.3, 0.3] },    // sweep around to the side
          { p: [-3.3, 1.8, 4.4], l: [0.25, 1.35, 0.3] },  // close on the embrace, sunrise behind
        ],
        update(t, dt) {
          // Orpah departs — steady walk into the fading dark
          orpah.position.z = -6 - t * 0.28;
          // Ruth and Naomi hold on; Orpah keeps walking
          cast.forEach(c => c.userData.tick(dt, t));
          // living air
          dust.userData.update(dt, t);
          far.userData.setTime(t * 0.6);
          clouds.userData.drift(dt);
        },
      };
    },
  });
})();
