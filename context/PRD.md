# PRD: On-Air FISIP Untad, redesign situs profil

- Status: v1 live. Revisi-02 (navbar logo, tanpa jam, topbar menyingkir saat scroll, ilustrasi mikrofon di hero) ada di branch `update-navbar-hero`, belum di-merge dan belum di-ACC klien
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
| Topbar | Logo On-Air dan logo Universitas Tadulako (latar transparan), anchor Tentang / Divisi / Kontak, menyingkir saat digulir ke bawah |
| Hero | Nama organisasi, moto, tahun berdiri dan lokasi, latar foto arsip duotone, ilustrasi mikrofon di sisi kanan pada layar 900px ke atas |
| Tentang | Satu paragraf (paragraf dobel situs lama dipadatkan), 3 fakta (2016, FISIP Untad, 4 divisi) |
| Divisi | Daftar kanal bernomor 01-04: Televisi, Radio, Digital Media, Public Relations |
| Makna lambang + Pendiri | Satu strip navy: makna biru / merah / huruf o, dan 4 pendiri + angkatan |
| Kontak | Instagram, YouTube, Email (tautan nyata) |
| Footer | Identitas dan fakultas |

## 4. Stack & teknis

- HTML + CSS statis, satu halaman, tanpa framework, tanpa build step. Satu skrip inline kecil
  untuk topbar yang menyingkir saat scroll; tanpa skrip itu halaman tetap utuh.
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
- Foto: satu foto arsip lama (`assets/img/latar.webp`, dari seksi Tentang situs lama) sebagai latar
  hero, duotone lewat CSS. Tanpa seksi galeri karena belum ada foto kegiatan.
- Logo: `logo-on-air.webp` dan `logo-untad.webp` dari klien, latarnya dibuang jadi transparan
  dengan skrip sekali pakai, dipasang di topbar.
- Ilustrasi mikrofon `microfon.svg` digambar tangan (SVG), satu-satunya aset yang bukan dari klien
  dan bukan foto. Warnanya netral dengan satu ring merah supaya tidak bersaing dengan foto hero.
- Tidak ada angka karangan, tidak ada foto orang buatan, tidak ada logo buatan.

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
| 8 | Aset: foto arsip lama duotone, tanpa galeri, tanpa foto buatan |
| 9 | Kontak: tautan nyata (Instagram, YouTube, email), dipusatkan di satu blok |
| 10 | Struktur: Topbar -> Hero -> Tentang -> Divisi -> Makna lambang + Pendiri -> Kontak -> Footer. Tanpa jam WITA (dihapus di revisi-02) |
| 11 | Data: hanya fakta dari situs lama, tanpa angka karangan |
| 12 | Bahasa: Indonesia saja |
| 13 | Revisi-02: logo asli di topbar, topbar menyingkir saat scroll, ilustrasi mikrofon SVG di kanan hero |

Dial antislop: ENERGY 2 / RHYTHM 2 / MOTION 1. Design Read: halaman profil organisasi untuk calon
mitra dan mahasiswa, bahasa visual studio siaran. Motif identitas: logo asli di topbar, penomoran
kanal 01-04, ilustrasi mikrofon. Gerak: hover dan topbar yang menyingkir saat scroll, tanpa loop.

## 7. Eksplisit DI LUAR scope v1

- Galeri kegiatan, berita, struktur pengurus, prestasi.
- Form pendaftaran, CMS, multilingual, toggle terang/gelap.
- Domain kustom atau CNAME.
- Opsi arah B, C, D.
- Foto atau ilustrasi mikrofon versi render 3D seperti contoh klien; aset yang dibuat adalah SVG.

## 8. Rencana verifikasi

- Dicek di 320 / 390 / 768 / 1024 / 1440 px: `scrollWidth == clientWidth` di semua lebar.
- Kontras teks dihitung dari pasangan warna palet, semua lolos AA (4.5:1 normal, 3:1 teks besar).
- Keyboard: Tab mencapai semua tautan dengan focus outline; skip link ke `#tentang`.
- Topbar menyingkir saat digulir ke bawah, kembali saat digulir ke atas, dan kembali terlihat saat
  fokus keyboard masuk ke dalamnya.
- Semua `href="#..."` punya target; tautan keluar dicek HTTP 200.
- Semua gambar punya `width`/`height`, termuat tanpa gambar rusak.
- Tanpa em dash di seluruh teks dan file.

## 9. Open items

- Belum ada yang meng-ACC dari pihak klien; v1 statusnya draft.
- Foto kegiatan asli belum ada.
- Alamat sekretariat dan nomor kontak lain belum ada.
- Hak pakai foto arsip lama belum jelas; lepas sebelum publikasi kalau bukan milik organisasi.

## 10. Catatan pengembangan

- Topbar memakai satu skrip inline: menambah kelas `is-hidden` saat `scrollY` naik di atas 160px,
  menghapusnya saat pengunjung menggulir ke atas. Tanpa skrip, topbar hanya menempel biasa.
- `shortcut: gambar hero hanya satu ukuran (1400px webp), upgrade ke srcset kalau pindah hosting
  dan mau mengejar LCP di jaringan lambat.`
- `shortcut: kontak ditulis langsung di index.html, upgrade ke file data kalau kontak sering berubah.`
- `shortcut: logo disimpan satu ukuran (tinggi 100px dan 196px), cukup untuk topbar maksimal 2x DPR.`
