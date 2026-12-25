# Methodology & Feature Engineering

1. **Text Cleaning (`clean_description`):** Normalizes whitespace and replaces `>= 5`-digit numeric sequences with `[NUM]` to prevent memorizing transaction IDs.
2. **Zero-Leakage Deduplication:** Computes MD5 hashes on lowercased cleaned descriptions and removes `23,047` duplicates prior to splitting.
3. **Stratified Split (70/15/15):** `18,867` train, `4,043` validation, `4,043` test (`SEED=42`, `cross_split_md5_overlap = 0`).
4. **Train-Only Feature Extraction:** `TfidfVectorizer(max_features=25000, ngram_range=(1, 2), sublinear_tf=True, min_df=2)` (`8,618` active features) and `TruncatedSVD(n_components=192)` fit exclusively on `train`.
