# Evaluasi Held-Out Test & Error Analysis

* **Ukuran Test Set:** `4.043` transaksi unik (disjoint 100% dari train & val).
* **Metrik Agregat:** Macro-F1 **`0.9963`** (95% CI `0.9946–0.9977`), Balanced Accuracy **`0.9967`**.
* **Analisis Kesalahan (`reports/test_errors_top.csv`):** Kesalahan minor terkonsentrasi pada kategori yang secara semantik berdekatan, seperti `Shopping` (F1 `0.9779`) vs `Subscription` (`0.9846`) dan `Groceries` (`0.9928`) vs `Restaurants` (`0.9987`).
* **Verifikasi ONNX CPU:** `max_abs_diff = 1.79e-7` terhadap referensi scikit-learn pada 64 sampel test, dengan median latensi `0.0890 ms`.
