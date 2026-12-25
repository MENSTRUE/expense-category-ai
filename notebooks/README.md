# Notebooks — Day 71 ExpenseCategory AI

* **`day71_expensecategory_ai.ipynb`**: Notebook eksperimen lengkap yang dijalankan di Kaggle (Python 3.13.16, PyTorch 2.11.0+cu130, `SEED=42`).
* **Input Path Kaggle:** `/kaggle/input/datasets/loliwibu/day-71-dataset/day71_expensecategory_ai`
* **Alur Eksekusi:**
  1. Audit seluruh file input (`us_bank_transactions_v2.csv`, `uci_retail_item_descriptions.csv`, `0000.parquet`).
  2. Pembersihan teks & deduplikasi MD5 penuh sebelum *stratified split* 70/15/15.
  3. Ekstraksi fitur TF-IDF & SVD khusus pada `train`.
  4. Training & perbandingan 4 model pada `val`, penguncian champion `tfidf_sgd_log`.
  5. Evaluasi final satu kali pada `test` (`Macro-F1 = 0.9963`), ekspor ONNX CPU, verifikasi paritas, dan pembuatan `day71_expensecategory_ai_artifacts.zip`.
