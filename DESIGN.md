---
name: Ngapak Pisan
description: Jelajah Budaya dan Wisata Banyumas dari Lereng Slamet sampai Serayu
colors:
  primary: "#1b4d3e"
  primary-light: "#296d59"
  primary-dark: "#103127"
  secondary: "#8c5332"
  secondary-light: "#ad6b43"
  secondary-dark: "#663b22"
  tertiary: "#c89b3c"
  tertiary-light: "#dfb55b"
  neutral-bg: "#faf8f5"
  neutral-surface: "#ffffff"
  neutral-border: "#e7dfd5"
  neutral-text: "#24201d"
  neutral-muted: "#665e57"
typography:
  display:
    fontFamily: "Playfair Display, Merriweather, Georgia, serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.15
  headline:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Plus Jakarta Sans, Inter, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Plus Jakarta Sans, Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Plus Jakarta Sans, Inter, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  sm: "6px"
  md: "12px"
  lg: "20px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-surface}"
    rounded: "{rounded.full}"
    padding: "12px 28px"
  button-primary-hover:
    backgroundColor: "{colors.primary-light}"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.neutral-surface}"
    rounded: "{rounded.full}"
    padding: "12px 28px"
  card-default:
    backgroundColor: "{colors.neutral-surface}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: Ngapak Pisan

## Overview

**Creative North Star: "Slamet Ke Serayu: Kehangatan Bumi & Jiwa Cablaka"**

Desain sistem *Ngapak Pisan* memadukan kemegahan alam pegunungan Gunung Slamet yang sejuk nan asri dengan kehangatan tanah liat lembah Sungai Serayu serta kearifan tradisi Batik Banyumasan. Antarmuka dirancang untuk memancarkan aura keramahan (*semanak*), keterbukaan (*cablaka*), dan kebanggaan lokal tanpa terjerumus pada estetika folklorik yang kusam atau usang.

Struktur visual berorientasi pada kenyamanan membaca (*editorial storytelling*) yang dipadukan dengan interaktivitas modern yang responsif. Kami secara tegas menolak layout kartu kaku yang generik ala template korporat; sebaliknya, antarmuka menghadirkan ritme organik dengan bidang pembatas halus bertema motif batik lumbon dan aksen kuningan klasik.

**Key Characteristics:**
- **Palet Bernapas Alam:** Gradasi hijau pinus lereng Slamet, cokelat terakota Serayu, dan sentuhan emas kuningan batik.
- **Tipografi Berwibawa & Hangat:** Judul serif klasik yang teatrikal berpadu dengan sans-serif kontemporer yang jernih dan ramah keterbacaan.
- **Permukaan Taktil & Bernuansa:** Latar hangat *warm rice paper* yang lembut di mata, didukung elevasi tonal bertingkat.
- **Mikrointeraksi Responsif:** Umpan balik sentuhan lembut yang memperkaya pengalaman eksplorasi peta, kuis, dan itinerary.

---

## Colors

Palet warna terinspirasi langsung dari bentang geografis dan material kultural Banyumas, mengedepankan nuansa alami yang organik dan berdaya pikat tinggi.

### Primary
- **Slamet Forest Green** (`#1b4d3e`): Warna identitas utama. Digunakan untuk navbar, tombol aksi utama (*Primary CTA*), penanda destinasi alam pada peta, dan heading section kunci.
- **Slamet Pine Light** (`#296d59`): State hover untuk elemen primary dan aksen badge alam.
- **Slamet Deep Forest** (`#103127`): State active atau latar teks dengan kontras tinggi.

### Secondary
- **Serayu Terracotta** (`#8c5332`): Menggambarkan kehangatan tanah lembah Sungai Serayu dan sroto Sokaraja. Digunakan untuk kategori kuliner, tombol sekunder, serta kartu sorotan tradisi.
- **Serayu Clay Light** (`#ad6b43`): State hover untuk elemen sekunder dan chip kuliner aktif.

### Tertiary
- **Batik Brass Gold** (`#c89b3c`): Warna aksen emas khas motif batik Jonasan dan ornamen calung. Digunakan secara selektif untuk lencana prestasi kuis, bintang rekomendasi, dan garis batas dekoratif.

### Neutral
- **Warm Rice Paper Background** (`#faf8f5`): Latar belakang utama seluruh halaman untuk mereduksi kelelahan mata (*eye fatigue*) dibandingkan putih murni.
- **Pure White Surface** (`#ffffff`): Latar kartu konten, dialog modal, dan panel kuis untuk memaksimalkan kontras bacaan.
- **Sandstone Border** (`#e7dfd5`): Garis pembatas tipis yang halus untuk memisahkan kartu tanpa menciptakan kekakuan visual.
- **Charcoal Bark Text** (`#24201d`): Warna tipografi utama; memiliki kedalaman warna hitam hangat dengan rasio kontras 12:1 di atas latar belakang.
- **River Stone Muted Text** (`#665e57`): Warna untuk teks sekunder, caption foto, dan label metadata.

### Named Rules
**The 10% Gold Accent Rule.** Warna *Batik Brass Gold* (`#c89b3c`) tidak boleh menempati lebih dari 10% luas tampilan layar. Kelangkaan penggunaannya adalah kunci untuk menjaga prestise dan nilai estetikanya.  
**The No-Pure-Black Rule.** Dilarang keras menggunakan warna hitam murni (`#000000`) untuk teks maupun garis. Selalu gunakan *Charcoal Bark* (`#24201d`) agar harmoni kehangatan visual tetap terjaga.

---

## Typography

**Display Font:** Playfair Display (Fallback: Merriweather, Georgia, serif)  
**Body Font:** Plus Jakarta Sans (Fallback: Inter, -apple-system, sans-serif)  
**Label/Monospace Font:** Plus Jakarta Sans / JetBrains Mono (Fallback: monospace)

**Character:** Judul serif menampilkan pesona sastra dan sejarah Jawa Dwipa yang elegan, sementara teks sans-serif modern menjamin kemudahan membaca informasi destinasi dan kamus di segala ukuran layar ponsel.

### Hierarchy
- **Display** (Bold 700, 3.5rem / 56px, line-height: 1.15): Digunakan eksklusif untuk judul Hero Section di Beranda.
- **Headline** (Bold 700, 2.25rem / 36px, line-height: 1.25): Digunakan untuk judul utama halaman (Budaya, Kuliner, Wisata, dsb.).
- **Title** (Semi-Bold 600, 1.25rem / 20px, line-height: 1.4): Digunakan untuk nama kartu destinasi, judul sub-bab, dan pertanyaan kuis.
- **Body** (Regular 400, 1rem / 16px, line-height: 1.6): Digunakan untuk seluruh paragraf deskripsi dan cerita. Panjang baris dijaga antara 65–75 karakter per baris.
- **Label** (Semi-Bold 600, 0.875rem / 14px, letter-spacing: 0.02em): Digunakan untuk chip kategori, tombol aksi, dan metadata tanggal/lokasi.

### Named Rules
**The Editorial Breathing Rule.** Setiap heading berlevel Headline ke atas wajib memiliki margin atas (*margin-top*) minimal dua kali lebih besar dibandingkan margin bawahnya untuk menciptakan jeda baca naratif yang natural.

---

## Layout

Desain mengadopsi prinsip *mobile-first fluid spatial layout* dengan batasan container maksimal 1280px (Tailwind `max-w-7xl`):
- **Grid Sistem:**
  - *Mobile (< 640px):* Single column stack dengan margin horizontal 16px.
  - *Tablet (640px–1024px):* 2-column balanced grid dengan jarak antar-kartu 20px.
  - *Desktop (> 1024px):* 3-column asymmetric atau 4-column catalog grid dengan jarak 28px.
- **Density & Spatial Rhythm:** Menggunakan kelipatan 8px (skala `8px`, `16px`, `24px`, `32px`, `48px`, `64px`).
- **Map Containment Rule:** Kanvas peta Leaflet dibungkus dalam container ber-radius `16px` dengan proteksi `gestureHandling: true` agar scroll gestur jari pada layar ponsel tidak terkunci (*trapped*) di dalam peta.

---

## Elevation & Depth

Sistem mengutamakan **Tonal Layering** (pembedaan warna permukaan) di atas bayangan tebal. Elevasi bayangan diperlakukan secara halus dan berkarakter lembut untuk memberikan kedalaman organik.

### Shadow Vocabulary
- **Subtle Surface** (`box-shadow: 0 2px 8px rgba(36, 32, 29, 0.04)`): Digunakan untuk kartu konten diam saat kondisi istirahat (*at rest*).
- **Elevated Hover** (`box-shadow: 0 12px 28px rgba(36, 32, 29, 0.08)`): Digunakan saat kartu destinasi atau kuliner disentuh/dihasilitasi kursor (hover).
- **Floating Sheet** (`box-shadow: 0 20px 48px rgba(36, 32, 29, 0.14)`): Digunakan untuk dialog modal detail budaya dan panel popup Leaflet.

### Named Rules
**The Tonal-First Depth Rule.** Sebelum menambahkan drop-shadow, ciptakan pemisah kedalaman terlebih dahulu melalui pergantian warna latar (`#faf8f5` ke `#ffffff`) dan garis tepi tipis (`#e7dfd5`). Bayangan hanya bertindak sebagai penegas interaksi.

---

## Shapes

- **Corner Language:** Bentuk sudut menggunakan kurvatur organik ramah sentuhan:
  - Tombol aksi: *Pill Shape* (`rounded-full`, 9999px) untuk kesan dinamis dan ramah.
  - Kartu & Container: *Rounded Large* (`16px` – `20px`) untuk membingkai visual foto dengan elegan.
  - Badges & Chips: *Rounded Medium* (`8px` – `12px`).
- **Motif Pembatas:** Menggunakan aksen garis batas bergelombang atau ornamen stilasi batik lumbon monokromatik halus (opacity 15%) sebagai pemisah section naratif.

---

## Components

### Buttons
- **Shape:** Pill (*border-radius: 9999px*).
- **Primary:** Latar *Slamet Forest Green* (`#1b4d3e`), teks putih, padding `12px 28px`, font weight 600.
  - *Hover:* Latar bertransisi ke `#296d59` dengan elevasi naik 2px (`transform: translateY(-2px)`).
- **Secondary:** Latar *Serayu Terracotta* (`#8c5332`), teks putih, padding `12px 28px`.
- **Outline / Ghost:** Garis batas 1.5px *Slamet Forest Green*, latar transparan, teks `#1b4d3e`.

### Cards (Destinasi, Budaya, Kuliner)
- **Corner Style:** `rounded-2xl` (16px).
- **Background:** `#ffffff` (Pure White).
- **Internal Padding:** `20px` di mobile, `24px` di desktop.
- **Image Container:** Aspek rasio 16:9 atau 4:3 dengan `overflow-hidden` dan efek zoom foto lembut (1.05x) saat hover.

### Filter Chips
- **Style:** Latar `#faf8f5`, teks `#665e57`, border 1px solid `#e7dfd5`, radius 9999px, padding `8px 18px`.
- **Active State:** Latar berubah menjadi *Slamet Forest Green* (`#1b4d3e`), teks putih, border transparan.

### Itinerary Drop Zones & Schedule Cards
- **Style:** Kartu jadwal harian (Hari 1, 2, 3) dengan aksen penanda vertikal 4px berwarna *Serayu Terracotta*, menampilkan daftar kunjungan yang dapat dipindahkan atau dihapus dengan ikon tong sampah ringkas.

### Map Popup
- **Style:** Leaflet popup yang dikustomisasi dengan radius 16px, tanpa sudut lancip runcing standar peramban, dilengkapi foto header mini, badge kategori, dan tombol "Tambah ke Itinerary".

---

## Do's and Don'ts

### Do:
- **Do** gunakan bahasa pengantar dialek Ngapak (*inyong*, *rika*, *semanak*, *cablaka*) secara berkelas pada mikro-kopi tombol dan heading.
- **Do** pastikan seluruh gambar menampilkan atribut `alt` yang menerangkan konteks seni/tempat secara informatif.
- **Do** berikan transisi warna dan transformasi halus (durasi 200ms–300ms dengan kurva `cubic-bezier(0.4, 0, 0.2, 1)`) pada setiap tombol dan kartu.
- **Do** pertahankan kontras teks terhadap latar belakang minimal 4.5:1 untuk menjamin keterbacaan juri dan pengunjung lansia.

### Don't:
- **Don't** gunakan bayangan gelap hitam pekat (`rgba(0,0,0,0.5)`) yang membuat antarmuka terasa kotor dan tidak profesional.
- **Don't** gunakan font display dekoratif untuk paragraf teks panjang.
- **Don't** biarkan peta menelan gestur scroll pengguna ponsel tanpa tombol pelepasan atau kontrol sentuh dua jari.
- **Don't** menjejalkan lebih dari satu warna aksen emas dalam satu blok pandangan mata (*The 10% Gold Accent Rule*).
