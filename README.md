# Starter Template – Frontend Web Application

Dokumentasi ini menjelaskan struktur, cara instalasi, dan alur kerja dasar dari **Starter Template** yang digunakan sebagai fondasi pengembangan aplikasi web.

---

## 📌 Tujuan
Starter template ini dibuat untuk:
- Mempercepat proses setup project
- Menyediakan struktur kode yang rapi dan konsisten
- Menjadi fondasi pengembangan fitur tanpa konfigurasi ulang dari nol

Template ini cocok untuk aplikasi **dashboard**, **admin panel**, maupun **sistem informasi**.

---

## 🧱 Teknologi yang Digunakan
- **React** – Library UI
- **React Router** – Routing & form handling
- **Ant Design (Antd)** – UI Component
- **React Query (@tanstack/react-query)** – Data fetching & mutation
- **Axios** – HTTP client
- **TypeScript** – Type safety

---

## 📁 Struktur Folder
```
src/
├── api/              # Konfigurasi & fungsi API
├── components/       # Reusable components
├── layouts/          # Layout (Auth, Dashboard, dll)
├── pages/            # Halaman aplikasi
├── routes/           # Konfigurasi route
├── utils/            # Helper / utility
├── hooks/            # Custom hooks
├── App.tsx
└── main.tsx
```

---

## ⚙️ Instalasi

### 1. Clone repository
```bash
git clone <repository-url>
cd <project-name>
```

### 2. Install dependencies
```bash
npm install
```
atau
```bash
pnpm install
```

### 3. Jalankan aplikasi
```bash
npm run dev
```

Aplikasi akan berjalan di:
```
http://localhost:5173
```

---

## 🔐 Autentikasi (Contoh Login)

- Halaman login menggunakan **React Router Form**
- Proses login ditangani di `action`
- Request login menggunakan **React Query mutation / Axios**
- Token disimpan di `localStorage`

Alur singkat:
```
Form → action → API → simpan token → redirect
```

---

## 📡 Manajemen API

Semua request API diletakkan di folder:
```
src/api/
```

Prinsip:
- 1 file = 1 resource
- Hanya berisi logic HTTP (tidak ada UI)

---

## 📊 Data Fetching

Menggunakan **React Query** untuk:
- Fetch data
- Mutation (create, update, delete)
- Caching & re-fetch otomatis

Keuntungan:
- Lebih rapi
- Loading & error handling otomatis
- Mudah dikombinasikan dengan Antd

---

## 🎨 UI & Styling

- Komponen UI utama menggunakan **Ant Design**
- Layout dipisahkan dari halaman
- Formatter digunakan untuk:
  - Tanggal
  - Angka ribuan
  - Status badge

---

## 🧩 Best Practice
- Pisahkan **logic** dan **UI**
- Gunakan `action` untuk proses submit
- Hindari logic API di component UI
- Gunakan helper untuk format data
- Konsisten dalam penamaan file & folder

---

## 🚀 Pengembangan Selanjutnya
Beberapa fitur yang bisa ditambahkan:
- Role & permission
- Refresh token
- Global error handler
- Dark mode
- Internationalization (i18n)

---

## 📄 Lisensi
Template ini bebas digunakan untuk pengembangan internal maupun komersial.

---

> ✨ Starter template ini dibuat agar pengembang dapat langsung fokus ke **fitur**, bukan konfigurasi awal.

