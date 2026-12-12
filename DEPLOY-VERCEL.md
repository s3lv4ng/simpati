# Panduan Deploy SIMPATI BKAD ke Vercel

SIMPATI BKAD (Sistem Manajemen Penugasan dan Pelaporan Terintegrasi) — BKAD Kabupaten Seruyan.
Aplikasi ini menggunakan **Neon PostgreSQL** (database pihak ketiga) sehingga siap di-deploy ke Vercel tanpa perubahan arsitektur database.

---

## 1. Prasyarat

| Komponen | Status |
|---|---|
| Database Neon | Aktif: `ep-old-hill-aobomfg8-pooler.c-2.ap-southeast-1.aws.neon.tech/simpati` — tabel + data sudah terisi. |
| Build script | `prisma generate && next build` — Prisma client ter-generate saat build Vercel. |
| Upload berkas | Filesystem Vercel read-only. Upload logo/tanda tangan/avatar mengembalikan pesan ramah (HTTP 503), tidak crash. |

## 2. Environment Variables di Vercel (WAJIB)

Tambahkan di **Project → Settings → Environment Variables** (Production + Preview):

| Key | Value |
|---|---|
| `DATABASE_URL` | `postgresql://<user>:<pass>@ep-old-hill-aobomfg8-pooler.c-2.ap-southeast-1.aws.neon.tech/simpati?sslmode=require&pgbouncer=true&connection_limit=5&connect_timeout=15` |
| `VAPID_PUBLIC_KEY` | kunci publik Web Push (lihat `.env` lokal) |
| `VAPID_PRIVATE_KEY` | kunci privat Web Push (lihat `.env` lokal) |
| `VAPID_SUBJECT` | `mailto:admin@bkad.seruyan.go.id` |

> Gunakan endpoint **`-pooler`** (PgBouncer) dengan `pgbouncer=true` agar cocok dengan mode transaksi Vercel serverless. Parameter `channel_binding=require` dari URL asli Neon dihapus karena tidak didukung parser Prisma.

## 3. Cara Deploy

### Opsi A — Via GitHub (disarankan)
1. Repo ini sudah berisi kode sumber SIMPATI.
2. Di Vercel: **Add New → Project → Import** repo `s3lv4ng/simpati`.
3. Framework Preset: **Next.js** (deteksi otomatis). Build Command default (pakai `package.json` → `build`).
4. Isi Environment Variables (bagian 2) → **Deploy**.

### Opsi B — Via Vercel CLI
```bash
npm i -g vercel
vercel login
vercel env add DATABASE_URL
vercel env add VAPID_PUBLIC_KEY
vercel env add VAPID_PRIVATE_KEY
vercel env add VAPID_SUBJECT
vercel --prod
```

## 4. Setelah Deploy — Verifikasi
1. Buka URL produksi.
2. Login admin: **admin@bkad.seruyan.go.id** / `password123`.
3. Dashboard menampilkan data realtime dari Neon.
4. Settings → Informasi Sistem menampilkan "PostgreSQL (Neon)".
5. Jika halaman meminta login SSO (Deployment Protection), matikan di Settings → Deployment Protection.

## 5. Catatan Operasional
- **Backup/Restore**: JSON portabel (SQLite & PostgreSQL).
- **Push notification (PWA)**: butuh ketiga env `VAPID_*` sama di Vercel; pengguna subscribe ulang dari Perfil.
- **Email/WA**: konfigurasi provider tersimpan di database.
- **Tahun baru (rollover)**: arsip otomatis berbasis database.
- Untuk upload berkas persisten di Vercel: integrasikan Vercel Blob / S3 pada `src/lib/upload-fs.ts`.
