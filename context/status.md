# Status per sesi

## Sesi 7, 2026-12-16 (revisi-03 final: galeri dua foto, merge ke master)

- Teks pembuka Galeri dihapus. Galeri hanya memuat dua foto dari klien: `galeri-studio.webp` dan
  `galeri-lorong.webp` (berkas yang sama dengan `revisi/revisi-01/revisi3.png` dan `revisi4.png`).
  Tiga potongan Instagram dari revisi-01 tidak dipakai, berkasnya tetap ada di `assets/img/`.
- Grid galeri disederhanakan: satu kolom di bawah 620px, dua kolom sejajar mulai 620px.
- Branch `update-layout` di-merge ke `master` dan di-push, GitHub Pages memuat revisi-03.
- Verifikasi lokal: dua gambar termuat, tanpa overflow di 320 sampai 1440, anchor Galeri berfungsi,
  tanpa error konsol, tanpa em dash.
- Yang belum: ACC klien dan favicon.

## Sesi 6, 2026-12-16 (revisi-03 lanjutan: galeri, pendiri, footer)

- Judul "Makna lambang" dibesarkan ke 1.15rem dan jarak ke logo dipangkas: stage diagram dipendekkan
  dari 1000x400 ke 1000x280, logo di top 12%. Jarak judul ke logo di desktop 37,6px (sebelumnya 147).
- Navbar: Kontak diganti Galeri. Seksi Galeri ditambahkan setelah Divisi dengan lima foto yang sudah
  ada (2 foto arsip sejajar, 3 potongan Instagram di baris kedua, grid 6 kolom mulai 620px).
- Pendiri dilebarkan dari 620px ke 780px, nama 1.05rem, tahun 0.95rem.
- Footer ditata ulang: identitas di kiri, kolom saluran 300px dengan label "Saluran resmi", ikon dan
  teks dalam grid dua kolom supaya lurus, handle tidak lagi wrap ke bawah ikon.
- Verifikasi lokal: tanpa overflow di 320, 390, 620, 768, 1024, 1440; lima gambar galeri termuat;
  kotak penunjuk tetap mendarat di bagian logo yang benar; Tab mencapai 8 tautan dengan outline 2px;
  semua anchor punya target; klik nav Galeri mendarat di seksi Galeri; tanpa em dash.
- Yang belum: hak pakai foto galeri belum dikonfirmasi, favicon 404, belum di-push, belum di-ACC.

## Sesi 5, 2026-12-16 (revisi-03: diagram makna lambang, pendiri, footer)

- Branch `update-layout`, belum di-merge.
- Seksi Tentang sekarang memuat diagram makna lambang: logo On-Air di tengah, tiga label (Merah,
  Biru, Huruf o) dihubungkan garis penunjuk ke bagian logo. Geometri garis memakai SVG viewBox
  1000x400; di bawah 860px diagram berubah jadi daftar di bawah logo. Judul "Makna lambang"
  di tengah, 0.95rem.
- Seksi Makna lambang + Pendiri dipecah: makna lambang pindah ke Tentang, strip navy sekarang
  hanya Pendiri, dengan gelar S.I.Kom untuk empat nama sesuai situs lama.
- Seksi Kontak dihapus. Tiga saluran resmi pindah ke footer dengan ikon garis Instagram, YouTube,
  dan email. Anchor `#kontak` sekarang menunjuk ke footer, jadi nav tetap punya target.
- Verifikasi lokal: tanpa overflow di 320, 390, 768, 1024, 1440; kontras pasangan palet AA
  (terendah 6,98:1); Tab mencapai 8 tautan dengan outline 2px; semua anchor punya target;
  Instagram dan YouTube HTTP 200; aset lokal 200; tidak ada error konsol; kotak penunjuk mendarat
  di warna yang benar (merah 225,67,71; biru 54,153,210; wordmark 51,145,197); tanpa em dash.
- Yang belum: favicon masih 404, belum di-push, belum di-ACC klien.

## Sesi 4, 2026-12-16 (revisi-02: navbar dan hero)

- Branch `update-navbar-hero`, belum di-merge ke `master`.
- Logo On-Air dan logo Universitas Tadulako dipasang di topbar. Latar gradien kedua PNG dibuang
  dengan region-grow (Pillow), hasilnya WebP transparan: `logo-on-air.webp` 192x80 dan
  `logo-untad.webp` 190x196. Logo On-Air dipotong tepat di bawah mark, jadi dua baris teks kecil
  ("Organisasi Pecinta Televisi dan Radio" dan "FISIP UNTAD") tidak ikut ke navbar.
- Jam WITA dihapus: markup, CSS `.clock`, dan IIFE `Intl` di skrip. `<noscript>` ikut dihapus.
- Topbar menyingkir saat digulir ke bawah lewat satu skrip inline (kelas `is-hidden`, ambang 160px,
  kembali saat digulir ke atas atau saat fokus keyboard masuk lewat `:focus-within`). Hanya berlaku
  760px ke atas; di ponsel topbar memang ikut mengalir.
- Ilustrasi mikrofon SVG sempat dibuat untuk sisi kanan hero, lalu dihapus lagi atas permintaan
  klien. Markup, CSS, dan file `microfon.svg` sudah tidak ada; hero kembali seperti v1.
- Verifikasi lokal: tanpa overflow di 320, 390, 768, 1024, 1440; kontras pasangan palet lolos AA
  (terendah 6,62:1); Tab mencapai skip, brand, 3 nav, 3 kontak, semua outline 2px; semua aset lokal
  HTTP 200; semua gambar punya width/height; topbar menyingkir dan kembali sesuai uji scroll;
  tanpa em dash.
- Yang belum: favicon masih 404 (sudah begitu sejak v1), belum di-push ke remote, belum di-ACC.

## Sesi 3, 2026-12-16 (revert revisi-01)

- Branch `revisi-01` dihapus, lokal dan remote. Semua commit-nya sudah ada di `master`.
- Tampilan dikembalikan ke v1 (`d9735f1`): `index.html`, `styles.css`, `README.md`, dan
  `context/PRD.md` diambil dari commit itu. Jam WITA kembali, galeri dan logo tidak tampil.
- Aset revisi-01 (dua logo, lima foto galeri) masih ada di `assets/img/` tetapi tidak dirujuk.

## Sesi 2, 2026-12-16 (revisi-01)

Dikerjakan:
- Branch `revisi-01`.
- Jam WITA dihapus dari topbar, CSS, dan JavaScript. Halaman sekarang tanpa JS.
- Logo On-Air dan logo Untad dari klien dipasang di seksi makna lambang dan footer.
- Seksi Galeri di bawah Divisi: lima foto, dua dari klien dan tiga dari Instagram @on_air.fisip.
- Meter level siaran di samping plat On Air: tiga putaran (4,68 detik), lalu diam; mati saat
  `prefers-reduced-motion`.
- Gelar S.I.Kom untuk empat pendiri, sesuai situs lama.
- `revisi/` dan `AGENTS.md` masuk `.gitignore`; `AGENTS.md` dihapus dari repo.
- Verifikasi lokal di 320, 390, 768, 1024, 1440 px: tanpa overflow, tanpa teks terpotong, kontras
  AA, tidak ada anchor mati, semua gambar punya dimensi, dan tidak ada em dash.

## Sesi 1, 2026-12-15

Dikerjakan:
- Wawancara grill-me ronde 1 (Q1-Q5) dan ronde 2 (Q6-Q10), lihat `question.md`.
- Menulis `context/PRD.md`, `AGENTS.md`, `README.md`.
- Membangun `index.html`, `styles.css`, font self-host, satu foto arsip duotone.
- Deploy ke repo publik `ree2507/on-air` + GitHub Pages: https://ree2507.github.io/on-air/
- Verifikasi di situs live: 320, 390, 768, 1024, 1440, 1920 px tanpa overflow; kontras teks
  lolos AA di semua lebar (dihitung dari computed style); tidak ada kata yatim di baris akhir;
  keyboard Tab mencapai 8 tautan dengan focus outline 2px; semua anchor punya target; tautan
  keluar (Instagram, YouTube) HTTP 200; jam WITA cocok dengan `TZ=Asia/Makassar date`;
  tanpa JS jam disembunyikan dan layout tetap utuh; tanpa em dash.
- Bobot: HTML 7 KB (2,3 KB gzip), CSS 10 KB (3,2 KB gzip), dua woff2 total 53 KB, foto hero 55 KB.
- Perbaikan setelah tinjauan visual: line-height judul dilonggarkan, foto hero diperterang
  (brightness 0.55), fakta jadi baris label/nilai di ponsel, kolom Angkatan pendiri diberi header,
  tautan kontak diberi penanda tautan keluar, hover/active tidak lagi hanya warna,
  `text-wrap: balance` menghapus kata yatim di semua lebar.
- Commit terakhir: `6bdd196` dan setelahnya. Repo bersih, seluruh aset live HTTP 200.

Ditemukan (situs lama):
- Canva one-pager, 7 blok, tanpa satu pun tautan keluar (tidak ada IG, YouTube, email, CTA).
- Palet situs lama: navy `#001f65`, indigo `#3533cd`, biru `#6895fd`, font Canva Sans.
- Merah dari logo (`#e6212a`) tidak dipakai di situs lama.
- Kontak ditemukan di luar situs: IG @on_air.fisip, YouTube @onairfisipuntad2733, email
  onairfisipuntad98@gmail.com.
- Aset lama: satu foto studio dipakai sebagai latar hero, duotone. Lima lainnya tidak dipakai.

Kendala:
- Model vision sempat mati saat sesi, jadi penilaian visual memakai pemeriksaan geometri dan
  kontras, bukan tangkapan layar. Audit visual terakhir lolos setelah vision hidup lagi.
- Kepemilikan 6 foto lama belum jelas. Jangan publikasi sebelum dipastikan.

Untuk sesi berikut:
- Tunggu ACC klien. Kalau klien minta terang, opsi B (editorial kampus) siap dibangun cepat.
- Minta foto kegiatan asli, logo resmi PNG transparan/SVG, alamat sekretariat.
- Kalau ada foto kegiatan, tambah seksi galeri di bawah Divisi (jangan dibikin sekarang).
- Saat serah terima: pindah hosting, nonaktifkan Pages di repo `ree2507/on-air`.
