"""Self-contained local verification for the Phase 2 API foundation."""

import os
from pathlib import Path

os.environ.update(
    {
        "DATABASE_URL": "sqlite:///./verification.db",
        "AUTO_CREATE_SCHEMA": "true",
        "ADMIN_EMAIL": "verify@example.com",
        "ADMIN_PASSWORD": "VerificationPass12",
        "JWT_SECRET": "verification-only-secret-not-for-production",
    }
)

from fastapi.testclient import TestClient  # noqa: E402
from app.db.base import Base  # noqa: E402
from app.db.session import engine  # noqa: E402
from app.main import app  # noqa: E402


def run() -> None:
    database_file = Path("verification.db")
    try:
        Base.metadata.drop_all(bind=engine)
        with TestClient(app) as client:
            assert client.get("/health").json()["status"] == "ok"
            assert client.post("/api/v1/analytics/page-views", json={"path": "/", "referrer_host": None}).status_code == 202
            login = client.post(
                "/api/v1/auth/login",
                json={"email": "verify@example.com", "password": "VerificationPass12"},
            )
            assert login.status_code == 200, login.text
            token = login.json()["access_token"]
            headers = {"Authorization": f"Bearer {token}"}
            payload = {
                "slug": "verification-project",
                "title": "Verification Project",
                "excerpt": "A project used only to verify the protected API.",
                "status": "draft",
                "featured": False,
            }
            created = client.post("/api/v1/admin/projects", json=payload, headers=headers)
            assert created.status_code == 201, created.text
            project_id = created.json()["id"]
            assert len(client.get("/api/v1/admin/projects", headers=headers).json()) == 1
            payload["title"] = "Updated Verification Project"
            assert client.put(f"/api/v1/admin/projects/{project_id}", json=payload, headers=headers).status_code == 200
            assert client.delete(f"/api/v1/admin/projects/{project_id}", headers=headers).status_code == 204
            assert client.get("/api/v1/auth/me", headers=headers).json()["email"] == "verify@example.com"
    finally:
        engine.dispose()
        database_file.unlink(missing_ok=True)


if __name__ == "__main__":
    run()
    print("API smoke test passed: health, login, protected project CRUD, and current-user endpoint.")
