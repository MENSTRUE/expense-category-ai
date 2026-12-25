import json
import re
import time
from pathlib import Path
from typing import Any

import joblib
import numpy as np
import onnxruntime as ort


def clean_description(text: str) -> str:
    s = str(text).strip()
    s = re.sub(r"\b\d{5,}\b", " [NUM] ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


class ExpenseCategoryEngine:
    def __init__(self, models_dir: Path, default_threshold: float = 0.60) -> None:
        self.models_dir = models_dir
        self.default_threshold = default_threshold
        self.ready = False
        self.champion_model = "unknown"
        self.input_name = "tfidf_features"
        self.classes: list[str] = []
        self.tfidf = None
        self.svd = None
        self.session: ort.InferenceSession | None = None
        self.examples: dict[str, dict[str, Any]] = {}

    def load(self) -> None:
        featurizer_path = self.models_dir / "text_featurizer.joblib"
        onnx_path = self.models_dir / "expense_category_ai.onnx"
        examples_path = self.models_dir / "category_examples.json"
        meta_path = self.models_dir / "model_metadata.json"

        bundle = joblib.load(featurizer_path)
        self.tfidf = bundle["tfidf"]
        self.svd = bundle["svd"]
        self.classes = list(bundle["classes"])

        if meta_path.exists():
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            self.champion_model = str(meta.get("champion_model", "tfidf_sgd_log"))
            self.input_name = str(meta.get("onnx_validation", {}).get("input_name", "tfidf_features"))

        if examples_path.exists():
            self.examples = json.loads(examples_path.read_text(encoding="utf-8"))

        self.session = ort.InferenceSession(str(onnx_path), providers=["CPUExecutionProvider"])
        self.input_name = self.session.get_inputs()[0].name
        self.ready = True

    def _run_probs(self, cleaned_texts: list[str]) -> np.ndarray:
        assert self.ready and self.session is not None and self.tfidf is not None
        x_tf = self.tfidf.transform(cleaned_texts)
        if self.input_name == "svd_features" and self.svd is not None:
            x_in = self.svd.transform(x_tf).astype(np.float32)
        else:
            x_in = x_tf.toarray().astype(np.float32)

        outs = self.session.run(None, {self.input_name: x_in})
        if len(outs) >= 2:
            probs = np.asarray(outs[1], dtype=np.float32)
        else:
            logits = np.asarray(outs[0], dtype=np.float32)
            e = np.exp(logits - logits.max(axis=1, keepdims=True))
            probs = e / e.sum(axis=1, keepdims=True)
        return probs

    def predict_one(self, description: str, threshold: float | None = None) -> dict[str, Any]:
        t0 = time.perf_counter()
        thr = self.default_threshold if threshold is None else float(threshold)
        cleaned = clean_description(description)
        probs = self._run_probs([cleaned])[0]

        order = np.argsort(probs)[::-1]
        top_idx = int(order[0])
        top_cat = self.classes[top_idx]
        top_prob = float(probs[top_idx])
        decision = "auto_categorize" if top_prob >= thr else "review_needed"

        top_categories = [
            {"category": self.classes[int(i)], "probability": round(float(probs[int(i)]), 6)}
            for i in order[:5]
        ]
        sample_examples = list(self.examples.get(top_cat, {}).get("samples", []))[:3]
        latency_ms = round((time.perf_counter() - t0) * 1000.0, 3)

        return {
            "description": description,
            "cleaned_description": cleaned,
            "predicted_category": top_cat,
            "confidence": round(top_prob, 6),
            "decision": decision,
            "threshold": round(thr, 4),
            "top_categories": top_categories,
            "sample_examples": sample_examples,
            "latency_ms": latency_ms,
        }

    def predict_batch(self, descriptions: list[str], threshold: float | None = None) -> tuple[list[dict[str, Any]], float]:
        t0 = time.perf_counter()
        thr = self.default_threshold if threshold is None else float(threshold)
        cleaned = [clean_description(d) for d in descriptions]
        probs_mat = self._run_probs(cleaned)

        items = []
        for idx, (raw, probs) in enumerate(zip(descriptions, probs_mat)):
            top_idx = int(np.argmax(probs))
            top_prob = float(probs[top_idx])
            items.append({
                "row_index": idx + 1,
                "description": raw,
                "predicted_category": self.classes[top_idx],
                "confidence": round(top_prob, 6),
                "decision": "auto_categorize" if top_prob >= thr else "review_needed",
            })
        latency_ms = round((time.perf_counter() - t0) * 1000.0, 3)
        return items, latency_ms
