# SIMPATI BKAD

**Sistem Manajemen Penugasan dan Pelaporan Terintegrasi**
Badan Keuangan dan Aset Daerah (BKAD) Kabupaten Seruyan.

Aplikasi manajemen penugasan pegawai pemerintah dengan alur kerja 11-status,
dashboard realtime, Surat Tugas ber-QR, Papan Tugas (Kanban), Papan Peringkat,
notifikasi Email/WA/Push (PWA), audit trail, AI auto-generate, dan rollover tahun baru.

## Teknologi
- Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + shadcn/ui (New York)
- Prisma ORM + **Neon PostgreSQL** (database cloud pihak ketiga)
- Zustand (state) + TanStack Query (server state)
- web-push (VAPID) + nodemailer + Fonnte (notifikasi multi-channel)
- z-ai-web-dev-sdk (AI multi-provider)

## Database
Aplikasi menggunakan **Neon PostgreSQL**. Set `DATABASE_URL` di `.env` (lokal) atau Environment Variables (Vercel):
```
DATABASE_URL=postgresql://<user>:<pass>@<host>/simpati?sslmode=require&pgbouncer=true&connection_limit=10&connect_timeout=15
```

## Pengembangan Lokal
```bash
bun install
bun run db:push     # sinkronkan schema ke Neon
bun run db:seed     # isi data demo (14 pengguna, 12 tugas)
bun run dev         # http://localhost:3000
```
Login demo: `admin@bkad.seruyan.go.id` / `password123`

## Deploy ke Vercel
Lihat **[DEPLOY-VERCEL.md](./DEPLOY-VERCEL.md)** untuk panduan lengkap (env vars, langkah, verifikasi).

## Peran (RBAC)
ADMINISTRATOR · KEPALA_BKAD · SEKRETARIS · KEPALA_BIDANG · KEPALA_SUB_BIDANG · JFT · STAF

## Lisensi
Internal — BKAD Kabupaten Seruyan.
