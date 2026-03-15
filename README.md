# 🌹 Untuk Lina — Website Penyesalan

Website romantis dan sinematik untuk mengungkapkan penyesalan, dibangun dengan HTML, CSS, dan JavaScript murni. **Tidak memerlukan backend/server** — bisa langsung deploy ke Vercel.

---

## 📁 Struktur Project

```
/project
├── index.html          # Halaman utama (website kenangan)
├── admin.html          # Dashboard admin
├── vercel.json         # Konfigurasi Vercel
├── /css
│   ├── style.css       # Style halaman utama
│   └── admin.css       # Style dashboard admin
├── /js
│   ├── script.js       # JavaScript halaman utama
│   └── admin.js        # JavaScript admin
├── /img                # Letakkan foto kenangan di sini
│   └── (foto.jpg)
├── /audio              # Letakkan file audio di sini
│   └── (musik.mp3)
└── /data
    └── stories.json    # Data kenangan default
```

---

## 🚀 Cara Deploy ke Vercel

### Metode 1: Drag & Drop (paling mudah)
1. Buka [vercel.com](https://vercel.com) dan login
2. Klik **"Add New Project"**
3. Pilih **"Deploy from template"** atau **"Import"**
4. Upload seluruh folder project ini
5. Klik **Deploy** — selesai!

### Metode 2: Via GitHub
1. Upload folder project ke GitHub repository
2. Di Vercel, klik **"Import Git Repository"**
3. Pilih repo yang baru dibuat
4. Biarkan semua settings default
5. Klik **Deploy**

### Metode 3: Vercel CLI
```bash
npm i -g vercel
cd project
vercel
```

---

## 🔐 Login Admin

Buka `admin.html` untuk mengakses dashboard.

- **Username:** `admin`
- **Password:** password apa saja (tidak ada validasi ketat)

> ⚠️ **Catatan Keamanan:** Untuk versi personal ini, login hanya berfungsi sebagai pintu masuk sederhana. Tidak ada backend, jadi tidak ada autentikasi sebenarnya.

---

## 🖼️ Menambahkan Foto

### Cara 1: Upload langsung di Admin
1. Buka `admin.html` → Login
2. Klik **"Tambah Kenangan"** atau **"Edit"** kenangan yang ada
3. Di bagian **"Foto Kenangan"**, klik area upload
4. Pilih foto dari komputer
5. Foto akan otomatis dikonversi ke Base64 dan tersimpan di LocalStorage

### Cara 2: Via URL
1. Letakkan foto di folder `/img/`
2. Di form admin, isi kolom **"Atau masukkan URL Foto"** dengan: `./img/nama-foto.jpg`

---

## 🎵 Menambahkan Audio

### Cara 1: Upload di Admin
- Sama seperti foto, tapi pilih file audio (MP3/WAV/OGG)

### Cara 2: Via Path
- Letakkan file di folder `/audio/`
- Isi path: `./audio/nama-audio.mp3`

### Background Music
1. Buka **Admin → Pengaturan**
2. Isi kolom **"URL Background Music"** dengan path audio
3. Klik **"Simpan Pengaturan"**

---

## 📝 Format Data (stories.json)

```json
{
  "title": "Untuk Lina",
  "subtitle": "Sebuah penyesalan yang terlambat",
  "backgroundMusic": "./audio/bgm.mp3",
  "stories": [
    {
      "id": 1,
      "chapter": "Nama Bab",
      "text": "Isi teks kenangan yang akan muncul dengan efek typewriter...",
      "subtext": "Kutipan pendek yang menyentuh.",
      "audio": "./audio/kenangan1.mp3",
      "image": "./img/foto1.jpg",
      "delay": 0
    }
  ]
}
```

---

## ✨ Fitur Website

| Fitur | Deskripsi |
|-------|-----------|
| 🎬 Opening Screen | Layar pembuka sinematik dengan animasi bunga jatuh |
| ⌨️ Typewriter Effect | Teks muncul huruf per huruf saat discroll |
| 🎵 Auto-play Audio | Audio otomatis putar saat kenangan muncul |
| 🖼️ Gallery | Grid foto dengan lightbox full-screen |
| 📜 Surat Terakhir | Section surat penyesalan yang dramatis |
| 🎛️ Admin Dashboard | Kelola semua konten tanpa coding |
| 💾 LocalStorage | Data tersimpan di browser, tanpa backend |
| 📱 Responsive | Tampil baik di HP dan desktop |

---

## 🎨 Kustomisasi

Edit variabel CSS di `css/style.css`:
```css
:root {
  --rose: #a8174a;        /* Warna aksen utama */
  --cream: #f5e6d3;       /* Warna teks terang */
  --black: #020105;       /* Background gelap */
  --gold: #c9a84c;        /* Aksen emas */
}
```

---

## ⚠️ Catatan Penting

- **LocalStorage** terbatas ~5MB per domain. Untuk banyak foto/audio ukuran besar, lebih baik gunakan URL eksternal
- File di folder `/img` dan `/audio` hanya bisa diakses jika website dibuka via server (Vercel/localhost) — tidak bisa langsung double-click HTML
- Data LocalStorage tersimpan di browser pengguna yang membuka website tersebut

---

*Dibuat dengan ❤️ dan sedikit penyesalan.*
