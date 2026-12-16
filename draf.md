# Revisi Dasbor Analisis Sentimen

### Pendefinisian Aktor:

1. Pengguna (tanpa login) (mengakses hasil sentimen)
2. Admin Data (login) (mengakses dasbor admin data)

## Halaman

### A. Halaman Admin (/admin/*)

#### `/admin`

Redirect ke `/admin/dashboard`.

---

#### `/admin/dashboard`

Kosongkan dulu, kita lihat dulu informasi general apa yang dapat ditampung disini ketika fitur-fitur spesifiknya telah selesai. layaknya membuat abstrak di akhir skripsi.

---

#### `/admin/apps`

- ubah teks heading jadi "Aplikasi"
- dibawah heading hapus kolom "tanya AI"
- card di bawah heading : Aplikasi (jumlah aplikasi), Kategori (jumlah kategori)
- di kiri card aplikasi nya tambahin logo aplikasinya

---

#### `/admin/imports`

- di bawah heading, terdapat section 1: kolom untuk mencari imports berdasarkan: 1. aplikasi 2. tanggal dilakukannya import. dan penyortiran: 1. dari yang terbaru 2. dari yang terlama
- dibawah section 1, ada list imports, pada tiap list, di kanannya ada tombol "Detail"

Menu "Preprocessing", "Pelabelan", dan "Evaluasi" dihilangkan dulu, log aktivitas (/a/log) pertahankan

### B. Halaman Pengguna (/*)

Berisi landing page, tampilan yang intuitif, daftar aplikasi beserta detail sentimennya termasuk reviews (read only). sederhana namun padat informasi, dibuat semenarik mungkin.

#### `/`

- Section 1:
  Berisi welcome text dan tombol “Lihat semua aplikasi” yang akan redirect ke /apps
- Section 2:
  Menampilkan statistik ringan seperti jumlah aplikasi, jumlah kategori, rata rata jumlah review dari semua aplikasi
- Section 3:
  Berisi informasi sekilas tentang latar belakang pembuatan aplikasi ini, dan sekilas tentang KERIS
- Section 4:
  Footer

---

#### `/apps`

Width section pada desktop jadiin seukuran tablet (posisi di tengah)
ada kolom untuk mencari aplikasi berdasarkan nama dan kategori

- Daftar aplikasi, tiap card nya ada rata rata star rating
- pada desktop, pake grid layout dengan 3 column, tablet dan mobile menyesuaikan

---

#### `/apps/:appId`

- Tambah logo aplikasinya
- Kategori sentimen hanya positif, negatif, netral
- pada setiap metrik (misal positif), dari 100% review positif ini tunjukkan porsi konteks organisasional, fungsional, dan umum (review generik). begitu juga yang negatif.
- Paling diapresiasi dan Keluhan utama pertahankan
- Tren sentimen berikan opsi jangka waktu spesifik (1 bulan, 1 tahun, dll), dan pada perubahan versi aplikasi (row pertama dimana versi berubah) tambah garis di diagramnya bahwa di titik ini ada update versi aplikasi
- Di section paling bawah tambahkan list review dari aplikasi spesifik ini, menggunakan pagination, urut dari terbaru ke terlama.

### Halaman Autentikasi

- Login only, khusus admin data.
