# InviteStudio — Digital Invitation Generator

Starter project tahap 1: katalog 20 template undangan digital dan preview interaktif.

## Jalankan di komputer

1. Install Node.js versi LTS.
2. Ekstrak folder proyek.
3. Buka terminal pada folder `digital-invitation`.
4. Jalankan:

```bash
npm install
npm run dev
```

5. Buka alamat lokal yang ditampilkan Vite.

## Build produksi

```bash
npm run build
npm run preview
```

## Fitur yang sudah tersedia

- Katalog 20 template dengan pencarian dan filter kategori.
- Halaman preview untuk setiap template (`/preview/1` sampai `/preview/20`).
- 20 komponen template terpisah.
- Tema warna dan komposisi visual berbeda per tema.
- Cover undangan yang dapat dibuka.
- Nama penerima dapat diisi dari query URL, contoh `?to=Bapak%20Budi`.
- Kontrol musik demo (indikator UI; file audio belum dihubungkan).
- Form RSVP demo dengan validasi browser dan feedback lokal.
- Tombol Google Maps dan bagikan undangan.
- Layout responsif untuk ponsel dan desktop.

## Catatan tahap pertama

RSVP belum disimpan ke server. Musik belum memutar audio karena file musik belum disediakan. Foto pada galeri masih placeholder visual. Integrasi Supabase, editor data, upload foto, dan publikasi URL unik masuk tahap berikutnya.

## Struktur template

Setiap `TemplateXX.jsx` adalah entry komponen tersendiri. `InvitationRenderer.jsx` memilih komponen sesuai ID, sementara `InvitationDesign.jsx` menyediakan struktur dan interaksi bersama. Token desain dan komposisi tema diatur di `templates.css`.


## Tahap 2 — Premium UI Upgrade

- 20 art direction berbeda berdasarkan ID template, bukan hanya penggantian warna.
- Hero artwork khusus per tema dengan ornamen CSS dan komposisi berbeda.
- Section tambahan: countdown, agenda, timeline, dan penyelenggara sesuai kategori.
- Countdown berjalan otomatis menuju 24 Januari 2027.
- RSVP demo dan tombol berbagi tetap tersedia.
- HashRouter digunakan agar navigasi preview lebih kompatibel dengan GitHub Pages.
- Workflow GitHub Actions tersedia di `.github/workflows/deploy.yml`.

### Deploy ke GitHub Pages

1. Buat repository GitHub dan unggah seluruh isi folder proyek.
2. Pastikan branch utama bernama `main`.
3. Buka Settings → Pages.
4. Pada Build and deployment, pilih GitHub Actions.
5. Push perubahan ke `main`; workflow akan membangun dan menerbitkan folder `dist`.

Catatan: build lokal perlu diverifikasi setelah dependency berhasil diunduh. Instalasi dependency pada sesi pembuatan ini mengalami timeout jaringan.

## Stage 3 — Visual Invitation Editor

- Open a template preview and select **Edit undangan**.
- Edit event title, guest name, subtitle, date, time, venue, address, and Google Maps URL.
- Change background, text, and accent colors with live preview.
- Select a local image (maximum 2 MB) for a temporary preview.
- Save text and color settings as a browser-local draft using `localStorage`.

**Current limitation:** drafts are saved only in the current browser/device. Uploaded photos are preview-only and are not persisted. Public invitation links, cross-device sync, RSVP storage, gallery hosting, and music upload/playback require a backend/storage service and are not included in this stage. GitHub Pages hosts the static application only.

## Stage 4 — Template preview, account flow, dashboard
- Semua 20 kartu katalog menggunakan mockup undangan di dalam frame ponsel.
- Preview tiap template dapat dibuka tanpa login dan ditampilkan dalam mockup ponsel.
- Tombol Get Started, Login, dan Gunakan Template mengarahkan pengguna ke alur akun.
- Editor dan dashboard dilindungi gerbang login demo.
- Draft tersimpan lokal pada browser dan ditampilkan di dashboard perangkat yang sama.
- Editor menambah field countdown, penyelenggara, agenda, dan URL musik.

### Batasan penting Stage 4
Autentikasi masih berupa prototipe lokal (tidak memverifikasi akun di server). Jangan gunakan kata sandi asli/akun sensitif. Draft, foto, dan RSVP belum tersinkron ke cloud dan belum menjadi undangan publik. Tahap berikutnya perlu backend (misalnya Supabase) untuk autentikasi, database, penyimpanan foto/audio, RSVP, serta URL undangan yang dapat dibagikan.
