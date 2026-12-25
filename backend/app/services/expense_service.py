import csv
import io
import json
from collections import Counter
from pathlib import Path
from typing import Any

from app.inference.engine import ExpenseCategoryEngine


class ExpenseService:
    def __init__(self, engine: ExpenseCategoryEngine, reports_dir: Path) -> None:
        self.engine = engine
        self.reports_dir = reports_dir

    def get_health(self) -> dict[str, Any]:
        return {
            "status": "ok" if self.engine.ready else "loading",
            "onnx_ready": self.engine.ready,
            "champion_model": self.engine.champion_model,
            "input_name": self.engine.input_name,
            "n_classes": len(self.engine.classes),
            "classes": self.engine.classes,
            "default_threshold": self.engine.default_threshold,
        }

    def get_metrics(self) -> dict[str, Any]:
        def _read(name: str) -> dict[str, Any]:
            p = self.reports_dir / name
            return json.loads(p.read_text(encoding="utf-8")) if p.exists() else {}

        return {
            "test_metrics": _read("test_metrics.json"),
            "validation_selection": _read("validation_selection.json"),
            "leakage_audit": _read("leakage_audit.json"),
            "onnx_validation": _read("onnx_validation.json"),
            "dataset_audit": _read("dataset_audit.json"),
        }

    def categorize_single(self, description: str, threshold: float | None = None) -> dict[str, Any]:
        return self.engine.predict_one(description=description, threshold=threshold)

    def categorize_csv(self, csv_bytes: bytes, threshold: float | None = None, max_rows: int = 500) -> dict[str, Any]:
        text = csv_bytes.decode("utf-8-sig", errors="replace")
        reader = csv.DictReader(io.StringIO(text))
        if not reader.fieldnames:
            raise ValueError("CSV file must include a header row.")

        lower_map = {c.lower().strip(): c for c in reader.fieldnames if c}
        desc_col = None
        for cand in ("description", "text", "memo", "merchant", "transaction", "item"):
            if cand in lower_map:
                desc_col = lower_map[cand]
                break
        if desc_col is None:
            desc_col = reader.fieldnames[0]

        amt_col = None
        for cand in ("amount", "total", "price", "value", "nominal"):
            if cand in lower_map:
                amt_col = lower_map[cand]
                break

        descriptions: list[str] = []
        amounts: list[str | None] = []
        for row in reader:
            val = str(row.get(desc_col, "")).strip()
            if len(val) >= 3:
                descriptions.append(val)
                amounts.append(str(row.get(amt_col, "")).strip() if amt_col else None)
            if len(descriptions) >= max_rows:
                break

        if not descriptions:
            raise ValueError(f"No valid transaction descriptions (>=3 chars) found in column '{desc_col}'.")

        thr = self.engine.default_threshold if threshold is None else float(threshold)
        items, latency_ms = self.engine.predict_batch(descriptions, threshold=thr)
        for item, amt in zip(items, amounts):
            item["amount"] = amt

        cat_counts = Counter(it["predicted_category"] for it in items)
        summary = [{"category": k, "count": int(v)} for k, v in cat_counts.most_common()]
        auto_count = sum(1 for it in items if it["decision"] == "auto_categorize")

        return {
            "total_rows": len(items),
            "auto_categorized": auto_count,
            "review_needed": len(items) - auto_count,
            "threshold": round(thr, 4),
            "category_summary": summary,
            "results": items,
            "latency_ms": latency_ms,
        }
