# belajar-vibe-coding

Backend service menggunakan **Bun**, **ElysiaJS**, dan **Drizzle ORM** dengan database **MySQL**.

## Prasyarat
- [Bun](https://bun.sh/) (v1.x)
- MySQL Server (lokal atau remote)

## Setup Lokal

1. **Install dependencies:**
   ```bash
   bun install
   ```

2. **Konfigurasi environment:**
   Salin `.env.example` menjadi `.env`, lalu sesuaikan nilai `DATABASE_URL` dan `PORT`:
   ```bash
   cp .env.example .env
   ```

3. **Migrasi / Push Schema Database:**
   ```bash
   # Generate file migrasi dari schema
   bun run db:generate

   # Jalankan migrasi ke MySQL
   bun run db:migrate

   # Atau push schema langsung (development)
   bun run db:push
   ```

4. **Jalankan Server:**
   ```bash
   # Mode development (watch)
   bun run dev

   # Mode production
   bun run start
   ```

## Endpoint Dasar
- `GET /` — Memastikan server ElysiaJS berjalan.
- `GET /health` — Memverifikasi status aplikasi dan koneksi ke database MySQL.

## Script Tersedia
- `bun run dev` — Menjalankan server dengan `--watch`
- `bun run start` — Menjalankan server
- `bun run typecheck` — Menjalankan pengecekan tipe TypeScript (`bun check`)
- `bun run db:generate` — Generate migrasi Drizzle Kit
- `bun run db:migrate` — Menjalankan migrasi Drizzle Kit
- `bun run db:push` — Push perubahan schema ke database
- `bun run db:studio` — Membuka Drizzle Studio
