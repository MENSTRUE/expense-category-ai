import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Copy,
  Download,
  FileSpreadsheet,
  Send,
  ShieldAlert,
  Sparkles,
  Upload,
} from "lucide-react";
import type { BatchResponse, CategorizeResponse } from "../types/expense";

interface Props {
  result: CategorizeResponse | null;
  batchResult: BatchResponse | null;
  loading: boolean;
  onRunSingle: (desc: string, threshold: number) => void;
  onRunBatch: (file: File, threshold: number) => void;
}

const PRESETS = [
  { label: "Grocery Store", text: "WHOLE FOODS MARKET #10248 AUSTIN TX" },
  { label: "Cloud / SaaS", text: "NETFLIX.COM MONTHLY SUBSCRIPTION 884210" },
  { label: "Dining Out", text: "STARBUCKS COFFEE #4491 SEATTLE WA" },
  { label: "Flight / Travel", text: "DELTA AIR LINES TICKET 99482112" },
  { label: "Ambiguous Memo", text: "MISC POS DEBIT TRANSFER 4410" },
];

const SAMPLE_CSV = `description,amount
WHOLE FOODS MARKET #10248 AUSTIN TX,84.50
NETFLIX.COM MONTHLY SUBSCRIPTION,15.99
STARBUCKS COFFEE #4491 SEATTLE WA,6.75
DELTA AIR LINES TICKET 99482112,420.00
SHELL OIL GAS STATION #9912,52.30
COMCAST XFINITY INTERNET BILL,79.99
CVS PHARMACY #2210 PRESCRIPTION,28.40
AMAZON MARKETPLACE ORDER 883921,119.00`;

export function ExpenseStudio({ result, batchResult, loading, onRunSingle, onRunBatch }: Props) {
  const [tab, setTab] = useState<"single" | "batch">("single");
  const [description, setDescription] = useState(PRESETS[0].text);
  const [threshold, setThreshold] = useState(0.6);
  const [copied, setCopied] = useState(false);

  function handleExportJson() {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `expense_category_${result.predicted_category.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleExportBatchCsv() {
    if (!batchResult) return;
    const header = "row_index,description,amount,predicted_category,confidence,decision";
    const rows = batchResult.results.map(
      (r) =>
        `${r.row_index},"${r.description.replace(/"/g, '""')}","${r.amount ?? ""}","${r.predicted_category}",${r.confidence},${r.decision}`
    );
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "categorized_expenses_day71.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleLoadSampleCsv() {
    const file = new File([SAMPLE_CSV], "sample_sme_expenses.csv", { type: "text/csv" });
    onRunBatch(file, threshold);
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-800 bg-[#0b1326] p-1">
          <button
            type="button"
            onClick={() => setTab("single")}
            className={`rounded-lg px-4 py-1.5 text-xs font-medium transition ${
              tab === "single" ? "bg-sky-500 text-slate-950" : "text-slate-300 hover:text-white"
            }`}
          >
            Single Transaction
          </button>
          <button
            type="button"
            onClick={() => setTab("batch")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-medium transition ${
              tab === "batch" ? "bg-sky-500 text-slate-950" : "text-slate-300 hover:text-white"
            }`}
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            Batch CSV Categorizer
          </button>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0b1326] px-3.5 py-2 text-xs">
          <span className="text-slate-400">Confidence Guard:</span>
          <input
            type="range"
            min={0.3}
            max={0.95}
            step={0.05}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-28 accent-sky-400"
          />
          <span className="w-9 font-semibold text-sky-400">{Math.round(threshold * 100)}%</span>
        </div>
      </div>

      {tab === "single" ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-800 bg-[#0b1326] p-5 lg:col-span-5">
            <h2 className="text-sm font-semibold text-white">Bank / SME Transaction Description</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setDescription(p.text);
                    onRunSingle(p.text, threshold);
                  }}
                  className="rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 text-xs text-slate-300 transition hover:border-sky-500/60 hover:text-white"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. WHOLE FOODS MARKET #10248 AUSTIN TX"
              className="mt-3 w-full rounded-xl border border-slate-700 bg-[#060b18] p-3 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
            />

            <button
              type="button"
              disabled={loading || description.trim().length < 3}
              onClick={() => onRunSingle(description, threshold)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {loading ? "Categorizing..." : "Categorize Transaction"}
            </button>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0b1326] p-5 lg:col-span-7">
            {result ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-xl bg-sky-500/15 px-3.5 py-1.5 text-sm font-bold text-sky-300 ring-1 ring-sky-500/30">
                      {result.predicted_category}
                    </span>
                    {result.decision === "auto_categorize" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        AUTO CATEGORIZE ({(result.confidence * 100).toFixed(1)}%)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-500/30">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        REVIEW NEEDED ({(result.confidence * 100).toFixed(1)}%)
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {result.latency_ms} ms
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(result.predicted_category);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1200);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-slate-300 hover:border-sky-500 hover:text-white"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copied ? "Copied" : "Copy"}
                    </button>
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-slate-300 hover:border-sky-500 hover:text-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      JSON
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#060b18] p-4">
                  <div className="mb-2.5 text-xs font-medium text-slate-400">Top-5 Expense Category Distribution</div>
                  <div className="space-y-2.5">
                    {result.top_categories.map((c, idx) => (
                      <div key={c.category}>
                        <div className="mb-1 flex justify-between text-xs">
                          <span className={idx === 0 ? "font-semibold text-white" : "text-slate-300"}>{c.category}</span>
                          <span className="font-mono text-slate-300">{(c.probability * 100).toFixed(2)}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                          <div
                            className={`h-full rounded-full ${idx === 0 ? "bg-sky-400" : "bg-slate-600"}`}
                            style={{ width: `${Math.max(c.probability * 100, 1.5)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {result.sample_examples.length > 0 && (
                  <div className="rounded-xl border border-slate-800 bg-[#060b18] p-3.5">
                    <div className="mb-2 text-xs font-medium text-emerald-400">
                      Similar Examples in Training Corpus ({result.predicted_category})
                    </div>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {result.sample_examples.map((ex, i) => (
                        <li key={i} className="truncate font-mono text-[11px] text-slate-400">
                          • {ex}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex h-full min-h-[240px] flex-col items-center justify-center text-center text-slate-400">
                <Sparkles className="mb-2 h-7 w-7 text-sky-400/70" />
                <p className="text-sm font-medium text-slate-200">Ready for Instant Categorization</p>
                <p className="mt-1 max-w-sm text-xs text-slate-400">
                  Pilih salah satu preset atau ketik deskripsi transaksi bank/UMKM untuk melihat prediksi kategori &amp; distribusi probabilitas Top-5.
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-[#0b1326] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-white">Batch CSV Expense Categorizer</h2>
              <p className="text-xs text-slate-400">
                Upload file CSV transaksi (kolom <code className="text-sky-300">description</code>) atau uji langsung dengan sampel UMKM.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={loading}
                onClick={handleLoadSampleCsv}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-500/40 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Load Sample SME CSV (8 rows)
              </button>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400">
                <Upload className="h-3.5 w-3.5" />
                Upload CSV
                <input
                  type="file"
                  accept=".csv"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) onRunBatch(f, threshold);
                  }}
                />
              </label>
              {batchResult && (
                <button
                  type="button"
                  onClick={handleExportBatchCsv}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export Categorized CSV
                </button>
              )}
            </div>
          </div>

          {batchResult && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-slate-800 bg-[#060b18] p-3">
                  <div className="text-xs text-slate-400">Total Rows</div>
                  <div className="mt-1 text-lg font-bold text-white">{batchResult.total_rows}</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#060b18] p-3">
                  <div className="text-xs text-slate-400">Auto Categorized</div>
                  <div className="mt-1 text-lg font-bold text-emerald-400">{batchResult.auto_categorized}</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#060b18] p-3">
                  <div className="text-xs text-slate-400">Needs Review</div>
                  <div className="mt-1 text-lg font-bold text-amber-400">{batchResult.review_needed}</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#060b18] p-3">
                  <div className="text-xs text-slate-400">Batch Latency</div>
                  <div className="mt-1 text-lg font-bold text-sky-400">{batchResult.latency_ms} ms</div>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#060b18]">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-800 text-slate-400">
                    <tr>
                      <th className="px-3 py-2">#</th>
                      <th className="px-3 py-2">Description</th>
                      <th className="px-3 py-2">Amount</th>
                      <th className="px-3 py-2">Predicted Category</th>
                      <th className="px-3 py-2">Confidence</th>
                      <th className="px-3 py-2">Decision</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {batchResult.results.map((r) => (
                      <tr key={r.row_index} className="hover:bg-slate-900/40">
                        <td className="px-3 py-2 text-slate-500">{r.row_index}</td>
                        <td className="px-3 py-2 font-mono text-slate-200">{r.description}</td>
                        <td className="px-3 py-2 text-slate-300">{r.amount ?? "-"}</td>
                        <td className="px-3 py-2 font-semibold text-sky-300">{r.predicted_category}</td>
                        <td className="px-3 py-2 font-mono text-slate-300">{(r.confidence * 100).toFixed(1)}%</td>
                        <td className="px-3 py-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                              r.decision === "auto_categorize"
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-amber-500/15 text-amber-300"
                            }`}
                          >
                            {r.decision === "auto_categorize" ? "Auto" : "Review"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
