# Rencana Website Budaya Banyumas

**Judul:** *Ngapak Pisan: Jelajah Banyumas dari Lereng Slamet sampai Serayu*
**Tema lomba:** Jelajah Nusantara Digital: Wisata dan Budaya Daerahku

---

## 1. Acuan dari Ketentuan Lomba

### Syarat wajib (Pasal 4.1)
- [ ] Halaman beranda yang memperkenalkan daerah dan tujuan website
- [ ] Minimal 3 destinasi wisata atau unsur budaya, masing-masing dengan deskripsi dan gambar
- [ ] Minimal 1 fitur interaktif (peta, filter/pencarian, galeri, kuis budaya, atau penyusun itinerary)
- [ ] Responsif: nyaman di ponsel dan komputer
- [ ] Halaman referensi/kredit (sumber teks, foto, aset lain)
- [ ] Dapat diakses publik (GitHub Pages, Netlify, Vercel, dsb.)
- [ ] Bahasa konten: Indonesia dan/atau bahasa daerah dan/atau Inggris

### Teknologi (Pasal 4.2)
- Bebas memilih teknologi (HTML/CSS/JS, framework frontend, atau full-stack)
- Library, template UI, dan komponen siap pakai boleh, asal dicantumkan dan bukan keseluruhan karya
- Tools AI boleh secara terbatas, **wajib dicantumkan di README**, dan peserta harus mampu menjelaskan kodenya
- **Dilarang** memakai template website jadi yang hanya diganti isinya

### Konten dan hak cipta (Pasal 4.3)
- Teks dan foto harus orisinal atau berlisensi yang memperbolehkan penggunaan (misalnya Creative Commons, dengan mencantumkan sumber)
- Dilarang menyalin konten dari situs lain tanpa izin
- Dilarang memuat konten SARA, pornografi, kekerasan, ujaran kebencian, atau hal yang melanggar hukum
- Konten budaya disajikan dengan hormat dan tidak merendahkan kelompok mana pun

### Rubrik penilaian
| Aspek | Bobot |
|---|---|
| Desain UI/UX | 30% |
| Fungsionalitas | 25% |
| Kreativitas & storytelling | 20% |
| Konten & sumber | 15% |
| Kualitas kode & responsivitas | 10% |

---

## 2. Konsep

Banyumas punya identitas yang kuat: dialek Ngapak yang blak-blakan, kuliner sederhana tapi ikonik, dan seni rakyat seperti ebeg dan lengger.

Storytelling mengikuti alur geografi: **Gunung Slamet (hulu) → Baturraden → Purwokerto → Sungai Serayu → Kota Lama Banyumas**.
Nada tulisan hangat dan sedikit jenaka, dengan sisipan kosakata Ngapak.

---

## 3. Struktur Halaman

| Halaman | Isi |
|---|---|
| Beranda | Hero storytelling, pengantar Banyumas, tujuan website, tiga pintu masuk (Budaya, Kuliner, Wisata) |
| Budaya | Daftar dan detail tiap unsur budaya |
| Kuliner | Kartu makanan: asal, ciri khas, tempat yang direkomendasikan |
| Wisata | Daftar destinasi dengan filter dan peta interaktif |
| Itinerary | Penyusun rencana perjalanan 1-3 hari |
| Kuis Budaya | Kuis singkat dengan skor |
| Kamus Ngapak | Mini kamus dan "tebak arti kata" |
| Referensi & Kredit | Sumber teks, foto, ikon, library, dan pernyataan penggunaan AI |

---

## 4. Bahan Konten

> Semua data perlu diverifikasi ke sumber resmi (misalnya situs Pemkab Banyumas dan Dinas Pariwisata) sebelum dipakai, lalu dicantumkan di halaman Referensi.

### 4.1 Budaya
- **Bahasa Banyumasan (Ngapak):** bunyi "a" tetap dan konsonan akhir jelas (contoh: *kepriwe*, *inyong*, *kencot*)
- **Ebeg:** kuda lumping khas Banyumasan
- **Lengger Banyumasan:** tarian tradisional, termasuk lengger lanang
- **Calung Banyumasan:** musik bambu
- **Wayang kulit gagrak Banyumasan**
- **Begalan:** seni tutur dalam upacara pernikahan adat
- **Batik Banyumasan:** motif seperti Jonasan, Sekar Jagad, Lumbon
- **Sejarah singkat:** asal-usul Kabupaten Banyumas dan Kota Lama Banyumas

### 4.2 Kuliner
- **Mendoan:** tempe tipis berbalut tepung, digoreng setengah matang
- **Soto Sokaraja (Sroto):** berkuah kacang dengan ketupat, khas Sokaraja
- **Getuk Goreng Sokaraja**
- **Nopia dan Mino:** kue khas Banyumas dengan isian gula merah
- **Keripik Tempe** Purwokerto
- **Dawet Ayu Banyumas**

### 4.3 Wisata
- **Lokawisata Baturraden** dan Pancuran Pitu/Pancuran Telu
- **Curug Cipendok**
- **Kebun Raya Baturraden**
- **Kota Lama Banyumas** (alun-alun, Masjid Nur Sulaiman, kawasan pendopo)
- **Museum BRI** Purwokerto
- **Menara Teratai** Purwokerto
- *(Opsional)* Telaga Sunyi dan Curug Gomblang

---

## 5. Fitur Interaktif

Syaratnya minimal satu. Pilih 2-3 yang paling realistis:

1. **Peta wisata interaktif:** marker per destinasi, filter kategori (alam, sejarah, kuliner, budaya), popup berisi foto dan deskripsi. Kuat untuk skor fungsionalitas.
2. **Penyusun itinerary 1-3 hari:** tambah destinasi/kuliner ke hari tertentu, simpan di localStorage, ekspor ke gambar atau PDF. Sejalan dengan bentuk website di Pasal 2.
3. **Kuis budaya:** 5-10 soal dengan penjelasan di tiap jawaban.
4. **Kamus Ngapak:** pencarian dan kuis "tebak arti". Fitur pembeda untuk skor kreativitas.

---

## 6. Rekomendasi Stack Teknologi

**Pilihan utama: Astro + Tailwind CSS + Leaflet**

| Lapisan | Pilihan | Alasan |
|---|---|---|
| Framework | Astro | Situs statis yang sangat cepat, cocok untuk web konten, deploy gratis |
| Styling | Tailwind CSS | Responsif dengan cepat, desain tetap bisa dibuat sendiri (bukan template) |
| Interaktivitas | Vanilla JS atau Alpine.js (React/Svelte hanya jika perlu) | Ringan untuk kuis dan itinerary |
| Peta | Leaflet + OpenStreetMap | Gratis, tanpa API key, cukup cantumkan kredit |
| Data | File JSON / Astro Content Collections (Markdown) | Konten terstruktur, mudah diedit, tanpa database |
| Animasi | GSAP ScrollTrigger atau CSS scroll-driven animation | Storytelling saat scroll |
| Gambar | WebP + lazy loading | Cepat di ponsel |
| Hosting | Netlify, Vercel, atau GitHub Pages | Gratis dan publik |

**Alternatif:**
- **Next.js (React):** jika lebih nyaman dengan React atau butuh fitur lebih dinamis
- **HTML/CSS/JS murni:** paling sederhana, tapi pengelolaan konten dan komponen lebih repot

**Catatan:** tidak perlu backend atau database. Semua fitur bisa jalan di sisi klien, sehingga deploy lebih mudah dan risiko error saat demo lebih kecil.

---

## 7. Arah Desain (30% nilai UI/UX)

- **Palet:** hijau hutan Slamet, cokelat tanah, aksen emas/kuning batik
- **Tipografi:** judul berkarakter kuat (serif dekoratif atau display), isi sans-serif yang mudah dibaca
- **Motif:** pola batik Banyumasan sebagai pemisah section atau latar halus, kontras teks tetap terjaga
- **Mobile-first:** navigasi bawah atau hamburger, kartu satu kolom, peta yang bisa di-scroll tanpa tersangkut
- **Aksesibilitas:** alt text pada semua gambar, kontras warna memadai, tap target besar

---

## 8. Panduan Konten dan Hak Cipta

- Foto sebaiknya milik sendiri atau berlisensi terbuka (Wikimedia Commons, Unsplash)
- Tulis teks dengan kata-kata sendiri, jangan menyalin dari situs lain
- Cantumkan semua sumber di halaman Referensi & Kredit
- Sajikan budaya dengan hormat, hindari framing yang merendahkan (misalnya soal aspek spiritual ebeg)
- Jika memakai AI untuk bantuan kode atau gambar: cantumkan di README dan pastikan bisa menjelaskan kodenya saat tanya jawab

---

## 9. Struktur Folder

```
banyumas-budaya/
├── src/
│   ├── pages/        (index, budaya, kuliner, wisata, itinerary, kuis, kamus, referensi)
│   ├── components/   (Navbar, Card, Map, QuizCard, ItineraryPlanner)
│   ├── data/         (budaya.json, kuliner.json, wisata.json, kamus.json, kuis.json)
│   └── styles/
├── public/images/
└── README.md         (deskripsi, stack, cara menjalankan, pernyataan penggunaan AI)
```

---

## 10. Urutan Pengerjaan

1. [ ] Kumpulkan konten dan foto, lalu isi file JSON
2. [ ] Bangun kerangka halaman dan sistem desain (warna, font, komponen kartu)
3. [ ] Selesaikan halaman Budaya, Kuliner, dan Wisata
4. [ ] Tambahkan peta interaktif, lalu itinerary
5. [ ] Tambahkan kuis dan kamus
6. [ ] Poles animasi dan responsivitas, uji di ponsel asli
7. [ ] Lengkapi halaman Referensi dan README
8. [ ] Deploy dan cek tautan publik

---

## 11. Checklist Akhir Sebelum Kumpul

- [ ] Minimal 3 destinasi/unsur budaya lengkap dengan deskripsi dan gambar
- [ ] Minimal 1 fitur interaktif berjalan di ponsel dan komputer
- [ ] Halaman Referensi & Kredit lengkap (teks, foto, library, peta)
- [ ] README memuat pernyataan penggunaan AI (jika ada)
- [ ] Riwayat commit repositori menunjukkan pengembangan kode utama
- [ ] Website sudah ter-deploy dan bisa dibuka tanpa login
- [ ] Siap demo 5 menit dan tanya jawab 5 menit
