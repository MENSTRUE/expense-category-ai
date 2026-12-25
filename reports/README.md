# Reports — Experiment Evidence & Audits

Seluruh file di direktori ini diekspor otomatis oleh `notebooks/day71_expensecategory_ai.ipynb`:
* `experiment_config.json`: Seed, hyperparameter, dan URL sumber dataset hulu.
* `auxiliary_sources_audit.json`: Audit ukuran, jumlah baris, dan kolom seluruh file input.
* `dataset_audit.json` & `split_summary.csv`: Distribusi 17 kelas pada `train/val/test`.
* `leakage_audit.json`: Bukti `cross_split_md5_overlap = 0` (`23.047` duplikat dihapus).
* `validation_comparison.csv` & `validation_selection.json`: Perbandingan 4 model dan penguncian champion `tfidf_sgd_log`.
* `test_metrics.json`, `test_per_class_metrics.csv`, `test_errors_top.csv`: Evaluasi final held-out test (`n = 4.043`) & analisis kesalahan.
* `onnx_validation.json`: Paritas ONNX (`max_abs_diff = 1.79e-7`, `median_ms_cpu = 0.0890 ms`).
* `artifact_manifest.json`: Daftar checksum SHA-256 untuk verifikasi integritas.
