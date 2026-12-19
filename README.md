# Momento — Invitation Studio

Halaman depan Momento dengan sampul asli, demo tamu, pencarian koleksi, dan harga paket aktif. React 19 + Vite; aplikasi dashboard tetap berada di repository DashboardWedding yang terpisah.

## Development

Node.js 20.19+ atau 22.12+.

```sh
npm install
npm run dev
```

Buka http://127.0.0.1:5174. Untuk build produksi: `npm run build`; pratinjau build: `npm run preview`.

## Sambungkan aplikasi Momento

Atur `VITE_MOMENTO_APP_URL` di `.env.local` ke origin aplikasi. Default development adalah `http://127.0.0.1:9875`. Jalankan dashboard untuk membuka tujuan koleksi, demo, paket, dan login lokal. Sebelum deploy online, gunakan origin aplikasi produksi dan build ulang.

- Buat undangan dan harga terbaru: `/paket`.
- Koleksi lengkap: `/koleksi`.
- Contoh undangan: `/demo/:templateId`.
- Pemilihan desain: `/paket?template=:templateId`.
- Masuk: `/login`.
- Demo buku tamu: `/check-in/demo`.

Nomor WhatsApp/email bisnis opsional tetap memakai `VITE_MOMENTO_WHATSAPP` dan `VITE_MOMENTO_CONTACT_EMAIL`. Form rencana selalu bisa diunduh sebagai `.txt`. Tombol kontak muncul jika konfigurasi tersedia dan membuka aplikasi terkait; data tidak dikirim otomatis.

## Alur pengunjung

- Sampul utama dan panah menampilkan contoh desain reguler. Tombol utama menuju `/demo/:templateId?open=1` untuk melihat isi langsung. Ketuk sampul atau “Lihat demo” untuk mencoba pembuka asli.
- Form pencarian menuju `/koleksi?q=…`. Tombol “Pakai desain” membuka `/paket?template=:templateId`. Pilihan paket di beranda menuju `/koleksi?package=:packageId`.
- Harga diambil dari katalog produksi saat halaman aktif. Saat harga belum terverifikasi, tautan ke paket tetap tersedia. Forever menggunakan konsultasi khusus.
- Pendampingan pasangan, kerja sama WO, contoh buku tamu, FAQ, bahasa ID/EN dan unduhan brief tetap tersedia. Nama dan RSVP pada contoh adalah ilustrasi.

## Struktur

`src/main.jsx` dan `src/entry-server.jsx` memakai `BlueLandingPage.jsx`. Gaya beranda ada di `storefront.css` dan `blue-landing.css`. Alur, FAQ, CTA penutup, dan footer ada di `BlueLandingSections.jsx` dan `blue-landing-sections.css`. Aset sampul lokal ada di `public/assets/landing/`. Kredit foto ada di `ATELIER_ASSETS.md`.

Jalankan `node --test tests/*.test.mjs` dan `npm run build`. Periksa agar ID demo di beranda tetap aktif di katalog DashboardWedding, termasuk bila ada desain yang dihentikan.

## SEO produksi

`npm run build` merender komponen halaman depan menjadi HTML lengkap di `dist/index.html`, kemudian browser menghidrasinya untuk menjalankan interaksi. Judul dan deskripsi ID/EN berada di `src/seo.js`. Build menambahkan canonical `https://momento.id/`, Open Graph, Twitter metadata, serta JSON-LD Organization, WebSite, dan WebPage. Tidak ada klaim rating, harga, atau statistik pelanggan dalam structured data.

`public/robots.txt` dan `public/sitemap.xml` ikut disalin ke `dist/`. Sitemap hanya memuat halaman marketing utama; URL undangan dan data tamu tidak ditambahkan. Sebelum build produksi, set `VITE_MOMENTO_APP_URL=https://momento.id` untuk deployment dengan origin bersama.

Deployment Hostinger menggabungkan build landing dengan DashboardWedding. Gunakan versi DashboardWedding yang mendukung ekstensi `.xml` di `scripts/package-hostinger-release.mjs`. Pada VPS yang sudah dikonfigurasi, jalankan `bash /opt/momento/source/DashboardWedding/deploy/hostinger/deploy-from-git.sh` untuk menarik kedua branch `main`, membangun, dan memperbarui deployment yang ada.

Sesudah deploy, pastikan `/robots.txt` bertipe teks, `/sitemap.xml` merupakan XML valid, dan sumber HTML homepage sudah berisi konten, canonical, serta JSON-LD. Di Google Search Console, login ke akun pemilik yang dipilih, verifikasi properti `https://momento.id/`, kirim `https://momento.id/sitemap.xml`, lalu lakukan URL Inspection untuk homepage dan Request Indexing. Tag verifikasi hanya boleh dipasang setelah akun pemilik dipastikan; tidak ada token akun bawaan di repo.

## Verifikasi tampilan

Jalankan build, lalu cek desktop dan HP: navbar, kategori desain, preview warna, pencarian tamu, FAQ, pilihan bahasa, validasi form, unduhan brief, Escape dan pengembalian fokus, serta tujuan tautan aplikasi. Screenshot review boleh disimpan di `previews/` yang tidak dilacak Git. Tidak ada perubahan backend atau pembayaran di landing ini.
