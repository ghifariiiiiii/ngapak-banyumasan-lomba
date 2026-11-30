# Ngapak Pisan: Jelajah Banyumas dari Lereng Slamet sampai Serayu

Website eksplorasi wisata, kuliner, dan budaya Kabupaten Banyumas untuk kompetisi **Jelajah Nusantara Digital: Wisata dan Budaya Daerahku**.

## Fitur & Halaman Utama

1. **Beranda (`/`):** *Storytelling* geografis hulu ke hilir (*Lereng Gunung Slamet → Purwokerto → Sokaraja → Sungai Serayu & Kota Lama Banyumas*) dan tiga pintu masuk eksplorasi.
2. **Budaya (`/budaya`):** Katalog 8 warisan budaya Banyumas (Dialek Ngapak, Ebeg, Lengger Banyumasan, Calung, Wayang Gagrak, Begalan, Batik Banyumasan, Sejarah Kota Lama) lengkap dengan modal ulasan filosofis.
3. **Kuliner (`/kuliner`):** Katalog 6 kuliner khas (Tempe Mendoan, Sroto Sokaraja, Getuk Goreng, Nopia & Mino, Keripik Tempe, Dawet Ayu) beserta rekomendasi sentra legendaris dan integrasi *Itinerary Planner*.
4. **Wisata & Peta Interaktif (`/wisata`):** Peta interaktif Leaflet + OpenStreetMap dengan pin kategori, filter instan, dan proteksi anti-*scroll trap* di perangkat ponsel.
5. **Itinerary Planner (`/itinerary`):** Penyusun rencana perjalanan 1–3 hari dengan persistensi `localStorage`, fitur salin ringkasan, dan ekspor ramah cetak (PDF).
6. **Kamus Ngapak (`/kamus`):** Pencarian kosakata Ngapak ↔ Indonesia seketika dan mini-game interaktif *Tebak Arti Kata*.
7. **Kuis Budaya (`/kuis`):** Kuis pilihan ganda 10 soal dengan umpan balik langsung dan predikat budaya lokal.
8. **Referensi & Kredit (`/referensi`):** Daftar sumber pustaka resmi, atribusi lisensi aset foto, pustaka kode, dan pernyataan transparansi AI.

## Stack Teknologi

- **Framework:** Astro v5 (Static Site Generation)
- **Styling:** Tailwind CSS v4 dengan design token kustom (`DESIGN.md`)
- **Peta Interaktif:** Leaflet + OpenStreetMap (tanpa API key)
- **Animasi & Scroll:** GSAP + ScrollTrigger (judul per kata), Motion (animasi masuk & *hover/press*), serta Lenis (*smooth scroll*)
- **Data:** JSON terstruktur (`src/data/`) + `localStorage` sisi klien

## Cara Menjalankan secara Lokal

```bash
npm install
npm run dev
```

Untuk membangun versi produksi statis:

```bash
npm run build
npm run preview
```

## Pernyataan Penggunaan AI (Pasal 4.2)

Proyek ini dikembangkan dengan bantuan terbatas alat kecerdasan buatan (AI) untuk:
- Penyusunan kerangka perencanaan teknis (`PRODUCT.md`, `DESIGN.md`, `Docs/PRD.md`, dan `tasks/`).
- Bantuan penulisan struktur awal komponen Astro, konfigurasi Tailwind CSS, serta validasi skema JSON.

Seluruh kurasi konten budaya, desain antarmuka, dan logika aplikasi telah ditinjau, disesuaikan, serta dapat dijelaskan sepenuhnya oleh pengembang.
