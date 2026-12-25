# Backend — ExpenseCategory AI (FastAPI + ONNX Runtime CPU)

Backend modular berbasis **FastAPI** untuk menjalankan inferensi model ONNX CPU (`models/expense_category_ai.onnx`) dan menyajikan metrik eksperimen teraudit dari `reports/`.

## Struktur Modul
* `app/main.py`: Inisialisasi FastAPI, CORS, dan *lifespan* untuk memuat `ExpenseCategoryEngine`.
* `app/core/config.py`: Konfigurasi berbasis `pydantic-settings` (membaca `.env`).
* `app/inference/engine.py`: Pembersihan teks (`clean_description`), vektorisasi TF-IDF (`text_featurizer.joblib`), dan inferensi `onnxruntime.InferenceSession(..., providers=["CPUExecutionProvider"])`.
* `app/services/expense_service.py`: Logika bisnis single categorization, parsing & batch CSV (maks. 500 baris), serta pembacaan JSON laporan.
* `app/api/routes/health.py`: `GET /health` dan `GET /api/v1/metrics`.
* `app/api/routes/categorize.py`: `POST /api/v1/categorize` dan `POST /api/v1/categorize/batch-csv`.
* `app/schemas/expense.py`: Kontrak input/output Pydantic v2.

## API Endpoints
| Method | Path | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/health` | Status kesiapan ONNX, nama champion model, dan daftar 17 kelas. |
| `GET` | `/api/v1/metrics` | Mengembalikan JSON asli dari `reports/` (`test_metrics`, `leakage_audit`, `onnx_validation`, dll.). |
| `POST` | `/api/v1/categorize` | Klasifikasi 1 deskripsi transaksi (`description`, opsional `confidence_threshold`). |
| `POST` | `/api/v1/categorize/batch-csv` | Upload multipart file `.csv` (maks. 5 MB, 500 baris) + opsional `confidence_threshold`. |

## Setup, Run & Testing (PowerShell)
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m pytest -v
uvicorn app.main:app --reload --port 8000
```
**Status Pengujian Terverifikasi:** `5 passed in 7.08s` (Python 3.11.9, Windows).
