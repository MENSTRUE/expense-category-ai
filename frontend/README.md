# Frontend — ExpenseCategory AI Studio (React 18 + TypeScript + Tailwind CSS)

Antarmuka web interaktif yang terhubung langsung ke FastAPI Backend (`http://127.0.0.1:8000`).

## Fitur Utama
* **Navbar (`src/components/Navbar.tsx`):** Indikator status live `ONNX Ready · tfidf_sgd_log` dari `GET /health`.
* **MetricsBar (`src/components/MetricsBar.tsx`):** Menampilkan metrik nyata dari `GET /api/v1/metrics` (`0.9963` Macro-F1, `0 Overlap`, `0.0890 ms`).
* **ExpenseStudio (`src/components/ExpenseStudio.tsx`):**
  * **Tab Single Transaction:** 5 preset transaksi bank/UMKM, slider *Confidence Guard* (`30%–95%`), grafik bar Top-5 probabilitas, contoh transaksi serupa, tombol *Copy*, dan **Export JSON**.
  * **Tab Batch CSV Categorizer:** Tombol **Load Sample SME CSV (8 rows)**, upload file `.csv`, ringkasan KPI, tabel hasil interaktif, dan **Export Categorized CSV**.

## Setup, Build & Run (PowerShell)
```powershell
cd frontend
npm install
npm run build
npm run dev
```
**Status Build Terverifikasi:** `tsc && vite build` lulus bersih dalam `1.68s`.
