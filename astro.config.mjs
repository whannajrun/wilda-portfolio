import { defineConfig } from 'astro/config';

// Di Vercel, alamat situs terisi otomatis. Kalau nanti punya domain sendiri,
// ganti nilai cadangan di bawah.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: host ? `https://${host}` : 'http://localhost:4321',
});
