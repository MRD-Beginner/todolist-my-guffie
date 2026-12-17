# 🐾 MeowDo — Casual Cat-Themed To-Do List (React + PWA)

Dokumen ini adalah panduan spesifikasi dan *prompt blueprint* untuk membangun aplikasi web **To-Do List** berbasis **React (Vite)** yang dapat di-install ke Android dan iOS (**Progressive Web App / PWA**). Tema aplikasi dirancang **bernuansa kucing yang kasual, hangat, minimalis, dan nyaman dipandang** untuk penggunaan harian.

---

## 1. Konsep & Identitas Aplikasi
- **Nama Aplikasi:** MeowDo *(bisa diganti sesuai selera)*
- **Vibe & Gaya Visual:** Kasual, *cozy*, bersih, dan *playful* secukupnya (tidak terlalu ramai/kekanak-kanakan).
- **Palet Warna (Soft Pastel & Warm Neutral):**
  - Background utama: `#FFFDF9` (Warm Cream / Off-white)
  - Kartu / Surface: `#FFFFFF` dengan border halus `#F0E6DC`
  - Aksen Utama (Primary): `#F29F67` (Ginger Cat / Soft Peach-Orange)
  - Aksen Sekunder (Success / Selesai): `#88C9A1` (Soft Sage Green)
  - Teks Utama: `#3D352E` (Warm Charcoal / Dark Brown)
  - Teks Sekunder: `#8C8076` (Muted Taupe)
- **Tipografi:** Font rounded sans-serif yang ramah seperti `Nunito` atau `Plus Jakarta Sans` (via Google Fonts).
- **Elemen Kucing yang Kasual:**
  - Ikon kucing minimalis (SVG / Lucide / Emoji halus) sebagai maskot status aplikasi.
  - Micro-copy santai ala kucing, contoh:
    - Empty state: *"Belum ada tugas nih, waktunya rebahan..."*
    - Input placeholder: *"Mau ngapain hari ini, Meow?"*
    - Semua selesai: *"Mantap! Semua tugas beres, dapat jatah whiskas."*

---

## 2. Tech Stack yang Direkomendasikan
- **Framework:** React 18+ dengan **Vite** (ringan & cepat)
- **Styling:** **Tailwind CSS**
- **Icons:** `lucide-react` (dipadukan dengan SVG ikon kucing sederhana / emoji halus)
- **Penyimpanan Data:** `localStorage` (data tetap tersimpan walau browser ditutup atau dipakai offline)
- **PWA Support:** `vite-plugin-pwa` (agar bisa di-"Add to Home Screen" di Android & iOS)
- **Konfeti / Feedback (Opsional):** `canvas-confetti` saat semua tugas selesai

---

## 3. Fitur Utama (MVP)
1. **CRUD Tugas Sederhana:**
   - Tambah tugas baru dan deadlinenya (dengan input cepat + tombol Enter).
   - Tandai tugas selesai / belum selesai (checkbox bergaya *paw print* atau bulat lembut).
   - Edit teks tugas langsung (*inline edit*).
   - Hapus tugas.
2. **Filter & Pencarian Ringan:**
   - Tab filter: **Semua** | **Aktif** | **Selesai**.
   - Tombol *"Bersihkan yang Selesai"* untuk merapikan daftar.
3. **Prioritas Kasual (Opsional tapi Menarik):**
   - Tag kecil warna lembut: `Santai`, `Penting`, `Urgent`.
4. **Progress Bar "Mood Kucing":**
   - Bar progres harian di bagian atas.
   - Status kucing berubah mengikuti persentase selesai:
     - $0\%$ selesai: Kucing tidur / santai.
     - $1\% - 99\%$ selesai: Kucing semangat mengerjakan.
     - $100\%$ selesai: Kucing senang + pesan apresiasi.
5. **Responsive & Mobile-First:**
   - Nyaman dipakai satu tangan di layar HP (input bar atau tombol tambah mudah dijangkau).
   - Tetap rapi dan terpusat di tengah saat dibuka di desktop (`max-w-md` atau `max-w-lg`).
6. **PWA Ready (Installable & Offline):**
   - Memiliki `manifest.webmanifest` (nama aplikasi, tema warna, ikon aplikasi kucing).
   - Service worker otomatis via `vite-plugin-pwa` untuk *caching* aset.

---

## 4. Struktur Folder yang Disarankan
```text
meowdo/
├── public/
│   ├── pwa-192x192.png       # Ikon aplikasi 192x192 (wajib untuk PWA)
│   └── pwa-512x512.png       # Ikon aplikasi 512x512 (wajib untuk PWA)
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Judul, sapaan, dan progress bar mood kucing
│   │   ├── TodoInput.jsx     # Form tambah tugas + pilihan prioritas
│   │   ├── TodoItem.jsx      # Kartu satuan tugas (check, edit, delete)
│   │   └── FilterTabs.jsx    # Tab Semua / Aktif / Selesai
│   ├── hooks/
│   │   └── useLocalStorage.js # Custom hook untuk sinkronisasi ke localStorage
│   ├── App.jsx               # State utama & layout mobile-first
│   ├── index.css             # Konfigurasi Tailwind & font
│   └── main.jsx
├── index.html                # Meta tag viewport & theme-color
├── vite.config.js            # Konfigurasi Vite + VitePWA
└── package.json
```

---

## 5. Instruksi Eksekusi (Prompt Siap Pakai untuk Antigravity)

> Salin blok di bawah ini dan jalankan langsung di Antigravity untuk mulai men-generate aplikasinya:

```text
Buatkan aplikasi web Progressive Web App (PWA) To-Do List bernama "MeowDo" menggunakan React (Vite), Tailwind CSS, dan lucide-react.

Gunakan tema kucing yang kasual, hangat, dan minimalis (tidak berlebihan):
- Palet warna: background #FFFDF9, card #FFFFFF dengan border #F0E6DC, aksen utama #F29F67 (ginger cat), teks utama #3D352E, aksen selesai #88C9A1.
- Gunakan font Nunito dari Google Fonts.
- Layout mobile-first yang rapi (max-w-md di tengah layar saat di desktop).

Fitur yang harus dibuat:
1. Header dengan sapaan santai, ikon kucing SVG sederhana yang ekspresinya berubah sesuai progres tugas harian, dan progress bar.
2. Input untuk menambahkan tugas baru dengan pilihan tag prioritas ringan (Santai, Penting, Urgent).
3. Daftar tugas dengan fitur checklist (selesai/belum dengan efek strikethrough halus), inline edit, dan hapus tugas.
4. Filter tab: Semua, Aktif, dan Selesai, serta tombol "Bersihkan yang Selesai".
5. Empty state dengan ilustrasi/ikon kucing minimalis dan copy kasual bahasa Indonesia.
6. Simpan seluruh data tugas secara otomatis di localStorage menggunakan custom hook.
7. Siapkan konfigurasi vite-plugin-pwa di vite.config.js lengkap dengan manifest (name, short_name, theme_color #F29F67, background_color #FFFDF9, display standalone) dan meta tag di index.html agar bisa di-install ke Home Screen Android & iOS serta berjalan offline.
```

---

## 6. Checklist Setelah Aplikasi Jadi
- [ ] Uji tampilan di ukuran layar HP (lewat DevTools browser atau langsung di HP).
- [ ] Siapkan 2 file gambar ikon kucing ukuran `192x192` dan `512x512` di folder `public/`.
- [ ] Jalankan `npm run build` dan deploy gratis ke **Vercel** atau **Netlify**.
- [ ] Buka link hasil deploy di **Chrome (Android)** → pilih *Install App / Add to Home Screen*.
- [ ] Buka link hasil deploy di **Safari (iOS)** → ketuk tombol *Share* → *Add to Home Screen*.