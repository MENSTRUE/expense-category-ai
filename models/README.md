# Models Registry — Day 71 ExpenseCategory AI

Direktori ini menyimpan artefak model terverifikasi hasil eksekusi Kaggle (`notebooks/day71_expensecategory_ai.ipynb`).

| File | Deskripsi | Peran di Produksi Lokal |
| :--- | :--- | :--- |
| `expense_category_ai.onnx` | Champion `tfidf_sgd_log` (`IR=10`, `Opset=17`, input `tfidf_features` `[batch, 8618]`) | **Aktif (ONNX Runtime CPU)** |
| `text_featurizer.joblib` | Bundle `TfidfVectorizer` (`8.618` fitur) + `TruncatedSVD` (`192`) + daftar 17 kelas | **Aktif (Preprocessing)** |
| `category_examples.json` | 3 contoh deskripsi transaksi per kategori dari korpus bersih | **Aktif (UI Studio)** |
| `model_metadata.json` | Metadata champion, metrik test, dan hasil validasi ONNX | **Aktif (Metadata)** |
| `tfidf_logreg.joblib` | Checkpoint pembanding Logistic Regression | Arsip eksperimen |
| `svd_mlp_pytorch.pt` | State dict pembanding PyTorch SVD+MLP | Arsip eksperimen |

## Verifikasi Integritas (SHA-256)
Seluruh checksum SHA-256 tercatat pada [`../reports/artifact_manifest.json`](../reports/artifact_manifest.json). Jalankan inferensi tanpa training ulang melalui `backend/` atau `scripts/categorize_expense.py`.
