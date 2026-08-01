# นางรูธ — เรื่องราว 3 มิติ | Ruth: A 3D Story

A cinematic web-based 3D journey through the book of Ruth (พระธรรมนางรูธ) in Thai —
8 scenes with animated characters, Thai narration from the THSV11 translation,
autoplay and manual navigation, and generative ambient audio.

**▶ Live:** https://up-tandem.github.io/seveuphome/

## Scenes

1. กันดารอาหารในบ้านขนมปัง (นางรูธ 1:1) — famine in Bethlehem
2. สิบปีในโมอับ (1:5) — three graves in Moab
3. คำปฏิญาณบนถนน (1:16-17) — Ruth's vow at dawn
4. ถึงเบธเลเฮม ต้นฤดูเกี่ยว (1:22) — arrival at barley harvest
5. ทุ่งนาของโบอาส (2:12) — gleaning in Boaz's field
6. ลานนวดข้าวยามค่ำคืน (3:9) — the threshing floor at night
7. การไถ่ที่ประตูเมือง (4:9) — redemption at the gate
8. พระพรบริบูรณ์ (4:17) — Obed, and the line to David

## Controls

- **▶ เริ่มชมแบบอัตโนมัติ** — autoplay through all 8 scenes (~3.5 min)
- **← →** or **1-8** — jump between scenes · **Space** — play/pause
- **M** — ambient music (generative, no audio files) · **F** — fullscreen

## Running locally

Open `index.html` via any static server (`python3 -m http.server`), or just open
`ruth3d-standalone.html` — a single self-contained file with all models embedded.

`bash build.sh` rebuilds the standalone file.

## Tech

Plain [three.js](https://threejs.org) r147 (no build step, no framework):
procedural low-poly environments, GPU wind on instanced grain fields,
Catmull-Rom camera paths, and rigged GLB characters with animation clips.

## Credits

- Character models by **[Quaternius](https://quaternius.com)** via [poly.pizza](https://poly.pizza) —
  CC0, except the robed elder ("Animated Wizard"), **CC-BY Quaternius**.
- [three.js](https://threejs.org) — MIT license.
- Scripture quotations: พระคริสตธรรมคัมภีร์ไทย ฉบับมาตรฐาน (THSV11).

Built for sermon and Bible-study use.
