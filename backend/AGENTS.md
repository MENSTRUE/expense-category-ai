# backend/AGENTS.md

* Pertahankan versi `scikit-learn==1.6.1` agar kompatibel dengan `models/text_featurizer.joblib`.
* Semua inferensi wajib menggunakan `CPUExecutionProvider` dan melewati fungsi `clean_description()` yang identik dengan notebook training.
* Validasi input wajib mengembalikan HTTP `422` untuk teks kosong/`< 3` karakter dan HTTP `400`/`413` untuk file non-CSV atau ukuran > 5 MB.
* Jalankan `python -m pytest -v` sebelum commit.
