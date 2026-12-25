# Experiment Design & Champion Selection

Four models were benchmarked on the **Validation split (`n = 4,043`)** locked on **Macro-F1** (tie-breaker: `balanced_acc`):

| Model | Val Macro-F1 | Val Balanced Acc | Val Accuracy | Notes |
| :--- | :---: | :---: | :---: | :--- |
| **`tfidf_sgd_log`** | **0.9932** | **0.9943** | **0.9916** | **Champion** (`loss="log_loss"`, `alpha=1e-5`, `class_weight="balanced"`) |
| `tfidf_logreg` | 0.9908 | 0.9922 | 0.9889 | `C=3.0`, `class_weight="balanced"` |
| `svd_mlp_pytorch` | 0.9030 | 0.9069 | 0.8875 | 18 epochs, AdamW `lr=1.5e-3`, BatchNorm + SiLU + Dropout |
| `baseline_majority` | 0.0104 | 0.0588 | 0.0970 | Majority-class baseline |
