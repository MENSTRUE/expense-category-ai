# Troubleshooting

* **`InconsistentVersionWarning` / Error saat load `text_featurizer.joblib`:** Pastikan menggunakan `scikit-learn==1.6.1` sesuai `backend/requirements.txt`.
* **Status `API Offline` di Frontend:** Pastikan backend berjalan di port `8000` (`http://127.0.0.1:8000/health`) dan `CORS_ORIGINS` mencakup `http://localhost:5173`.
* **Error `422 Unprocessable Entity` pada CSV:** Pastikan file berformat `.csv`, memiliki header, dan minimal 1 deskripsi dengan panjang `>= 3` karakter.
