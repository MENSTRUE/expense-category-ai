import type { BatchResponse, CategorizeResponse, HealthResponse, MetricsPayload } from "../types/expense";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export async function fetchHealth(): Promise<HealthResponse> {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) throw new Error(`Health check failed (${res.status})`);
  return res.json();
}

export async function fetchMetrics(): Promise<MetricsPayload> {
  const res = await fetch(`${API_BASE}/api/v1/metrics`);
  if (!res.ok) throw new Error(`Metrics fetch failed (${res.status})`);
  return res.json();
}

export async function categorizeSingle(description: string, confidenceThreshold: number): Promise<CategorizeResponse> {
  const res = await fetch(`${API_BASE}/api/v1/categorize`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description, confidence_threshold: confidenceThreshold }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Categorization failed" }));
    throw new Error(err.detail || `HTTP ${res.status}`);
  }
  return res.json();
}

export async function categorizeBatchCsv(file: File, confidenceThreshold: number): Promise<BatchResponse> {
  const form = new FormData();
  form.append("file", file);
  form.append("confidence_threshold", String(confidenceThreshold));
  const res = await fetch(`${API_BASE}/api/v1/categorize/batch-csv`, {
    method: "POST",
    body: form,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Batch CSV failed" }));
    throw new Error(err.detail || `HTTP ${res.status}`);
  }
  return res.json();
}
