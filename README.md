# KALAMUNA — Maharah Kalam & Istima'

Website pembelajaran Bahasa Arab untuk siswa SMA/MA kelas XII. Dibangun dengan HTML, CSS, dan JavaScript murni; tanpa backend, framework, package manager, atau build step.

## Struktur

```text
.
├── index.html
├── vercel.json
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── speech.js
│   └── quiz.js
├── data/
│   ├── mufradat.js
│   └── soal.js
└── assets/
    └── characters/
        ├── van.png
        ├── tata.png
        ├── cooky.png
        ├── chimmy.png
        ├── koya.png
        ├── rj.png
        ├── mang.png
        └── shooky.png
```

## Maskot

Delapan PNG transparan (`van.png`, `tata.png`, `cooky.png`, `chimmy.png`, `koya.png`, `rj.png`, `mang.png`, dan `shooky.png`) sudah disertakan di `assets/characters/`, dipotong dari gambar karakter yang diberikan. Jika salah satu gambar gagal dimuat, aplikasi menampilkan emoji fallback secara otomatis. Karakter bergerak di hero dan area progres, serta muncul dengan animasi khusus pada popup jawaban benar/salah, tema selesai, dan level terbuka. Ketuk karakter di hero untuk melihat sapaan khusus; KOYA memberi pengingat istirahat, RJ memberi pesan tenang, dan VAN menyambut siswa.

## Menjalankan secara lokal

Buka `index.html` di browser untuk mencoba fitur dasar. Untuk menguji mikrofon, jalankan melalui server lokal seperti Live Server di VS Code atau `python -m http.server 8000`, lalu buka `http://localhost:8000`.

## Deploy ke Vercel sebagai situs statis

1. Unggah seluruh isi folder ini ke root repositori GitHub.
2. Jika mengganti proyek Next.js lama, hapus file/folder Next.js lama seperti `package.json`, `package-lock.json`, `.npmrc`, `next.config.*`, `next-env.d.ts`, `tsconfig.json`, `app/`, `pages/`, `src/`, `.next/`, dan `node_modules/` bila ada.
3. Impor repositori di Vercel.
4. Pilih **Framework Preset: Other**.
5. Kosongkan **Build Command** dan **Install Command**; isi **Output Directory** dengan `.`.
6. Deploy. Setiap push ke branch yang terhubung akan memicu deployment statis baru.

## Catatan browser

- Web Speech API bergantung pada ketersediaan suara Arab `ar-SA` pada browser/perangkat. Jika tidak tersedia, aplikasi memberi peringatan dan mencoba suara bawaan browser.
- MediaRecorder dan akses mikrofon memerlukan secure context (HTTPS atau localhost). Vercel menyediakan HTTPS otomatis.
- SpeechRecognition bersifat opsional dan hanya tersedia pada browser tertentu. Jika tidak tersedia, siswa tetap dapat mendengarkan contoh dan membandingkan rekaman secara manual.
- Progres, level, dan skor disimpan di `localStorage` pada browser/perangkat yang digunakan.
