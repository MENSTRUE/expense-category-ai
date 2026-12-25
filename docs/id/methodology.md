# Metodologi & Feature Engineering

1. **Text Cleaning (`clean_description`):** Menghapus spasi berlebih dan mengganti deretan angka `>= 5 digit` (seperti nomor referensi/kartu) dengan token `[NUM]` agar model tidak menghafal ID transaksi.
2. **Zero-Leakage Deduplication:** Menghitung MD5 dari teks terbersihkan (*lowercase*) dan membuang `23.047` baris duplikat sebelum split.
3. **Stratified Split (70/15/15):** `18.867` train, `4.043` val, `4.043` test (`SEED=42`, `cross_split_md5_overlap = 0`).
4. **Feature Extraction (Train-Only):**
   * `TfidfVectorizer(max_features=25000, ngram_range=(1, 2), sublinear_tf=True, min_df=2)` → menghasilkan `8.618` fitur aktif.
   * `TruncatedSVD(n_components=192, random_state=42)` khusus untuk pembanding `svd_mlp_pytorch`.
