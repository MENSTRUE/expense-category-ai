# Reproducibility, Backup & Disaster Recovery

* **Reproducibility:** Global `SEED = 42` in `notebooks/day71_expensecategory_ai.ipynb` with SHA-256 verification via `reports/artifact_manifest.json`.
* **Fast Recovery (No Retraining):** Clone the GitHub repository, create a Python 3.11 venv in `backend/`, install `requirements.txt`, and launch `uvicorn` + `npm run dev`.
* **Full Rebuild:** Re-download upstream datasets from the links in `dataset_provenance.md` and re-execute the Kaggle notebook.
