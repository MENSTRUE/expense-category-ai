from fastapi import APIRouter, Request
from app.schemas.expense import HealthResponse

router = APIRouter(tags=["system"])


@router.get("/health", response_model=HealthResponse)
def health_check(request: Request):
    return request.app.state.service.get_health()


@router.get("/api/v1/metrics")
def get_metrics(request: Request):
    return request.app.state.service.get_metrics()
