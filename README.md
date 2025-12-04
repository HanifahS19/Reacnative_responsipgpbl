PATEN – Pariwisata Kabupaten Klaten
a. Nama Produk
PATEN (Pariwisata Kabupaten Klaten)
Aplikasi mobile yang menyediakan informasi lengkap mengenai pariwisata di Kabupaten Klaten.

b. Deskripsi Produk
PATEN adalah aplikasi yang menampilkan berbagai informasi terkait destinasi wisata yang berada di Kabupaten Klaten. Aplikasi ini menyediakan beberapa fitur utama, antara lain:
Rekomendasi wisata berdasarkan kategori seperti wisata alam, budaya, religi, edukasi, hingga kuliner.
Halaman maps yang menampilkan titik-titik lokasi wisata berupa marker lengkap dengan nama lokasi, koordinat, serta tombol hapus.
Heatmap yang menampilkan intensitas sebaran lokasi wisata pada wilayah tertentu.
List data lokasi wisata yang memuat banyak titik wisata dari Firebase, dan dapat dilakukan operasi edit serta hapus.
Halaman grafik yang menampilkan statistik jumlah titik wisata dari data Firebase.
Aplikasi ini dirancang agar pengguna dapat dengan mudah menjelajahi informasi wisata Klaten melalui tampilan yang sederhana, informatif, dan responsif.

c. Komponen Pembangun Produk
Produk PATEN dibangun menggunakan beberapa komponen utama:
Firebase Realtime Database
Untuk menyimpan data nama lokasi, koordinat, akurasi, serta melakukan operasi input, update, dan delete.
Location & Maps (Google Maps / React Native Maps)
Digunakan untuk mengambil lokasi terkini pengguna, menampilkan marker, menghapus marker, serta menampilkan heatmap.
Komponen Form Input & Edit
Untuk memasukkan data lokasi baru serta mengedit lokasi yang sudah tersimpan.
React Native + Expo
Sebagai framework utama pembuatan aplikasi mobile dengan navigasi, UI, dan integrasi Firebase.

d. Sumber Data
Aplikasi PATEN memanfaatkan dua jenis sumber data:
Data Firebase Realtime Database
Menyimpan nama lokasi
Koordinat (latitude & longitude)
Akurasi lokasi
Data edit dan delete
Digunakan oleh halaman maps, list data, heatmap, dan grafik
Data Lokal (Local Data)
Berupa daftar kategori pariwisata Klaten
Diambil dari hasil riset Google mengenai tempat wisata populer
Digunakan pada halaman rekomendasi wisata (Wisata Alam, Budaya, Kuliner, Religi, dsb.)

Gambar Aplikasi
![Home Screen](assets/images/1.jpeg)
![List Data](assets/images/2.jpeg)
![Map View](assets/images/3.jpeg)
![Grafik](assets/images/4.jpeg)
![Gmaps](assets/images/5.jpeg)




