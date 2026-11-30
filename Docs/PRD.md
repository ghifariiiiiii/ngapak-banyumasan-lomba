# Product Requirements Document (PRD): Ngapak Pisan – Jelajah Banyumas dari Lereng Slamet sampai Serayu

**Tema Lomba:** Jelajah Nusantara Digital: Wisata dan Budaya Daerahku  
**Status:** Ready for Development / Triage  
**Versi Dokumen:** 1.0  
**Target Platform:** Web Desktop & Mobile (Responsive Static Web / JAMstack)  

---

## 1. Problem Statement

Banyak wisatawan dan generasi muda belum mengenal kekayaan budaya serta destinasi wisata Kabupaten Banyumas secara komprehensif. Informasi mengenai Banyumas di internet sering kali tersebar, tidak terstruktur, dan hanya menonjolkan satu aspek semata (misalnya hanya mendoan atau lokawisata Baturraden). 

Selain itu, citra dialek "Ngapak" sering kali hanya dipandang sebagai humor semata, padahal memiliki sejarah fonologi dan nilai sosial yang kaya (*cablaka* / blak-blakan, egaliter, dan jujur). Wisatawan luar daerah yang ingin berkunjung juga kesulitan merancang rencana perjalanan (itinerary) yang memadukan keindahan alam (dari lereng Gunung Slamet) hingga jejak sejarah dan seni tradisi (di sepanjang aliran Sungai Serayu hingga Kota Lama Banyumas).

---

## 2. Solution

Membangun platform website edukatif, interaktif, dan berorientasi *storytelling* berjudul **"Ngapak Pisan: Jelajah Banyumas dari Lereng Slamet sampai Serayu"**.

Website ini menyajikan:
1. **Naratif Geografis & Budaya:** Alur eksplorasi terpadu yang mengikuti bentang alam Banyumas: *Gunung Slamet (hulu) → Baturraden → Purwokerto → Sungai Serayu → Kota Lama Banyumas*.
2. **Eksplorasi Budaya & Kuliner:** Dokumentasi visual dan deskriptif mengenai kesenian tradisional (Ebeg, Lengger Lanang, Calung, Begalan, Batik Banyumasan) dan kuliner otentik (Mendoan, Sroto Sokaraja, Getuk Goreng, Nopia, Mino).
3. **Peta Wisata Interaktif:** Visualisasi titik-titik destinasi wisata dan cagar budaya menggunakan Leaflet & OpenStreetMap dengan kategori filter instan.
4. **Penyusun Itinerary 1–3 Hari:** Fitur personalisasi bagi pengguna untuk memilih dan menyusun daftar kunjungan harian yang disimpan secara lokal (`localStorage`) dan dapat diekspor.
5. **Fitur Gamifikasi & Edukasi (Kuis Budaya & Kamus Ngapak):** Mini kuis interaktif dengan umpan balik langsung serta kamus pencarian dialek Ngapak dengan mini-game "Tebak Arti Kata".
6. **Kepatuhan Regulasi & Lisensi Lomba:** Sistem atribusi transparan untuk semua gambar, aset, pustaka pihak ketiga, serta deklarasi penggunaan AI sesuai Pasal 4.1–4.3 juknis lomba.

---

## 3. User Stories

### A. Eksplorasi Beranda & Storytelling
1. **Sebagai pengunjung baru**, saya ingin melihat tampilan pembuka (*Hero Section*) yang memikat dengan cuplikan visual alam Banyumas dan judul naratif, agar saya langsung memahami tema dan identitas website.
2. **Sebagai pengunjung**, saya ingin membaca pengantar singkat tentang identitas Banyumas dengan gaya bahasa yang hangat, komunikatif, dan disisipi kosakata dialek Ngapak, agar saya merasa disambut secara ramah (*semanak*).
3. **Sebagai pengunjung**, saya ingin melihat 3 pintu masuk utama (*Budaya*, *Kuliner*, *Wisata*) di beranda, agar saya dapat langsung menavigasi ke kategori yang paling saya minati.
4. **Sebagai pengunjung mobile**, saya ingin mengakses navigasi yang ringkas dan ramah sentuhan (misalnya *bottom navigation* atau *hamburger menu*), agar navigasi tidak menghalangi konten saat membaca di layar kecil.

### B. Eksplorasi Budaya Tradisional
5. **Sebagai pegiat/peminat budaya**, saya ingin membaca penjelasan mendalam mengenai dialek Banyumasan, sejarah kesenian Ebeg, Lengger Banyumasan (termasuk Lengger Lanang), Calung, Wayang Gagrak Banyumasan, dan tradisi Begalan, agar saya memahami konteks filosofis di balik kesenian tersebut secara hormat.
6. **Sebagai pembaca**, saya ingin melihat galeri foto resolusi tinggi berlisensi resmi/terbuka untuk setiap unsur kesenian dan motif Batik Banyumasan (seperti Jonasan dan Sekar Jagad), agar saya mengenali karakteristik visual khas Banyumas.
7. **Sebagai pengunjung**, saya ingin melihat informasi sejarah singkat berdirinya Kadipaten Banyumas hingga jejak Kota Lama Banyumas, agar saya memperoleh wawasan historis yang runut.

### C. Eksplorasi Kuliner Otentik
8. **Sebagai penikmat kuliner**, saya ingin melihat katalog makanan khas (Mendoan, Sroto Sokaraja berkuah kacang, Getuk Goreng, Nopia/Mino, Keripik Tempe, Dawet Ayu) yang dilengkapi foto menggugah selera, deskripsi rasa, dan keunikannya, agar saya tahu apa yang wajib dicoba saat berkunjung.
9. **Sebagai wisatawan**, saya ingin melihat rekomendasi lokasi/sentra kuliner legendaris untuk setiap hidangan, agar saya mudah mendatangi tempat makan otentik tersebut di lapangan.
10. **Sebagai pengguna**, saya ingin dapat menambahkan menu kuliner tertentu langsung ke dalam rencana perjalanan saya (*Itinerary*), agar saya tidak lupa memasukkan agenda berburu kuliner.

### D. Destinasi Wisata & Peta Interaktif
11. **Sebagai wisatawan**, saya ingin melihat katalog destinasi wisata Banyumas (Lokawisata Baturraden, Pancuran Pitu, Curug Cipendok, Kebun Raya Baturraden, Menara Teratai, Kota Lama Banyumas, Museum BRI) lengkap dengan foto, deskripsi, estimasi tiket, dan jam operasional.
12. **Sebagai pengguna peta**, saya ingin memfilter marker di peta interaktif berdasarkan kategori (*Wisata Alam*, *Wisata Budaya/Sejarah*, dan *Kuliner*), agar peta tidak terlalu padat dan fokus pada apa yang saya cari.
13. **Sebagai pengguna peta di ponsel**, saya ingin dapat menggeser halaman tanpa gestur layar terjebak (*scroll trapping*) di dalam kanvas peta, agar pengalaman browsing tetap mulus di perangkat mobile.
14. **Sebagai pengguna**, saya ingin mengklik penanda lokasi (*marker*) di peta untuk menampilkan popup informatif yang memuat foto kecil, nama tempat, dan tombol detail.

### E. Penyusun Rencana Perjalanan (Itinerary Planner 1–3 Hari)
15. **Sebagai calon pelancong**, saya ingin memilih durasi liburan (1 Hari, 2 Hari, atau 3 Hari), agar ruang penyusunan jadwal menyesuaikan lama kunjungan saya.
16. **Sebagai calon pelancong**, saya ingin menambahkan destinasi wisata atau spot kuliner ke slot Hari 1, Hari 2, atau Hari 3 melalui tombol "Tambah ke Itinerary", agar proses penyusunan berlangsung praktis.
17. **Sebagai calon pelancong**, saya ingin menghapus atau memindahkan urutan destinasi di dalam itinerary jika ada perubahan rencana.
18. **Sebagai pengguna**, saya ingin daftar itinerary yang saya susun tersimpan secara otomatis di peramban (*localStorage*), sehingga data tidak hilang saat halaman di-refresh atau dibuka kembali nanti.
19. **Sebagai pelancong lapangan**, saya ingin mengekspor atau mencetak itinerary saya ke dalam format dokumen ringkas (PDF atau salin teks ringkasan), agar mudah diakses secara offline selama perjalanan.

### F. Fitur Gamifikasi: Kuis Budaya & Kamus Ngapak
20. **Sebagai pelajar/pengunjung**, saya ingin menguji pemahaman saya melalui Kuis Budaya (5–10 soal pilihan ganda interaktif), agar saya mendapat pengalaman belajar yang interaktif dan menyenangkan.
21. **Sebagai peserta kuis**, saya ingin melihat umpan balik seketika beserta penjelasan singkat setelah memilih jawaban, agar saya langsung memahami fakta sejarah/budaya yang benar.
22. **Sebagai peserta kuis**, saya ingin melihat skor akhir dan predikat lokal (misal: *"Wong Ngapak Asli"*, *"Sregep Sinau"*, dsb.), agar ada unsur apresiasi budaya yang rekreatif.
23. **Sebagai orang yang baru belajar bahasa Banyumasan**, saya ingin mencari arti kata bahasa Ngapak ke Bahasa Indonesia (dan sebaliknya) melalui kotak pencarian Kamus Ngapak secara instan tanpa reload halaman.
24. **Sebagai pengguna yang ingin bersenang-senang**, saya ingin memainkan mini-game "Tebak Arti Kata Ngapak" (kuis tebak arti kata acak), agar saya dapat menambah perbendaharaan kosakata lokal secara santai.

### G. Transparansi & Kepatuhan Lomba (Kredit & AI Statement)
25. **As an evaluator/juri lomba**, saya ingin mengakses halaman "Referensi & Kredit" yang memuat daftar lengkap sumber teks, tautan sumber foto (Wikimedia Commons, Unsplash, lisensi CC), dan pustaka open source yang digunakan, agar orisinalitas dan integritas hak cipta karya terverifikasi dengan jelas.
26. **As an evaluator/juri lomba**, saya ingin membaca pernyataan transparansi penggunaan alat bantu AI (sesuai ketentuan Pasal 4.2 juknis lomba) yang menerangkan porsi dan batasan penggunaannya, agar transparansi karya terpenuhi 100%.

---

## 4. Implementation Decisions

### 4.1 Arsitektur Aplikasi & Teknologi
- **Pendekatan Tanpa Backend (Serverless Client-Side):**
  Seluruh aplikasi dibangun dengan arsitektur Static Site Generation (SSG) / JAMstack. Tidak ada backend server atau database dinamis, sehingga menghasilkan performa loading maksimal (*blazing fast*), biaya hosting nol (didukung Vercel/Netlify/GitHub Pages), dan tidak ada risiko kegagalan server saat sesi demo penjurian.
- **Framework Utama:** Astro (atau React/Next.js SSG / Vite SPA) dengan pendekatan komponen modular.
- **Styling & Desain Sistem:** Tailwind CSS. Desain sepenuhnya dirancang mandiri tanpa template website jadi yang dilarang pada Pasal 4.2.
- **Library Peta Interaktif:** Leaflet.js dipadukan dengan tiles OpenStreetMap (OSM). Solusi ini bebas API Key rahasia, gratis, ringan, dan ramah atribusi.
- **State Management & Persistensi:**
  - Penyusun itinerary dan riwayat kuis menggunakan state lokal klien dan disinkronkan ke `window.localStorage`.
  - Peta dan filter kategori menggunakan reactive state berbasis Vanilla JS / UI framework reactivity tanpa *full page reload*.

### 4.2 Struktur Data (Data Contracts & Schemas)
Konten dikelola secara modular melalui berkas JSON terstruktur di direktori `src/data/`:
1. `budaya.json`: Berisi daftar entitas budaya (ID, nama, kategori, deskripsi singkat, deskripsi lengkap, filosofi, foto, sumber foto).
2. `kuliner.json`: Berisi daftar kuliner (ID, nama hidangan, deskripsi, rasa khas, sentra/rekomendasi tempat, kisaran harga, foto, sumber foto).
3. `wisata.json`: Berisi destinasi (ID, nama tempat, kategori: alam/sejarah/budaya, koordinat lat/lng untuk Leaflet, deskripsi, alamat, foto, jam buka, tiket).
4. `kamus.json`: Pasangan kata Ngapak - Indonesia beserta contoh kalimat dan pelafalan fonetis.
5. `kuis.json`: Kumpulan soal (pertanyaan, opsi jawaban, indeks jawaban benar, penjelasan edukatif).

### 4.3 Panduan Visual & UI/UX (Bobot Penilaian 30%)
- **Palet Warna Tematik:**
  - *Slamet Forest Green* (Dominan alam & kesejukan lereng gunung).
  - *Serayu River Clay / Warm Earth Brown* (Karakter tanah dan tradisi kerakyatan).
  - *Batik Golden Yellow / Brass Accent* (Aksen kemewahan seni klasik dan batik).
- **Tipografi:** Kombinasi *heading* berkarakter kuat (font serif ekspresif bernuansa etnik/arsitektur) dan teks isi sans-serif dengan keterbacaan tinggi (*high legibility*).
- **Responsivitas & Mobile-First:**
  - Penataan kartu satu kolom pada layar *mobile viewport* (< 640px).
  - Kontrol interaktif peta diatur dengan proteksi *gesture handling* agar scroll gestur jari pengguna pada perangkat seluler tidak terkunci di dalam kanvas peta.
  - Target sentuh (*touch target size*) minimal 44x44 piksel untuk tombol navigasi dan filter.

---

## 5. Testing Decisions & Seams

### 5.1 Testing Seams (Lapisan Pengujian)
Strategi pengujian difokuskan pada **seam tertinggi (End-to-End & Boundary Behavior)** untuk memastikan fungsi berjalan sempurna di tangan pengguna dan juri lomba:

1. **Seam 1: Integritas Validasi Data (Data Boundary Seam)**
   - Menguji bahwa seluruh berkas JSON (`budaya.json`, `kuliner.json`, `wisata.json`, `kamus.json`, `kuis.json`) mematuhi struktur skema yang didefinisikan.
   - Memastikan tidak ada entri wisata yang kehilangan koordinat `[latitude, longitude]` atau URL gambar yang rusak/putus (*broken link*).
2. **Seam 2: Logika Interaktivitas Klien (Client Logic Seam)**
   - **Peta Interaktif:** Memastikan marker muncul sesuai koordinat, filter kategori menyembunyikan/menampilkan marker yang tepat, dan klik marker membuka popup konten yang benar.
   - **Itinerary Planner:** Menguji penambahan item ke Hari 1/2/3, pencegahan duplikasi item pada slot hari yang sama, sinkronisasi ke `localStorage`, dan kebersihan aksi hapus/reset.
   - **Kamus Ngapak:** Menguji fungsi pencarian instan (case-insensitive substring match) baik dari sisi kata Ngapak maupun kata Bahasa Indonesia.
   - **Kuis Budaya:** Menguji perhitungan skor akhir, transisi pertanyaan, dan tampilan review jawaban.
3. **Seam 3: Pengujian Responsivitas & Lintas Perangkat (Viewport & E2E Seam)**
   - Pengujian tampilan pada breakpoint seluler (360px - 414px), tablet (768px), dan desktop (1280px+).
   - Verifikasi performa Core Web Vitals (LCP < 2.5s, CLS < 0.1) dengan kompresi gambar modern (format WebP) dan *lazy loading*.

---

## 6. Out of Scope (Batasan Proyek)

Untuk menjaga fokus dan memastikan seluruh syarat wajib lomba terselesaikan dengan mutu tinggi:
- **Tidak ada Autentikasi Pengguna (Login/Register):** Semua personalisasi itinerary dan kuis berjalan murni di sisi browser pengguna tanpa perlu akun.
- **Tidak ada Sistem Transaksi Pembayaran / Booking Tiket:** Website berfungsi sebagai portal informasi, promosi pariwisata, edukasi budaya, dan itinerary planner non-transaksional.
- **Tidak ada Backend API Kustom / Database Server:** Menghindari kebutuhan hosting berbayar dan latensi jaringan.
- **Tidak ada Audio/Video Streaming Berat:** Media berfokus pada foto beresolusi optimal dan teks kaya; file audio/video hanya berupa embed opsional (YouTube/SoundCloud) jika diperlukan.

---

## 7. Further Notes & Risks

1. **Kepatuhan Pasal 4.3 (Hak Cipta & SARA):**
   - Narasi seni tradisi Ebeg dan Lengger Lanang harus disusun dengan penghormatan budaya (*cultural respect*), menonjolkan nilai seni kerakyatan dan kearifan lokal, serta bebas dari framing negatif atau stigmatisasi.
   - Seluruh foto wajib memiliki rekam jejak lisensi yang tercantum pada tabel Halaman Referensi.
2. **Ketentuan Pasal 4.2 (Transparansi AI):**
   - File `README.md` repositori wajib mencantumkan klausul deklarasi pemanfaatan AI (contoh: bantuan perancangan struktur data, pembuatan draft kode styling, atau kurasi awal kamus), dan seluruh kode harus dapat dipresentasikan secara jelas oleh tim saat sesi tanya jawab 5 menit.
3. **Resiko Performa Peta di Perangkat Ponsel Spek Rendah:**
   - Inisialisasi peta Leaflet harus ditunda (*lazy initialization* / *intersection observer*) sampai viewport pengguna mendekati section peta, guna mencegah lag saat halaman pertama kali dibuka.
4. **Kesiapan Demo (5 Menit Demo + 5 Menit Tanya Jawab):**
   - Sediakan skenario alur demo ringkas: Beranda (Storytelling) → Pilih Destinasi di Peta → Masukkan ke Itinerary → Mainkan Kuis & Cek Kamus → Tunjukkan Halaman Referensi & AI statement.
