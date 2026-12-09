# Warmindo Bookkeeping

Aplikasi pembukuan sederhana untuk usaha Warmindo. Dibangun dengan React, Vite, TypeScript, dan Supabase.

## Fitur
- Registrasi, login, dan logout dengan Supabase Auth
- Dashboard ringkasan pemasukan, pengeluaran, saldo kas, dan laba bersih
- CRUD transaksi pemasukan/pengeluaran
- CRUD inventaris stok dan harga modal
- Laporan berdasarkan rentang tanggal dan export CSV
- Data terisolasi per akun menggunakan Supabase Row Level Security
- Responsive untuk desktop dan ponsel

## 1. Jalankan di VS Code
Pastikan Node.js versi LTS sudah terpasang. Ekstrak ZIP, buka folder `warmindo-bookkeeping` di VS Code, lalu jalankan:

```bash
npm install
```

Salin `.env.example` menjadi `.env.local`, lalu isi URL dan anon/publishable key dari project Supabase.

```bash
npm run dev
```

Buka alamat lokal yang muncul di terminal (biasanya http://localhost:5173).

## 2. Siapkan Supabase
1. Buat project di https://supabase.com.
2. Buka **Project Settings → API** dan salin Project URL serta anon/public key.
3. Masukkan keduanya ke `.env.local`.
4. Buka **SQL Editor → New query**.
5. Salin seluruh isi `supabase/schema.sql`, lalu klik Run.
6. Buka **Authentication → Providers → Email** dan pastikan Email aktif.
7. Untuk uji coba, nonaktifkan email confirmation di Authentication → Sign In / Providers jika ingin akun langsung aktif. Untuk penggunaan nyata, sebaiknya aktifkan verifikasi email.

Jangan pernah memasukkan `service_role` key ke frontend. Gunakan anon/publishable key saja; keamanan data diatur melalui RLS.

## 3. Deploy ke GitHub dan Vercel
1. Buat repository GitHub baru.
2. Upload seluruh isi folder project (jangan upload `.env.local`).
3. Di Vercel pilih **Add New → Project**, lalu import repository GitHub.
4. Framework preset: Vite. Build command `npm run build`, output directory `dist`.
5. Tambahkan Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Deploy.

Jika mengubah environment variables di Vercel, lakukan redeploy.

## 4. Catatan penggunaan
- Saldo kas = total pemasukan dikurangi total pengeluaran dari transaksi yang tercatat.
- Laba bersih di ringkasan periode = pemasukan dikurangi pengeluaran dalam periode yang dipilih.
- Stok diperbarui manual pada halaman Stok. Transaksi stok belum otomatis mengubah jumlah inventaris.
- Aplikasi ini belum terhubung ke payment gateway, printer kasir, atau integrasi marketplace.
- Buat backup berkala melalui export CSV.

## Struktur folder
```text
warmindo-bookkeeping/
├── src/
│   ├── components/
│   │   ├── AuthScreen.tsx
│   │   ├── Layout.tsx
│   │   ├── Modal.tsx
│   │   └── StatCard.tsx
│   ├── lib/
│   │   └── supabase.ts
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Transactions.tsx
│   │   ├── Inventory.tsx
│   │   └── Reports.tsx
│   ├── types.ts
│   ├── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── supabase/schema.sql
├── .env.example
└── vercel.json
```
