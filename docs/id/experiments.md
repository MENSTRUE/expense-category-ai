# Desain Eksperimen & Pemilihan Champion

Empat model dibandingkan secara adil pada split **Validation (`n = 4.043`)** dengan metrik penguncian **Macro-F1** (tie-breaker: `balanced_acc`):

| Model | Val Macro-F1 | Val Balanced Acc | Val Accuracy | Catatan |
| :--- | :---: | :---: | :---: | :--- |
| **`tfidf_sgd_log`** | **0.9932** | **0.9943** | **0.9916** | **Champion** (`loss="log_loss"`, `alpha=1e-5`, `class_weight="balanced"`) |
| `tfidf_logreg` | 0.9908 | 0.9922 | 0.9889 | `C=3.0`, `class_weight="balanced"` |
| `svd_mlp_pytorch` | 0.9030 | 0.9069 | 0.8875 | 18 epoch, AdamW `lr=1.5e-3`, BatchNorm + SiLU + Dropout |
| `baseline_majority` | 0.0104 | 0.0588 | 0.0970 | Baseline kelas mayoritas |

**Alasan Pemilihan:** Model linear pada ruang TF-IDF jarang (*sparse*) jauh lebih tajam menangkap kata kunci merchant dibanding kompresi SVD 192 dimensi, sekaligus jauh lebih ringan dan cepat saat diekspor ke ONNX CPU.
