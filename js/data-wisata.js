const wilayahData = [
  "Bandar Lampung",
  "Lampung Selatan",
  "Lampung Timur",
  "Lampung Tengah",
  "Lampung Utara",
  "Lampung Barat",
  "Tanggamus",
  "Pesawaran",
  "Pringsewu",
  "Mesuji",
  "Tulang Bawang",
  "Tulang Bawang Barat",
  "Way Kanan",
  "Pesisir Barat",
  "Metro"
];

const kategoriData = [
  { nama: "Semua", ikon: "▦", deskripsi: "Seluruh destinasi wisata" },
  { nama: "Wisata Alam", ikon: "⌁", deskripsi: "Taman & konservasi alam" },
  { nama: "Pantai", ikon: "〰", deskripsi: "Pesisir & wisata bahari" },
  { nama: "Air Terjun", ikon: "♧", deskripsi: "Pesona air terjun alami" },
  { nama: "Pegunungan", ikon: "△", deskripsi: "Dataran tinggi & perbukitan" },
  { nama: "Penginapan", ikon: "⌂", deskripsi: "Villa & tempat menginap" },
  { nama: "Kuliner", ikon: "♨", deskripsi: "Sajian khas & wisata rasa" },
  { nama: "Edukasi", ikon: "▤", deskripsi: "Rekreasi & pembelajaran" },
  { nama: "Budaya", ikon: "❖", deskripsi: "Sejarah & tradisi lokal" }
];

const bannerData = [
  {
    gambar: "assets/images/banner1.png",
    label: "WISATA KEMILING",
    judul: "Jelajahi Serunya Wisata di Kemiling",
    deskripsi: "Temukan beragam destinasi populer mulai dari spot foto, pemandangan kota, hingga wahana seru keluarga di Bandar Lampung.",
    tautan: "wisata.html?wilayah=Bandar%20Lampung"
  },
  {
    gambar: "assets/images/banner2.png",
    label: "STAYCATION & VILLA",
    judul: "Pengalaman Menginap Nyaman & Asri",
    deskripsi: "Pilihan suasana penginapan yang tenang untuk menemani liburan bersama keluarga maupun pasangan di Lampung.",
    tautan: "wisata.html?kategori=Penginapan"
  },
  {
    gambar: "assets/images/banner3.png",
    label: "EVENT & BUDAYA",
    judul: "Ragam Acara & Potensi Lokal Lampung",
    deskripsi: "Ikuti kemeriahan festival budaya, pameran UMKM, dan kuliner nusantara di berbagai sudut Provinsi Lampung.",
    tautan: "index.html#informasi"
  }
];

const wisataData = [
// ==================== 1. BANDAR LAMPUNG (kode: BL) ====================
  {
    id: "1-BL",
    nama: "Lembah Hijau",
    kategori: "Edukasi",
    kabupaten: "Bandar Lampung",
    lokasi: "Kota Bandar Lampung, Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0iSH2bnVVOjYLrawMdhsHB3hfucC5RL4gtJnWs_0iYQ&s",
    galeri: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRLl_7IlDHrOy1MfLzo41GDDRX27uArF97LKxgpJj5PRj1mzHQdEThLm1z&s=10"
    ],
    deskripsi: "Taman wisata dan rekreasi keluarga bernuansa alam di Kota Bandar Lampung.",
    dayaTarik: ["Wisata keluarga", "Ruang terbuka hijau"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Lembah+Hijau+Bandar+Lampung"
  },
  {
    id: "2-BL",
    nama: "Rainbow Slide Kemiling",
    kategori: "Edukasi",
    kabupaten: "Bandar Lampung",
    lokasi: "Kecamatan Kemiling, Bandar Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcwfLKakrRiEnnDmXeNGK_kWuKpwCmMHEgObtZa1-ChX9TohfXX8skBrio&s=10",
    galeri: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbxHJFhIMwa3f9g1R5M4O3KBX8y-yp25Tz_U9UxbH1dys9PTv3dTHkMCKK&s=10"
    ],
    deskripsi: "Wahana rekreasi keluarga di kawasan Kemiling, Bandar Lampung dengan seluncuran warna-warni yang populer.",
    dayaTarik: ["Wahana rekreasi seru", "Cocok untuk liburan keluarga"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Rainbow+Slide+Kemiling+Bandar+Lampung"
  },
  {
    id: "3-BL",
    nama: "Saung Agro Wisata",
    kategori: "Pegunungan",
    kabupaten: "Bandar Lampung",
    lokasi: "Kota Bandar Lampung, Lampung",
    gambar: "https://blue.kumparan.com/image/upload/fl_progressive,fl_lossy,c_fill,f_auto,q_auto:best,w_640/v1644813433/cnkpvop1md3olr4ftumc.jpg",
    galeri: [
      "https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/c8749121-5a10-40de-813c-c0076846bd57_66a17b1b-fb7f-420a-89a3-ad860ab465d4_Go-Biz_20191126_075551.jpeg"
    ],
    deskripsi: "Destinasi wisata bernuansa agro dan perbukitan yang menawarkan suasana santai di Bandar Lampung.",
    dayaTarik: ["Nuansa perbukitan dan alam", "Area bersantai keluarga"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Saung+Agro+Wisata+Bandar+Lampung"

  },
   {
    id: "4-BL",
    nama: "Taman Kupu-Kupu Gita Persada",
    kategori: "Edukasi",
    kabupaten: "Bandar Lampung",
    lokasi: "Kota Bandar Lampung, Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlIXl3j57Wkfe8S2_Daccr5NQ8yjOZJuCKbLvSZ29D7Q&s=10",
    galeri: ["https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/cf/a2/1f/butterfly-02.jpg?w=1200&h=-1&s=1"],
    deskripsi: "Taman edukasi yang menampilkan berbagai spesies kupu-kupu dan memberikan pengalaman belajar tentang siklus hidup serangga",
    dayaTarik: ["Konservasi kupu-kupu", "Wisata edukasi"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: 15000,
    informasiTambahan: null,
    rating: null,
    populer: false,
     maps: "https://www.google.com/maps/search/?api=1&query=Taman+Kupu-Kupu+Gita+Persada"
  },
  {
    id: "5-BL",
    nama: "Puncak Mas",
    kategori: "Pegunungan",
    kabupaten: "Bandar Lampung",
    lokasi: "Kota Bandar Lampung, Lampung",
    gambar: "https://dispar.bandarlampungkota.go.id/images/destinasi/721_puncal.jpg",
    galeri: ["https://static.promediateknologi.id/crop/0x0:0x0/1200x0/webp/photo/p1/967/2023/12/29/puncak-mas-lampung-1834727416.jpg"],
    deskripsi: "sebuah taman puncak bukit di Sukadanaham, Tanjung Karang Barat, Bandar LampungMenawarkan pemandangan panorama cakrawala kota dan Teluk Lampung",
    dayaTarik: ["Pemandangan kota", "Spot foto"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Puncak+Mas+Bandar+Lampung"
  },
  {
    id: "6-BL",
    nama: "Bukit Sakura",
    kategori: "Pegunungan",
    kabupaten: "Bandar Lampung",
    lokasi: "Kota Bandar Lampung, Lampung",
    gambar: "https://img.cnt.traveloka.com/tvlk/blog/2024/07/Bukit-Sakura-Lampung_-Daya-Tarik-Harga-Tiket-Masuk-dan-Lokasinya.jpeg",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy8u8WsQb-AKTKd0PVjr-tgAyqdhT35aqrfVyMJSUF-YlvqSquxZePfS8&s=10"],
    deskripsi: "taman wisata perbukitan bertema Jepang di Bandar Lampung yang terkenal dengan replika pohon sakura, spot foto bertema budaya, serta panorama kota dari ketinggian.",
    dayaTarik: ["Spot foto", "Pemandangan perbukitan"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Bukit+Sakura+Bandar+Lampung"
  },
  {
    id: "7-BL",
    nama: "Museum Lampung",
    kategori: "Budaya",
    kabupaten: "Bandar Lampung",
    lokasi: "Kota Bandar Lampung, Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKrmajS-hIU9aLk2XYVrT4YA5X1LP5C6ZOdwQYwxBYoQ&s",
    galeri: ["https://travelspromo.com/wp-content/uploads/2022/01/Koleksi-Benda-di-Museum-Lampung.-Foto-Gmap-Dara-Helmasena.jpg"],
    deskripsi: "Museum yang menyimpan koleksi sejarah dan budaya Lampung.",
    dayaTarik: ["Koleksi sejarah", "Wisata edukasi budaya"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Museum+Lampung"
  },
  {
    id: "8-BL",
    nama: "Pantai Puri Gading",
    kategori: "Pantai",
    kabupaten: "Bandar Lampung",
    lokasi: "Kota Bandar Lampung, Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt3Zz36Zlxe7im_f9dzbnWXG8qLT1KLiotj5JZerlYcg&s=10",
    galeri: ["https://www.indonesia.travel/contentassets/1985e7edea9948fe97344c2d5b1c0b46/teluk.jpg"],
    deskripsi: "Pantai di kawasan Teluk Betung dengan pemandangan Teluk Lampung.",
    dayaTarik: ["Pemandangan laut", "Matahari terbenam"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Pantai+Puri+Gading+Bandar+Lampung"
  },

  {
    id: "9-BL",
    nama: "Taman Wisata Bumi Kedaton",
    kategori: "Pegunungan",
    kabupaten: "Bandar Lampung",
    lokasi: "Kota Bandar Lampung, Lampung",
    gambar: "https://picture.triptrus.com/image/2014/06/bumi-kedaton-2.jpeg",
    galeri: ["https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjKo7P3Yc2_2sEKQ00yBkcl8TnFd5fUtq0JQkXY0czql-LjwuTrTYNwShffqhky3jLp983MBblRyKCKnOD2X_wDddt_orxvzcgZTu35JFGwDHNR9-3-xDh4rBFWNtc9YNcvvhcIC_05-NQm/s500/bumi-kedaton.jpg",
      "https://pix10.agoda.net/hotelImages/20758984/-1/4db4b89adbc535ba2b3338b3a4358e51.jpg?va=1&ca=16&ce=1&s=414x232"],
    deskripsi: "Wisata alam bernuansa perbukitan di kawasan Batu Putuk.",
    dayaTarik: ["Udara sejuk", "Rekreasi keluarga"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Taman+Wisata+Bumi+Kedaton"
  },
  {
    id: "10-BL",
    nama: "Novotel Lampung",
    kategori: "Penginapan",
    kabupaten: "Bandar Lampung",
    lokasi: "Kota Bandar Lampung, Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpaRUN4THCChbvv-rILT6GWHWnOlh5fwyLHJmtXgg-3g&s=10",
    galeri: ["https://m.ahstatic.com/is/image/accorhotels/6220-02:4by3?$1024_768$",
      "https://img.cnt.traveloka.com/tvlk/apr-asset/rvN7CENfvyT2YVqT-7R6UjRIibYDnsWI+-nAv8mJ7GI=/38033/photos/86934863_XL.jpg?_src=imagekit&tr=c-at_max,fo-auto,h-203,q-80,w-300"],
    dayaTarik: ["Pemandangan teluk", "Tempat menginap keluarga"],
    fasilitas: ["Renang & Relaksasi"],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Novotel+Lampung"
  },
  {
    id: "11-BL",
    nama: "Keripik Nadia",
    kategori: "Kuliner",
    kabupaten: "Bandar Lampung",
    lokasi: "Kota Bandar Lampung, Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl-DupkDnOzs3Deb7lmN4IswXqOcngijN9UsPqMDYxEA&s",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkawRhvZXKlIIAne8DnFUM9UHBDQYnuchGeCCPTcqJEzS64wGqsKC9-Wg&s=10"],
    deskripsi: "Kawasan oleh-oleh yang dikenal dengan aneka keripik pisang.",
    dayaTarik: ["Keripik pisang aneka rasa", "Oleh-oleh khas Lampung"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
     maps: "https://share.google/3AvIG13HsoSFExfsU"
  },
  {
    id: "13-BL",
    nama: "Vihara Thay Hin Bio",
    kategori: "Budaya",
    kabupaten: "Bandar Lampung",
    lokasi: "Kota Bandar Lampung, Lampung",
    gambar: "https://assets.promediateknologi.id/crop/0x0:0x0/1200x0/webp/photo/2023/01/22/2226865086.jpg",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMSqoDvKItyuVSYjrgpkfKQX3Wun-OaCEe2kjuv664AQ&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxcam-MXc4Hff9oyxpgVAiiC2ydiANI6gz7i3bx8qfUA&s=10"],
    deskripsi: "Vihara bersejarah di kawasan Teluk Betung.",
    dayaTarik: ["Arsitektur khas", "Sejarah dan budaya"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Vihara+Thay+Hin+Bio"
  },






  // ==================== 2. LAMPUNG SELATAN (kode: LS) ====================
  {
    id: "1-LS",
    nama: "Menara Siger",
    kategori: "Budaya",
    kabupaten: "Lampung Selatan",
    lokasi: "Kabupaten Lampung Selatan, Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvBlgCQn6zbnN_J4E8h0v37Kq5Uj7nr1sCE0CYru6TQA&s=10",
    galeri: [
      "https://pariwisatalamsel.com/wisata/menara-siger"
    ],
    deskripsi: "Landmark ikonik Provinsi Lampung di kawasan Bakauheni yang merepresentasikan identitas budaya daerah.",
    dayaTarik: ["Ikon budaya Provinsi Lampung", "Pemandangan kawasan pelabuhan dan selat"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: true,
    maps: "https://www.google.com/maps/search/?api=1&query=Menara+Siger+Lampung+Selatan"
  },
  {
  id: "2-LS",
    nama: "Air Terjun Way Kalam",
    kategori: "Air Terjun",
    kabupaten: "Lampung Selatan",
    lokasi: "Kabupaten Lampung Selatan, Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDVEqA1bJrWh04JCSy44tBUtKEcxGdLSIf1v4lgIgnXQ&s=10",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5Y0O4bu7Kr1zyfU4yPpd6Zr_3TvFx01NicZ0sVCnGXQ&s=10"],
    deskripsi: "Air terjun alami di lereng Gunung Rajabasa, Kecamatan Penengahan.",
    dayaTarik: ["Air terjun alami", "Suasana hutan yang sejuk"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: true,
    maps: "https://www.google.com/maps/search/?api=1&query=Air+Terjun+Way+Kalam+Lampung+Selatan"
  },
    {
    id: "3-LS",
    nama: "Pantai Kedu Warna",
    kategori: "Pantai",
    kabupaten: "Lampung Selatan",
    lokasi: "Kabupaten Lampung Selatan, Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4BRinGd-ghocEG1Kyf_Ckk7TsR4q7Y9idkuV9B-onzwT2T-gz-aEqMbj9&s=10",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs4EqmbahEKG1eZ7DeF0SOBg1bFIbzYmbMePW5sEAYY3LeGSJe4RQ1zpM&s=10"],
    deskripsi: "Pantai di Kalianda yang cocok untuk bersantai bersama keluarga.",
    dayaTarik: ["Pantai berpasir", "Rekreasi keluarga"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Pantai+Kedu+Warna+Kalianda"
  },
  {
    id: "4-LS",
    nama: "Pantai Marina",
    kategori: "Pantai",
    kabupaten: "Lampung Selatan",
    lokasi: "Kabupaten Lampung Selatan, Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGzbbVC1cGnEAJZourMTHD3tcB4qHO0V18xZqLLeeI1haUH2Go0m9cbiE&s=10",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9ioCweIlpYbmoiSVA4UYpG9u2gCQkHN05Bm5_tjfBPvJbSRxxJnfZpwrK&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSErX_z_Mo54pt6QGTow82sltTWdXlpBuyUJi152SBm8QoSPJSH8LWgWfo&s=10"],
    deskripsi: "Pantai berbatu di kawasan Kalianda dengan pemandangan laut.",
    dayaTarik: ["Batu karang", "Matahari terbenam"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Pantai+Marina+Kalianda"
  },
  {
    id: "5-LS",
    nama: "Air Terjun Curug Layang",
    kategori: "Air Terjun",
    kabupaten: "Lampung Selatan",
    lokasi: "Desa Tanjung Heran, Kecamatan Penengahan, Lampung Selatan",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB6sWGYyW1ZkgpZzePhMbXywBWBf2WXgwOcenM30v0tA&s",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHzsKQLq2_y-_HmfdZrijVWRrJDRpzBcOZ96MbV3JRxA&s=10"],
    deskripsi: "Air terjun alami di Dusun Jati, Desa Tanjung Heran.",
    dayaTarik: ["Air terjun alami", "Suasana pedesaan"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Air+Terjun+Curug+Layang+Lampung+Selatan"
  },
  {
    id: "6-LS",
    nama: "Pantai Minang Rua",
    kategori: "Pantai",
    kabupaten: "Lampung Selatan",
    lokasi: "Desa Kelawi, Kecamatan Bakauheni, Lampung Selatan",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbJ2Vhn825R5Fl-3N8fNtS330Oo8_0l5WuOxYDQkLu9w&s=10",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNZIQOh_gku5IscGRNMyIt2G0ziR9N0xdaQW4v9YTYog&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2iHOB9hDis_B93rp8YKIN0mOqea3r-tpYa-50GqEQ5g&s=10"],
    deskripsi: "Pantai berpasir putih yang dikenal dengan penangkaran penyu.",
    dayaTarik: ["Pasir putih", "Penangkaran penyu"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Pantai+Minang+Rua+Lampung+Selatan"
  },
  {
    id: "7-LS",
    nama: "Pantai Sebalang",
    kategori: "Pantai",
    kabupaten: "Lampung Selatan",
    lokasi: "Desa Tarahan, Kecamatan Katibung, Lampung Selatan",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6M-xFo9oTafLRG9Z19sDBHAWiOzNda6mCNaql4Xchp4c9xOYIXieapIM&s=10",
    galeri: ["https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiBUOfHV5zHNKF858nmd5yVE3OpoFlxbbWiEQXFTNnNq7t8CNsmqQtDQOcXySM4mlX1Wqc9Wv9qyVIWiu9JZWDL-3XtTCq86v3Wpz3e1_OkH0wOXLI1KbUMZIOB-pDOtRPQfbksILo9RiSY/s600/pantai-sebalang.jpg"],
    deskripsi: "Pantai di Dusun Sebalang dengan pasir putih dan bebatuan.",
    dayaTarik: ["Matahari terbenam", "Bebatuan pantai"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Pantai+Sebalang+Katibung"
  },
  {
    id: "9-LS",
    nama: "Pantai Wartawan",
    kategori: "Pantai",
    kabupaten: "Lampung Selatan",
    lokasi: "Way Muli, Kecamatan Rajabasa, Lampung Selatan",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqmq95ees3ZWuoJ3YkIUWQPGwaubtMkgNMmhPL2L-pckzb_15eeivdT5A&s=10",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwlD7X2Hw0JjJH-8T-Xh1PTgJo_yum8M_iOKbjVdW_BardCF4XzBHkV5o5&s=10"],
    deskripsi: "Pantai dengan sumber air panas di dekat bibir pantai.",
    dayaTarik: ["Sumber air panas", "Pemandangan laut"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: "Cek status Gunung Anak Krakatau sebelum berkunjung.",
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Pantai+Wartawan+Lampung+Selatan"
  },
  {

    id: "11-LS",
    nama: "Pantai Raden Intan",
    kategori: "Pantai",
    kabupaten: "Lampung Selatan",
    lokasi: "Rangai Tri Tunggal, Kecamatan Katibung, Lampung Selatan",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNatVm4BV0La-rH5NlnEzxM-vImHOrWVBlrWTk6Qll-zW3hjL3dn07gFE&s=10",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNatVm4BV0La-rH5NlnEzxM-vImHOrWVBlrWTk6Qll-zW3hjL3dn07gFE&s=10"],
    deskripsi: "Pantai di Katibung yang biasa dikunjungi saat akhir pekan.",
    dayaTarik: ["Pemandangan laut", "Rekreasi keluarga"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
     maps: "https://www.google.com/maps/search/?api=1&query=Pantai+Pasir+Putih+Katibung"
  },
  {
    id: "12-LS",
    nama: "Gunung Rajabasa",
    kategori: "Pegunungan",
    kabupaten: "Lampung Selatan",
    lokasi: "Kecamatan Kalianda dan Rajabasa, Lampung Selatan",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSk89YhNqL2P6blklKpppp-1jXqHMxmDqJSrmpH67ccw&s=10",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSk89YhNqL2P6blklKpppp-1jXqHMxmDqJSrmpH67ccw&s=10"],
    deskripsi: "Gunung setinggi 1.281 mdpl dengan jalur pendakian, antara lain lewat Desa Sumur Kumbang.",
    dayaTarik: ["Pendakian", "Hutan alami"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: "Tanyakan kondisi jalur kepada pengelola sebelum mendaki.",
    rating: null,
    populer: false,
     maps: "https://www.google.com/maps/search/?api=1&query=Gunung+Rajabasa+Lampung"
  },
  {
    id: "13-LS",
    nama: "Wisata Gunung Batu",
    kategori: "Pegunungan",
    kabupaten: "Lampung Selatan",
    lokasi: "Kecamatan Tanjung Bintang, Lampung Selatan",
    gambar: "https://media.suara.com/pictures/970x544/2023/12/26/51582-wisata-gunung-batu-di-lampung-selatan.jpg",
    galeri: ["https://media.suara.com/pictures/970x544/2023/12/26/51582-wisata-gunung-batu-di-lampung-selatan.jpg"],
    deskripsi: "Perbukitan dengan susunan bongkahan batu granit berukuran besar.",
    dayaTarik: ["Formasi batu granit", "Spot foto"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Gunung+Batu+Tanjung+Bintang"
  },
  {
    id: "14-LS",
    nama: "RM Bule Sop Kalianda",
    kategori: "Kuliner",
    kabupaten: "Lampung Selatan",
    lokasi: "Jalan Raden Intan, Kalianda, Lampung Selatan",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY6S4UwsZbYBf-9fvWn4xvSH5d9nXp6mya9l5QF5Du2mwbzujnGw37R_I&s=10",
    galeri: ["https://yopiefranz.com/wp-content/uploads/2024/01/Foto-Gambar-RM-Bule-Sop-Kalianda-Yopie-Pangkey-4.webp"],
    deskripsi: "Rumah makan dengan menu andalan aneka sop.",
    dayaTarik: ["Sop iga sapi", "Sop tulang kambing"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
     maps: "https://www.google.com/maps/search/?api=1&query=RM+Bule+Sop+Kalianda"
  },
  {
    id: "15-LS",
    nama: "RM Pondok Air Panas Kalianda",
    kategori: "Kuliner",
    kabupaten: "Lampung Selatan",
    lokasi: "Jalan Pesisir, Kalianda, Lampung Selatan",
    gambar: "https://radarlampung.disway.id/upload/bb0104f8c9a6a8c4e8051b2259868457.jpg",
    galeri: ["https://radarlampung.disway.id/upload/bb0104f8c9a6a8c4e8051b2259868457.jpg"],
    deskripsi: "Rumah makan di tepi laut dengan kolam air panas alami.",
    dayaTarik: ["Makanan laut", "Berendam air panas"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Pondok+Air+Panas+Kalianda"
  },





    




  



  // ==================== 3. LAMPUNG TIMUR (kode: LT) ====================
  {
    id: "1-LT",
    nama: "Taman Nasional Way Kambas",
    kategori: "Wisata Alam",
    kabupaten: "Lampung Timur",
    lokasi: "Kabupaten Lampung Timur, Lampung",
    gambar: "https://img.cnt.traveloka.com/tvlk/blog/2022/11/Taman-Nasional-Way-Kambas-Shutterstock.jpg?tr=q-70,c-at_max,w-1000,h-600",
    galeri: [
      "https://img.cnt.traveloka.com/tvlk/blog/2022/11/Taman-Nasional-Way-Kambas-Shutterstock.jpg?tr=q-70,c-at_max,w-1000,h-600"
    ],
    deskripsi: "Kawasan konservasi alam yang menjadi salah satu tujuan wisata edukasi dan pelestarian satwa ikonik di Provinsi Lampung.",
    dayaTarik: ["Kawasan konservasi alam", "Wisata edukasi satwa"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: "Cek jadwal kunjungan resmi dan aturan kawasan konservasi sebelum berkunjung.",
    rating: null,
    populer: true,
    maps: "https://www.google.com/maps/search/?api=1&query=Taman+Nasional+Way+Kambas+Lampung+Timur"
  },

  // ==================== 4. LAMPUNG TENGAH (kode: LTG) ====================
  {
    id: "1-LTG",
    nama: "Nuwo Balak",
    kategori: "Budaya",
    kabupaten: "Lampung Tengah",
    lokasi: "Kabupaten Lampung Tengah, Lampung",
    gambar: "https://image.popbela.com/post/20201026/nuwo-sesat-lampung-64987939b41b4230426dbbefe406b1a8.jpg",
    galeri: ["https://image.popbela.com/post/20201026/rumah-nuwo-sesat-10ca6412c48ee299e06198a0a6a49a47.png"],
    deskripsi: "Nuwo Balak merupakan rumah adat tradisional Lampung yang menjadi salah satu simbol kebudayaan dan identitas masyarakat Lampung Tengah.",
    dayaTarik: [
      "Arsitektur rumah adat Lampung",
      "Wisata edukasi budaya",
      "Pengenalan tradisi masyarakat Lampung",
      "Nilai sejarah dan budaya lokal"
    ],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: "Pastikan jadwal kunjungan dan izin masuk terlebih dahulu sebelum berkunjung.",
    rating: null,
    populer: true,
    maps: "https://www.google.com/maps/search/?api=1&query=Nuwo+Balak+Gunung+Sugih+Lampung+Tengah"

},
{
    id: "1-LTG",
    nama: "Danau Tirta Gangga",
    kategori: "Wisata Alam",
    kabupaten: "Lampung Tengah",
    lokasi: "Desa Swastika Buana, Kecamatan Seputih Banyak, Lampung Tengah",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSePDFbbQ1BNuHw9R3q-e4b2YZXS_6fyNJGpxYZhg1LAA&s=10",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSePDFbbQ1BNuHw9R3q-e4b2YZXS_6fyNJGpxYZhg1LAA&s=10"],
    deskripsi: "Danau buatan untuk irigasi dengan pura di tengahnya.",
    dayaTarik: ["Pura di tengah danau", "Matahari terbenam", "Memancing"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: true,
    maps: "https://www.google.com/maps/search/?api=1&query=Danau+Tirta+Gangga+Seputih+Banyak"
  },




    

  // ==================== 5. LAMPUNG UTARA (kode: LU) ====================

  // ==================== 6. LAMPUNG BARAT (kode: LB) ====================
  {
    id: "2-LB",
    nama: "Danau Ranau",
    kategori: "Wisata Alam",
    kabupaten: "Lampung Barat",
    lokasi: "Perbatasan Lampung Barat dan Sumatera Selatan",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvv6LhQrRxjy2aJeXm3JdWjCTRYkJHqDK16xJWjgN-POnMOMR8eXqN1TM&s=10",
    galeri: ["https://img.cnt.traveloka.com/tvlk/blog/2020/09/Danau-Ranau-shutterstock_1192053121.jpeg"],
    deskripsi: "Danau luas dengan latar perbukitan hijau yang menawarkan panorama alam menenangkan di wilayah barat Lampung.",
    dayaTarik: ["Danau luas berlatar perbukitan", "Suasana alam dataran tinggi"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: true,
    maps: "https://www.google.com/maps/search/?api=1&query=Danau+Ranau+Lampung+Barat"
  },
  {
    id: "2-LTG",
    nama: "Air Terjun Curup Tujuh",
    kategori: "Air Terjun",
    kabupaten: "Lampung Tengah",
    lokasi: "Desa Kota Batu, Kecamatan Pubian, Lampung Tengah",
    gambar: "https://disparekraf.lampungprov.go.id/berkas/uploads/oxLhGuqkuzCrbh42pZZ8Sey4WS0RYuAvIsaTGEt5.webp",
    galeri: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNjv0GQGTQ_Q-grTCDoXufcS7SkAjJ5p2FYXBbTD69dQ&s=10"],
    deskripsi: "Air terjun di kawasan yang masih asri di Pubian.",
    dayaTarik: ["Air terjun alami", "Suasana asri"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Air+Terjun+Curup+Tujuh+Pubian"
  },
  




  // ==================== 7. TANGGAMUS (kode: TG) ====================
  {
    id: "1-TG",
    nama: "Teluk Kiluan",
    kategori: "Pantai",
    kabupaten: "Tanggamus",
    lokasi: "Kabupaten Tanggamus, Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNmkFya_tLH4e2ChkyDd3V-lg44yztUa95PAiagVJ1Gw&s=10",
    galeri: [
      "https://mitra.boatria.com/assets/customers/878-wijayaboatria/c6c7c6188c23af764a0490703864629d.jpg"
    ],
    deskripsi: "Kawasan teluk dengan lanskap pesisir dan perbukitan yang memikat di Kabupaten Tanggamus.",
    dayaTarik: ["Lanskap teluk dan perbukitan", "Suasana pesisir yang asri"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: "Disarankan menggunakan kendaraan yang prima karena kontur jalan perbukitan.",
    rating: null,
    populer: true,
    maps: "https://www.google.com/maps/search/?api=1&query=Teluk+Kiluan+Tanggamus+Lampung"
  },
  {
    id: "2-TG",
    nama: "Pantai Gigi Hiu",
    kategori: "Pantai",
    kabupaten: "Tanggamus",
    lokasi: "Kabupaten Tanggamus, Lampung",
    gambar: "https://www.oscarliving.co.id/cdn/shop/articles/gigi-hiu-destinasi-unik-di-lampung-535548_1200x848.jpg?v=1712772203",
    galeri: [
      "https://www.oscarliving.co.id/cdn/shop/articles/gigi-hiu-destinasi-unik-di-lampung-535548_1200x848.jpg?v=1712772203"
    ],
    deskripsi: "Pantai dengan formasi batu karang tajam yang unik, menjadi daya tarik utama fotografi dan pemandangan pesisir.",
    dayaTarik: ["Formasi batu karang unik", "Spot fotografi matahari terbit dan terbenam"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: "Berhati-hatilah terhadap ombak besar dan bebatuan licin di sekitar pantai.",
    rating: null,
    populer: true,
    maps: "https://www.google.com/maps/search/?api=1&query=Pantai+Gigi+Hiu+Tanggamus+Lampung"
  },
  {
    id: "3-TG",
    nama: "Air Terjun Way Lalaan",
    kategori: "Air Terjun",
    kabupaten: "Tanggamus",
    lokasi: "Kabupaten Tanggamus, Lampung",
    gambar: "https://img.cnt.traveloka.com/tvlk/blog/2024/12/ClOOU3sm-shutterstock_1171222390.jpg",
    galeri: [
      "https://img.cnt.traveloka.com/tvlk/blog/2024/12/ClOOU3sm-shutterstock_1171222390.jpg"
    ],
    deskripsi: "Destinasi air terjun alami dengan suasana pegunungan yang sejuk dan asri di Kabupaten Tanggamus.",
    dayaTarik: ["Air terjun alami", "Udara sejuk dan lingkungan hijau"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: true,
    maps: "https://www.google.com/maps/search/?api=1&query=Air+Terjun+Way+Lalaan+Tanggamus+Lampung"
  },

  // ==================== 8. PESAWARAN (kode: PS) ====================
  {
    id: "1-PS",
    nama: "Pulau Pahawang",
    kategori: "Pantai",
    kabupaten: "Pesawaran",
    lokasi: "Kabupaten Pesawaran, Lampung",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-dh31kAkvPKbQ7R4xNswlL_dpZxzTYTor1p2NjjDDqg&s=10",
    galeri: [
      "https://fantastrip.id/wp-content/uploads/2-64.png"
    ],
    deskripsi: "Destinasi bahari populer di Pesawaran yang dikenal dengan panorama pulau dan pengalaman wisata laut.",
    dayaTarik: ["Panorama pulau tropis", "Wisata bahari dan laut", "Pemandangan pesisir"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: 150000,
    informasiTambahan: "Akses penyeberangan umumnya melalui Dermaga Ketapang. Pastikan memeriksa kondisi cuaca sebelum berangkat.",
    rating: null,
    populer: true,
    maps: "https://www.google.com/maps/search/?api=1&query=Pulau+Pahawang+Pesawaran+Lampung"
  },
  {
    id: "2-PS",
    nama: "Pantai Mutun",
    kategori: "Pantai",
    kabupaten: "Pesawaran",
    lokasi: "Kabupaten Pesawaran, Lampung",
    gambar: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    galeri: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
    ],
    deskripsi: "Destinasi pantai keluarga di pesisir Pesawaran yang mudah dijangkau dari pusat Kota Bandar Lampung.",
    dayaTarik: ["Akses mudah dari Bandar Lampung", "Suasana pantai yang ramah keluarga"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Pantai+Mutun+Pesawaran+Lampung"
  },
  {
    id: "3-PS",
    nama: "Pantai Sari Ringgung",
    kategori: "Pantai",
    kabupaten: "Pesawaran",
    lokasi: "Kabupaten Pesawaran, Lampung",
    gambar: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/89/97/b5/img-20160815-055745-largejpg.jpg?w=1200&h=-1&s=1",
    galeri: [
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/89/97/b5/img-20160815-055745-largejpg.jpg?w=1200&h=-1&s=1"
    ],
    deskripsi: "Salah satu tujuan wisata pantai favorit di kawasan Pesawaran dengan hamparan pesisir yang luas.",
    dayaTarik: ["Pemandangan laut lepas", "Area rekreasi pantai"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Pantai+Sari+Ringgung+Pesawaran+Lampung"
  },

  // ==================== 9. PRINGSEWU (kode: PRW) ====================

  // ==================== 10. MESUJI (kode: MS) ====================

  // ==================== 11. TULANG BAWANG (kode: TB) ====================

  // ==================== 12. TULANG BAWANG BARAT (kode: TBB) ====================

  // ==================== 13. WAY KANAN (kode: WK) ====================

  // ==================== 14. PESISIR BARAT (kode: PB) ====================
  {
    id: "1-PB",
    nama: "Pantai Tanjung Setia",
    kategori: "Pantai",
    kabupaten: "Pesisir Barat",
    lokasi: "Kabupaten Pesisir Barat, Lampung",
    gambar: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1000&q=80",
    galeri: [
      "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1000&q=80"
    ],
    deskripsi: "Pantai di pesisir barat Lampung yang dikenal luas sebagai salah satu tujuan selancar dan wisata bahari.",
    dayaTarik: ["Ombak pesisir barat", "Suasana pantai alami"],
    fasilitas: [],
    jamOperasional: null,
    hargaTiket: null,
    informasiTambahan: null,
    rating: null,
    populer: false,
    maps: "https://www.google.com/maps/search/?api=1&query=Pantai+Tanjung+Setia+Pesisir+Barat+Lampung"
  },
  
];

const artikelData = [
  {
    id: 1,
    kategori: "Panduan Wisata",
    judul: "Tips Menyiapkan Perjalanan Wisata Bahari di Pesawaran",
    ringkasan: "Periksa prakiraan cuaca, bawa perlengkapan ganti, dan jaga kebersihan laut saat mengunjungi pulau-pulau di Lampung."
  },
  {
    id: 2,
    kategori: "Budaya Lampung",
    judul: "Mengenal Makna Siger sebagai Identitas Budaya Lampung",
    ringkasan: "Siger merupakan mahkota tradisional yang melambangkan kehormatan dan jati diri masyarakat Lampung."
  },
  {
    id: 3,
    kategori: "Event Wisata",
    judul: "Ragam Festival & Pameran UMKM Daerah",
    ringkasan: "Pantau informasi acara lokal seperti festival budaya, pasar malam, dan pameran produk kreatif di kabupaten/kota."
  }
];

const promoData = [
  {
    id: 1,
    gambar: "assets/images/cs1.png",
    judul: "Promo Wisata Lengkung Langit",
    lokasi: "Kemiling, Bandar Lampung",
    deskripsi: "Referensi promosi destinasi unggulan di kawasan Kemiling. Cek informasi terbaru langsung di lokasi."
  },
  {
    id: 2,
    gambar: "assets/images/cs2.png",
    judul: "Promo Camping Wira Garden",
    lokasi: "Kemiling, Bandar Lampung",
    deskripsi: "Inspirasi paket berkemah bernuansa alam. Verifikasi ketersediaan dan ketentuan langsung kepada pengelola."
  }
];