# Dataset Provenance & Dataset Card

## Sumber Hulu Asli
1. **Korpus Utama (`us_bank_transactions_v2.csv`):**
   * **URL Hulu:** https://huggingface.co/datasets/DoDataThings/us-bank-transaction-categories-v2
   * **Ukuran Mentah:** 50.000 baris (`description`, `category`), 17 kategori.
   * **Lisensi:** Mengikuti ketentuan lisensi pada halaman dataset Hugging Face (belum diverifikasi lisensi SPDX eksplisitnya di metadata lokal; periksa halaman hulu sebelum penggunaan komersial).
2. **Korpus Sekunder Teraudit (`uci_retail_item_descriptions.csv`):**
   * **URL Hulu:** https://archive.ics.uci.edu/dataset/352/online+retail
   * **Ukuran:** 40.000 baris (`StockCode`, `Description`, `Quantity`, `UnitPrice`, `Country`).
   * **Lisensi:** CC BY 4.0.
3. **Mirror Parquet (`0000.parquet`):** 4.501.043 baris pada direktori input Kaggle; diaudit pada `reports/auxiliary_sources_audit.json`, tidak dicampur ke training agar menjaga konsistensi label 17 kelas.

## Cara Memperoleh Kembali Dataset
Unduh langsung dari tautan Hugging Face dan UCI di atas, lalu letakkan di direktori input Kaggle (`/kaggle/input/datasets/loliwibu/day-71-dataset/day71_expensecategory_ai`) atau folder lokal `day71_expensecategory_ai/` saat menjalankan ulang notebook.
