import os

from fastapi import FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pymongo.errors import PyMongoError
from starlette.responses import JSONResponse
from app.core import verify_password, create_access_token, decode_token
from app.database import DatabaseNotInitialized, db

app = FastAPI(title="JSS STU Student E-Governance API", version="1.0.0")
default_origins = "http://localhost:5173,https://student-portal-2ej6.vercel.app"
allowed_origins = [origin.strip().rstrip("/") for origin in os.getenv("CORS_ORIGINS", default_origins).split(",") if origin.strip()]
app.add_middleware(CORSMiddleware, allow_origins=allowed_origins, allow_credentials=True, allow_methods=["*"], allow_headers=["*"])


@app.exception_handler(DatabaseNotInitialized)
async def database_not_initialized(_: Request, exc: DatabaseNotInitialized):
    return JSONResponse(status_code=503, content={"detail": str(exc)})


@app.exception_handler(PyMongoError)
async def database_unavailable(_: Request, __: PyMongoError):
    return JSONResponse(status_code=503, content={"detail": "Database unavailable"})

class LoginRequest(BaseModel):
    identifier: str
    password: str

class ResultRequest(BaseModel):
    semester: str
    subjects: list[dict]

def current_user(authorization: str = Header(default="")):
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Authentication required")
    payload = decode_token(authorization.split(" ", 1)[1])
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    return payload

def require_admin(authorization: str = Header(default="")):
    user = current_user(authorization)
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin role required")
    return user

@app.get("/api/health")
def health():
    state = db.health()
    return {"status": "ok", **state}

@app.post("/api/auth/login")
def login(request: LoginRequest):
    data = db.read()
    user = next((u for u in data["users"] if u["identifier"].upper() == request.identifier.upper()), None)
    if not user or not verify_password(request.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token(user["identifier"], user["role"])
    return {"access_token": token, "token_type": "bearer", "role": user["role"]}

@app.get("/api/student/profile")
def profile(authorization: str = Header(default="")):
    current_user(authorization)
    return db.read()["student"]

@app.get("/api/results/{semester}")
def result(semester: str, authorization: str = Header(default="")):
    current_user(authorization)
    record = db.read()["results"].get(semester)
    if not record:
        raise HTTPException(status_code=404, detail="Semester result not found")
    subjects = record["subjects"]
    registered = sum(s["credits"] for s in subjects)
    passed = sum(1 for s in subjects if s["grade"] != "F")
    earned = sum(s["credits"] for s in subjects if s["grade"] != "F")
    return {"semester": semester, "subjects": subjects, "registered_credits": registered, "earned_credits": earned, "passed_subjects": passed, "failed_subjects": len(subjects) - passed, "sgpa": None, "cgpa": None, "overall": "FAIL" if passed < len(subjects) else "PASS", "demonstration": True}

@app.put("/api/admin/results/{semester}")
def publish_result(semester: str, request: ResultRequest, authorization: str = Header(default="")):
    require_admin(authorization)
    data = db.read()
    data["results"][semester] = {"subjects": request.subjects, "published": True}
    db.write(data)
    return {"semester": semester, "published": True}

@app.get("/api/notifications")
def notifications(authorization: str = Header(default="")):
    current_user(authorization)
    return db.read()["notifications"]
