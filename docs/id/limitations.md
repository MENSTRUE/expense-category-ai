# Limitasi & Batasan Klaim

1. **Domain Shift Bahasa & Geografi:** Model dilatih pada mutasi bank AS; performa pada mutasi bank Indonesia/QRIS belum teruji.
2. **Ketergantungan Versi Scikit-Learn:** `models/text_featurizer.joblib` mensyaratkan `scikit-learn==1.6.1`.
3. **Kalibrasi Probabilitas:** Skor probabilitas `SGDClassifier` belum melalui kalibrasi pasca-training untuk input *out-of-distribution*.
4. **Batas Batch CSV:** Dibatasi 500 baris dan 5 MB per unggahan demi menjaga responsivitas memori lokal.
