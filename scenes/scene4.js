/* Scene 4 — arrival: ถึงเบธเลเฮม ต้นฤดูเกี่ยวข้าวบาร์เลย์ (นางรูธ 1:22) */
(function () {
  'use strict';
  window.RUTH_SCENES = window.RUTH_SCENES || [];
  window.RUTH_SCENES.push({
    order: 4,
    id: 'arrival',
    title: 'ถึงเบธเลเฮม ต้นฤดูเกี่ยว',
    ref: 'นางรูธ 1:22',
    verse: 'นาโอมีพร้อมกับรูธบุตรสะใภ้ชาวโมอับก็กลับมาจากดินแดนโมอับ และเขาทั้งสองมายังเมืองเบธเลเฮมในต้นฤดูเกี่ยวข้าวบาร์เลย์',
    narration: 'หญิงม่ายสองคนถึงเบธเลเฮมมือเปล่า ทั้งเมืองแตกตื่น — แต่ฤดูเกี่ยวข้าวบาร์เลย์เพิ่งเริ่มต้น',
    duration: 26,

    build() {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 400);
      camera.position.set(-26, 13, 16);

      // fresh bright morning — clean, hopeful light
      H.lighting(scene, {
        skyTop: 0x3f7ec6, skyBottom: 0xb9d4e6,
        fog: { color: 0xb9d4e6, near: 85, far: 240 },
        sun: { pos: [35, 42, 20], color: 0xffedc4, intensity: 1.5 },
        hemi: { sky: 0xb9d4e6, ground: 0x8a7448, intensity: 0.42 },
      });

      scene.add(H.makeGround(220, H.C.sand, { amp: 1.2, flatRadius: 30 }));

      // low rise carrying the town
      const rise = new THREE.Mesh(new THREE.SphereGeometry(26, 24, 16), H.mat(0xcdb287));
      rise.scale.set(1, 0.04, 0.85);
      rise.position.set(0, -0.02, -33);
      rise.receiveShadow = true;
      scene.add(rise);

      // Bethlehem on the rise, gate opening onto the road
      const town = H.makeTown(12, 11);
      town.position.set(0, 0.5, -26);
      town.scale.setScalar(1.5);
      scene.add(town);

      const gate = H.makeGate();
      gate.position.set(0, 0, -12); // opening faces +Z, toward the road
      scene.add(gate);

      // the road home, running from +Z into the gate
      scene.add(H.makeRoad(140));

      // golden barley — harvest is beginning
      const fieldL = H.makeGrainField({ count: 2400, area: [70, 40], center: [-28, 8], color: H.C.barley, height: 1.2 });
      scene.add(fieldL);
      // keep the roadway itself clear of stalks (one-time nudge, build only)
      (function () {
        const m4 = new THREE.Matrix4(), v = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
        for (let i = 0; i < fieldL.count; i++) {
          fieldL.getMatrixAt(i, m4); m4.decompose(v, q, s);
          if (v.x > -3.4) { v.x = -3.4 - Math.random() * 4; m4.compose(v, q, s); fieldL.setMatrixAt(i, m4); }
        }
        fieldL.instanceMatrix.needsUpdate = true;
      })();

      const fieldR = H.makeGrainField({ count: 800, area: [40, 26], center: [26, 12], color: H.C.barley, height: 1.1 });
      scene.add(fieldR);

      // first sheaves standing at the field edges
      H.scatter(scene, () => H.makeSheaf(), 6, [26, 8], [-24, 26], 2);
      H.scatter(scene, () => H.makeSheaf(), 4, [18, 6], [24, 22], 2);

      // flora: olives along the road, cypress flanking the gate
      [[6.5, 24], [-7, 33], [10, 40], [-9, 46]].forEach(([x, z]) => {
        const tr = H.makeTree('olive'); tr.position.set(x, 0, z); tr.rotation.y = x * 1.7; scene.add(tr);
      });
      [[-8.5, -13.5], [9.5, -14.5]].forEach(([x, z]) => {
        const c = H.makeTree('cypress'); c.position.set(x, 0.15, z); scene.add(c);
      });

      // rocks by the roadside (foreground texture)
      [[4.2, 13, 0.5], [-4.6, 8.5, 0.4], [3.6, -2, 0.35], [-3.8, 20, 0.55]].forEach(([x, z, r]) => {
        const rk = H.makeRock(r); rk.position.set(x, 0, z); scene.add(rk);
      });
      H.scatter(scene, (i) => H.makeRock(0.3 + (i % 3) * 0.2, 0xa89577), 12, [130, 90], [0, 34], 26);

      // Naomi + Ruth walking up the road toward the gate, facing -Z
      const pair = new THREE.Group();
      const naomi = H.makeCharacter('womanA', { clip: /Walk$/, timeScale: 0.75, tint: H.C.naomi, scale: 0.95, name: 'นาโอมี' });
      const ruth = H.makeCharacter('womanB', { clip: /Walk$/, timeScale: 0.78, startAt: 0.5, tint: H.C.ruth, scale: 0.96, name: 'รูธ' });
      naomi.position.set(-0.55, 0, 0.2);
      ruth.position.set(0.6, 0, -0.15);
      pair.add(naomi, ruth);
      pair.position.set(0, 0, 16);
      pair.rotation.y = Math.PI; // facing -Z, toward the gate
      scene.add(pair);

      // townswomen just outside the gate — the town is stirred
      const women = [];
      const womenSpec = [
        { key: 'womanB', clip: /Wave/, timeScale: 0.9, startAt: 0.3, tint: 0xd8c8a8, x: -2.7, z: -8.6, ry: 0.3 },
        { key: 'womanA', clip: /Idle_Neutral/, timeScale: 0.85, startAt: 0.7, tint: 0xc8b090, x: -1.1, z: -9.6, ry: -0.2 },
        { key: 'womanB', clip: /Idle_Neutral/, timeScale: 0.9, startAt: 1.1, tint: 0xd0bd98, x: 1.8, z: -8.9, ry: 0.15 },
        { key: 'womanB', clip: /Idle_Neutral/, timeScale: 0.8, startAt: 1.5, tint: 0xc8b090, x: 3.1, z: -9.8, ry: -0.4 },
      ];
      womenSpec.forEach((o, i) => {
        const w = H.makeCharacter(o.key, { clip: o.clip, timeScale: o.timeScale, startAt: o.startAt, tint: o.tint, scale: 0.9 + (i % 2) * 0.06 });
        w.position.set(o.x, 0, o.z);
        w.rotation.y = o.ry; // facing down the road at the arrivals
        scene.add(w); women.push(w);
      });
      const cast = [naomi, ruth, ...women];

      // drifting clouds + golden chaff on the morning air
      const clouds = H.makeClouds(6, 34, 150);
      scene.add(clouds);
      const chaff = H.makeParticles({ count: 150, box: [70, 5, 46], center: [0, 2.4, 6], color: 0xffe9a8, size: 0.13, opacity: 0.6 });
      scene.add(chaff);

      return {
        scene, camera,
        path: [
          { p: [-26, 13, 16], l: [0, 2, -26] },     // aerial over the barley, town ahead
          { p: [-9, 6.5, 24], l: [0, 1.5, -4] },    // swooping down toward the road
          { p: [1.5, 3.0, 18], l: [0.2, 1.2, 0] },  // low behind the two women on the road
          { p: [2.2, 2.0, 12.5], l: [-0.3, 1.4, -9] }, // gate level: arrival, townswomen ahead
        ],
        update(t, dt) {
          fieldL.userData.setTime(t);
          fieldR.userData.setTime(t * 0.9);
          clouds.userData.drift(dt);
          chaff.userData.update(dt, t);
          // the long walk ends: up the road toward the gate
          pair.position.z = 16 - t * 0.34;
          cast.forEach(c => c.userData.tick(dt, t));
        },
      };
    },
  });
})();
