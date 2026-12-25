# System Architecture & API Contracts

* **Backend (`backend/app/`):** Modular FastAPI service (`routes` → `services` → `inference` → `ONNX Runtime CPU`).
* **Frontend (`frontend/src/`):** React 18 + TypeScript + Tailwind CSS + Vite client communicating via `src/services/api.ts`.
* **Core Endpoints:** `GET /health`, `GET /api/v1/metrics`, `POST /api/v1/categorize`, and `POST /api/v1/categorize/batch-csv` (up to 5 MB / 500 rows).
