# AGENTS.md — Engineering Rules for AI Coding Agents (Day 71: ExpenseCategory AI)

## 1. Project Context & Source-of-Truth Priority
Proyek ini adalah **Day 71/100 — ExpenseCategory AI** (17-Category Bank & SME Transaction Categorizer, ONNX CPU).
Urutan prioritas *source-of-truth* apabila terjadi konflik:
1. Artefak aktual hasil eksekusi (`models/model_metadata.json`, `reports/test_metrics.json`, `reports/leakage_audit.json`, `reports/onnx_validation.json`, `reports/artifact_manifest.json`).
2. Kode sumber aktual (`backend/app/`, `frontend/src/`, `scripts/`, `notebooks/day71_expensecategory_ai.ipynb`).
3. Dokumentasi (`README.md`, `docs/id/`, `docs/en/`).

## 2. Filesystem Invariants (Fixed Standard)
* **DILARANG** menghapus atau mengganti nama folder utama: `notebooks/`, `models/`, `reports/`, `assets/`, `backend/`, `frontend/`, `docs/`, `scripts/`.
* **DILARANG** membuat folder `datasets/` atau meng-commit file dataset mentah (`.csv`/`.parquet` besar) ke Git.
* **DILARANG** mengubah urutan atau nama 17 kelas pada `models/text_featurizer.joblib` tanpa melatih ulang dan memvalidasi ulang ONNX.

## 3. Scientific Integrity & Prohibited Actions
* Jangan pernah mengarang angka metrik, mengubah hasil evaluasi di `reports/`, atau mengklaim fitur berjalan sebelum `pytest` / `npm run build` dijalankan dan lulus.
* Selalu bedakan *Implemented vs Planned*, *Validation vs Held-Out Test*, dan *Research Prototype vs Production-Ready*.
* Jangan melakukan *retraining* jika `models/expense_category_ai.onnx` dan `models/text_featurizer.joblib` sudah terverifikasi SHA-256.

## 4. Coding, Testing & Security Standards
* **Backend (`backend/`):** Python 3.11, FastAPI, Pydantic v2, `scikit-learn==1.6.1`, `onnxruntime` CPU. Setiap perubahan endpoint wajib lulus `python -m pytest -v`.
* **Frontend (`frontend/`):** React 18, TypeScript strict, Vite, Tailwind CSS. Setiap perubahan UI wajib lulus `npm run build`.
* **Security:** Jangan menyimpan *secret* di repository; validasi ekstensi `.csv` dan batas ukuran (5 MB) pada endpoint upload; jangan menyimpan data transaksi pengguna ke disk.

## 5. Documentation Synchronization & Git Hygiene
* Setiap perubahan kode, model, atau metrik wajib menyinkronkan `README.md`, README komponen terkait, serta `docs/id/` dan `docs/en/` secara setara.
* Gunakan *Conventional Commits* (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
