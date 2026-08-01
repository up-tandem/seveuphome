/* Scene 7 — gate: การไถ่ที่ประตูเมือง ผู้ใหญ่สิบคน ถอดรองเท้า (นางรูธ 4:9) */
(function () {
  'use strict';
  window.RUTH_SCENES = window.RUTH_SCENES || [];
  window.RUTH_SCENES.push({
    order: 7,
    id: 'gate',
    title: 'การไถ่ที่ประตูเมือง',
    ref: 'นางรูธ 4:9',
    verse: 'ท่านทั้งหลายเป็นพยานในวันนี้ว่า ข้าพเจ้าได้ซื้อทรัพย์สินทั้งหมดของเอลีเมเลค และทรัพย์สินทั้งหมดของคิลิโอนและมาห์โลนจากมือนาโอมีแล้ว',
    narration: 'ที่ประตูเมือง ต่อหน้าผู้ใหญ่สิบคน รองเท้าข้างหนึ่งถูกถอดออก — การไถ่สำเร็จอย่างถูกต้องครบถ้วน',
    duration: 26,

    build() {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(47, innerWidth / innerHeight, 0.1, 400);
      camera.position.set(0, 2.9, 17);

      // clear formal morning — civic stone and sky
      H.lighting(scene, {
        skyTop: 0x3f7ec6, skyBottom: 0xbcd4e2,
        fog: { color: 0xbcd4e2, near: 80, far: 230 },
        sun: { pos: [28, 40, 24], color: 0xffeccb, intensity: 1.55 },
        hemi: { sky: 0xbcd4e2, ground: 0x8a7a58, intensity: 0.4 },
      });

      scene.add(H.makeGround(220, 0xbfa77e, { amp: 1.5, flatRadius: 22 }));

      // road running out through the gate opening
      const road = H.makeRoad(70, 4.6, H.C.road);
      road.position.z = 22;
      scene.add(road);

      // paved plaza where court is held
      const plaza = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 0.05, 28), H.mat(0xc2b393, { roughness: 1 }));
      plaza.position.set(0, 0.03, 1);
      plaza.receiveShadow = true;
      scene.add(plaza);

      // the city gate — opening faces +Z, camera side
      const gate = H.makeGate();
      gate.position.set(0, 0, -6);
      scene.add(gate);

      // Bethlehem rooftops behind the wall
      const town = H.makeTown(10, 10);
      town.position.set(0, 0, -24);
      town.scale.setScalar(1.3);
      scene.add(town);

      // skyline + countryside dressing
      const cy1 = H.makeTree('cypress'); cy1.position.set(-14.5, 0, -13); scene.add(cy1);
      const cy2 = H.makeTree('cypress'); cy2.position.set(15.5, 0, -15); cy2.scale.setScalar(1.15); scene.add(cy2);
      H.scatter(scene, () => H.makeTree('olive'), 6, [80, 30], [0, 28], 15);
      H.scatter(scene, (i) => H.makeRock(0.35 + (i % 3) * 0.2), 12, [110, 90], [0, 8], 13);
      const fgRock = H.makeRock(0.8); fgRock.position.set(6.2, 0, 12.5); scene.add(fgRock);

      // harvest fields far outside the walls (season of the story)
      const farField = H.makeGrainField({ count: 900, area: [50, 30], center: [-36, 34], color: H.C.barley, height: 0.8 });
      scene.add(farField);

      // water jars by the tower — daily life paused to witness
      const jar1 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 0.56, 8), H.mat(0xa9805a));
      jar1.position.set(2.7, 0.28, -4.3); jar1.castShadow = true; scene.add(jar1);
      const jar2 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.22, 0.42, 8), H.mat(0x96714e));
      jar2.position.set(3.25, 0.21, -4.0); jar2.castShadow = true; scene.add(jar2);

      // ten elders standing in a semicircle around the litigants — witnesses to the redemption
      const CX = 0, CZ = 2; // focus of the assembly
      const elders = [];
      for (let i = 0; i < 10; i++) {
        const a = (i / 9) * Math.PI;
        const x = Math.cos(a) * 5.5, z = CZ - Math.sin(a) * 5.5;
        const e = H.makeCharacter(i % 2 ? 'hooded' : 'wizard', { clip: /Idle_Neutral/, tint: 0x8d8371, timeScale: 0.7, startAt: i * 0.4, scale: 0.95 });
        e.position.set(x, 0, z);
        e.rotation.y = Math.atan2(CX - x, CZ - z); // facing center
        scene.add(e);
        elders.push(e);
        if (i % 3 === 0) { // a few stones left beside them — plaza texture
          const stone = H.makeRock(0.45);
          stone.position.set(x * 1.22, 0.1, CZ + (z - CZ) * 1.22);
          stone.rotation.y = i * 1.7;
          scene.add(stone);
        }
      }

      // Boaz and the nearer kinsman face each other at the center
      const boaz = H.makeCharacter('wizard', { clip: /Idle_Neutral/, timeScale: 0.85, startAt: 1.1, scale: 1.05, name: 'โบอาส' });
      boaz.position.set(-0.8, 0, CZ);
      boaz.rotation.y = Math.PI / 2; // facing the kinsman
      scene.add(boaz);

      const kinsman = H.makeCharacter('hooded', { clip: /Interact/, timeScale: 0.5, name: 'ญาติสนิท' }); // reaching down — handing over the sandal
      kinsman.position.set(0.8, 0, CZ);
      kinsman.rotation.y = -Math.PI / 2; // facing Boaz
      scene.add(kinsman);

      // the sandal on the ground between them — the legal seal of redemption
      const sandal = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.18), H.mat(0x5c4a33));
      sandal.position.set(0, 0.12, CZ);
      sandal.rotation.y = 0.6;
      sandal.rotation.z = 0.05;
      sandal.castShadow = true;
      scene.add(sandal);

      // bystanders drawn to the proceedings at the gate
      const by1 = H.makeCharacter('womanA', { clip: /Idle_Neutral/, tint: 0xd8c8a8, timeScale: 0.8, startAt: 0.6, scale: 0.92 });
      by1.position.set(-5.2, 0, -2.6);
      by1.rotation.y = Math.atan2(CX + 5.2, CZ + 2.6);
      scene.add(by1);
      const by2 = H.makeCharacter('man', { clip: /Idle$/, timeScale: 0.75, startAt: 1.4, scale: 0.98 });
      by2.position.set(4.9, 0, -2.9);
      by2.rotation.y = Math.atan2(CX - 4.9, CZ + 2.9);
      scene.add(by2);

      // Ruth and Naomi watch from the edge of the plaza — their future is being decided
      const ruth = H.makeCharacter('womanB', { clip: /Idle_Neutral/, tint: H.C.ruth, timeScale: 0.75, startAt: 0.9, scale: 0.96, name: 'รูธ' });
      ruth.position.set(-8.2, 0, 7.6);
      ruth.rotation.y = Math.atan2(CX + 8.2, CZ - 7.6);
      scene.add(ruth);
      const naomi = H.makeCharacter('womanA', { clip: /Idle_Neutral/, tint: H.C.naomi, timeScale: 0.7, startAt: 1.5, scale: 0.95, name: 'นาโอมี' });
      naomi.position.set(-7.1, 0, 8.5);
      naomi.rotation.y = Math.atan2(CX + 7.1, CZ - 8.5);
      scene.add(naomi);

      // dust motes hanging in the morning sunbeam over the court
      const motes = H.makeParticles({ count: 120, box: [16, 5, 14], center: [0, 2.6, 0], color: 0xfff2cc, size: 0.13, opacity: 0.55 });
      scene.add(motes);

      // one drifting cloud group
      const clouds = H.makeClouds(5, 30, 120);
      scene.add(clouds);

      const cast = [...elders, boaz, kinsman, by1, by2, ruth, naomi];

      return {
        scene, camera,
        path: [
          { p: [0, 2.9, 17], l: [0, 2.4, -6] },      // outside, looking through the gate at the assembly
          { p: [-11, 5.5, 7], l: [0, 1.2, 0] },      // rising arc — the semicircle of ten elders
          { p: [-9, 3.4, 1.5], l: [1.5, 1.0, 2.5] }, // sweeping past the council line
          { p: [2.0, 1.6, 5.0], l: [0, 0.5, 0.8] },  // low across the sandal, gate towering behind
        ],
        update(t, dt) {
          cast.forEach(c => c.userData.tick(dt, t));
          farField.userData.setTime(t * 0.8);
          clouds.userData.drift(dt);
          motes.userData.update(dt, t);
        },
      };
    },
  });
})();
