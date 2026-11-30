from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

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
