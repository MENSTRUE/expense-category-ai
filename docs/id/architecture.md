# Arsitektur Sistem & Kontrak API

* **Backend (`backend/app/`):** FastAPI modular (`routes` → `services` → `inference` → `ONNX Runtime CPU`).
* **Frontend (`frontend/src/`):** React 18 + TypeScript + Tailwind CSS + Vite, berkomunikasi lewat `src/services/api.ts`.
* **Kontrak Utama:**
  * `POST /api/v1/categorize`: Input `{ "description": string, "confidence_threshold": float? }` → Output kategori, probabilitas, `decision` (`auto_categorize` | `review_needed`), Top-5 kategori, contoh serupa, dan `latency_ms`.
  * `POST /api/v1/categorize/batch-csv`: Input multipart `.csv` (maks. 5 MB, 500 baris) → Output ringkasan KPI, distribusi kategori, dan daftar baris terprediksi.
