# Status per sesi

## Sesi 4, 2026-12-16 (revisi-02: navbar dan hero)

- Branch `update-navbar-hero`, belum di-merge ke `master`.
- Logo On-Air dan logo Universitas Tadulako dipasang di topbar. Latar gradien kedua PNG dibuang
  dengan region-grow (Pillow), hasilnya WebP transparan: `logo-on-air.webp` 185x100 dan
  `logo-untad.webp` 190x196. Latar dan teks kecil Untad tidak terbaca di 32px, tapi bentuk perisai
  merah dan emblem kuning tetap jelas.
- Jam WITA dihapus: markup, CSS `.clock`, dan IIFE `Intl` di skrip. `<noscript>` ikut dihapus.
- Topbar menyingkir saat digulir ke bawah lewat satu skrip inline (kelas `is-hidden`, ambang 160px,
  kembali saat digulir ke atas atau saat fokus keyboard masuk lewat `:focus-within`). Hanya berlaku
  760px ke atas; di ponsel topbar memang ikut mengalir.
- Hero: ilustrasi mikrofon `assets/img/microfon.svg` (kapsul jaring, badan ber-rib, ring merah,
  dudukan meja, gradasi logam netral) di sisi kanan, tampil 900px ke atas. Contoh klien berupa
  render 3D, yang dibuat versi vektor.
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
