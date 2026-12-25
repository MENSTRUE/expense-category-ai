from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import categorize, health
from app.core.config import settings
from app.inference.engine import ExpenseCategoryEngine
from app.services.expense_service import ExpenseService


@asynccontextmanager
async def lifespan(app: FastAPI):
    engine = ExpenseCategoryEngine(
        models_dir=settings.models_path,
        default_threshold=settings.confidence_threshold,
    )
    engine.load()
    app.state.service = ExpenseService(engine=engine, reports_dir=settings.reports_path)
    yield


app = FastAPI(
    title="ExpenseCategory AI API",
    description="Day 71/100 — 17-Category Bank & SME Transaction Categorizer (ONNX CPU)",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(categorize.router)
