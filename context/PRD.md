# PRD: On-Air FISIP Untad, redesign situs profil

- Status: v1 dibangun dan live di https://ree2507.github.io/on-air/, masih draft untuk klien (belum ada ACC)
- Revisi-01 (2026-12-16): jam dihapus, logo On-Air dan Untad ditambah, galeri lima foto, gelar pendiri
- Tanggal: 2026-12-15
- Referensi: https://on-airfisipuntad.my.canva.site/on-air (situs lama, Canva)

## 1. Tujuan

Mengganti situs profil UKM On-Air yang sekarang (template Canva, 7 blok, tanpa satu pun tautan
keluar) dengan halaman profil resmi satu halaman yang punya identitas sendiri dan bisa dipakai
klien sebagai rujukan kelembagaan. Ukuran berhasil: halaman bisa dibuka di ponsel tanpa overflow,
semua tautan berfungsi, dan identitas visualnya tidak bisa tertukar dengan template siapa pun.

## 2. Audiens / pengguna

- Mitra dan lembaga kampus (FISIP, fakultas lain, media kampus) yang mencari profil resmi.
- Mahasiswa yang mencari tahu On-Air itu apa.
- Bukan halaman rekrutmen: tidak ada CTA daftar.

## 3. Scope v1

| Bagian | Isi |
| --- | --- |
| Topbar | Wordmark On-Air, plat ON AIR, meter siaran, anchor Tentang / Divisi / Galeri / Kontak |
| Hero | Nama organisasi, moto, tahun berdiri dan lokasi, latar foto arsip duotone |
| Tentang | Satu paragraf (paragraf dobel situs lama dipadatkan), 3 fakta (2016, FISIP Untad, 4 divisi) |
| Divisi | Daftar kanal bernomor 01-04: Televisi, Radio, Digital Media, Public Relations |
| Galeri | Lima foto kegiatan: dua dari klien, tiga dari Instagram resmi |
| Makna lambang + Pendiri | Logo resmi, makna biru / merah / huruf o, dan 4 pendiri + gelar + angkatan |
| Kontak | Instagram, YouTube, Email (tautan nyata) |
| Footer | Identitas dan fakultas |

## 4. Stack & teknis

- HTML + CSS statis, satu halaman, tanpa framework, tanpa build step, tanpa JS selain jam WITA.
- Font self-host (woff2, OFL): Anton 400 untuk headline, Archivo variable 400-700 untuk body.
- Tema gelap tetap (alasan identitas siaran, bukan tren). Palet: near-black navy `#070a12`,
  permukaan `#0d1424`, navy logo `#001f65`, off-white `#f2f5fb`, aksen merah logo `#e6212a`,
  teks aksen `#ff6b6b` (merah logo tidak lolos AA untuk teks di atas gelap).
- Deploy: GitHub Pages dari repo publik `ree2507/on-air` -> https://ree2507.github.io/on-air/.
- Tanpa domain kustom, tanpa CNAME, supaya serah terima tidak tersangkut.

## 5. Konten

- Teks berasal dari situs lama, diringkas; fakta dipertahankan (2016, 27 Juni 2016, Gedung
  Laboratorium Untad TV, 4 pendiri + angkatan, makna lambang, 4 divisi).
- Kontak memakai akun yang sudah ada dan terverifikasi: Instagram @on_air.fisip, YouTube
  @onairfisipuntad2733, email onairfisipuntad98@gmail.com. Semua di satu blok `.links` di index.html.
- Foto: satu foto arsip lama (`assets/img/latar.webp`) sebagai latar hero, duotone lewat CSS.
  Galeri berisi dua foto dari klien dan tiga cuplikan Instagram @on_air.fisip.
- Logo: `assets/img/logo-on-air.webp` dan `assets/img/logo-untad.webp`, keduanya dari klien.
- Tidak ada angka karangan, tidak ada foto orang buatan.

## 6. Keputusan terkunci

| # | Keputusan |
| --- | --- |
| 1 | Situs statis satu halaman, tanpa framework dan tanpa build step |
| 2 | Hosting di GitHub Pages akun Rey untuk sekarang; dipindah saat serah terima |
| 3 | Tujuan: profil resmi organisasi, bukan rekrutmen |
| 4 | Arah visual A: studio / control room. Opsi B, C, D disimpan, tidak dibangun |
| 5 | Tema gelap tetap |
| 6 | Palet: navy gelap + off-white + navy logo, satu aksen merah logo |
| 7 | Tipografi: Anton + Archivo, self-host, OFL |
| 8 | Aset: foto arsip lama duotone, logo resmi dari klien, galeri foto, tanpa foto buatan |
| 9 | Kontak: tautan nyata (Instagram, YouTube, email), dipusatkan di satu blok |
| 10 | Struktur: Topbar -> Hero -> Tentang -> Divisi -> Galeri -> Makna lambang + Pendiri -> Kontak -> Footer. Tanpa jam |
| 11 | Data: hanya fakta dari situs lama, tanpa angka karangan |
| 12 | Bahasa: Indonesia saja |

Dial antislop: ENERGY 2 / RHYTHM 2 / MOTION 2. Design Read: halaman profil organisasi untuk calon
mitra dan mahasiswa, bahasa visual studio siaran. Motif identitas: plat ON AIR, meter level, penomoran
kanal 01-04. Gerak: hover dan satu meter siaran 4,68 detik yang berhenti sendiri.

## 7. Eksplisit DI LUAR scope v1

- Galeri kegiatan sudah masuk scope lewat revisi-01. Yang tetap di luar: berita, struktur pengurus,
  prestasi.
- Form pendaftaran, CMS, multilingual, toggle terang/gelap.
- Domain kustom atau CNAME.
- Opsi arah B, C, D.
- Logo gambar: belum dipakai karena file logo resmi belum terverifikasi (lihat Open items).

## 8. Rencana verifikasi

- Dicek di 320 / 390 / 768 / 1024 / 1440 px: `scrollWidth == clientWidth` di semua lebar.
- Kontras teks dihitung dari computed style, semua lolos AA (4.5:1 normal, 3:1 teks besar).
- Keyboard: Tab mencapai semua tautan dengan focus outline; skip link ke `#tentang`.
- Semua `href="#..."` punya target; tautan keluar dicek HTTP 200.
- Semua gambar punya `width`/`height`, aset lokal 200, dan galeri tampil tanpa overflow.
- Animasi meter berhenti sendiri dan mati saat `prefers-reduced-motion: reduce`.
- Tanpa em dash di seluruh teks dan file.

## 9. Open items

- Belum ada yang meng-ACC dari pihak klien; v1 statusnya draft.
- Foto kegiatan asli dan logo resmi (PNG transparan / SVG) belum ada.
- Alamat sekretariat dan nomor kontak lain belum ada.
- Hak pakai foto arsip lama belum jelas; lepas sebelum publikasi kalau bukan milik organisasi.

## 10. Catatan pengembangan

- Tidak ada JavaScript. Satu animasi CSS: meter level di samping plat On Air, tiga putaran lalu
  diam, dan mati saat `prefers-reduced-motion`.
- `shortcut: gambar hero hanya satu ukuran (1400px webp), upgrade ke srcset kalau pindah hosting
  dan mau mengejar LCP di jaringan lambat.`
- `shortcut: kontak ditulis langsung di index.html, upgrade ke file data kalau kontak sering berubah.`
