# Untuk Vanka

Scrapbook digital kecil buat Vanka — dibuka seperti buku, berisi catatan semangat, polaroid yang bisa di-flip, dan satu surat terselip. Dibuat dengan Next.js (App Router), Tailwind CSS, Motion, dan canvas-confetti.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Mengubah isi

Semua teks ada di satu tempat: `data/content.ts`.

- `pengirim` — nama di tanda tangan
- `catatanSemangat` — daftar catatan sticky note (semangat + gombal tipis)
- `polaroid` — caption dan catatan di balik polaroid
- `surat` — paragraf surat dan tanda tangan
- `penutup` — pesan terakhir dan footer

## Menambah foto polaroid

1. Taruh foto di `public/foto/` (lihat `public/foto/README.txt`).
2. Tambahkan `foto: "/foto/nama-file.jpg"` pada item di `content.polaroid`.

Kalau foto gagal dimuat, polaroid otomatis memakai ilustrasi pastel.

## Script

- `npm run dev` — server development
- `npm run build` — build production
- `npm run start` — jalankan hasil build
- `npm run lint` — cek lint

## Deploy

Paling gampang lewat [Vercel](https://vercel.com): import repo ini, lalu deploy. Atau jalankan `npx vercel` dari folder `untuk-vanka`.

## Kredit stiker

Stiker GIF/PNG di `public/stickers/` diunduh dari sumber berlisensi bebas:

- [Noto Animated Emoji](https://googlefonts.github.io/noto-emoji/) (Google) — CC BY 4.0
- [OpenMoji](https://openmoji.org) — CC BY-SA 4.0
