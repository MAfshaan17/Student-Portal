# JSS STU Student E-Governance Portal

Prototype React and FastAPI application for JSS Science and Technology University, Mysuru.

## Demo accounts

- Student: `01JST24UIS003` / `8123082600`
- Admin: `ADMIN1002` / `Admin@123`

The included academic values are simulated demonstration data.

## Run locally

### Frontend

```bash
cd frontend
npm install
copy .env.example .env.local
npm run dev
```

Set `VITE_API_URL` in `frontend/.env.local` to the FastAPI origin (local default: `http://127.0.0.1:8000`). Vite reads it when the dev server starts.

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Without `MONGO_URI`, local development uses JSON storage at `DATA_FILE` (default `backend/data/portal.json`). The local JSON adapter retains the existing development seed behavior. Production MongoDB is never seeded automatically.

## Deploy the backend to Render

The backend is FastAPI. Its ASGI entry point is `app.main:app` in `backend/app/main.py`. The repository includes a Render Blueprint at `render.yaml`.

For a manual Render Web Service connected to this repository, set:

- **Root Directory:** `jss-stu-portal/backend`
- **Runtime:** Python 3
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- **Health Check Path:** `/api/health`
- **Python Version:** `3.12.11`

Set these Render environment variables:

| Variable | Value |
| --- | --- |
| `APP_ENV` | `production` (required to fail fast on missing production settings). |
| `JWT_SECRET` | Generate a strong random secret; keep it stable across deploys. |
| `MONGO_URI` | MongoDB Atlas connection URI. |
| `MONGO_DB_NAME` | `jss_stu_portal` (or the database name used by your URI). |
| `CORS_ORIGINS` | `https://student-portal-2ej6.vercel.app` |

The backend uses MongoDB when `MONGO_URI` is set and local JSON otherwise. MongoDB holds one `portal` collection document with `_id: "portal"` and a `data` field matching the existing portal JSON shape (`users`, `student`, `results`, and the other portal data). The backend does not create or overwrite production records. Import an existing data file once from a trusted machine with network access to MongoDB:

```powershell
cd backend
$env:MONGO_URI = "<your-mongodb-uri>"
$env:MONGO_DB_NAME = "jss_stu_portal"
python -m app.import_portal_json <path-to-existing-portal.json>
```

The import refuses to overwrite an existing portal document. This repository does not contain a production data export; do not deploy login expecting to work until the real portal dataset has been imported. Add the Render outbound addresses to your MongoDB network allowlist and create a database user with access only to this database.

After deployment, check `https://<render-service>.onrender.com/api/health`. It reports Mongo connectivity and whether a portal dataset is initialized. A reachable but uninitialized database returns `initialized: false`; login will return HTTP 503 until the dataset is imported.

## Connect Vercel to Render

In Vercel, set the frontend environment variable `VITE_API_URL` to `https://<render-service>.onrender.com` (origin only, no trailing slash), for Production and any Preview environments that need login. Redeploy after setting it because Vite embeds `VITE_` variables at build time. The frontend sends login to `/api/auth/login` on that backend.

## Verify health and login

```bash
curl https://<render-service>.onrender.com/api/health
curl -X POST https://<render-service>.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"identifier":"<student-identifier>","password":"<student-password>"}'
```

A successful login returns an `access_token` and `token_type: "bearer"`. Never put real passwords or database URIs in source control or chat.

## Docker

```bash
docker compose up --build
```
