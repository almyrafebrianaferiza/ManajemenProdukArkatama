# Arkatama Product Management

Aplikasi manajemen produk berbasis **React, TypeScript, Tailwind CSS, dan PWA** yang terintegrasi dengan **DummyJSON API** untuk autentikasi login dan simulasi operasi CRUD produk.

## Fitur
- Login & logout menggunakan DummyJSON (`/auth/login`) dengan penyimpanan token di `localStorage`
- Layout sidebar navigasi dan logout
- Daftar produk, pencarian, serta simulasi CRUD (tambah, edit, hapus) di state React
- Dukungan PWA (`npm run build` & `npm run preview`)

## Akun Demo
- **Username:** `emilys`
- **Password:** `emilyspass`

## Menjalankan Project
```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Build & preview PWA:
```bash
npm run build
npm run preview
```

## Catatan
Endpoint CRUD pada DummyJSON bersifat simulasi (tidak tersimpan permanen di server), sehingga perubahan selama demo dikelola melalui state React di frontend.

## GitHub
https://github.com/almyrafebrianaferiza/ManajemenProdukArkatama
