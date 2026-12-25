# Day 71 — ExpenseCategory AI: Bank & SME Transaction Categorizer (ONNX CPU)

> **100 Days of Projects (Day 71/100)** · **Repository:** `https://github.com/MENSTRUE/expense-category-ai`  
> **Dokumentasi Lengkap:** [Bahasa Indonesia (`docs/id/`)](docs/id/README.md) · [English (`docs/en/`)](docs/en/README.md)

[![ONNX Runtime](https://img.shields.io/badge/ONNX%20Runtime-CPU%20IR10%20Opset17-0ea5e9)](#28-model-artifacts-dan-inference-contracts)
[![Pytest](https://img.shields.io/badge/Backend%20Pytest-5%2F5%20Passed-10b981)](#35-end-to-end-testing)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b)](LICENSE)

---

## 1. Identitas Proyek & Executive Summary

**ExpenseCategory AI** adalah sistem klasifikasi deskripsi transaksi bank dan UMKM ke dalam **17 kategori pengeluaran** secara otomatis dengan inferensi **ONNX Runtime CPU** (< 0,1 ms median pada fitur TF-IDF), dilengkapi **Confidence Guard**, **Batch CSV Categorizer**, **FastAPI Backend**, **React/TypeScript Studio**, dan **CLI lokal**.

* **Masalah Nyata:** Pencatatan pengeluaran manual pada individu maupun UMKM membuat rekap laporan keuangan lambat, tidak konsisten, dan rawan salah kategori.
* **Champion Model:** `tfidf_sgd_log` (`SGDClassifier(loss="log_loss", class_weight="balanced")`) — dipilih murni pada split **Validation** (`Macro-F1 = 0.9932`, `Balanced Accuracy = 0.9943`).
* **Held-Out Test (`n = 4.043`):** **Macro-F1 = `0.9963`** (95% Bootstrap CI `0.9946 – 0.9977`), **Balanced Accuracy = `0.9967`**.
* **Zero-Leakage Audit:** Deduplikasi MD5 penuh sebelum *stratified split* 70/15/15 (`50.000` baris mentah → `23.047` duplikat dihapus → `26.953` transaksi unik, **`cross_split_md5_overlap = 0`**).
* **ONNX CPU Parity:** `models/expense_category_ai.onnx` (`IR=10`, `Opset=17`), `max_abs_diff = 1.79e-7` (`passed: true`), median latensi **`0.0890 ms`**.

![ExpenseCategory AI Studio Live Screenshot](assets/screenshots/Screenshot%202026-12-25%20195932.png)
*Tangkapan layar aktual aplikasi live (`http://localhost:5173`) terhubung ke FastAPI ONNX CPU (`http://127.0.0.1:8000`): transaksi `WHOLE FOODS MARKET #10248 AUSTIN TX` diprediksi sebagai `Groceries` (`88.44%`, `AUTO CATEGORIZE`) dalam `1.718 ms`.*

---

## 2. Problem Statement, Target Users & Objectives

### Real-World Problem Statement
Tim keuangan UMKM dan individu sering menerima mutasi bank berbentuk teks mentah tidak terstruktur (mis. `WHOLE FOODS MARKET #10248 AUSTIN TX`, `NETFLIX.COM MONTHLY SUBSCRIPTION 884210`). Mengelompokkan ratusan baris mutasi secara manual setiap bulan memakan waktu dan rentan kesalahan klasifikasi.

### Target Users & Use Cases
1. **Pemilik UMKM / Finance Ops:** Mengunggah file CSV mutasi bank bulanan untuk kategorisasi massal dan mengekspor hasilnya kembali ke CSV.
2. **Developer / Data Engineer:** Mengintegrasikan endpoint REST `/api/v1/categorize` atau CLI `scripts/categorize_expense.py` ke pipeline pembukuan lokal tanpa GPU.
3. **Researcher / Reviewer:** Mengaudit reproduksibilitas eksperimen, pencegahan kebocoran data (*zero-leakage*), dan paritas ekspor ONNX.

### Objectives, Scope & Non-Goals
* **In-Scope:** Klasifikasi teks deskripsi transaksi ke 17 kategori standar, skor probabilitas Top-5, *Confidence Guard* (`auto_categorize` vs `review_needed`), batch CSV hingga 500 baris (maks. 5 MB), serta ekspor JSON/CSV.
* **Non-Goals:** Bukan pengganti sistem akuntansi penuh (ERP/jurnal umum), tidak terhubung langsung ke API perbankan (*Open Banking*), dan tidak melakukan deteksi *fraud* atau audit pajak.

---

## 3. Before–Now–Next & Status Implementasi

| Fase | Status | Ringkasan |
| :--- | :--- | :--- |
| **Before** | Selesai | Pencatatan pengeluaran manual; eksperimen awal di Kaggle dengan 4 model pembanding (`baseline_majority`, `tfidf_logreg`, `tfidf_sgd_log`, `svd_mlp_pytorch`). |
| **Now** | **Terverifikasi** | Pipeline Kaggle zero-leakage selesai (`Macro-F1 0.9963`), ONNX CPU tervalidasi (`0.0890 ms`), Backend FastAPI (`5/5 pytest passed`), Frontend React/TS (`npm run build` sukses + live screenshot), CLI lokal, dan dokumentasi bilingual lengkap. |
| **Next** | Direncanakan | Kalibrasi probabilitas (Platt/Isotonic) untuk deskripsi *out-of-domain* (mis. merchant Indonesia/QRIS), dukungan Docker Compose produksi, dan pemantauan *data drift*. |

### Matriks Kematangan Fitur
* ✅ **Berjalan & Teruji:** Inferensi ONNX CPU (`single` & `batch CSV`), `GET /health`, `GET /api/v1/metrics`, `POST /api/v1/categorize`, `POST /api/v1/categorize/batch-csv`, UI React/TS, `pytest` (5/5), `vite build`, CLI lokal.
* ⏳ **Belum Diuji di Lingkungan Produksi:** *Load testing* konkurensi tinggi, deployment cloud/container publik, serta akurasi pada korpus mutasi bank berbahasa Indonesia.
* 📋 **Direncanakan:** Fine-tuning/adaptasi domain merchant lokal, autentikasi API key, dan CI/CD GitHub Actions.

---

## 4. Arsitektur Sistem & Alur Inferensi

```mermaid
flowchart LR
  A[User / CSV Mutasi Bank] --> B[React + TypeScript Studio :5173]
  B -->|REST JSON / Multipart CSV| C[FastAPI Backend :8000]
  C --> D[clean_description + TF-IDF Vectorizer]
  D --> E[ONNX Runtime CPU: expense_category_ai.onnx]
  E --> F[Confidence Guard >= Threshold]
  F --> G[Category + Top-5 Probs + JSON/CSV Export]
```

Lihat juga diagram pipeline sumber di [`assets/diagrams/inference_pipeline.mmd`](assets/diagrams/inference_pipeline.mmd) dan detail arsitektur di [`docs/id/architecture.md`](docs/id/architecture.md).

---

## 5. Dataset Sources, Provenance & Audit

Dataset mentah **tidak disimpan** di dalam repository Git ini sesuai standar kebersihan repo. Seluruh sumber hulu asli terdokumentasi dan dapat diunduh ulang:

| File di Kaggle Input | Peran | Sumber Hulu Asli | Lisensi | Baris Mentah |
| :--- | :--- | :--- | :--- | ---: |
| `us_bank_transactions_v2.csv` | **Korpus Utama** (Training/Val/Test) | [Hugging Face: DoDataThings/us-bank-transaction-categories-v2](https://huggingface.co/datasets/DoDataThings/us-bank-transaction-categories-v2) | Sesuai kartu dataset HF (cek halaman hulu) | 50.000 |
| `uci_retail_item_descriptions.csv` | Korpus Sekunder Teraudit | [UCI Machine Learning Repository: Online Retail (ID 352)](https://archive.ics.uci.edu/dataset/352/online+retail) | **CC BY 4.0** | 40.000 |
| `0000.parquet` | Mirror Parquet Teraudit | Mirror korpus di direktori Kaggle `/kaggle/input/datasets/loliwibu/day-71-dataset/day71_expensecategory_ai` | Mengikuti sumber hulu | 4.501.043 |

### Pembersihan, Split & Zero-Leakage Audit
* **Pembersihan (`clean_description`):** Normalisasi spasi berlebih, penggantian angka panjang (`>= 5 digit`) menjadi token `[NUM]`, dan penghapusan teks `< 3` karakter.
* **Deduplikasi MD5:** Dari `50.000` baris mentah pada `us_bank_transactions_v2.csv`, ditemukan **`23.047` duplikat** berbasis hash MD5 teks terbersihkan yang dihapus **sebelum** pemisahan data.
* **Stratified Split (70/15/15, `SEED=42`):**
  * `train`: **18.867** transaksi unik
  * `val`: **4.043** transaksi unik
  * `test`: **4.043** transaksi unik
  * **`cross_split_md5_overlap`: `0`** (`verified_disjoint: true` pada [`reports/leakage_audit.json`](reports/leakage_audit.json)).
* **17 Kategori Kelas:** `Education`, `Entertainment`, `Fees`, `Groceries`, `Healthcare`, `Income`, `Insurance`, `Mortgage`, `Personal Care`, `Rent`, `Restaurants`, `Shopping`, `Subscription`, `Transfer`, `Transportation`, `Travel`, `Utilities`.

![Dataset Overview](assets/plots/01_dataset_overview.png)
*Distribusi 17 kategori pengeluaran dan panjang deskripsi transaksi unik (`n = 26.953`) dari `reports/dataset_audit.json`.*

---

## 6. Metodologi, Eksperimen & Evaluasi

### Perbandingan Model pada Validation Split (`n = 4.043`)
`TfidfVectorizer(max_features=25000, ngram_range=(1,2), sublinear_tf=True, min_df=2)` dan `TruncatedSVD(n_components=192)` di-`fit` **hanya pada split `train`** (`8.618` fitur TF-IDF aktif).

| Model | Trainable | Val Macro-F1 | Val Balanced Acc | Val Accuracy | Status |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **`tfidf_sgd_log`** | Ya | **0.9932** | **0.9943** | **0.9916** | **Champion (Locked on Val)** |
| `tfidf_logreg` | Ya | 0.9908 | 0.9922 | 0.9889 | Pembanding |
| `svd_mlp_pytorch` | Ya | 0.9030 | 0.9069 | 0.8875 | Pembanding Neural (PyTorch) |
| `baseline_majority` | Tidak | 0.0104 | 0.0588 | 0.0970 | Baseline |

![Learning Curves and Validation Comparison](assets/plots/02_learning_curves.png)
*Kurva training loss `svd_mlp_pytorch` (kiri) dan perbandingan Validation Macro-F1 lintas 4 model (kanan).*

### Hasil Final Held-Out Test (`n = 4.043`, dievaluasi satu kali)
* **Macro-F1:** **`0.9963`** (95% Bootstrap CI: `0.9946 – 0.9977`)
* **Balanced Accuracy:** **`0.9967`**
* **Performa Per-Kelas:** 10 dari 17 kategori mencapai F1 `1.0000`; kelas dengan F1 terendah adalah `Shopping` (`0.9779`), `Subscription` (`0.9846`), `Healthcare` (`0.9920`), dan `Groceries` (`0.9928`). Detail lengkap tersedia di [`reports/test_per_class_metrics.csv`](reports/test_per_class_metrics.csv) dan [`reports/test_errors_top.csv`](reports/test_errors_top.csv).

![Held-Out Test Confusion Matrix and Per-Class F1](assets/plots/03_test_evaluation.png)
*Confusion matrix 17 kelas (kiri) dan F1-Score per kategori pada held-out test set (kanan).*

---

## 7. Model Artifacts, ONNX CPU & Checksum

Seluruh artefak model dan laporan eksperimen sudah tersimpan di repository (`models/` & `reports/`) dengan verifikasi SHA-256 pada [`reports/artifact_manifest.json`](reports/artifact_manifest.json).

* **Model ONNX:** `models/expense_category_ai.onnx` (`IR=10`, `Opset=17`, input `tfidf_features` bertipe `float32[batch, 8618]`).
* **Featurizer:** `models/text_featurizer.joblib` (memerlukan `scikit-learn==1.6.1`).
* **Validasi Paritas ONNX (`reports/onnx_validation.json`):** `max_abs_diff = 1.7881e-7` (`passed: true`), median latensi CPU **`0.0890 ms`**.

---

## 8. Struktur Repository Aktual

```text
expense-category-ai/
├── README.md
├── AGENTS.md
├── LICENSE
├── .gitignore
├── .env.example
├── notebooks/
│   ├── README.md
│   └── day71_expensecategory_ai.ipynb
├── models/
│   ├── README.md
│   ├── expense_category_ai.onnx
│   ├── text_featurizer.joblib
│   ├── tfidf_logreg.joblib
│   ├── svd_mlp_pytorch.pt
│   ├── category_examples.json
│   └── model_metadata.json
├── reports/
│   ├── README.md
│   ├── artifact_manifest.json
│   ├── auxiliary_sources_audit.json
│   ├── dataset_audit.json
│   ├── experiment_config.json
│   ├── history_svd_mlp_pytorch.csv
│   ├── leakage_audit.json
│   ├── onnx_validation.json
│   ├── split_summary.csv
│   ├── test_errors_top.csv
│   ├── test_metrics.json
│   ├── test_per_class_metrics.csv
│   ├── validation_comparison.csv
│   └── validation_selection.json
├── assets/
│   ├── README.md
│   ├── plots/ (01_dataset_overview.png, 02_learning_curves.png, 03_test_evaluation.png)
│   ├── diagrams/ (inference_pipeline.mmd)
│   ├── screenshots/ (Screenshot 2026-12-25 195932.png)
│   └── examples/ (.gitkeep)
├── backend/
│   ├── README.md
│   ├── AGENTS.md
│   ├── requirements.txt
│   ├── pytest.ini
│   ├── app/ (main.py, api/routes/, core/, inference/, schemas/, services/)
│   └── tests/test_api.py
├── frontend/
│   ├── README.md
│   ├── AGENTS.md
│   ├── package.json
│   └── src/ (components/, pages/, hooks/, services/, types/, styles/)
├── scripts/
│   ├── README.md
│   └── categorize_expense.py
└── docs/
    ├── README.md
    ├── id/ (11 dokumen lengkap Bahasa Indonesia)
    └── en/ (11 dokumen lengkap English)
```

---

## 9. Instalasi, Cara Menjalankan & Pengujian (Windows PowerShell)

### Prasyarat
* Python **3.11** (teruji di Python 3.11.9) + `pip`
* Node.js **18+** & `npm`
* Tidak memerlukan GPU (inferensi berjalan 100% di CPU).

### Setup & Jalankan Tanpa Training Ulang
```powershell
git clone https://github.com/MENSTRUE/expense-category-ai.git
cd expense-category-ai

# 1. Backend Setup & Pytest (5/5 tests)
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m pytest -v

# 2. Jalankan Backend API (Terminal 1)
uvicorn app.main:app --reload --port 8000
```

```powershell
# 3. Frontend Setup & Dev Server (Terminal 2)
cd frontend
npm install
npm run build
npm run dev
```

### Inferensi Cepat via CLI (Tanpa Menjalankan Server)
```powershell
cd backend
.\.venv\Scripts\Activate.ps1
cd ..
python scripts/categorize_expense.py "WHOLE FOODS MARKET #10248 AUSTIN TX"
python scripts/categorize_expense.py --csv sample.csv --out categorized.csv
```

---

## 10. Claim Boundaries, Known Limitations & Security

* **Domain Shift:** Model dilatih pada deskripsi transaksi bank AS berbahasa Inggris. Akurasi pada deskripsi mutasi bank Indonesia (mis. QRIS/transfer lokal) **belum dievaluasi** dan berpotensi menurun.
* **Skor Tinggi (`0.9963`):** Mencerminkan pola penamaan merchant yang konsisten pada korpus `us_bank_transactions_v2.csv` setelah deduplikasi MD5; bukan jaminan akurasi serupa pada mutasi bank sembarang.
* **Prototipe Penelitian:** Aplikasi ini adalah prototipe portofolio siap demo lokal, **bukan** sistem produksi *enterprise* (belum ada autentikasi, *rate limiting*, atau enkripsi *at-rest*).
* **Privasi:** Inferensi berjalan 100% lokal di CPU tanpa mengirim data transaksi ke pihak ketiga. File CSV yang diunggah dibaca di memori dan tidak disimpan ke disk.

---

## 11. Navigasi Dokumentasi Lengkap & Lisensi

* **Panduan Agent:** [`AGENTS.md`](AGENTS.md) · [`backend/AGENTS.md`](backend/AGENTS.md) · [`frontend/AGENTS.md`](frontend/AGENTS.md)
* **Dokumentasi Komponen:** [`backend/README.md`](backend/README.md) · [`frontend/README.md`](frontend/README.md) · [`models/README.md`](models/README.md) · [`notebooks/README.md`](notebooks/README.md) · [`reports/README.md`](reports/README.md) · [`assets/README.md`](assets/README.md) · [`scripts/README.md`](scripts/README.md)
* **Dokumentasi Teknis Mendalam:** [`docs/id/README.md`](docs/id/README.md) (Bahasa Indonesia) · [`docs/en/README.md`](docs/en/README.md) (English)
* **Lisensi:** Kode proyek dirilis di bawah **[MIT License](LICENSE)**. Dataset hulu tunduk pada lisensi masing-masing penyedia (UCI Online Retail: CC BY 4.0).
