# Portofolio Ilham Khoiri — React + Vite

Website portofolio pribadi **Ilham Khoiri** (Front-End Web & Mobile UI Developer), dibangun dengan **React 18**, **Vite**, **Framer Motion**, dan **Lucide Icons**.

## Menjalankan di Komputer Lokal

```bash
# 1. Instal dependensi
npm install

# 2. Jalankan server pengembangan
npm run dev

# 3. Build untuk produksi
npm run build
```

## Cara Mengubah Konten Portofolio

Seluruh data profil, foto (`public/profile-ilham.jpg`), proyek, keahlian, dan sertifikasi terpusat pada objek `DATA` di bagian atas berkas `src/App.jsx`.

## Panduan Deploy ke Vercel

Proyek ini sudah dilengkapi `.gitignore` dan `vercel.json` sehingga siap di-deploy langsung ke **Vercel**:

1. Buat repositori baru di GitHub (`https://github.com/new`), misalnya `portfolio-ilham-khoiri`.
2. Unggah kode proyek dari terminal folder ini:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/ilhamkhoiri/portfolio-ilham-khoiri.git
   git push -u origin main
   ```
3. Buka [vercel.com](https://vercel.com) dan masuk menggunakan akun GitHub baru (`ilhamkhoiri`).
4. Klik **Add New... → Project**, pilih repositori `portfolio-ilham-khoiri`, lalu klik **Import**.
5. Pastikan pengaturan otomatis terdeteksi (**Framework Preset**: `Vite`, **Build Command**: `npm run build`, **Output Directory**: `dist`), kemudian klik **Deploy**.
