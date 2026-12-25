export interface CategoryScore {
  category: string;
  probability: number;
}

export interface CategorizeResponse {
  description: string;
  cleaned_description: string;
  predicted_category: string;
  confidence: number;
  decision: "auto_categorize" | "review_needed";
  threshold: number;
  top_categories: CategoryScore[];
  sample_examples: string[];
  latency_ms: number;
}

export interface BatchItemResult {
  row_index: number;
  description: string;
  amount?: string | null;
  predicted_category: string;
  confidence: number;
  decision: "auto_categorize" | "review_needed";
}

export interface BatchResponse {
  total_rows: number;
  auto_categorized: number;
  review_needed: number;
  threshold: number;
  category_summary: { category: string; count: number }[];
  results: BatchItemResult[];
  latency_ms: number;
}

export interface HealthResponse {
  status: string;
  onnx_ready: boolean;
  champion_model: string;
  input_name: string;
  n_classes: number;
  classes: string[];
  default_threshold: number;
}

export interface MetricsPayload {
  test_metrics?: {
    champion_model?: string;
    n_test?: number;
    test_metrics?: { macro_f1?: number; balanced_acc?: number; accuracy?: number };
    macro_f1_ci95?: [number, number];
  };
  leakage_audit?: {
    cross_split_md5_overlap?: number;
    clean_unique_counts?: { train?: number; val?: number; test?: number };
  };
  onnx_validation?: {
    ir_version?: number;
    opset?: number;
    max_abs_diff?: number;
    median_ms_cpu?: number;
  };
}
