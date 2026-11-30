# Tasks Checklist: Ngapak Pisan

Rencana kerja teknis berdasarkan `tasks/plan.md`. Setiap task mengadopsi prinsip *vertical slicing* sehingga menghasilkan fungsi yang dapat diverifikasi secara mandiri.

---

## Task 1: Inisialisasi Proyek Astro, Konfigurasi Tailwind CSS & Struktur Aset

**Description:** Menyiapkan fondasi repositori dengan scaffold Astro murni, mengonfigurasi Tailwind CSS sesuai aturan desain, menghapus direktori folder semu (seperti folder `readme.md`), dan memastikan struktur direktori `public/` serta `src/` siap digunakan.

**Acceptance criteria:**
- [x] Proyek Astro terkonfigurasi dengan output statis (SSG).
- [x] Tailwind CSS terpasang dan dapat mengompilasi utility classes.
- [x] Folder dummy `readme.md` dihapus dan file `README.md` awal dibuat.
- [x] Perintah `npm run dev` dan `npm run build` dapat dieksekusi tanpa error.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Jalankan dev server lokal dan pastikan halaman awal Astro dapat dibuka di browser.

**Dependencies:** None

**Files likely touched:**
- `package.json`
- `astro.config.mjs`
- `tailwind.config.mjs`
- `src/styles/global.css`
- `README.md`

**Estimated scope:** Medium: 3–5 files

---

## Task 2: Implementasi Design Tokens, Layout Dasar & Navigasi Responsif

**Description:** Menerapkan seluruh design token dari `DESIGN.md` ke dalam konfigurasi Tailwind (palet Slamet Green `#1b4d3e`, Serayu Terracotta `#8c5332`, Batik Gold `#c89b3c`, dan tipografi *Playfair Display* & *Plus Jakarta Sans*). Membangun komponen `Layout.astro`, `Navbar.astro` (dengan menu mobile ramah sentuh), dan `Footer.astro`.

**Acceptance criteria:**
- [x] Token warna dan font terdaftar di `tailwind.config.mjs` atau `global.css`.
- [x] Komponen layout dasar (`Layout.astro`) memuat meta tags responsif, font web Google Fonts, dan favicon.
- [x] `Navbar.astro` memiliki tautan ke Beranda, Budaya, Kuliner, Wisata, Itinerary, Kuis, Kamus, dan Referensi dengan transisi menu mobile (*hamburger menu*).
- [x] `Footer.astro` menampilkan identitas website dan hak cipta lomba.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Periksa tampilan navigasi di resolusi mobile (375px) dan desktop (1280px); pastikan menu mobile dapat dibuka-tutup dengan mulus.

**Dependencies:** Task 1

**Files likely touched:**
- `tailwind.config.mjs`
- `src/styles/global.css`
- `src/components/Navbar.astro`
- `src/components/Footer.astro`
- `src/layouts/Layout.astro`

**Estimated scope:** Medium: 3–5 files

---

## Task 3: Pembuatan Skema & Dataset Konten Terverifikasi (`src/data/*.json`)

**Description:** Membuat berkas data JSON terstruktur yang memuat seluruh konten terverifikasi mengenai Banyumas sesuai `Docs/PLAN.md` dan `Docs/PRD.md` (kesenian budaya, hidangan kuliner, destinasi wisata berkoordinat nyata, kamus dialek Ngapak, dan soal kuis budaya).

**Acceptance criteria:**
- [x] `budaya.json` memuat minimal 6 unsur budaya (Ebeg, Lengger, Calung, Begalan, Batik, Wayang Gagrak Banyumasan).
- [x] `kuliner.json` memuat minimal 6 kuliner (Mendoan, Sroto Sokaraja, Getuk Goreng, Nopia, Keripik Tempe, Dawet Ayu) beserta lokasi sentra.
- [x] `wisata.json` memuat minimal 7 destinasi dengan koordinat akurat `[latitude, longitude]`, kategori, tiket, dan deskripsi.
- [x] `kamus.json` memuat minimal 30 kosakata Ngapak-Indonesia sehari-hari.
- [x] `kuis.json` memuat 8–10 soal pilihan ganda dengan pembahasan edukatif.

**Verification:**
- [x] Tests pass: Skrip validasi sintaks JSON (`node -e "JSON.parse(fs.readFileSync(...))"`) lolos untuk seluruh berkas data.
- [x] Manual check: Periksa bahwa semua koordinat di `wisata.json` berada di wilayah Kabupaten Banyumas.

**Dependencies:** Task 1

**Files likely touched:**
- `src/data/budaya.json`
- `src/data/kuliner.json`
- `src/data/wisata.json`
- `src/data/kamus.json`
- `src/data/kuis.json`

**Estimated scope:** Large (terbagi per dataset): 5 files

---

## Checkpoint: Foundation
- [x] Proyek Astro berhasil dibuild secara statis tanpa kendala.
- [x] Layout, Navbar, dan Footer merefleksikan identitas visual `DESIGN.md`.
- [x] Seluruh dataset JSON siap dikonsumsi oleh komponen halaman.
- [x] Review progress dengan user sebelum masuk ke fase pembuatan halaman.

---

## Task 4: Vertical Slice: Halaman Beranda (Hero Section, Alur Geografis & 3 Pintu Masuk)

**Description:** Membangun halaman utama (`src/pages/index.astro`) yang menyajikan narasi pembuka *storytelling* geografis (*Gunung Slamet → Baturraden → Purwokerto → Sungai Serayu → Kota Lama Banyumas*), nilai luhur filosofi *cablaka*, serta tiga pintu masuk navigasi utama (*Budaya*, *Kuliner*, *Wisata*).

**Acceptance criteria:**
- [x] Hero section tampil megah dengan judul editorial, subjudul dialek Ngapak, dan CTA interaktif.
- [x] Section *Storytelling Geografis* menyajikan timeline atau alur visual dari lereng Slamet ke Serayu.
- [x] Tiga kartu pintu masuk utama (*Budaya*, *Kuliner*, *Wisata*) mengarahkan pengguna ke halaman masing-masing dengan efek visual hover yang halus.
- [x] Responsif sempurna pada viewport layar ponsel (< 640px) hingga layar lebar desktop.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Buka halaman Beranda di peramban; pastikan teks terbaca kontras dan tautan CTA berfungsi dengan benar.

**Dependencies:** Task 2, Task 3

**Files likely touched:**
- `src/pages/index.astro`
- `src/components/Hero.astro`
- `src/components/StorySection.astro`
- `src/components/CategoryCards.astro`

**Estimated scope:** Medium: 3–4 files

---

## Task 5: Vertical Slice: Halaman Budaya & Modal Eksplorasi Tradisi

**Description:** Membangun halaman katalog budaya (`src/pages/budaya.astro`) yang menampilkan kartu kesenian tradisional Banyumasan, lengkap dengan komponen modal detail untuk membaca filosofi mendalam, asal-usul sejarah, dan dokumentasi visual setiap kesenian.

**Acceptance criteria:**
- [x] Halaman merender daftar seni tradisi dari `src/data/budaya.json` dalam grid kartu responsif.
- [x] Setiap kartu menampilkan foto, nama kesenian, kategori, dan kutipan deskripsi singkat.
- [x] Mengklik kartu membuka dialog modal interaktif yang menampilkan ulasan mendalam, makna filosofis, dan etika pementasan tanpa reload halaman.
- [x] Modal dapat ditutup menggunakan tombol silang, tombol Esc, atau klik di luar area modal.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Klik setiap kartu budaya di mobile dan desktop; pastikan modal terbuka dan tertutup dengan mulus.

**Dependencies:** Task 2, Task 3

**Files likely touched:**
- `src/pages/budaya.astro`
- `src/components/BudayaCard.astro`
- `src/components/BudayaModal.astro`

**Estimated scope:** Medium: 3 files

---

## Task 6: Vertical Slice: Halaman Kuliner Otentik & Panduan Sentra Khas

**Description:** Membangun halaman kuliner khas Banyumas (`src/pages/kuliner.astro`) dengan kartu visual hidangan otentik, profil keunikan rasa, panduan sentra kuliner legendaris, serta tombol praktis "Tambah ke Itinerary".

**Acceptance criteria:**
- [x] Menampilkan hidangan otentik (Mendoan, Sroto Sokaraja, Getuk Goreng, dsb.) dari `kuliner.json`.
- [x] Terdapat informasi tempat legendaris untuk menikmati hidangan tersebut di Banyumas.
- [x] Tersedia tombol interaktif "Tambah ke Itinerary" pada setiap kartu yang menyimpan item ke state planner (`localStorage`).
- [x] Menampilkan notifikasi *toast* kecil yang mengonfirmasi bahwa item telah ditambahkan ke rencana perjalanan.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Klik tombol "Tambah ke Itinerary" pada salah satu kuliner; periksa item berhasil tersimpan di `localStorage`.

**Dependencies:** Task 2, Task 3

**Files likely touched:**
- `src/pages/kuliner.astro`
- `src/components/KulinerCard.astro`
- `src/components/Toast.astro`

**Estimated scope:** Medium: 3 files

---

## Checkpoint: Core Content
- [x] Halaman Beranda, Budaya, dan Kuliner dapat diakses dan saling terhubung melalui Navbar.
- [x] Modal eksplorasi budaya dan tombol aksi kuliner berfungsi dengan baik.
- [x] Evaluasi performa render awal dan keterbacaan teks (*editorial breathing*).

---

## Task 7: Vertical Slice: Halaman Wisata & Peta Interaktif Leaflet

**Description:** Membangun halaman destinasi wisata (`src/pages/wisata.astro`) yang menggabungkan katalog tempat dan peta interaktif berbasis Leaflet.js & OpenStreetMap, dilengkapi filter kategori (*Wisata Alam*, *Sejarah/Budaya*, *Kuliner*) dan marker popup informatif.

**Acceptance criteria:**
- [x] Kanvas peta Leaflet berhasil memuat tiles OpenStreetMap tanpa API key.
- [x] Marker muncul di koordinat destinasi yang sesuai dengan ikon kategori khusus.
- [x] Mengklik marker membuka popup berisi foto mini, judul tempat, jam buka, dan tombol pintasan detail.
- [x] Filter kategori menyaring marker di peta dan kartu daftar destinasi secara sinkron tanpa reload.
- [x] Kanvas peta dilindungi dari *scroll trapping* pada layar ponsel.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Buka halaman wisata di ponsel atau mode emulasi mobile; coba scroll halaman melewati peta dan pastikan gestur pengguna tidak terkunci.

**Dependencies:** Task 2, Task 3

**Files likely touched:**
- `src/pages/wisata.astro`
- `src/components/InteractiveMap.astro`
- `src/components/WisataCard.astro`

**Estimated scope:** Medium: 3 files

---

## Task 8: Vertical Slice: Penyusun Itinerary 1–3 Hari & Persistensi `localStorage`

**Description:** Membangun fitur penyusun rencana perjalanan liburan (`src/pages/itinerary.astro`) di mana wisatawan dapat mengatur kunjungan untuk 1, 2, atau 3 hari, memindahkan jadwal antar-hari, menghapus item, serta mencetak atau menyalin ringkasan perjalanan.

**Acceptance criteria:**
- [x] Pengguna dapat memilih durasi trip (1 Hari, 2 Hari, atau 3 Hari).
- [x] Menampilkan slot harian yang memuat destinasi wisata dan kuliner yang telah ditambahkan.
- [x] Pengguna dapat menghapus item atau memindahkannya ke hari lain.
- [x] Data itinerary tersimpan otomatis di `localStorage` dan tidak hilang saat halaman di-refresh.
- [x] Tersedia tombol "Salin Ringkasan Itinerary" (ke clipboard) dan opsi "Cetak / Simpan PDF" ramah cetak (*print-friendly*).

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Tambahkan 3 tempat dari halaman wisata/kuliner, atur ke Hari 1 dan Hari 2 di halaman Itinerary, refresh browser, lalu pastikan data tetap utuh.

**Dependencies:** Task 6, Task 7

**Files likely touched:**
- `src/pages/itinerary.astro`
- `src/components/ItineraryPlanner.astro`
- `src/components/ItineraryDaySlot.astro`
- `src/styles/print.css`

**Estimated scope:** Medium: 4 files

---

## Task 9: Vertical Slice: Kamus Mini Ngapak & Mini-Game Tebak Arti Kata

**Description:** Membangun fitur edukasi dialek Ngapak (`src/pages/kamus.astro`) yang menyediakan pencarian instan kosakata Banyumasan ke Bahasa Indonesia (dan sebaliknya) serta mini-game interaktif "Tebak Arti Kata Ngapak".

**Acceptance criteria:**
- [x] Kotak pencarian instan memfilter daftar kosakata secara *real-time* (case-insensitive substring match).
- [x] Kartu kosakata menampilkan kata Ngapak, arti Bahasa Indonesia, pelafalan fonetis, dan contoh kalimat lokal.
- [x] Fitur mini-game "Tebak Arti Kata" menampilkan kata acak dengan 4 pilihan arti, skor beruntun (*streak score*), dan umpan balik langsung.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Ketik kata seperti "kencot" atau "inyong" di kotak pencarian; pastikan hasil langsung muncul tanpa jeda. Mainkan 3 ronde tebak kata.

**Dependencies:** Task 2, Task 3

**Files likely touched:**
- `src/pages/kamus.astro`
- `src/components/KamusSearch.astro`
- `src/components/TebakKataGame.astro`

**Estimated scope:** Medium: 3 files

---

## Checkpoint: Interactive Features
- [x] Peta interaktif Leaflet berfungsi lancar dengan filter kategori dan proteksi gestur mobile.
- [x] Fitur Itinerary Planner dapat memanipulasi slot hari dan tersimpan di `localStorage`.
- [x] Kamus Ngapak dan game tebak kata berjalan interaktif.
- [x] Review fungsionalitas interaktif sebelum masuk ke fase kuis dan finalisasi.

---

## Task 10: Vertical Slice: Kuis Budaya Banyumasan Interaktif

**Description:** Membangun halaman kuis edukatif (`src/pages/kuis.astro`) berisi 8–10 pertanyaan seputar sejarah, kesenian, kuliner, dan tradisi Banyumas dengan perhitungan skor akhir dan predikat lokal (misal: *"Wong Ngapak Asli"*, *"Sregep Sinau"*).

**Acceptance criteria:**
- [x] Kuis menampilkan pertanyaan satu per satu dengan transisi halus.
- [x] Memberikan feedback warna hijau (benar) atau merah (salah) seketika setelah opsi dipilih, disertai penjelasan fakta budayanya.
- [x] Di akhir kuis, menampilkan ringkasan skor total, persentase kebenaran, predikat kelulusan lokal, dan tombol "Ulangi Kuis".
- [x] Skor kuis tersimpan di `localStorage` sebagai pencapaian personal pengguna.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Kerjakan kuis dari soal pertama hingga selesai; pastikan skor dihitung dengan akurat dan penjelasan tampil dengan jelas.

**Dependencies:** Task 2, Task 3

**Files likely touched:**
- `src/pages/kuis.astro`
- `src/components/QuizEngine.astro`
- `src/components/QuizResult.astro`

**Estimated scope:** Medium: 3 files

---

## Task 11: Vertical Slice: Halaman Referensi, Kredit Lisensi & AI Statement (`README.md`)

**Description:** Membangun halaman referensi dan kepatuhan hak cipta (`src/pages/referensi.astro`) sesuai Pasal 4.1–4.3 juknis lomba, mencakup tabel atribusi foto (tautan Wikimedia/Unsplash/CC), sumber teks pustaka sejarah daerah, kredit open-source library, serta membuat dokumentasi `README.md` repositori yang memuat deklarasi transparan penggunaan AI.

**Acceptance criteria:**
- [x] Halaman `referensi.astro` mencantumkan tabel sumber foto dengan nama fotografer/kontributor, tautan sumber asli, dan jenis lisensi.
- [x] Mencantumkan referensi literatur sejarah Banyumas (misal: situs Pemkab Banyumas, Dinas Pariwisata).
- [x] `README.md` proyek memuat deskripsi proyek, petunjuk instalasi lokal (`npm install` & `npm run dev`), daftar stack teknologi, dan klausul resmi deklarasi penggunaan AI sesuai Pasal 4.2.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Periksa seluruh tautan eksternal pada halaman referensi dan pastikan dokumen `README.md` lengkap serta mudah dipahami.

**Dependencies:** Task 2, Task 3

**Files likely touched:**
- `src/pages/referensi.astro`
- `README.md`

**Estimated scope:** Small: 2 files

---

## Task 12: Audit Responsivitas, Aksesibilitas WCAG AA, Optimasi Performa & Build Final

**Description:** Melakukan audit menyeluruh terhadap performa website, responsivitas lintas resolusi perangkat seluler dan desktop, kepatuhan rasio kontras WCAG 2.1 Level AA, optimasi aset gambar WebP, serta verifikasi build produksi final.

**Acceptance criteria:**
- [x] Seluruh gambar memiliki atribut `alt` deskriptif dan tag `loading="lazy"`.
- [x] Rasio kontras teks memenuhi standar minimum 4.5:1 untuk teks normal (*No-Pure-Black Rule* terpenuhi).
- [x] Target sentuh tombol dan elemen navigasi di perangkat mobile memenuhi minimal 44x44px.
- [x] Eksekusi `npm run build` menghasilkan bundle statis di folder `dist/` tanpa peringatan atau error.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Uji preview produksi (`npm run preview`) di browser pada emulasi iPhone SE, Pixel 7, iPad, dan Desktop 1080p.

**Dependencies:** Task 4, Task 5, Task 6, Task 7, Task 8, Task 9, Task 10, Task 11

**Files likely touched:**
- `src/styles/global.css`
- `src/layouts/Layout.astro`
- Semua halaman terkait audit

**Estimated scope:** Medium: 3–4 files

---

## Checkpoint: Complete & Release-Ready
- [x] Semua 12 task selesai dan lulus uji verifikasi.
- [x] Seluruh kriteria juknis lomba (Pasal 4.1, 4.2, 4.3) terpenuhi 100%.
- [x] Proyek siap dideploy ke platform publik (Vercel / Netlify / GitHub Pages).
- [x] Skenario demo 5 menit siap dipresentasikan di hadapan dewan juri.
