import { useEffect, useState } from "react";
import { categorizeBatchCsv, categorizeSingle, fetchHealth, fetchMetrics } from "../services/api";
import type { BatchResponse, CategorizeResponse, HealthResponse, MetricsPayload } from "../types/expense";

export function useExpenseCategorizer() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [metrics, setMetrics] = useState<MetricsPayload | null>(null);
  const [result, setResult] = useState<CategorizeResponse | null>(null);
  const [batchResult, setBatchResult] = useState<BatchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([fetchHealth(), fetchMetrics()])
      .then(([h, m]) => {
        setHealth(h);
        setMetrics(m);
      })
      .catch(() => {
        setHealth(null);
      });
  }, []);

  async function runSingle(description: string, threshold: number) {
    setLoading(true);
    setError(null);
    try {
      const data = await categorizeSingle(description, threshold);
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to categorize transaction");
    } finally {
      setLoading(false);
    }
  }

  async function runBatch(file: File, threshold: number) {
    setLoading(true);
    setError(null);
    try {
      const data = await categorizeBatchCsv(file, threshold);
      setBatchResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to process CSV batch");
    } finally {
      setLoading(false);
    }
  }

  return { health, metrics, result, batchResult, loading, error, runSingle, runBatch };
}
