from fastapi import APIRouter, File, Form, HTTPException, Request, UploadFile
from app.schemas.expense import BatchResponse, CategorizeRequest, CategorizeResponse

router = APIRouter(prefix="/api/v1", tags=["categorize"])


@router.post("/categorize", response_model=CategorizeResponse)
def categorize_transaction(payload: CategorizeRequest, request: Request):
    return request.app.state.service.categorize_single(
        description=payload.description,
        threshold=payload.confidence_threshold,
    )


@router.post("/categorize/batch-csv", response_model=BatchResponse)
async def categorize_batch_csv(
    request: Request,
    file: UploadFile = File(...),
    confidence_threshold: float | None = Form(default=None),
):
    if not file.filename or not file.filename.lower().endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only .csv files are supported.")
    raw = await file.read()
    if len(raw) > 5 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="CSV file exceeds 5 MB limit.")
    try:
        return request.app.state.service.categorize_csv(raw, threshold=confidence_threshold)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
