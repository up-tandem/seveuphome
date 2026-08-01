# Ruth 3D — Scene Authoring Contract

Every scene lives in `scenes/sceneN.js` and registers itself:

```js
(function () {
  window.RUTH_SCENES = window.RUTH_SCENES || [];
  window.RUTH_SCENES.push({
    order: N,                       // 1..8, controls sequence
    id: 'road',                     // short slug
    title: 'คำปฏิญาณบนถนน',          // Thai scene title (shown big)
    ref: 'นางรูธ 1:16-17',           // verse reference
    verse: '…',                     // ONE short Thai verse quote (THSV11), <= 2 sentences
    narration: '…',                 // 1-2 Thai sentences, plain language, telling this beat
    duration: 26,                   // autoplay seconds (22-30)
    build(app) { ... return sceneApi; }
  });
})();
```

`build(app)` receives `{ renderer }` and must return:

```js
{
  scene,        // THREE.Scene, fully populated
  camera,       // THREE.PerspectiveCamera (fov 42-55). Set initial pos.
  path: [       // camera keyframes, interpolated over `duration` (Catmull-Rom).
    { p: [x,y,z], l: [x,y,z] },   // 3-5 keyframes: p = position, l = lookAt
    ...
  ],
  update(t, dt) // called each frame while active. t = seconds in scene, dt = delta.
}
```

Rules (these keep every scene coherent — do not deviate):

1. **Use only `THREE` (global, r147) and `window.H` helpers** (see helpers.js). No textures,
   no external assets, no async loading. Procedural geometry only.
2. **Palette**: use `H.C` colors. Naomi robe = `H.C.naomi` + grey shawl 0xbfc3cc,
   Ruth = `H.C.ruth` + shawl `H.C.ruthShawl`, Boaz = `H.C.boaz`, workers = `H.C.worker`.
3. **Scale**: people ≈ 1.7 units tall (H.makePerson). Ground plane `H.makeGround(220, ...)`.
   Keep the action inside a ~30-unit radius around origin. Camera height 1.5–14.
4. **Lighting**: exactly one `H.lighting(scene, {...})` call. Always include `fog`
   (fog color ≈ sky bottom color; near 40-70, far 150-200). Shadows come free.
5. **Motion**: every scene needs life — swaying grain (`H.makeGrainField`), drifting
   clouds (`.userData.drift(dt)`), particles (`.userData.update(dt,t)`), people bobbing
   (`person.userData.animate(t)`), or slow walking (lerp position along a line in `update`).
   Call the relevant `userData` updaters inside your `update(t, dt)`.
6. **Camera path**: slow, cinematic, 3-5 keyframes. No spins, no fast moves. Start wide,
   end closer to the emotional focus. Keep the subject in frame (l points).
7. **Performance**: ≤ 1 InstancedMesh grain field (≤ 3200 instances), ≤ 350 scattered
   meshes total. No per-frame allocation in `update` (reuse vectors).
8. **No UI, no DOM** — the shell owns all overlays. A scene file is pure Three.js.
9. Wrap the whole file in an IIFE as shown. `'use strict'` friendly. ~120-220 lines.

## The 8 scenes

| # | id        | beat                                          | mood/light                      |
|---|-----------|-----------------------------------------------|---------------------------------|
| 1 | famine    | กันดารอาหารในเบธเลเฮม ครอบครัวออกเดินทาง (1:1) | dry dusk, amber/brown, dust     |
| 2 | moab      | สิบปีในโมอับ สามีและบุตรตาย เหลือหญิงม่ายสามคน (1:3-5) | overcast cold grey-blue, 3 graves |
| 3 | road      | โอรปาห์กลับ รูธปฏิญาณติดตามนาโอมี (1:16-17)     | sunrise on the road, warm hope  |
| 4 | arrival   | ถึงเบธเลเฮม ต้นฤดูเกี่ยวข้าวบาร์เลย์ (1:19-22)   | bright morning, golden fields   |
| 5 | gleaning  | รูธเก็บข้าวตกในนาโบอาส โบอาสเมตตา (2:8-12)      | high noon, saturated gold/blue  |
| 6 | threshing | ลานนวดข้าวยามค่ำ "กางชายเสื้อคลุม" (3:8-11)     | deep night, moon, fireflies     |
| 7 | gate      | ประตูเมือง การไถ่ ถอดรองเท้า ผู้ใหญ่สิบคน (4:9-10) | clear morning, stone & sky      |
| 8 | blessing  | โอเบดเกิด นาโอมีอิ่มเอม ลำดับพงศ์สู่ดาวิด (4:13-17) | golden hour glow, warm peak     |

Exemplars: `scenes/scene1.js` (famine) and `scenes/scene5.js` (gleaning) show the
expected quality bar — study them before writing yours.
