from fastapi.testclient import TestClient
from app.main import app


def test_health_endpoint():
    with TestClient(app) as client:
        res = client.get("/health")
        assert res.status_code == 200
        data = res.json()
        assert data["onnx_ready"] is True
        assert data["n_classes"] == 17


def test_metrics_endpoint():
    with TestClient(app) as client:
        res = client.get("/api/v1/metrics")
        assert res.status_code == 200
        data = res.json()
        assert "test_metrics" in data
        assert "onnx_validation" in data


def test_categorize_single_transaction():
    with TestClient(app) as client:
        res = client.post(
            "/api/v1/categorize",
            json={"description": "STARBUCKS COFFEE #1422 SEATTLE WA", "confidence_threshold": 0.60},
        )
        assert res.status_code == 200
        data = res.json()
        assert data["predicted_category"] in ("Restaurants", "Groceries", "Shopping")
        assert len(data["top_categories"]) == 5
        assert data["decision"] in ("auto_categorize", "review_needed")


def test_categorize_empty_rejected():
    with TestClient(app) as client:
        res = client.post("/api/v1/categorize", json={"description": "  "})
        assert res.status_code == 422


def test_categorize_batch_csv():
    csv_body = (
        "description,amount\n"
        "WHOLE FOODS MARKET #104,84.50\n"
        "NETFLIX.COM MONTHLY SUBSCRIPTION,15.99\n"
        "DELTA AIR LINES TICKET 9948211,420.00\n"
    )
    with TestClient(app) as client:
        res = client.post(
            "/api/v1/categorize/batch-csv",
            files={"file": ("sample.csv", csv_body.encode("utf-8"), "text/csv")},
            data={"confidence_threshold": "0.55"},
        )
        assert res.status_code == 200
        data = res.json()
        assert data["total_rows"] == 3
        assert len(data["results"]) == 3
