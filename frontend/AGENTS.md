# frontend/AGENTS.md

* Gunakan `VITE_API_BASE_URL` (default `http://127.0.0.1:8000`) pada `src/services/api.ts`; jangan hardcode URL produksi.
* Jangan menampilkan hasil prediksi tiruan (*mock*) jika backend offline; tampilkan banner error yang jujur.
* Jalankan `npm run build` untuk memastikan nol error TypeScript sebelum commit.
