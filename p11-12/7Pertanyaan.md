# Jawaban 7 Pertanyaan

## Identitas

| Keterangan | Isi |
|---|---|
| Nama | [Ariza Naufal Kholish] |
| NPM | [2510010223] |
| Kelas | [3A Reg Bjb] |
| Program Studi | [Teknik Informatika] |
| Mata Kuliah | [Pemrograman Website] |

## 1. Mengapa deretan card perlu `h-100`, dan apa fungsi `mt-auto` pada tombol card?

`h-100` membuat semua card dalam satu baris setinggi card yang paling tinggi. `mt-auto` mendorong tombol ke bagian bawah card, sehingga tombol tetap sejajar meskipun panjang teks pada setiap card berbeda.

## 2. Sebutkan empat cara modal Bootstrap dapat ditutup dan opsi yang mencegah dua di antaranya.

Modal dapat ditutup lewat tombol ×, tombol yang memakai `data-bs-dismiss="modal"`, klik pada backdrop, atau tombol Esc. Agar modal tidak tertutup saat backdrop diklik dan Esc ditekan, gunakan `data-bs-backdrop="static"` dan `data-bs-keyboard="false"`.

## 3. Jelaskan manfaat `event.relatedTarget` pada event `show.bs.modal`.

`event.relatedTarget` berisi tombol yang membuka modal. Dari tombol itu, kita bisa mengambil data seperti `data-nama` untuk ditampilkan di modal. Dengan begitu, satu modal dapat dipakai untuk banyak baris data.

## 4. Apa perbedaan perilaku `offcanvas` dan `offcanvas-lg` di layar 375 px dan 1280 px?

`offcanvas` tetap menjadi panel geser pada kedua ukuran layar. `offcanvas-lg` menjadi panel geser di layar 375 px, tetapi tampil sebagai sidebar biasa di layar 1280 px. Perubahan ini terjadi pada batas lebar 992 px.

## 5. Mengapa sidebar dashboard sebaiknya hanya berisi navigasi?

Menurut modul, sidebar digunakan untuk menu antarhalaman. Filter, statistik, dan tombol aksi diletakkan di area konten karena semuanya berkaitan dengan halaman yang sedang dibuka.

## 6. Apa perbedaan event `input` dan `change` pada kotak pencarian?

Event `input` terjadi pada setiap ketikan, penghapusan, atau tempelan teks, sehingga tabel bisa langsung tersaring. Event `change` pada kotak teks baru terjadi setelah kotak kehilangan fokus.

## 7. Kapan memakai toast, alert, dan modal? Beri contoh SIAKAD untuk masing-masing.

Toast digunakan untuk konfirmasi singkat yang tidak menghentikan pekerjaan, contohnya “Data Rina Aulia tersimpan.” Alert digunakan untuk informasi penting atau kesalahan, contohnya “NIM 2310010099 sudah terdaftar.” Modal digunakan saat pengguna harus mengambil keputusan, contohnya konfirmasi “Hapus data Rina Aulia?”
