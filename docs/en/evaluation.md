# Held-Out Test Evaluation & Error Analysis

* **Test Set Size:** `4,043` unique transactions (strictly disjoint from train & val).
* **Aggregate Metrics:** Macro-F1 **`0.9963`** (95% CI `0.9946–0.9977`), Balanced Accuracy **`0.9967`**.
* **Error Analysis (`reports/test_errors_top.csv`):** Minor confusions occur between semantically adjacent categories such as `Shopping` (`0.9779`) vs `Subscription` (`0.9846`).
* **ONNX CPU Parity:** `max_abs_diff = 1.79e-7` across 64 test samples, median CPU latency **`0.0890 ms`**.
