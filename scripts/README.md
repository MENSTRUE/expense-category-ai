# Scripts — Local CLI Utilities

* **`categorize_expense.py`**: Utilitas CLI untuk menguji inferensi ONNX CPU langsung dari terminal tanpa menjalankan server FastAPI.

### Contoh Penggunaan (PowerShell)
```powershell
cd backend
.\.venv\Scripts\Activate.ps1
cd ..
python scripts/categorize_expense.py "STARBUCKS COFFEE #4491 SEATTLE WA"
python scripts/categorize_expense.py "NETFLIX.COM MONTHLY SUBSCRIPTION" --json
python scripts/categorize_expense.py --csv expenses.csv --out expenses_labeled.csv --threshold 0.65
```
