# Parkir Mall Ratu Indah

Aplikasi gerbang parkir. Setiap pembayaran karcis disimpan sebagai **nota JSON** di Cloud Object Storage S3 (RustFS).
Bilah atas menampilkan nama replika (hostname container) yang melayani permintaan.

## Kebutuhan
- Node.js 20 atau lebih baru
- Object Storage S3 (RustFS) dengan bucket **parkir-karcis**

## Konfigurasi
Semua pengaturan ada di file `.env`.

## Menjalankan tanpa Docker
```
npm install
npm start
```
Aplikasi berjalan di port **3004**. Endpoint cek kesehatan: `/health`.

## Tugas
Repository ini **belum memiliki Dockerfile** dan **konfigurasinya belum benar**.
Perbaiki konfigurasi, tulis Dockerfile, lalu jalankan aplikasi sebagai container.
