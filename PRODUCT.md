# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro + Tailwind CSS + Leaflet (Static JAMstack, client-side only)

## Users

1. **Wisatawan Nusantara & Calon Pelancong:** Pengunjung luar daerah yang mencari referensi liburan lengkap (alam, sejarah, dan kuliner) serta membutuhkan panduan rute/itinerary praktis 1–3 hari di Banyumas.
2. **Generasi Muda & Pelajar:** Komunitas yang ingin mengenal filosofi dialek Ngapak, kesenian tradisional Banyumasan, dan sejarah daerah secara interaktif dan menyenangkan.
3. **Dewan Juri Lomba Web:** Penilai kompetisi "Jelajah Nusantara Digital: Wisata dan Budaya Daerahku" yang menguji keaslian desain (30%), fungsionalitas & peta (25%), storytelling (20%), orisinalitas & sumber konten (15%), serta kualitas kode & responsivitas (10%).

## Product Purpose

Membangun portal penjelajahan budaya dan wisata Kabupaten Banyumas bertajuk **"Ngapak Pisan: Jelajah Banyumas dari Lereng Slamet sampai Serayu"**. Produk ini bertujuan mempromosikan pariwisata daerah, meluruskan stereotipe dialek Ngapak agar diapresiasi kekayaan nilai sosialnya (*cablaka* / egaliter), serta menyediakan penyusun rencana perjalanan interaktif tanpa hambatan teknis.

## Positioning

Satu-satunya web penjelajahan Banyumas yang menggabungkan:
- **Storytelling geografis alami:** Alur narasi yang mengalir dari hulu (lereng Gunung Slamet) menuju hilir (lembah Sungai Serayu dan Kota Lama Banyumas).
- **Interaktivitas murni sisi klien:** Peta interaktif Leaflet/OpenStreetMap dan Itinerary Planner 1–3 hari yang tersimpan di peramban tanpa memerlukan login/akun.
- **Pendekatan Budaya Terhormat:** Kesenian rakyat (Ebeg, Lengger Lanang, Begalan, Calung) disajikan dengan apresiasi antropologis yang mendalam dan bebas stigmatisasi.

## Operating Context

- Dioptimalkan untuk peramban ponsel (*mobile-first*) dan desktop modern.
- Siap untuk sesi demo 5 menit tanpa risiko kegagalan server/database (zero backend dependency).
- Dapat di-host langsung pada platform statis publik (GitHub Pages, Vercel, atau Netlify).

## Capabilities and Constraints

### Capabilities
- **8 Halaman & Fitur Utama:**
  1. *Beranda:* Narasi pengantar, filosofi Banyumasan, dan 3 pintu masuk (Budaya, Kuliner, Wisata).
  2. *Budaya:* Katalog kesenian tradisi (Ebeg, Lengger, Calung, Begalan, Batik, Wayang Gagrak Banyumasan).
  3. *Kuliner:* Katalog makanan khas (Mendoan, Sroto Sokaraja, Getuk Goreng, Nopia/Mino, Dawet Ayu) beserta sentra kuliner legendaris.
  4. *Wisata & Peta Interaktif:* Peta dengan marker koordinat nyata, popup gambar, dan filter kategori.
  5. *Itinerary Planner:* Penyusun jadwal perjalanan 1–3 hari dengan penyimpanan `localStorage` dan opsi ekspor/cetak ringkasan.
  6. *Kuis Budaya:* 5–10 soal pilihan ganda interaktif dengan penjelasan langsung dan penilaian predikat lokal.
  7. *Kamus Ngapak:* Kotak pencarian kosakata instan dwiarah serta mini-game "Tebak Arti Kata".
  8. *Referensi & Kredit:* Transparansi sumber foto, pustaka kode, dan AI disclaimer sesuai juknis lomba.

### Constraints
- Tidak menggunakan template website instan (wajib desain orisinal sesuai Pasal 4.2).
- Seluruh aset visual harus berlisensi terbuka (Creative Commons / Unsplash / Wikimedia) dengan pencantuman sumber lengkap.
- Tidak ada autentikasi pengguna, tidak ada transaksi finansial/pemesanan tiket.

## Brand Commitments

- **Nama Resmi:** *Ngapak Pisan: Jelajah Banyumas dari Lereng Slamet sampai Serayu*
- **Suara & Nada (Voice & Tone):** Hangat, ramah (*semanak*), komunikatif, disisipi dialek Ngapak secara wajar, bersahabat, namun tetap berwibawa dan penuh hormat saat mendokumentasikan nilai tradisi luhur.
- **Identitas Visual:** Bernuansa alam pegunungan Slamet, tanah subur Sungai Serayu, dan sentuhan motif klasik Batik Banyumasan (Jonasan & Sekar Jagad).

## Evidence on Hand

- Dokumen perencanaan proyek: `Docs/PLAN.md`.
- Dokumen persyaratan produk: `Docs/PRD.md`.
- Skema data JSON di `src/data/`: `budaya.json`, `kuliner.json`, `wisata.json`, `kamus.json`, `kuis.json`.
- Direktori aset foto terkurasi di `public/images/`.

## Product Principles

1. **Cablaka & Otentik:** Menyuarakan kepribadian Banyumasan yang lugas, tulus, dan apa adanya tanpa kepalsuan.
2. **Alur Mengalir (Hulu ke Hilir):** Setiap bagian website dirancang selaras dengan perjalanan geografis Slamet menuju Serayu.
3. **Interaktivitas yang Berdaya Guna:** Fitur interaktif (peta, itinerary, kuis) dibuat untuk memecahkan kebutuhan nyata pelancong, bukan sekadar hiasan visual.
4. **Ringan & Bebas Hambatan:** Akses instan di perangkat ponsel dengan performa tinggi dan nol hambatan registrasi.

## Accessibility & Inclusion

- Standar kepatuhan aksesibilitas WCAG 2.1 Level AA.
- Rasio kontras teks minimum 4.5:1 untuk teks normal dan 3:1 untuk teks berukuran besar.
- Target sentuh (*touch target size*) minimum 44×44 piksel pada seluruh navigasi dan tombol.
- Teks alternatif (*alt text*) deskriptif pada semua gambar dokumentasi budaya dan wisata.
