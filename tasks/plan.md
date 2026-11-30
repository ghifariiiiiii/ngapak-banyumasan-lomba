# Implementation Plan: Ngapak Pisan – Jelajah Banyumas dari Lereng Slamet sampai Serayu

**Source Specs:**
- `PRODUCT.md` (Product truth & principles)
- `DESIGN.md` (Visual design system & tokens)
- `Docs/PRD.md` (Requirements & user stories)
- `Docs/PLAN.md` (Competition criteria & content outline)

---

## Overview

Membangun website statis interaktif berbasis *JAMstack* (**Astro + Tailwind CSS + Leaflet**) bertajuk *"Ngapak Pisan: Jelajah Banyumas dari Lereng Slamet sampai Serayu"*. Aplikasi ini dirancang untuk kompetisi *"Jelajah Nusantara Digital: Wisata dan Budaya Daerahku"*, berfokus pada keaslian desain (30%), fungsionalitas & peta interaktif (25%), *storytelling* geografis hulu ke hilir (20%), orisinalitas & transparansi sumber (15%), serta performa kode & responsivitas (10%). 

Seluruh fitur berjalan murni di sisi klien (*zero-backend*) dengan penyimpanan rencana perjalanan (*itinerary*) dan status kuis menggunakan `localStorage`.

---

## Architecture Decisions

1. **Static Site Generation (SSG) via Astro:**
   - *Rationale:* Menghasilkan HTML statis super cepat dengan *zero client-side JS overhead* untuk konten statis, serta hidrasi selektif (*Astro Islands*) hanya untuk komponen interaktif (Peta Leaflet, Itinerary Planner, Kuis, Kamus).
   - *Deployment:* Dapat di-deploy tanpa biaya di GitHub Pages, Vercel, atau Netlify tanpa risiko *cold start* atau kegagalan database saat penjurian.

2. **Tailwind CSS dengan Desain Sistem Terstandar (`DESIGN.md`):**
   - *Rationale:* Mengintegrasikan palet warna alam tematik (*Slamet Forest Green* `#1b4d3e`, *Serayu Terracotta* `#8c5332`, *Batik Brass Gold* `#c89b3c`, *Warm Rice Paper* `#faf8f5`) dan tipografi *Playfair Display* + *Plus Jakarta Sans*. Menghindari ketergantungan pada template siap pakai yang dilarang pada Pasal 4.2 juknis lomba.

3. **Leaflet + OpenStreetMap untuk Peta Interaktif:**
   - *Rationale:* Solusi peta bebas *API key* rahasia, ringan, tanpa biaya kuota, dan mudah disesuaikan dengan marker kategori khusus (*Alam*, *Budaya/Sejarah*, *Kuliner*). Dilengkapi proteksi *gesture handling* agar layar ponsel tidak terkunci (*scroll trap*).

4. **Data Layer Berbasis File JSON Terstruktur (`src/data/`):**
   - *Rationale:* Memisahkan konten dari markup halaman. Memudahkan pembaruan, pengujian integritas koordinat/gambar, dan validasi data secara terisolasi tanpa memerlukan database eksternal.

5. **Client-Side State Management via `localStorage`:**
   - *Rationale:* Itinerary Planner 1–3 hari dan skor kuis tersimpan secara lokal di peramban pengguna. Tidak memerlukan otentikasi/akun, ramah privasi, dan bekerja secara instan bahkan saat koneksi tidak stabil.

---

## Task List

### Phase 1: Foundation & Design System (Tasks 1–3)
- [x] **Task 1:** Inisialisasi Proyek Astro, Konfigurasi Tailwind CSS & Struktur Aset
- [x] **Task 2:** Implementasi Design Tokens, Layout Dasar & Navigasi Responsif
- [x] **Task 3:** Pembuatan Skema & Dataset Konten Terverifikasi (`src/data/*.json`)

#### Checkpoint: Foundation
- [x] Build proyek berhasil (`npm run build`) tanpa error.
- [x] Navbar dan footer tampil responsif dengan palet warna dan font sesuai `DESIGN.md`.
- [x] Dataset JSON tervalidasi dan siap dikonsumsi komponen.

---

### Phase 2: Core Storytelling & Content Slices (Tasks 4–6)
- [x] **Task 4:** Vertical Slice: Halaman Beranda (Hero Section, Alur Geografis & 3 Pintu Masuk)
- [x] **Task 5:** Vertical Slice: Halaman Budaya & Modal Eksplorasi Tradisi
- [x] **Task 6:** Vertical Slice: Halaman Kuliner Otentik & Panduan Sentra Khas

#### Checkpoint: Core Content
- [x] Navigasi antar-halaman Beranda, Budaya, dan Kuliner berjalan lancar.
- [x] Konten kesenian (Ebeg, Lengger, Calung, Begalan, Batik) dan kuliner (Mendoan, Sroto, Getuk, Nopia) tampil rapi dengan foto dan modal detail.
- [x] Alur *storytelling* Slamet-ke-Serayu terbaca mengalir di desktop dan ponsel.

---

### Phase 3: Interactive Features (Tasks 7–9)
- [x] **Task 7:** Vertical Slice: Halaman Wisata & Peta Interaktif Leaflet
- [x] **Task 8:** Vertical Slice: Penyusun Itinerary 1–3 Hari & Persistensi `localStorage`
- [x] **Task 9:** Vertical Slice: Kamus Mini Ngapak & Mini-Game Tebak Arti Kata

#### Checkpoint: Interactive Features
- [x] Peta Leaflet memuat marker dengan popup informatif dan filter kategori (*Alam*, *Sejarah*, *Kuliner*).
- [x] Fitur Itinerary dapat menambah/menghapus destinasi ke slot Hari 1/2/3 dan tersimpan di `localStorage`.
- [x] Kamus Ngapak melakukan pencarian instan dwiarah dan kuis tebak kata berjalan interaktif.

---

### Phase 4: Gamifikasi, Legalitas & Final Verification (Tasks 10–12)
- [x] **Task 10:** Vertical Slice: Kuis Budaya Banyumasan Interaktif
- [x] **Task 11:** Vertical Slice: Halaman Referensi, Kredit Lisensi & AI Statement (`README.md`)
- [x] **Task 12:** Audit Responsivitas, Aksesibilitas WCAG AA, Optimasi Performa & Build Final

#### Checkpoint: Complete & Release-Ready
- [x] Seluruh syarat wajib lomba (Pasal 4.1–4.3) terpenuhi 100%.
- [x] Kuis budaya menghitung skor dengan umpan balik edukatif dan gelar apresiasi lokal.
- [x] Halaman referensi mencantumkan seluruh atribusi gambar, teks, dan AI disclaimer.
- [x] Nilai Core Web Vitals optimal (LCP < 2.5s) dan siap untuk demo penjurian 5 menit.

---

## Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| **Scroll trapping peta di layar ponsel:** Pengguna tidak bisa menggeser halaman karena gestur tertahan di kanvas Leaflet. | High | Terapkan Leaflet gesture handling atau bungkus peta dalam container terkontrol dengan tombol instruksi dua jari. |
| **Keterlambatan load foto resolusi tinggi:** Menurunkan skor performa (LCP) dan UX di koneksi lambat. | Medium | Gunakan format gambar modern (WebP), kompresi terukur, dan terapkan native `loading="lazy"` pada kartu katalog. |
| **Data itinerary hilang saat refresh:** Pengguna frustrasi jika daftar jadwal yang disusun hilang. | Medium | Sinkronkan state itinerary secara reaktif ke `window.localStorage` setiap kali terjadi aksi penambahan/penghapusan. |
| **Pelanggaran hak cipta aset visual:** Berisiko diskualifikasi lomba (Pasal 4.3). | High | Hanya gunakan foto berlisensi terbuka (Creative Commons, Unsplash, Wikimedia) dan catat secara teliti di tabel Halaman Referensi. |
| **Masalah keterbacaan kontras warna:** Penilaian UI/UX (30%) berkurang jika teks di atas latar berwarna sulit dibaca. | Medium | Terapkan named rules dari `DESIGN.md` (*No-Pure-Black Rule*, kontras teks ≥ 4.5:1 untuk teks normal). |

---

## Open Questions

- *Konfirmasi Aset Foto Nyata:* Apakah pengguna sudah memiliki koleksi foto lokal sendiri di folder `public/images/` atau akan menggunakan placeholder/foto kurasi terbuka Unsplash/Wikimedia dengan atribusi penuh?
- *Opsi Ekspor Itinerary:* Apakah cukup dengan fitur "Cetak / Simpan PDF" via browser print styling dan "Salin Teks Ringkasan", atau memerlukan generator PDF otomatis di browser? *(Disarankan: Browser print styling + Copy to Clipboard agar ringan dan stabil).*
