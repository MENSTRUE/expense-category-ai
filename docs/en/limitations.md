# Limitations & Claim Boundaries

1. **Domain Shift:** Trained on US English bank descriptions; Indonesian/non-US merchant accuracy is unverified.
2. **Scikit-Learn Pinning:** `models/text_featurizer.joblib` requires `scikit-learn==1.6.1`.
3. **Probability Calibration:** Confidence scores are not post-hoc calibrated for out-of-distribution inputs.
4. **CSV Limits:** Batch upload is capped at 500 rows and 5 MB per request.
