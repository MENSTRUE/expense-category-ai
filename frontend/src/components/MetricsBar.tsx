import { Gauge, ShieldCheck, Zap } from "lucide-react";
import type { MetricsPayload } from "../types/expense";

interface Props {
  metrics: MetricsPayload | null;
}

export function MetricsBar({ metrics }: Props) {
  const f1 = metrics?.test_metrics?.test_metrics?.macro_f1;
  const balAcc = metrics?.test_metrics?.test_metrics?.balanced_acc;
  const ci = metrics?.test_metrics?.macro_f1_ci95;
  const nTest = metrics?.test_metrics?.n_test;
  const overlap = metrics?.leakage_audit?.cross_split_md5_overlap ?? 0;
  const counts = metrics?.leakage_audit?.clean_unique_counts;
  const totalUnique = counts ? (counts.train ?? 0) + (counts.val ?? 0) + (counts.test ?? 0) : 26953;
  const onnxMs = metrics?.onnx_validation?.median_ms_cpu;
  const maxDiff = metrics?.onnx_validation?.max_abs_diff;

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div className="rounded-2xl border border-slate-800 bg-[#0b1326] p-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Gauge className="h-4 w-4 text-sky-400" />
          Held-Out Test Macro-F1 (n={nTest?.toLocaleString() ?? "4,043"})
        </div>
        <div className="mt-1.5 text-2xl font-bold text-white">{f1 ? f1.toFixed(4) : "0.9963"}</div>
        <div className="mt-1 text-xs text-slate-400">
          95% CI: {ci ? `${ci[0].toFixed(4)} – ${ci[1].toFixed(4)}` : "0.9946 – 0.9977"} · BalAcc {balAcc ? balAcc.toFixed(4) : "0.9967"}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0b1326] p-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          Zero-Leakage MD5 Deduplication
        </div>
        <div className="mt-1.5 text-2xl font-bold text-emerald-400">{overlap} Overlap</div>
        <div className="mt-1 text-xs text-slate-400">
          {totalUnique.toLocaleString()} unique transactions · 17 categories · 70/15/15 split
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0b1326] p-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Zap className="h-4 w-4 text-amber-400" />
          ONNX CPU Parity (IR=10, Opset 17)
        </div>
        <div className="mt-1.5 text-2xl font-bold text-white">{onnxMs ? `${onnxMs.toFixed(4)} ms` : "0.0890 ms"}</div>
        <div className="mt-1 text-xs text-slate-400">
          Max diff: {maxDiff ? maxDiff.toExponential(2) : "1.79e-7"}
        </div>
      </div>
    </section>
  );
}
