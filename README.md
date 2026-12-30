# DESAKU AI — Jelajahi Pesona Wisata Lampung

Website informasi untuk menemukan destinasi wisata di Provinsi Lampung. Dibuat dengan HTML, CSS, dan JavaScript biasa, tanpa framework maupun database.

## Fitur

- Beranda dengan banner geser, pencarian, kategori, rekomendasi, dan destinasi populer
- Katalog wisata dengan pencarian serta filter kabupaten/kota dan kategori
- Halaman detail berisi galeri, informasi destinasi, tautan Google Maps, dan tombol bagikan
- Wisata favorit yang tersimpan di browser
- Tampilan responsif untuk laptop dan HP

## Teknologi

- HTML5
- CSS3
- JavaScript
- Google Fonts (DM Sans dan Manrope)

## Cara Menjalankan

1. Clone repository ini:

   ```bash
   git clone https://github.com/aryadharmaputra2006/desaku-ai-wisata-lampung.git
   ```

2. Buka folder `desaku-ai-wisata-lampung` di VS Code.
3. Pasang ekstensi **Live Server**.
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**.

## Struktur Folder

```
├── index.html          # Beranda
├── wisata.html         # Katalog wisata
├── detail.html         # Detail destinasi
├── admin/login.html    # Halaman sementara panel admin
├── css/style.css       # Tampilan website
├── js/
│   ├── data-wisata.js  # Data wisata, kategori, banner, artikel, promo
│   ├── main.js         # Fungsi bersama dan beranda
│   ├── wisata.js       # Pencarian dan filter katalog
│   └── detail.js       # Halaman detail
├── assets/images/      # Logo dan banner
└── Dokementasi Project Akhir/
```

## Menambah Destinasi

Tambahkan objek baru ke `wisataData` di `js/data-wisata.js`:

```javascript
{
  id: "1-PRW",
  nama: "Nama Wisata",
  kategori: "Air Terjun",
  kabupaten: "Pringsewu",
  lokasi: "Kabupaten Pringsewu, Lampung",
  gambar: "assets/images/logo-desaku-ai.png",
  galeri: [],
  deskripsi: "Deskripsi singkat.",
  dayaTarik: [],
  fasilitas: [],
  jamOperasional: null,
  hargaTiket: null,
  informasiTambahan: null,
  rating: null,
  populer: false,
  maps: ""
},
```

Ketentuan:

- `id` harus unik, dengan format `nomor-KodeWilayah`.
- `kabupaten` harus sama persis dengan nama di `wilayahData`.
- `kategori` harus salah satu dari: Wisata Alam, Pantai, Air Terjun, Pegunungan, Penginapan, Kuliner, Edukasi, Budaya.

| Wilayah | Kode | Wilayah | Kode |
|---|---|---|---|
| Bandar Lampung | BL | Pringsewu | PRW |
| Lampung Selatan | LS | Mesuji | MS |
| Lampung Timur | LT | Tulang Bawang | TB |
| Lampung Tengah | LTG | Tulang Bawang Barat | TBB |
| Lampung Utara | LU | Way Kanan | WK |
| Lampung Barat | LB | Pesisir Barat | PB |
| Tanggamus | TG | Metro | MT |
| Pesawaran | PS | | |

## Status Pengembangan

- Panel admin belum aktif.
- Data destinasi belum tersedia untuk semua kabupaten/kota.
- Sebagian informasi destinasi masih perlu dilengkapi dan diverifikasi.
- Sebagian foto diambil dari situs lain.
