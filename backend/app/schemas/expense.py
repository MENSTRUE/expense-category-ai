from typing import Literal, Optional
from pydantic import BaseModel, Field, field_validator


class CategorizeRequest(BaseModel):
    description: str = Field(..., min_length=3, max_length=2000, description="Bank or SME transaction description")
    confidence_threshold: Optional[float] = Field(
        default=None, ge=0.10, le=0.99, description="Optional override for auto-categorize confidence threshold"
    )

    @field_validator("description")
    @classmethod
    def validate_non_empty(cls, v: str) -> str:
        cleaned = v.strip()
        if len(cleaned) < 3:
            raise ValueError("Transaction description must be at least 3 non-whitespace characters.")
        return cleaned


class CategoryScore(BaseModel):
    category: str
    probability: float


class CategorizeResponse(BaseModel):
    description: str
    cleaned_description: str
    predicted_category: str
    confidence: float
    decision: Literal["auto_categorize", "review_needed"]
    threshold: float
    top_categories: list[CategoryScore]
    sample_examples: list[str]
    latency_ms: float


class BatchItemResult(BaseModel):
    row_index: int
    description: str
    amount: Optional[str] = None
    predicted_category: str
    confidence: float
    decision: Literal["auto_categorize", "review_needed"]


class CategorySummaryItem(BaseModel):
    category: str
    count: int


class BatchResponse(BaseModel):
    total_rows: int
    auto_categorized: int
    review_needed: int
    threshold: float
    category_summary: list[CategorySummaryItem]
    results: list[BatchItemResult]
    latency_ms: float


class HealthResponse(BaseModel):
    status: str
    onnx_ready: bool
    champion_model: str
    input_name: str
    n_classes: int
    classes: list[str]
    default_threshold: float
