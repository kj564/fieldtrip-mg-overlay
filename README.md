# MG Overlay — Field Trip Fapet IPB (Remotion)

Overlay motion graphic 1080x1200 (9:10 Reels), 30fps, total 7494 frame (4:09.8), background transparan.
Semua ikon/siluet digambar SVG di kode — tidak butuh file gambar eksternal.

## Setup
```
npm install
```

## Preview (cek semua beat di browser)
```
npx remotion studio
```

## Render overlay dengan alpha
```
npx remotion render overlay out/overlay.mov --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le
```
Alternatif kalau MOV alpha bermasalah di editor: render PNG sequence:
```
npx remotion render overlay out/frames --image-format=png --sequence
```

## Gabungkan dengan footage
```
ffmpeg -i edit.mp4 -i out/overlay.mov -filter_complex "[0:v][1:v]overlay=0:0" -c:a copy final.mp4
```

## Sinkronisasi
- Overlay dihitung mengikuti transkrip: PEMBUKA 26.2s, BAG1 44.5s, BAG2 50.4s, BAG3 69.3s, BAG4 43.2s, PENUTUP 16.2s (30fps).
- Kalau timeline kamu geser (VO tidak mulai di frame 0 segmen), ubah angka offset/durasi di `src/Root.tsx`.
- Semua timing di dalam scene pakai frame lokal relatif awal segmen (detik x 30).

## Struktur
- `src/Root.tsx` — komposisi + offset tiap segmen
- `src/scenes/*` — 6 segmen overlay
- `src/shapes.tsx` — siluet & ikon SVG (ayam, sapi, fan, gauge, truk, dll)
- `src/ui.tsx` — primitif animasi (Chip, DrawPath, PulseArrow, Counter)
- `src/lib.ts` — palet warna + easing helpers
