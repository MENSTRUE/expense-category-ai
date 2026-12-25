# Panduan Deployment & Readiness Checklist

* **Environment Variables (`.env.example`):** `HOST`, `PORT`, `CORS_ORIGINS`, `MODELS_DIR`, `REPORTS_DIR`, `CONFIDENCE_THRESHOLD`, `VITE_API_BASE_URL`.
* **Deployment Lokal:** Jalankan `uvicorn app.main:app --host 0.0.0.0 --port 8000` untuk backend dan `npm run build` (hasil di `frontend/dist/`) untuk frontend statis.
* **Readiness Checklist Produksi (Belum Diimplementasikan):** Tambahkan HTTPS/reverse proxy (Nginx/Caddy), autentikasi API key/JWT, *rate limiting*, dan logging terstruktur sebelum diekspos ke internet publik.
