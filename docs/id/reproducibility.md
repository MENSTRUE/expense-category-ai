# Reproducibility, Backup & Disaster Recovery

## Reproduksi Eksperimen
1. Gunakan `SEED = 42` pada `notebooks/day71_expensecategory_ai.ipynb`.
2. Pasang dataset hulu (`us_bank_transactions_v2.csv` & `uci_retail_item_descriptions.csv`).
3. Jalankan seluruh sel di Kaggle untuk menghasilkan ulang `day71_expensecategory_ai_artifacts.zip`.

## Verifikasi Integritas Artefak (SHA-256)
```powershell
python -c "import hashlib, json; from pathlib import Path; m=json.loads(Path('reports/artifact_manifest.json').read_text()); assert all(hashlib.sha256(Path(i['path']).read_bytes()).hexdigest()==i['sha256'] for i in m); print('ALL OK:', len(m))"
```

## Backup & Disaster Recovery
* **Backup Utama:** Repository GitHub `https://github.com/MENSTRUE/expense-category-ai.git` menyimpan kode, notebook, model ONNX, featurizer, dan seluruh laporan audit.
* **Pemulihan Cepat (Tanpa Training Ulang):** Cukup `git clone`, buat `.venv` di `backend/`, `pip install -r requirements.txt`, dan jalankan `uvicorn` + `npm run dev`.
* **Pemulihan Penuh (Jika Model Rusak):** Unduh ulang dataset dari tautan Hugging Face/UCI pada `dataset_provenance.md` dan jalankan ulang `notebooks/day71_expensecategory_ai.ipynb`.
