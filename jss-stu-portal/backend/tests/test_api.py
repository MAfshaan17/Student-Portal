from fastapi.testclient import TestClient
from app.main import app
from app.database import DatabaseNotInitialized

client = TestClient(app)

def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

def test_vercel_cors_preflight():
    response = client.options(
        "/api/auth/login",
        headers={
            "Origin": "https://student-portal-2ej6.vercel.app",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type",
        },
    )
    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "https://student-portal-2ej6.vercel.app"

def test_invalid_login_is_rejected():
    response = client.post("/api/auth/login", json={"identifier": "not-a-user", "password": "invalid"})
    assert response.status_code == 401

def test_login_reports_uninitialized_production_database(monkeypatch):
    class UninitializedDatabase:
        def read(self):
            raise DatabaseNotInitialized("Portal dataset has not been imported.")

    monkeypatch.setattr("app.main.db", UninitializedDatabase())
    response = client.post("/api/auth/login", json={"identifier": "student", "password": "password"})
    assert response.status_code == 503
    assert response.json()["detail"] == "Portal dataset has not been imported."

def test_failed_subjects():
    login = client.post("/api/auth/login", json={"identifier": "01JST24UIS003", "password": "8123082600"})
    assert login.status_code == 200
    token = login.json()["access_token"]
    result = client.get("/api/results/I", headers={"Authorization": f"Bearer {token}"})
    assert result.status_code == 200
    body = result.json()
    assert len(body["subjects"]) == 6
    assert [s["credits"] for s in body["subjects"]] == [4, 4, 4, 4, 3, 3]
    assert all(s["grade"] == "F" for s in body["subjects"])
