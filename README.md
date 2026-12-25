# Portofolio Wilda Nurjannah

Situs statis dengan [Astro](https://astro.build).

## Melihat di laptop

1. Buka folder ini di VS Code, lalu buka Terminal (menu Terminal, New Terminal).
2. Pertama kali saja: `npm install`
3. `npm run dev`, lalu browser membuka http://localhost:4321
4. Selesai? Tekan `Ctrl + C` di terminal.

## Mengubah isi

- Semua teks, link, proyek, dan publikasi: `src/data/portfolio.ts`
- Warna dan font: `src/styles/global.css` (bagian `:root`)
- Tiap bagian halaman: `src/components/`
- Resume: ganti `public/Wilda-Nurjannah-Resume.pdf`. Atau buka `/resume` di browser, lalu Ctrl + P dan simpan sebagai PDF.

## Menambah pengalaman kerja

Di `src/data/portfolio.ts`, bagian `experience`, tambahkan blok baru **di paling atas** (terbaru dulu):

```
{ tab: 'Nama singkat', role: 'Posisi', company: 'PT Lengkap', place: 'Jakarta', period: 'January 2027 – present',
  leads: ['Judul 1', 'Judul 2'], points: ['Penjelasan 1.', 'Penjelasan 2.'], tools: ['Python', 'IBM ACE'] },
```

- Dua teratas tampil penuh, sisanya otomatis menjadi gelembung kecil di bagian Earlier. Jumlahnya diatur lewat `SHOW` di `src/components/Experience.astro`.
- Tanpa `scene`, gelembungnya berisi nama tools yang melayang.
- Halaman `/resume` ikut berubah, tapi file PDF perlu disimpan ulang.

## Deploy ke Vercel (tanpa mengetik perintah)

**A. Unggah ke GitHub**

1. Buka GitHub Desktop, masuk ke akun GitHub.
2. File, Add local repository, Choose, pilih folder `wilda-portfolio` ini.
3. Muncul peringatan bahwa folder ini belum menjadi repositori: klik tautan **create a repository**, lalu **Create repository**. Jangan ubah pilihan lain.
4. Klik **Publish repository**, hilangkan centang **Keep this code private**, klik **Publish repository**.

**B. Terbitkan di Vercel**

1. Buka https://vercel.com/new dan masuk dengan **Continue with GitHub**.
2. Pilih `wilda-portfolio`, klik **Import**. Kalau tidak ada di daftar, beri Vercel izin ke repositori itu.
3. Pastikan Framework Preset tertulis **Astro**, lalu klik **Deploy**.

**Memperbarui situs:** simpan perubahan, buka GitHub Desktop, isi Summary, klik **Commit to main**, lalu **Push origin**. Vercel memperbarui situs sendiri.

`node_modules`, `dist`, dan `.astro` tidak ikut terunggah; Vercel membuatnya sendiri.

## Sumber gambar dan font

- Nama di halaman pembuka: Monsieur La Doulaise, dengan huruf kapital dari Pinyon Script. Keduanya berlisensi SIL OFL.

- Anggrek, anthurium, kupu-kupu, dan ilustrasi prangko: rawpixel, CC0 (6078960, 6030126, 5966302, 386358, 13957853, 16664379, 16662663, 6317917, 16642062). Bunganya diwarnai ulang menjadi pastel.
- Lili: rawpixel 5965949 dan 6035107, CC0. *Lilium martagon* dan *superbum*: P. J. Redouté, domain publik.
- Segel lilin, renda, dan tekstur kertas dibuat khusus untuk situs ini. Latar sutra dihitung langsung oleh `src/scripts/silk.worker.ts` (daftar warnanya ada di "dreams"), gelembungnya oleh `Dust.astro`.
- Font: Mazius Display (Collletttivo, OFL, ada di `src/fonts`), Monsieur La Doulaise, Familjen Grotesk, Sometype Mono.

## Menambah penghargaan

Buka `src/data/portfolio.ts`, cari `awards`, salin blok terakhir (`scene: 'letter'`), lalu ganti isinya. `sheet` adalah tulisan di kertas berenda. Kartu baru otomatis masuk ke tumpukan yang bisa digeser. PDF resume di `public/` tidak ikut berubah otomatis: buka `/resume`, lalu Print, Save as PDF.
