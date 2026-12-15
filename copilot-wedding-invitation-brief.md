# Copilot Build Brief — Website Undangan Pernikahan Anggun & Deco

> **Tujuan:** Bangun website undangan pernikahan statis, responsif, elegan, dan siap dipublikasikan berdasarkan data klien di bawah ini.
>
> **Instruksi utama untuk Copilot:** Baca seluruh dokumen ini terlebih dahulu. Periksa struktur proyek dan isi folder `image/` sebelum mengubah kode. Jangan menghapus aset atau mengarang informasi yang tidak tersedia. Implementasikan website secara langsung pada proyek yang sudah ada.

---

## 1. Kondisi Proyek Saat Ini

Struktur dasar proyek:

```text
project/
├── index.html
├── css/
├── js/
└── image/
    └── (foto-foto mempelai sudah tersedia di sini)
```

### Aturan pengerjaan

1. Pertahankan struktur dasar yang sudah ada. Buat file tambahan hanya jika memang diperlukan.
2. Sebelum coding, periksa seluruh file dan subfolder di `image/`. Identifikasi nama file, format, dan ukuran/aspek rasio gambar jika memungkinkan.
3. Gunakan foto mempelai yang benar-benar tersedia di folder `image/`. Jangan membuat nama file gambar berdasarkan tebakan.
4. Jika ada beberapa foto, pilih foto yang paling sesuai untuk hero, profil mempelai, dan galeri. Gunakan nama file yang benar-benar ditemukan.
5. Jangan menghapus, memindahkan, atau mengganti nama aset yang sudah tersedia.
6. Pisahkan HTML, CSS, dan JavaScript secara rapi:
   - `index.html`: struktur dan konten halaman.
   - `css/style.css`: seluruh styling dan responsive layout.
   - `js/script.js`: interaksi, countdown, navigasi, RSVP, guestbook, rekening, dan QR code.
7. Jika file CSS/JS sudah ada, periksa dan lanjutkan file tersebut. Jangan membuat duplikat tanpa alasan.
8. Gunakan HTML, CSS, dan JavaScript vanilla. Hindari framework atau proses build yang tidak diperlukan.
9. Website harus dapat dijalankan sebagai website statis. Jangan mengandalkan backend, database, atau server-side rendering.
10. Jangan menampilkan placeholder, lorem ipsum, data contoh, tombol mati, atau tautan `#` yang tidak memiliki fungsi.
11. Gunakan komentar kode pada bagian yang perlu diedit secara manual, khususnya konfigurasi aset, musik, dan tautan.
12. Setelah implementasi, periksa kembali semua path aset, tautan, interaksi, dan tampilan mobile.

---

## 2. Identitas dan Data Pernikahan

### Nama pada cover

**ANGGUN & DECO**

### Pengantin wanita

- Nama lengkap: **DESWITA ANGGUN MAHARANI**
- Nama panggilan: **ANGGUN**
- Ayah: **AGUS HERMAWAN**
- Ibu: **NINA HERLINA**
- Anak ke: **1**

### Pengantin pria

- Nama lengkap: **DEDE KOMARA**
- Nama panggilan: **DECO**
- Ayah: **ADE KUSBAYAN**
- Ibu: **YANI MARYANI**
- Anak ke: **6**

### Ejaan dan kapitalisasi

- Pada cover gunakan `ANGGUN & DECO`.
- Pada bagian profil, tampilkan nama lengkap sesuai data.
- Nama orang tua harus ditampilkan sesuai ejaan yang diberikan.
- Jangan mengubah nama, menambahkan gelar, atau mengarang informasi keluarga.

---

## 3. Detail Acara

Akad dan resepsi berlangsung pada hari dan lokasi yang sama.

### Akad nikah

- Hari: **Sabtu**
- Tanggal: **26 Desember 2026**
- Waktu: **07.30 WIB – selesai**
- Lokasi: **Kediaman CPP**
- Alamat: **Kp. Bojong Kanyere, RT 05/RW 04, Rancapanggung, Cililin**
- Google Maps: https://maps.app.goo.gl/xpsguVt1j2Xkp4fy8?g_st=ic

### Resepsi

- Hari: **Sabtu**
- Tanggal: **26 Desember 2026**
- Waktu: **07.30 WIB – selesai**
- Lokasi: **Kp. Bojong Kanyere, RT 05/RW 04, Rancapanggung, Cililin**
- Google Maps: https://maps.app.goo.gl/xpsguVt1j2Xkp4fy8?g_st=ic

### Aturan tampilan acara

- Tampilkan akad dan resepsi sebagai dua informasi acara yang jelas, meskipun waktu dan lokasinya sama.
- Gunakan format tanggal Indonesia: `Sabtu, 26 Desember 2026`.
- Tampilkan zona waktu `WIB`.
- Tombol **Lihat Lokasi** harus membuka link Google Maps di tab baru.
- Jangan mengarang detail gedung, patokan jalan, atau alamat yang lebih spesifik dari data di atas.
- Gunakan satu lokasi peta yang sama untuk akad dan resepsi.

---

## 4. Arah Visual dan Desain

### Konsep utama

**Floral Strawberry Matcha**

Desain harus terasa romantis, manis, segar, feminin, dan tetap elegan. Gabungkan elemen strawberry dengan nuansa hijau matcha dan bunga-bunga.

### Palet warna

Gunakan warna berikut sebagai titik awal dan sesuaikan agar kontras teks tetap terbaca:

- Soft strawberry pink: `#F7C9D2`
- Blush pink: `#FBE5E8`
- Deep strawberry: `#C95D75`
- Matcha green: `#A8B58A`
- Deep matcha: `#596B45`
- Cream / ivory: `#FFF9F2`
- Dark text: `#51464A`

Warna utama adalah pink muda, sedangkan matcha menjadi warna pendukung. Jangan membuat seluruh halaman berwarna hijau atau menggunakan pink neon.

### Elemen visual

Gunakan elemen dekoratif secara seimbang:

- Ilustrasi atau ornamen strawberry.
- Daun dan bunga kecil bernuansa botanical.
- Floral frame atau floral corner.
- Tekstur kertas lembut atau grain yang sangat halus jika sesuai.
- Ornamen lengkung dan garis tipis untuk memberi kesan romantis.
- Border dekoratif yang tidak mengganggu keterbacaan.

Gunakan foto asli mempelai sebagai fokus utama. Ornamen strawberry dan floral adalah elemen pendukung, bukan pengganti foto.

### Tipografi

- Gunakan font serif elegan untuk nama mempelai dan judul utama.
- Gunakan font sans-serif yang bersih untuk informasi acara dan isi.
- Font script boleh digunakan secara terbatas untuk aksen romantis.
- Pastikan ukuran font nyaman dibaca di layar ponsel.
- Jika menggunakan Google Fonts, sediakan fallback font sistem agar halaman tetap terbaca saat font eksternal gagal dimuat.

### Hindari

- Tampilan terlalu ramai atau penuh ornamen.
- Animasi berlebihan yang membuat halaman berat.
- Teks tipis dengan kontras rendah.
- Efek parallax yang mengganggu.
- Layout desktop yang dipaksakan ke layar ponsel.

---

## 5. Struktur dan Alur Halaman

Buat undangan sebagai satu halaman panjang (*single-page wedding invitation*) dengan urutan berikut.

### 5.1 Opening / Cover

Buat layar pembuka yang romantis dengan:

- Ornamen floral strawberry matcha.
- Nama `ANGGUN & DECO`.
- Teks kecil seperti `The Wedding of`.
- Tanggal `26 Desember 2026`.
- Foto terbaik mempelai dari folder `image/`, jika tersedia.
- Tombol **Buka Undangan**.

Jika nama tamu dapat diterima melalui URL query parameter, dukung format:

```text
?to=Nama%20Tamu
```

Tampilkan nama tamu pada cover, misalnya `Kepada Yth. Bapak/Ibu/Saudara/i` dan nama tamu. Jika parameter tidak tersedia, gunakan sapaan umum `Kepada Yth. Bapak/Ibu/Saudara/i`.

Tombol Buka Undangan harus:
- Membuka konten utama dengan transisi halus.
- Mengaktifkan musik hanya setelah interaksi pengguna.
- Mengarahkan fokus/scroll ke bagian utama.
- Tidak memaksa autoplay audio sebelum ada interaksi.

### 5.2 Hero / Introduction

Tampilkan:

- `The Wedding of`
- `ANGGUN & DECO`
- `Sabtu, 26 Desember 2026`
- Foto utama mempelai.
- Kalimat pengantar singkat yang romantis dan tidak berlebihan.

### 5.3 Ayat Al-Qur'an

Tampilkan kutipan **QS. An-Nahl ayat 72** beserta:

- Teks Arab.
- Terjemahan bahasa Indonesia.
- Referensi `QS. An-Nahl: 72`.

**Penting:** Ambil dan verifikasi teks Arab serta terjemahan dari sumber Al-Qur'an yang tepercaya. Jangan mengetik atau mengarang teks Arab berdasarkan ingatan. Pertahankan ejaan dan makna terjemahan yang bersumber. Pastikan teks Arab menggunakan font yang mendukung karakter Arab dan arah teks RTL.

### 5.4 Profil Mempelai

Buat dua kartu atau layout berdampingan pada desktop dan bertumpuk pada mobile.

**Mempelai wanita**
- Foto Anggun.
- `DESWITA ANGGUN MAHARANI`.
- Putri pertama dari:
  - Bapak AGUS HERMAWAN
  - Ibu NINA HERLINA

**Mempelai pria**
- Foto Deco.
- `DEDE KOMARA`.
- Putra keenam dari:
  - Bapak ADE KUSBAYAN
  - Ibu YANI MARYANI

Jangan mengarang nama atau gelar orang tua.

### 5.5 Wedding Countdown

Tampilkan hitung mundur menuju:

```text
2026-12-26T07:30:00+07:00
```

Zona waktu adalah WIB (UTC+7).

Komponen countdown:
- Hari
- Jam
- Menit
- Detik

Ketentuan:
- Perbarui setiap detik.
- Hitung berdasarkan waktu target yang tepat.
- Jika tanggal sudah terlewati, tampilkan pesan bahwa acara sedang berlangsung atau telah terlaksana. Jangan menampilkan angka negatif.
- Gunakan format angka yang rapi dan mudah dibaca.

### 5.6 Informasi Acara

Tampilkan dua kartu:

**Akad Nikah**
- Sabtu, 26 Desember 2026
- 07.30 WIB – selesai
- Kediaman CPP
- Kp. Bojong Kanyere, RT 05/RW 04, Rancapanggung, Cililin
- Tombol `Lihat Lokasi`

**Resepsi**
- Sabtu, 26 Desember 2026
- 07.30 WIB – selesai
- Kp. Bojong Kanyere, RT 05/RW 04, Rancapanggung, Cililin
- Tombol `Lihat Lokasi`

Kedua tombol lokasi membuka URL Google Maps yang sama.

### 5.7 Love Story

Rapikan cerita klien menjadi narasi yang enak dibaca, tanpa mengubah fakta atau menambahkan kejadian yang tidak diberikan.

**Narasi yang dapat digunakan:**

"Perjalanan kami berawal dari sebuah perkenalan yang tidak disengaja. Melalui seorang rekan, kami dipertemukan dengan tujuan awal untuk menjalin kerja sama bisnis. Seiring berjalannya waktu, kebersamaan tersebut menumbuhkan rasa saling suka hingga akhirnya kami memutuskan untuk melangkah ke jenjang yang lebih serius.

Dalam waktu sekitar enam bulan sejak perkenalan, kami memantapkan hati untuk bertunangan. Perjalanan ini tentu tidak selalu mudah. Ada banyak lika-liku dan badai yang sempat membuat kami hampir menyerah. Namun, keyakinan dan rasa cinta yang kami jaga justru semakin menguatkan langkah kami.

Kini, dengan penuh rasa syukur, kami siap mengikat janji suci dalam pernikahan pada 26 Desember 2026."

Catatan:
- Klien tidak memberikan tanggal mulai hubungan maupun tanggal lamaran secara terpisah. Jangan mengarang tanggal tersebut.
- Jangan membuat timeline palsu.
- Jika ingin menggunakan timeline visual, gunakan tahap tanpa tanggal pasti: `Awal Perkenalan`, `Memantapkan Hati`, dan `Menuju Pernikahan`.

### 5.8 Galeri Foto

- Maksimal 15 foto.
- Gunakan foto yang tersedia di folder `image/`.
- Identifikasi file terlebih dahulu dan pilih foto yang paling relevan.
- Buat grid yang responsif dan konsisten.
- Klik foto untuk membuka tampilan lightbox.
- Sediakan tombol close dan navigasi foto sebelumnya/berikutnya.
- Pastikan lightbox dapat digunakan dengan keyboard (Escape untuk menutup, panah kiri/kanan untuk navigasi).
- Jangan menampilkan gambar yang path-nya tidak valid.
- Jika foto yang tersedia kurang dari 15, tampilkan hanya foto yang benar-benar ada. Jangan membuat gambar palsu.

### 5.9 Video Prewedding

Data klien menyebutkan maksimal satu video, tetapi belum memberikan link atau file video secara eksplisit.

Implementasikan bagian video secara fleksibel:

- Jika file video ditemukan di folder `image/` atau aset proyek lain, gunakan file tersebut.
- Jika tidak ada video, jangan menampilkan player kosong atau video placeholder.
- Buat konfigurasi video yang mudah diisi nanti pada satu tempat di JavaScript.
- Jika sumber video belum tersedia, sembunyikan bagian video dari halaman sampai sumber valid ditambahkan.
- Gunakan kontrol video yang jelas dan dukung tampilan mobile.

### 5.10 Musik / Backsound

Data musik:

- Judul: **Restu**
- Penyanyi: **Syahrini**
- Bagian awal yang diminta: mulai dari lirik `Oh denganmu tak pernah kurasa rumit` dan seterusnya.

Ketentuan implementasi:
- Jangan mengunduh, menyalin, atau menyertakan file lagu berhak cipta dari sumber tidak resmi.
- Jangan mengambil audio dari YouTube/Spotify secara tidak resmi.
- Siapkan elemen audio dan konfigurasi sumber file lokal yang dapat diisi jika klien menyediakan file audio yang sah untuk digunakan.
- Jika file audio belum tersedia, tombol musik boleh disembunyikan atau tampil dalam keadaan nonaktif dengan keterangan yang jelas.
- Jangan mengklaim musik sudah aktif jika sumber audio belum ada.
- Browser umumnya memblokir autoplay. Musik hanya boleh mulai setelah pengguna menekan tombol Buka Undangan atau tombol play.
- Sediakan kontrol play/pause dan indikator status musik.
- Jangan membuat musik menghalangi interaksi atau otomatis menyala kembali setelah pengguna pause.

### 5.11 Social Media

Tampilkan tautan akun berikut:

**Pengantin pria**
- Instagram: https://www.instagram.com/deco95_/
- TikTok: https://www.tiktok.com/@_deco95ml

**Pengantin wanita**
- Instagram: https://www.instagram.com/Anggun.mhrani/
- TikTok: https://www.tiktok.com/@Anggun.mhrani

Ketentuan:
- Gunakan ikon yang sesuai jika tersedia.
- Buka tautan di tab baru.
- Gunakan `rel="noopener noreferrer"` pada tautan eksternal.
- Pastikan username ditampilkan dengan benar.

### 5.12 Amplop Digital

Buat bagian amplop digital dengan kartu rekening dan tombol salin.

**Rekening pengantin wanita**
- Bank: BCA
- Nomor rekening: `2780747342`
- Atas nama: DESWITA ANGGUN MAHARANI

**Rekening pengantin pria**
- Bank: BCA
- Nomor rekening: `1392924579`
- Atas nama: DEDE KOMARA

**DANA**
- Nomor: `082112309226`
- Atas nama: DESWITA ANGGUN MAHARANI

Ketentuan:
- Buat tombol `Salin Nomor Rekening` untuk masing-masing rekening.
- Buat tombol `Salin Nomor DANA`.
- Gunakan Clipboard API dengan fallback jika tidak didukung.
- Tampilkan notifikasi kecil seperti `Nomor berhasil disalin`.
- Jangan mengubah digit nomor rekening atau nomor telepon.
- Jangan menampilkan nomor rekening sebagai tautan telepon.
- Pastikan tombol salin dapat digunakan di perangkat mobile.

### 5.13 RSVP / Konfirmasi Kehadiran

Nomor WhatsApp RSVP:

`+60176410838`

Batas waktu konfirmasi:

**25 Desember 2026**

Buat form sederhana dengan:
- Nama tamu.
- Jumlah tamu yang hadir.
- Status kehadiran: `Hadir` atau `Tidak dapat hadir`.
- Pesan opsional.

Saat dikirim:
- Buat pesan WhatsApp yang sudah terformat.
- Arahkan ke WhatsApp menggunakan URL `https://wa.me/60176410838?text=...`.
- Gunakan `encodeURIComponent()` untuk isi pesan.
- Buka WhatsApp di tab baru atau aplikasi sesuai perangkat.
- Jangan mengklaim RSVP tersimpan di database. Form hanya menyusun pesan dan mengarahkan pengguna ke WhatsApp.

Contoh format pesan:

```text
Assalamu'alaikum, saya ingin mengonfirmasi kehadiran pada acara pernikahan Anggun & Deco.

Nama: [Nama Tamu]
Jumlah Tamu: [Jumlah]
Konfirmasi: [Hadir/Tidak Hadir]
Pesan: [Pesan]

Terima kasih.
```

### 5.14 Guestbook / Buku Ucapan

Buat form buku ucapan dengan:
- Nama.
- Ucapan/doa.

Karena website ini statis dan tidak memiliki backend:
- Implementasikan penyimpanan lokal menggunakan `localStorage` sebagai solusi sementara.
- Berikan keterangan bahwa ucapan tersimpan pada perangkat/browser pengunjung dan belum otomatis terkirim kepada pasangan.
- Jangan menampilkan seolah-olah ucapan dari semua pengunjung tersinkronisasi secara global.
- Sediakan validasi input dan tampilan daftar ucapan lokal.
- Jangan menyimpan data sensitif.
- Struktur kode harus mudah dikembangkan untuk integrasi backend atau layanan database di kemudian hari.

Jika diperlukan agar ucapan benar-benar terkumpul dari semua tamu, tandai integrasi backend sebagai pekerjaan lanjutan, bukan mengarang kemampuan pada website statis.

### 5.15 Hashtag Pernikahan

Hashtag resmi:

**#DECOtogetherwithANGGUNforever**

Tampilkan sebagai elemen dekoratif yang mudah dibaca dan disalin. Sediakan tombol salin hashtag.

### 5.16 Penutup

Gunakan kalimat penutup persis seperti yang diberikan klien, dengan perapian kapitalisasi dan tanda baca seperlunya:

"Terima kasih sudah menjadi bagian dari cerita kami dari awal sampai hari ini. Kehadiran dan doa restumu adalah hadiah terbaik bagi kami."

Tampilkan:
- `ANGGUN & DECO`
- `26 Desember 2026`
- Hashtag `#DECOtogetherwithANGGUNforever`
- Ornamen floral strawberry matcha.
- Foto penutup jika tersedia dan sesuai.

---

## 6. QR Code Undangan

Buat QR Code yang mengarah ke URL undangan.

Ketentuan:
1. QR Code harus menggunakan URL website yang benar-benar dipublikasikan.
2. Jangan mengisi QR Code dengan `localhost`, alamat file lokal, atau URL contoh.
3. Jika URL publik belum diketahui saat development, siapkan konfigurasi `INVITATION_URL` dan tampilkan instruksi bahwa nilainya harus diganti setelah deployment.
4. QR Code dapat dibuat menggunakan library QR yang ringan melalui CDN atau library lokal yang tersedia.
5. Jika library gagal dimuat, tampilkan pesan yang jelas, bukan QR palsu.
6. Sediakan tombol untuk mengunduh QR Code jika memungkinkan.

---

## 7. Kebutuhan UX dan Responsivitas

Website harus mengutamakan pengalaman pengguna mobile karena mayoritas tamu akan membuka undangan melalui WhatsApp.

### Mobile

- Desain mobile-first.
- Tidak ada horizontal scrolling.
- Ukuran teks nyaman dibaca.
- Tombol cukup besar untuk disentuh.
- Foto tidak terdistorsi.
- Form mudah diisi.
- Jarak antarelemen konsisten.
- Navigasi tidak menutupi konten.
- Animasi tetap ringan.

### Desktop

- Gunakan lebar konten yang terkontrol.
- Jangan membuat teks terlalu lebar.
- Foto dan kartu tetap memiliki komposisi seimbang.
- Pertahankan identitas visual yang sama dengan versi mobile.

### Interaksi

- Smooth scrolling.
- Animasi reveal sederhana ketika section masuk viewport.
- Tombol kembali ke atas.
- Tombol musik play/pause jika sumber audio tersedia.
- Lightbox galeri.
- Countdown berjalan.
- Tombol salin rekening dan hashtag.
- RSVP WhatsApp.
- Validasi form.
- Navigasi antarbagian jika digunakan.

Pastikan fungsi utama tetap dapat digunakan ketika JavaScript tertentu atau library eksternal gagal dimuat.

---

## 8. Kualitas Kode dan Optimasi

1. Gunakan semantic HTML (`header`, `main`, `section`, `footer`, dan sebagainya).
2. Gunakan CSS variables untuk warna, font, radius, spacing, dan shadow.
3. Hindari CSS inline yang berlebihan.
4. Gunakan JavaScript modular dan fungsi dengan nama yang jelas.
5. Hindari global variable yang tidak diperlukan.
6. Optimalkan gambar dengan `loading="lazy"` untuk gambar di bawah fold.
7. Gunakan `width` dan `height` atau `aspect-ratio` agar layout tidak bergeser saat gambar dimuat.
8. Gunakan `object-fit` yang sesuai.
9. Gunakan `prefers-reduced-motion` untuk pengguna yang mengurangi animasi.
10. Perhatikan aksesibilitas: alt text, label form, focus state, kontras warna, dan keyboard navigation.
11. Pastikan tidak ada error JavaScript di console.
12. Pastikan tidak ada broken image, broken link, atau tombol yang tidak berfungsi.
13. Hindari dependensi besar untuk fitur sederhana.
14. Tambahkan favicon sederhana jika asetnya tersedia atau buat menggunakan pendekatan yang tidak membutuhkan gambar eksternal.
15. Pastikan metadata dasar halaman tersedia:
    - Title: `The Wedding of Anggun & Deco`
    - Description: undangan pernikahan Anggun dan Deco, 26 Desember 2026.
    - Theme color sesuai palet.
    - Open Graph title, description, dan image jika gambar hero yang sesuai tersedia.

---

## 9. Konfigurasi Data Terpusat

Usahakan data yang berpotensi berubah disimpan pada satu objek konfigurasi di JavaScript, bukan tersebar di banyak fungsi.

Contoh struktur konseptual (sesuaikan dengan implementasi):

```javascript
const weddingConfig = {
  couple: {
    bride: {
      fullName: "DESWITA ANGGUN MAHARANI",
      nickname: "ANGGUN",
      father: "AGUS HERMAWAN",
      mother: "NINA HERLINA",
      birthOrder: 1
    },
    groom: {
      fullName: "DEDE KOMARA",
      nickname: "DECO",
      father: "ADE KUSBAYAN",
      mother: "YANI MARYANI",
      birthOrder: 6
    }
  },
  event: {
    date: "2026-12-26",
    time: "07:30",
    timezone: "+07:00",
    mapUrl: "https://maps.app.goo.gl/xpsguVt1j2Xkp4fy8?g_st=ic",
    address: "Kp. Bojong Kanyere, RT 05/RW 04, Rancapanggung, Cililin"
  },
  contact: {
    rsvpWhatsApp: "60176410838"
  },
  media: {
    gallery: [],
    video: "",
    audio: ""
  },
  qr: {
    invitationUrl: ""
  },
  hashtag: "#DECOtogetherwithANGGUNforever"
};
```

Ini hanya contoh bentuk konfigurasi. Implementasikan dengan data lengkap dan konsisten. Jangan membuat daftar path gambar sebelum memeriksa isi folder `image/`.

---

## 10. Hal yang Belum Tersedia / Perlu Ditangani

Jangan mengarang atau menganggap materi berikut sudah tersedia:

1. **Video prewedding:** belum ada link/file video yang diberikan dalam data klien.
2. **File musik:** judul lagu sudah diberikan, tetapi file audio yang sah untuk digunakan belum tersedia.
3. **URL publik undangan:** belum diketahui saat development; perlu diisi setelah deployment.
4. **Nama tamu undangan:** bersifat dinamis melalui query parameter URL, dengan sapaan umum sebagai fallback.
5. **Backend guestbook:** belum tersedia. Untuk versi statis, gunakan localStorage dan jelaskan keterbatasannya.
6. **QR Code:** baru dapat berisi alamat final setelah URL publik diketahui.
7. **Foto:** foto mempelai sudah tersedia di folder `image/`, tetapi nama dan jumlah file harus diperiksa langsung.

Jika suatu bagian tidak memiliki aset atau data yang diperlukan, sembunyikan bagian tersebut dengan rapi atau tampilkan status yang sesuai. Jangan menampilkan komponen rusak atau konten palsu.

---

## 11. Checklist Pengujian Sebelum Selesai

Setelah implementasi, lakukan pemeriksaan berikut:

- [ ] Halaman dapat dibuka dari `index.html`.
- [ ] Semua foto berasal dari aset yang benar-benar tersedia.
- [ ] Tidak ada gambar rusak.
- [ ] Cover menampilkan Anggun & Deco.
- [ ] Tombol Buka Undangan bekerja.
- [ ] Musik tidak autoplay sebelum interaksi dan hanya aktif jika sumber tersedia.
- [ ] Countdown mengarah ke 26 Desember 2026 pukul 07.30 WIB.
- [ ] Informasi akad dan resepsi benar.
- [ ] Tombol Google Maps membuka lokasi yang diberikan.
- [ ] Profil dan nama orang tua benar.
- [ ] QS. An-Nahl ayat 72 sudah diverifikasi.
- [ ] Love story tidak menambahkan fakta baru.
- [ ] Galeri dan lightbox berfungsi.
- [ ] Video tidak menampilkan player kosong jika file belum ada.
- [ ] Link Instagram dan TikTok benar.
- [ ] Tombol salin rekening BCA berfungsi.
- [ ] Tombol salin nomor DANA berfungsi.
- [ ] RSVP membuka WhatsApp dengan pesan terformat.
- [ ] Batas RSVP 25 Desember 2026 ditampilkan.
- [ ] Guestbook menjelaskan bahwa penyimpanan masih lokal.
- [ ] Hashtag dapat disalin.
- [ ] QR Code tidak memakai URL localhost atau URL palsu.
- [ ] Tampilan mobile tidak memiliki horizontal scrolling.
- [ ] Semua tombol memiliki fungsi.
- [ ] Tidak ada error JavaScript di console.
- [ ] Tidak ada tautan atau aset yang rusak.

---

## 12. Instruksi Eksekusi untuk Copilot

Kerjakan dengan urutan berikut:

**Tahap 1 — Audit proyek**
- Periksa file dan folder yang sudah ada.
- Inventarisasi semua gambar dalam folder `image/`.
- Identifikasi file CSS dan JavaScript yang sudah ada.
- Laporkan aset yang tersedia dan yang belum tersedia.

**Tahap 2 — Rancang struktur**
- Tentukan section HTML berdasarkan urutan halaman pada dokumen ini.
- Tentukan struktur CSS dan JavaScript.
- Pastikan konfigurasi data terpusat.

**Tahap 3 — Implementasi**
- Bangun seluruh halaman sesuai konsep Floral Strawberry Matcha.
- Gunakan aset asli.
- Implementasikan seluruh interaksi yang memungkinkan pada website statis.
- Tangani fitur yang membutuhkan backend atau aset tambahan secara jujur dan aman.

**Tahap 4 — Validasi**
- Periksa seluruh data.
- Uji semua tombol dan tautan.
- Uji responsive pada ukuran mobile dan desktop.
- Perbaiki error dan broken assets.

**Tahap 5 — Laporan akhir**
Setelah selesai, berikan ringkasan:
- File yang dibuat atau diubah.
- Daftar foto yang digunakan beserta path-nya.
- Fitur yang sudah berfungsi.
- Fitur yang menunggu aset atau konfigurasi tambahan.
- Cara menjalankan website secara lokal.
- Hal yang perlu dilakukan sebelum deployment.

**Prioritas paling penting:** hasil akhir harus terasa seperti undangan pernikahan premium yang romantis, rapi, cepat, dan mudah digunakan melalui smartphone. Seluruh data harus akurat. Jangan mengorbankan fungsi, keterbacaan, atau kecepatan demi dekorasi.
