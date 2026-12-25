# Model Card — ExpenseCategory AI (`tfidf_sgd_log` ONNX)

* **Intended Use:** Kategorisasi otomatis deskripsi transaksi bank/UMKM ke 17 kategori pengeluaran dengan *human-in-the-loop* melalui *Confidence Guard*.
* **Out-of-Scope Use:** Pelaporan pajak otomatis tanpa verifikasi akuntan, deteksi penipuan (*fraud*), atau keputusan kredit.
* **Arsitektur:** Linear classifier (`SGDClassifier` log-loss) di atas fitur TF-IDF unigram+bigram (`8.618` dimensi), diekspor ke `models/expense_category_ai.onnx` (`IR=10`, `Opset=17`).
* **Performa Held-Out Test (`n = 4.043`):** Macro-F1 `0.9963` (95% CI `0.9946–0.9977`), Balanced Accuracy `0.9967`.
* **Bias & Risiko:** Dilatih pada korpus bank AS berbahasa Inggris; nama merchant non-AS (mis. UMKM Indonesia/QRIS) berpotensi menghasilkan skor kepercayaan rendah atau salah kategori.
