# Troubleshooting

* **Joblib version mismatch:** Ensure `scikit-learn==1.6.1` is installed in `backend/.venv`.
* **Frontend shows `API Offline`:** Verify FastAPI is running on `http://127.0.0.1:8000/health` and CORS allows `http://localhost:5173`.
* **HTTP 422 on CSV upload:** Ensure the file has a `.csv` extension, a header row, and valid descriptions (`>= 3` characters).
