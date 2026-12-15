# On-Air FISIP Untad, situs profil

Situs statis satu halaman untuk UKM On-Air (Organisasi Pecinta Televisi dan Radio), Fakultas Ilmu
Sosial dan Ilmu Politik, Universitas Tadulako.

## Menjalankan

Tidak ada build step. Buka `index.html` langsung, atau jalankan server lokal:

```
python3 -m http.server 8765
```

lalu buka http://127.0.0.1:8765/.

## Isi folder

- `index.html`: seluruh konten halaman
- `styles.css`: seluruh gaya
- `assets/fonts/`: Anton 400 dan Archivo variable (OFL, self-host)
- `assets/img/`: foto hero, dua logo, dan lima foto galeri
- `.gitignore`: mengecualikan `revisi/` dan `AGENTS.md`
- `context/PRD.md`: keputusan, scope, verifikasi
- `context/question.md`: log wawancara keputusan
- `context/status.md`: status per sesi

## Mengubah konten

- Teks ada di `index.html`. Kontak ada di blok `ul.links`.
- Tidak ada JavaScript. Satu animasi CSS, meter level di samping plat On Air, berhenti sendiri
  setelah tiga putaran dan mati saat `prefers-reduced-motion`.
- Foto galeri ada di `ul.shots`: dua dari klien, tiga dari akun Instagram @on_air.fisip.
- Untuk mengganti foto hero, ganti `assets/img/latar.webp` dan perbarui `width`/`height` di `<img>`
  kalau rasionya berubah.

## Hosting

Sekarang di GitHub Pages: https://ree2507.github.io/on-air/

Pindah hosting: unggah folder yang sama ke hosting baru. Tidak ada build step.
Untuk menonaktifkan GitHub Pages: Settings > Pages > None, atau arsipkan repo.

## Catatan

- Foto `latar.webp` berasal dari situs lama. Pastikan hak pakainya jelas sebelum publikasi.
- Logo dan foto galeri berasal dari klien dan akun Instagram resmi On-Air.
- Belum ada persetujuan resmi dari pengurus On-Air; ini draft.
