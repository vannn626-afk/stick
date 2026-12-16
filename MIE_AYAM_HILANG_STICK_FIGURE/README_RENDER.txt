# MIE AYAM HILANG — Stick Figure Explainer

Project ini memakai engine `/stick-figure` dari `chatgpt-animation-skills.zip` dan voice-over ElevenLabs yang kamu kirim.

## Isi
- `script.json` — naskah 15 baris yang mengikuti VO.
- `audio/vo_el.mp3` — voice-over asli (tidak dipotong).
- `web/shots.js` — 10 setup animasi stick-figure original.
- `audio.py` — musik latar plucked yang ringan + whoosh/pop SFX, di-mix di bawah VO.
- `audio/words_ref.json` — timing awal; proses alignment lokal akan memperbaikinya.

Durasi sumber VO: sekitar 54,75 detik. Format target: 1080 × 1920 (9:16), 30 fps.

## Render MP4
Renderer full-engine skill ini membutuhkan komputer dengan Node.js 18+, Python 3.10–3.13, FFmpeg, dan Chromium Playwright. Render MP4 belum dijalankan di ChatGPT; folder ini adalah project siap-render.

1. Ekstrak folder ZIP ini.
2. Buka terminal di folder hasil ekstrak.
3. Jalankan setup skill satu kali (butuh unduhan model alignment sekitar 1 GB):

   `bash kit/setup.sh --voice`

4. Render menggunakan VO yang sudah disertakan:

   `bash .agents/skills/stick-figure/engine/make.sh "$PWD/reels/mie_ayam_hilang" "$PWD/reels/mie_ayam_hilang/audio/vo_el.mp3"`

5. Hasilnya akan berada di:

   `reels/mie_ayam_hilang/mie_ayam_hilang.mp4`

Catatan: setup resmi skill memeriksa FFmpeg, memasang Playwright/Chromium, dan menyiapkan model word-alignment. Perintah setup/render dijalankan di komputer lokal, bukan di ChatGPT Web.

## Render dari HP Android dengan GitHub Actions
Lihat `GITHUB_ACTIONS_SETUP.txt`. Workflow tersedia di `.github/workflows/render.yml` dan salinan yang mudah dibuka/disalin ada di `GITHUB_ACTIONS_WORKFLOW.yml` (root proyek). Upload ZIP proyek ke root repository dengan nama persis `MIE_AYAM_HILANG_STICK_FIGURE_PROJECT.zip`, lalu buat `.github/workflows/render.yml` di repository dan tempel isi file workflow tersebut. Jalankan dari tab Actions; MP4 akan tersedia sebagai artifact.
