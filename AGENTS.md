# AGENTS.md: On-Air FISIP Untad

Aturan kerja untuk agen di repo ini. Baca dulu sebelum mengubah apa pun.

## Apa proyek ini

Redesign situs profil UKM On-Air (Organisasi Pecinta Televisi dan Radio), FISIP Universitas
Tadulako. Situs ini pekerjaan jokian untuk klien. Status: draft v1, belum di-ACC klien.

- Situs lama (acuan konten): https://on-airfisipuntad.my.canva.site/on-air
- Situs baru: https://ree2507.github.io/on-air/ (GitHub Pages, repo publik `ree2507/on-air`)

## Aturan yang wajib dipakai

- **Ponytail mode full**: perubahan terkecil yang selesai. Tanpa framework, tanpa build step,
  tanpa abstraksi, tanpa kode "untuk nanti". Fitur tambahan dihapus, bukan ditambah.
- **Antislop mode during**: filter AI slop dari `~/.hermes/skills/creative/antislop` dan
  `antislop-ui`. Sebelum menyerahkan perubahan UI, jalankan Delivery Gate dan laporkan per item.
- **Tidak ada em dash** (`—`) di teks apa pun. Pakai koma, titik, titik dua, atau tanda kurung.
- **Bahasa Indonesia** untuk semua teks halaman, komentar, dan dokumen.

## Fakta lingkungan

- Hosting: GitHub Pages dari repo publik `ree2507/on-air`. Tidak ada Vercel, Netlify, Wrangler,
  atau Cloudflared terpasang. `gh` login sebagai `ree2507`.
- Preview lokal: `python3 -m http.server 8765` di root repo, lalu buka `http://127.0.0.1:8765/`.
- Font: `assets/fonts/anton-400.woff2` (Anton 400) dan `assets/fonts/archivo-var.woff2`
  (Archivo variable 400-700), keduanya OFL, self-host, tanpa CDN.
- Tidak ada image generation tool. "Aset digenerate" berarti SVG/CSS.

## Struktur file

```
index.html        satu halaman, seluruh konten dan teks
styles.css        semua gaya
assets/fonts/     dua woff2
assets/img/       latar.webp (foto arsip situs lama, duotone di CSS)
context/PRD.md    keputusan, scope, rencana verifikasi
context/question.md  log wawancara Q1-Q10
context/status.md    status per sesi
```

## Verifikasi wajib sebelum selesai

1. `scrollWidth == clientWidth` di 320, 390, 768, 1024, 1440 px.
2. Kontras teks lolos WCAG AA (4.5:1 normal, 3:1 teks >= 18.66px bold / >= 24px).
3. Tab mencapai semua tautan dan focus outline terlihat.
4. Semua `href="#..."` punya target; tautan keluar berstatus 200.
5. Jam WITA cocok dengan `TZ=Asia/Makassar date`.
6. Tidak ada em dash di file mana pun.

## Larangan

- Jangan mengarang angka, nama orang, testimoni, foto, atau logo.
- Jangan menambah tautan mati (`href="#"`). Kalau belum ada URL, jangan render tautannya.
- Jangan pakai gambar latar hero lewat CSS; hero image harus `<img>` dengan `fetchpriority="high"`.
- Jangan hapus/ubah `context/PRD.md` keputusan terkunci tanpa persetujuan Rey.
- Jangan menambah dependency, framework, atau langkah build.

## Hasil wawancara Q1-Q10 (sudah diputuskan, jangan ditanya ulang)

| # | Pertanyaan | Keputusan |
| --- | --- | --- |
| Q1 | Bentuk deliverable dan hosting | Situs statis custom, hosting di GitHub Rey dulu. Setelah klien setuju dan mau serah terima, hosting GitHub dinonaktifkan dan pindah ke layanan hosting lain |
| Q2 | Tujuan halaman | Profil resmi organisasi. Bukan halaman rekrutmen, tanpa CTA daftar |
| Q3 | Arah visual | Opsi A: studio / control room. Opsi B (editorial kampus), C (retro analog TV), D (poster Swiss) disimpan untuk cadangan kalau klien tidak suka, tidak dibangun |
| Q4 | Peta konten dan material | Tidak ada bahan dari klien, murni diminta redesign. Ikut rekomendasi: restrukturisasi konten, aset digenerate sendiri + ambil dari situs lama. Kontak awalnya dummy |
| Q5 | Batasan dan pemeliharaan | Deadline tidak ditentukan, yang ACC belum tahu, bikin situs statis dulu. Bahasa Indonesia |
| Q6 | Aset dan foto | Ikut rekomendasi: pakai aset situs lama apa adanya, duotone CSS, tanpa seksi galeri, tanpa foto orang buatan |
| Q7 | Kontak | Pakai akun nyata: Instagram @on_air.fisip, YouTube @onairfisipuntad2733, email onairfisipuntad98@gmail.com |
| Q8 | Tema | Gelap tetap untuk sekarang |
| Q9 | Tipografi | Anton + Archivo, self-host woff2, OFL |
| Q10 | Struktur dan repo | ACC: Topbar, Hero, Tentang, Divisi, Makna lambang + Pendiri, Kontak, Footer. Repo publik `ree2507/on-air`. Jam WITA berjalan di topbar |

## Fakta konten (hanya ini yang boleh ditulis)

- Berdiri 27 Juni 2016 di Gedung Laboratorium Untad TV, oleh empat mahasiswa Ilmu Komunikasi.
- Moto: "Membangun Dengan Visi Berkreasi Dengan Hati".
- Pendiri: Andi Syaifullah Kadekoh (2013), Bachrul (2010), Nur Komariah (2013), Nurliana (2012).
- Makna lambang: biru = komunikasi, inspirasi, kreativitas; merah = semangat dan keberanian;
  huruf o = tombol power, simbol penyiaran.
- Divisi: Televisi, Radio, Digital Media, Public Relations.
- Fakultas: FISIP Universitas Tadulako.

## Serah terima

- Pindah hosting: seluruh situs ada di `index.html`, `styles.css`, `assets/`, jadi cukup unggah
  folder yang sama ke hosting baru. Tidak ada build step yang perlu dijalankan.
- Setelah pindah, nonaktifkan Pages di repo GitHub (Settings > Pages > None) atau arsipkan repo.
- README.md berisi langkah ringkas untuk pemilik baru.
