/* Scene 1 — famine: กันดารอาหารในเบธเลเฮม ครอบครัวออกเดินทาง (นางรูธ 1:1) */
(function () {
  'use strict';
  window.RUTH_SCENES = window.RUTH_SCENES || [];
  window.RUTH_SCENES.push({
    order: 1,
    id: 'famine',
    title: 'กันดารอาหารในบ้านขนมปัง',
    ref: 'นางรูธ 1:1',
    verse: 'ในสมัยที่พวกผู้วินิจฉัยครอบครองอยู่นั้น เกิดกันดารอาหารขึ้นในแผ่นดิน',
    narration: 'เบธเลเฮมแปลว่า "บ้านขนมปัง" — แต่วันนี้ไม่มีขนมปัง ครอบครัวหนึ่งจึงทิ้งบ้าน มุ่งหน้าสู่ดินแดนโมอับ',
    duration: 26,

    build() {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(46, innerWidth / innerHeight, 0.1, 400);
      camera.position.set(0, 6, 30);

      // dry amber dusk
      H.lighting(scene, {
        skyTop: 0x8a5a3a, skyBottom: 0xd9a05e,
        fog: { color: 0xd9a05e, near: 50, far: 170 },
        sun: { pos: [-45, 14, -30], color: 0xffb066, intensity: 1.15 },
        hemi: { sky: 0xcf9a68, ground: 0x8a6a48, intensity: 0.42 },
      });

      const sun = H.makeSun(0xffc98a, 5);
      sun.position.set(-70, 13, -110);
      scene.add(sun);

      // cracked dry earth
      scene.add(H.makeGround(220, 0xc4a06e, { amp: 2.0, flatRadius: 14 }));

      // dead orchard + rocks: the land has failed
      H.scatter(scene, () => H.makeTree('dead'), 16, [110, 90], [0, -18], 10);
      H.scatter(scene, (i) => H.makeRock(0.4 + (i % 3) * 0.25, 0xa5926f), 22, [130, 110], [0, 0], 8);

      // distant town of Bethlehem on the horizon (behind, camera passes it)
      const town = H.makeTown(11, 10);
      town.position.set(-4, 0.4, -46);
      town.scale.setScalar(1.35);
      scene.add(town);

      // the departing family: Elimelech, Naomi, two sons — walking toward +Z (away from town)
      const family = new THREE.Group();
      const eli = H.makeCharacter('man', { clip: /Walk$/, timeScale: 0.75, name: 'เอลีเมเลค' });
      const naomi = H.makeCharacter('womanA', { clip: /Walk$/, timeScale: 0.7, startAt: 0.4, tint: H.C.naomi, name: 'นาโอมี' });
      const son1 = H.makeCharacter('hooded', { clip: /Walk$/, scale: 0.86, timeScale: 0.78, startAt: 0.9, name: 'มาห์โลน' });
      const son2 = H.makeCharacter('hooded', { clip: /Walk$/, scale: 0.8, timeScale: 0.72, startAt: 1.3, name: 'คิลิโอน' });
      eli.position.set(-0.9, 0, 0.6);
      naomi.position.set(0.7, 0, 0);
      son1.position.set(-0.2, 0, -1.3);
      son2.position.set(1.4, 0, -1.1);
      family.add(eli, naomi, son1, son2);
      family.position.set(1.5, 0, -6);
      scene.add(family);
      const walkers = [eli, naomi, son1, son2];

      // wind-blown dust
      const dust = H.makeParticles({ count: 160, box: [50, 6, 50], center: [0, 2.5, 0], color: 0xe8cf9e, size: 0.14, opacity: 0.5 });
      scene.add(dust);

      // a few thin dry stalks — failed crop remnant (sparse, browned)
      const failed = H.makeGrainField({ count: 700, area: [60, 40], center: [-14, 8], color: 0x9c8a5c, height: 0.7 });
      scene.add(failed);

      return {
        scene, camera,
        path: [
          { p: [-10, 9.5, 22], l: [-4, 2, -40] },   // wide: dead land + town far away
          { p: [-3, 5.5, 16], l: [0, 1.5, -10] },   // drift toward the road
          { p: [4.5, 3.2, 6], l: [1.5, 1.2, 2] },   // close on the family walking away
          { p: [7, 2.4, 14], l: [1.5, 1.4, 9] },    // low behind them — leaving home
        ],
        update(t, dt) {
          walkers.forEach(w => w.userData.tick(dt, t));
          family.position.z = -6 + t * 0.32; // slow trudge toward Moab
          dust.userData.update(dt, t);
          failed.userData.setTime(t * 0.7);
        },
      };
    },
  });
})();
