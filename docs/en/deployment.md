# Deployment Guide & Readiness Checklist

* **Configuration:** Copy `.env.example` to `.env` to configure `HOST`, `PORT`, `CORS_ORIGINS`, `CONFIDENCE_THRESHOLD`, and `VITE_API_BASE_URL`.
* **Production Readiness (Planned):** Add HTTPS reverse proxy, API authentication, rate limiting, and structured telemetry before public internet exposure.
