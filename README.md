# นางรูธ — ศูนย์รวมสื่อศึกษา | Ruth Study Hub

A small static site for studying the book of Ruth (พระธรรมนางรูธ) in Thai —
a cinematic 3D retelling plus four study pages for sermon and Bible-study prep.
Scripture is quoted from ฉบับมาตรฐาน (THSV11).

**▶ Live:** https://up-tandem.github.io/seveuphome/

## Sections

| Page | URL |
| --- | --- |
| หน้าหลัก — landing menu | https://up-tandem.github.io/seveuphome/ |
| เรื่องราว 3 มิติ — the 3D story, 8 scenes | https://up-tandem.github.io/seveuphome/3d/ |
| แผนผังความคิด — mind map of all 4 chapters | https://up-tandem.github.io/seveuphome/study/mindmap.html |
| วัฒนธรรมและการศึกษา — culture & study guide | https://up-tandem.github.io/seveuphome/study/culture.html |
| บทนำ — introduction to Ruth | https://up-tandem.github.io/seveuphome/study/intro.html |
| เจาะลึก นางรูธ 2:14 — deep dive on Ruth 2:14 | https://up-tandem.github.io/seveuphome/study/ruth-2-14.html |
| พระสัญญาหนุนใจ — 23 comfort verses | https://up-tandem.github.io/seveuphome/study/verses-comfort.html |

Every page carries a small **← กลับหน้าหลัก** link back to the landing menu.

## Repository layout

```
index.html          landing menu
3d/                 the 3D app (index.html, helpers.js, scenes/, models/, vendor/)
3d/ruth3d-standalone.html   single-file build with all models embedded
study/              the five self-contained study pages
```

## The 3D story

1. กันดารอาหารในบ้านขนมปัง (นางรูธ 1:1) — famine in Bethlehem
2. สิบปีในโมอับ (1:5) — three graves in Moab
3. คำปฏิญาณบนถนน (1:16-17) — Ruth's vow at dawn
4. ถึงเบธเลเฮม ต้นฤดูเกี่ยว (1:22) — arrival at barley harvest
5. ทุ่งนาของโบอาส (2:12) — gleaning in Boaz's field
6. ลานนวดข้าวยามค่ำคืน (3:9) — the threshing floor at night
7. การไถ่ที่ประตูเมือง (4:9) — redemption at the gate
8. พระพรบริบูรณ์ (4:17) — Obed, and the line to David

### Controls

- **▶ เริ่มชมแบบอัตโนมัติ** — autoplay through all 8 scenes (~3.5 min)
- **← →** or **1-8** — jump between scenes · **Space** — play/pause
- **M** — ambient music (generative, no audio files) · **F** — fullscreen

## Running locally

Serve the repo root with any static server (`python3 -m http.server`) and open
`index.html`. The 3D app needs a server for the GLB models; alternatively open
`3d/ruth3d-standalone.html` directly — it is a single self-contained file with
every model embedded.

`bash 3d/build.sh` rebuilds that standalone file.

## Tech

Plain [three.js](https://threejs.org) r147 (no build step, no framework):
procedural low-poly environments, GPU wind on instanced grain fields,
Catmull-Rom camera paths, and rigged GLB characters with animation clips.
The study pages are hand-written single-file HTML with no dependencies.

## Credits

- Character models by **[Quaternius](https://quaternius.com)** via [poly.pizza](https://poly.pizza) —
  CC0, except the robed elder ("Animated Wizard"), **CC-BY Quaternius**.
- [three.js](https://threejs.org) — MIT license.
- Scripture quotations: พระคริสตธรรมคัมภีร์ไทย ฉบับมาตรฐาน (THSV11).

Built for sermon and Bible-study use.
