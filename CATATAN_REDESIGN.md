# Catatan Redesign Portfolio (Desember 2026)

Catatan ini menjelaskan apa saja yang dipakai di redesign ini, di file mana letaknya, dan cara mengubahnya.

## Ringkasan

- Tampilan lama (gelap, cyan, kartu kaca, hujan animasi) diganti total dengan arah baru: **Darkroom**. Latar hitam hangat, foto hitam putih, huruf kapital tipis yang sangat besar, satu warna aksen amber.
- Semua konten lama tetap ada: profil, pengalaman, pendidikan, 7 project, galeri Instagram, skill, kontak, CV. Id section juga tetap (`#beranda`, `#tentang`, `#pengalaman`, `#projek`, `#galeri`, `#keahlian`, `#kontak`).
- Data tetap dibaca dari `src/data/*.ts`, jadi mengganti isi cukup di sana.

## Library yang dipakai

| Library | Versi | Dipakai untuk |
| --- | --- | --- |
| `gsap` + `ScrollTrigger` | 3.x | Semua animasi yang terikat scroll: pin, horizontal scroll, parallax, counter |
| `@gsap/react` | 2.x | Hook `useGSAP` supaya animasi dibersihkan otomatis di React |
| `lenis` | 1.x | Smooth scroll |
| `framer-motion` (Motion) | 12.x | Interaksi: tombol magnetik, kursor custom, menu mobile, stagger di section Skills |
| `next/font` | bawaan Next | Font Sofia Sans Extra Condensed (judul) dan Barlow (teks) |

Tailwind masih terpasang di `package.json` tetapi halaman baru tidak memakainya lagi. Semua style ada di `src/app/globals.css` dengan token warna dan font di `src/app/tokens.css`.

## Efek yang diminta dan letaknya

| No | Efek | Di mana terlihat | File |
| --- | --- | --- | --- |
| 1 | GSAP + ScrollTrigger | Hampir semua section. Nav yang sembunyi saat scroll turun, garis progres di atas, judul yang naik per huruf | `src/lib/gsap.ts`, `src/components/Split.tsx`, `src/components/Nav.tsx` |
| 2 | Motion | Tombol magnetik (hero dan kontak), kursor kotak amber yang membesar di atas link, menu mobile, baris Skills yang muncul berurutan | `Magnetic.tsx`, `Cursor.tsx`, `Nav.tsx`, `sections/Skills.tsx` |
| 3 | Parallax | Foto hero, foto di dalam tiap kartu project, foto Rinjani, tiga kolom galeri dengan kecepatan berbeda, wordmark di footer | `sections/Hero.tsx`, `Projects.tsx`, `Gallery.tsx`, `Contact.tsx` |
| 4 | Pinned section | About (kalimat terbaca kata per kata sambil layar ditahan) dan Experience (5 pekerjaan bergantian di satu layar, tahun berganti) | `sections/About.tsx`, `sections/Experience.tsx` |
| 5 | Horizontal scroll | Section Projects: layar ditahan, scroll vertikal menggeser 7 project ke samping, kartu ikut miring sesuai kecepatan scroll | `sections/Projects.tsx` |
| 6 | Lenis | Smooth scroll seluruh halaman, disinkronkan dengan ticker GSAP. Link menu juga meluncur halus | `src/components/SmoothScroll.tsx`, `src/lib/scroll.ts` |
| 7 | Animation | Loader hitung 000 sampai 100 lalu tirai naik, nama di hero naik per huruf, foto "tercetak" dari bawah saat masuk layar | `Loader.tsx`, `sections/Hero.tsx`, `sections/Gallery.tsx` |

## Tambahan kreatif

- **Angka 3.726**: tinggi puncak Gunung Rinjani, dihitung naik saat section galeri masuk layar, di samping foto Danau Segara Anak.
- **Foto hitam putih yang berubah warna** saat disentuh kursor (galeri dan screenshot project).
- **Dua baris teks berjalan** di bawah hero yang bergerak berlawanan arah mengikuti scroll (bukan loop otomatis).
- **Bagian bawah About** (`sections/About.tsx`):
  - Dua paragraf muncul baris per baris dari balik masker (GSAP `SplitText`).
  - Angka 2023, IPK 3,43 dan nilai 83,75 berputar seperti mesin slot: tiap digit menggulung dua putaran lalu berhenti di angka aslinya. Garis vertikal di kirinya tergambar dari atas, dan titik desimalnya amber.
  - Di layar lebar, ketiga angka itu bergeser dengan kecepatan berbeda saat di-scroll.
  - Judul "Education" naik per huruf. Tiap baris pendidikan menggambar garisnya dari kiri, lalu tanggal, nama sekolah dan keterangan masuk bergantian.
  - Saat disentuh kursor, nama sekolah bergeser sedikit dan berubah amber.
- **Jam Bogor (WIB)** yang hidup di footer.
- **Tanpa caption foto**: label "Plate 01" dan seterusnya sudah dihapus atas permintaan.
- **Label kursor**: tulisan "Open" di atas project dan "Instagram" di atas foto galeri.
- **Tekstur grain** halus di section About dan Skills.

## Foto

- Foto diambil dari `public/images/instagram/` (15 foto Instagram yang sudah ada di repo) dan `public/images/rizki-profile.png`.
- Instagram tidak bisa diunduh langsung tanpa login, jadi tidak ada foto baru yang ditarik dari sana. Kalau mau menambah foto: taruh file di `public/images/instagram/`, lalu daftarkan di `src/data/photos.ts`.
- Foto hero: `instagram-01.jpg`. Foto di samping angka 3.726: `rinjani-summit.jpg` (Danau Segara Anak, dari postingan Instagram Rinjani). Sisanya, termasuk foto Cikuray `instagram-06.jpg`, masuk galeri.

## Skill Hallmark

Desain mengikuti skill [Hallmark](https://github.com/Nutlope/hallmark) supaya tidak terlihat seperti buatan AI.

- Tema yang didapat dari undian skill: **Darkroom** (pilihan 3 dari 3; dua lainnya Midnight dan Wayfind).
- Aturan yang dipegang: semua warna dan font lewat token, tidak ada gradient ungu-biru, tidak ada kartu di dalam kartu, tidak ada emoji sebagai ikon, tidak ada label huruf kapital kecil di atas judul, tidak ada angka atau testimoni karangan, konten tetap terlihat kalau JavaScript mati, dan semua animasi mati kalau pengguna memilih *reduce motion*.
- Hasil linter Hallmark (`sloplint`): **0 FAIL, 0 WARN, 1 WAIVED**. Yang di-waive hanya aturan gaya `:disabled`, karena halaman ini tidak punya form atau tombol yang bisa nonaktif.
- Yang **tidak** dijalankan: pengecekan render otomatis milik Hallmark (butuh `puppeteer-core`, tidak terpasang) dan review oleh agen terpisah. Tampilan dicek manual di browser pada 1280x800 dan 375x812.
- Catatan jujur: tema Darkroom aslinya minta gerak yang sangat sedikit. Karena permintaannya justru banyak efek scroll, bagian itu sengaja dilanggar dan dicatat di baris paling atas `globals.css`.

## Perilaku di HP dan aksesibilitas

- Di layar di bawah 960px tidak ada pin dan tidak ada horizontal scroll. Semua section tersusun ke bawah, dengan animasi muncul yang ringan.
- Kursor custom dan tombol magnetik hanya aktif untuk mouse.
- Dengan *prefers-reduced-motion*, loader dilewati, Lenis mati, dan semua animasi GSAP serta Motion tidak dijalankan.

## Yang berubah di luar tampilan

- Komponen lama di `src/components/` dihapus (masih ada di riwayat git): Hero, About, Experience, Projects, Gallery, Skills, Contact, Footer, Navbar, IntroLoader, CinematicBackground, TiltCard, TypewriterText, MagneticButton, SectionHeader, SectionReveal, PortfolioShell, feature-carousel, ui/button, ui/falling-pattern.
- `src/data/skills.ts`: grup "Current Portfolio Stack" diperbarui menjadi Next.js, TypeScript, GSAP, Lenis, Framer Motion.
- Gambar logo perusahaan di Experience (yang diambil dari repo GitHub lama) tidak ditampilkan lagi.

## Yang perlu kamu cek

1. Kalimat baru yang saya tulis: "Staff programmer and IT operations at Institut Teknologi Indonesia." (hero), "I turn work needs into simple, usable digital experiences." (about), "Weekdays go to code and IT support. The days off go uphill." (galeri). Ganti kalau kurang pas.
2. Screenshot project pertama (`cinematic-portfolio.png`) masih gambar situs lama yang gelap. Sebaiknya diganti screenshot tampilan baru.
3. Deskripsi project pertama di `src/data/projects.ts` masih menyebut Tailwind CSS.

## Performa di laptop yang lebih lemah

- **Loader 000–100 berupa odometer CSS.** Tiap digit adalah gulungan angka 0–9 yang digeser dengan `transform`, memakai kurva yang sama dengan garis di bawahnya (keyframe `loader-ones`, `loader-tens` dan `loader-hundreds` di `globals.css`). Karena `transform` dijalankan kartu grafis, angka dan garis tetap jalan bareng walau JavaScript masih dimuat. GSAP hanya mengangkat tirai setelah keduanya selesai. Kalau durasi atau kurvanya diubah (`--dur-count`, `--ease-count`), keyframe angka perlu dibuat ulang supaya tetap selaras dengan garis.
- **`will-change: transform` dihapus semua.** Di GPU yang lemah, lapisan permanen itu membuat satu frame bisa makan ~1 detik.
- **Foto hero dan potret About sudah hitam-putih di filenya** (`instagram-01-print.jpg`, `rizki-profile-print.png`, dibuat dengan `sharp` dari file aslinya). Dulu warnanya dihilangkan pakai `filter` CSS, dan filter itu dihitung ulang setiap frame selama animasi zoom hero, sehingga animasinya patah-patah. Kalau mengganti foto hero, buat ulang versi hitam-putihnya, misalnya:
  `node -e "require('sharp')('public/images/instagram/instagram-01.jpg').grayscale().linear(0.928,-16.38).jpeg({quality:82,mozjpeg:true}).toFile('public/images/instagram/instagram-01-print.jpg')"`

## Menjalankan di lokal

```bash
npm install
npm run dev
```

Build produksi: `npm run build`. Lint: `npm run lint`.
