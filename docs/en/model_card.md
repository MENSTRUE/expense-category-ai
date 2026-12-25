# Model Card — ExpenseCategory AI (`tfidf_sgd_log` ONNX)

* **Intended Use:** Automated categorization of bank/SME transaction descriptions into 17 expense categories with human-in-the-loop review via Confidence Guard.
* **Out-of-Scope Use:** Automated tax filing without accountant review, fraud detection, or credit underwriting.
* **Architecture:** Linear `SGDClassifier` (log-loss) over 8,618-dim TF-IDF unigram/bigram features, exported to `models/expense_category_ai.onnx` (`IR=10`, `Opset=17`).
* **Held-Out Test (`n = 4,043`):** Macro-F1 `0.9963` (95% CI `0.9946–0.9977`), Balanced Accuracy `0.9967`.
* **Bias & Risks:** Trained on US English bank statements; non-US merchants (e.g., Indonesian SMEs/QRIS) are out-of-domain and unverified.
