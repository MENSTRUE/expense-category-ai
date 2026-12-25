import argparse
import csv
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "backend"))

from app.inference.engine import ExpenseCategoryEngine  # noqa: E402


def main() -> None:
    parser = argparse.ArgumentParser(description="Day 71 — ExpenseCategory AI CLI (ONNX CPU)")
    parser.add_argument("description", nargs="?", help="Single transaction description to categorize")
    parser.add_argument("--csv", dest="csv_in", help="Input CSV file path for batch categorization")
    parser.add_argument("--out", dest="csv_out", help="Output CSV path for batch results")
    parser.add_argument("--threshold", type=float, default=0.60, help="Confidence threshold (default: 0.60)")
    parser.add_argument("--json", action="store_true", help="Output JSON format")
    args = parser.parse_args()

    engine = ExpenseCategoryEngine(models_dir=ROOT / "models", default_threshold=args.threshold)
    engine.load()

    if args.csv_in:
        in_path = Path(args.csv_in)
        with in_path.open("r", encoding="utf-8-sig", newline="") as f:
            rows = list(csv.DictReader(f))
        if not rows:
            raise SystemExit("Input CSV is empty.")
        desc_col = next((c for c in rows[0].keys() if c.lower().strip() in ("description", "text", "memo", "merchant")), list(rows[0].keys())[0])
        descs = [str(r.get(desc_col, "")).strip() for r in rows]
        preds, latency_ms = engine.predict_batch(descs, threshold=args.threshold)
        out_path = Path(args.csv_out) if args.csv_out else in_path.with_name(f"{in_path.stem}_categorized.csv")
        fieldnames = list(rows[0].keys()) + ["predicted_category", "confidence", "decision"]
        with out_path.open("w", encoding="utf-8", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            for r, p in zip(rows, preds):
                writer.writerow({**r, "predicted_category": p["predicted_category"], "confidence": p["confidence"], "decision": p["decision"]})
        print(f"Categorized {len(preds)} rows in {latency_ms:.2f} ms -> {out_path}")
        return

    if not args.description:
        parser.error("Provide a transaction description or --csv <file.csv>.")

    res = engine.predict_one(args.description, threshold=args.threshold)
    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f"Category   : {res['predicted_category']} ({res['confidence']*100:.2f}%)")
        print(f"Decision   : {res['decision'].upper()} (threshold={res['threshold']*100:.0f}%)")
        print(f"Latency    : {res['latency_ms']} ms")
        print("Top-5      :", ", ".join(f"{x['category']}={x['probability']*100:.1f}%" for x in res["top_categories"]))


if __name__ == "__main__":
    main()
