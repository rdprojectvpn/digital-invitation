# Setup Supabase
1. Buat proyek di supabase.com.
2. SQL Editor: tempel isi `supabase/schema.sql`, lalu Run.
3. Project Settings > API: salin Project URL dan anon public key.
4. Salin `.env.example` menjadi `.env`, isi keduanya. Jangan pernah memakai service_role key di sini.
5. Authentication > URL Configuration: isi Site URL dengan alamat website.
6. `npm install` lalu `npm run dev`.
7. GitHub Pages: tambahkan kedua nilai itu di Settings > Secrets and variables > Actions.
