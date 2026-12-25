from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    host: str = "0.0.0.0"
    port: int = 8000
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"
    models_dir: str = "../models"
    reports_dir: str = "../reports"
    confidence_threshold: float = 0.60

    model_config = SettingsConfigDict(env_file="../.env", extra="ignore")

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    @property
    def models_path(self) -> Path:
        base = Path(__file__).resolve().parents[2]
        return (base / self.models_dir).resolve()

    @property
    def reports_path(self) -> Path:
        base = Path(__file__).resolve().parents[2]
        return (base / self.reports_dir).resolve()


settings = Settings()
