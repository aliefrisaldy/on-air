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
- `assets/img/latar.webp`: foto arsip situs lama, dipakai sebagai latar hero
- `assets/img/galeri-studio.webp`, `galeri-lorong.webp`: dua foto seksi Galeri, dari klien
  (sama dengan `revisi3.png` dan `revisi4.png` di revisi-01)
- `assets/img/ig-rapat.webp`, `ig-wawancara.webp`, `ig-podcast.webp`: potongan Instagram dari
  revisi-01, tidak dipakai
- `assets/img/logo-on-air.webp`, `logo-untad.webp`: logo klien, latar sudah transparan. Logo On-Air
  dipotong di bawah mark supaya dua baris teks kecilnya tidak ikut.
- `context/PRD.md`: keputusan, scope, verifikasi
- `context/question.md`: log wawancara keputusan
- `context/status.md`: status per sesi

## Mengubah konten

- Teks ada di `index.html`. Kontak ada di blok `ul.social` di footer.
- Topbar memakai skrip kecil: menyingkir saat digulir ke bawah, kembali saat digulir ke atas.
- Untuk mengganti foto hero, ganti `assets/img/latar.webp` dan perbarui `width`/`height` di `<img>`
  kalau rasionya berubah.

## Hosting

Sekarang di GitHub Pages: https://ree2507.github.io/on-air/

Pindah hosting: unggah folder yang sama ke hosting baru. Tidak ada build step.
Untuk menonaktifkan GitHub Pages: Settings > Pages > None, atau arsipkan repo.

## Catatan

- Foto `latar.webp` berasal dari situs lama. Pastikan hak pakainya jelas sebelum publikasi.
- Belum ada persetujuan resmi dari pengurus On-Air; ini draft.
