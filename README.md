# Web Portofolio Izam

Website portofolio modern yang siap di-deploy secara **100% GRATIS** ke platform cloud (seperti **Vercel**, **Cloudflare Pages**, atau **GitHub Pages**) dan dihubungkan ke domain pribadi Anda.

---

## 🚀 Cara Deploy & Pasang Domain Gratis

### Pilihan 1: Deploy Menggunakan Vercel (Paling Cepat & Mudah)
1. Buat akun di [vercel.com](https://vercel.com) (Login via GitHub).
2. Upload folder project ini ke repository GitHub Anda.
3. Di dashboard Vercel, klik **Add New...** -> **Project** -> pilih repository Anda, lalu klik **Deploy**.
4. Setelah web aktif:
   - Masuk ke menu **Settings** -> **Domains**.
   - Masukkan nama domain Anda (contoh: `namadomain.com` atau `www.namadomain.com`).
   - Vercel akan memberikan **DNS Record** (biasanya berupa `CNAME` atau `A Record`).
5. Buka tempat Anda membeli domain (Niagahoster, Domainesia, Namecheap, Cloudflare, dll) -> Masuk ke menu **DNS Management**:
   - Tambahkan Record sesuai yang diminta Vercel (misal: Host `@` ke IP `76.76.21.21` atau `www` CNAME ke `cname.vercel-dns.com`).
6. Tunggu 5-15 menit. Domain Anda langsung aktif dengan HTTPS gratis!

---

### Pilihan 2: Deploy Menggunakan GitHub Pages
1. Buat repository baru di GitHub bernama `username.github.io` atau nama lain.
2. Push semua file di folder ini ke repository tersebut.
3. Buka **Settings** repository -> menu **Pages**.
4. Di bagian **Build and deployment**, pilih branch `main` lalu Save.
5. Di bagian **Custom domain**, masukkan nama domain Anda.
6. Masuk ke DNS Management domain Anda dan arahkan:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
7. Centang **Enforce HTTPS** di GitHub.
