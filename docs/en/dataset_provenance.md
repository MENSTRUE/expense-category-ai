# Dataset Provenance & Dataset Card

## Verified Upstream Sources
1. **Primary Corpus (`us_bank_transactions_v2.csv`):**
   * **Upstream URL:** https://huggingface.co/datasets/DoDataThings/us-bank-transaction-categories-v2
   * **Raw Volume:** 50,000 rows (`description`, `category`), 17 expense categories.
   * **License:** Governed by the upstream Hugging Face dataset card (verify before commercial use).
2. **Audited Secondary Corpus (`uci_retail_item_descriptions.csv`):**
   * **Upstream URL:** https://archive.ics.uci.edu/dataset/352/online+retail
   * **Volume:** 40,000 rows (`StockCode`, `Description`, `Quantity`, `UnitPrice`, `Country`).
   * **License:** CC BY 4.0.
3. **Parquet Mirror (`0000.parquet`):** 4,501,043 rows audited in `reports/auxiliary_sources_audit.json`; excluded from training to preserve clean 17-class label consistency.

## Re-acquiring Datasets
Download directly from the Hugging Face and UCI links above and place them in `/kaggle/input/datasets/loliwibu/day-71-dataset/day71_expensecategory_ai` (or local `day71_expensecategory_ai/`) when re-running the notebook.
