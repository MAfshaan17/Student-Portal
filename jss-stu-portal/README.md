# JSS STU Student E-Governance Portal

Prototype React and FastAPI application for JSS Science and Technology University, Mysuru.

## Demo accounts

- Student: `01JST24UIS003` / `8123082600`
- Admin: `ADMIN1002` / `Admin@123`

All academic values are simulated demonstration data.

## Run locally

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Set `MONGO_URI` to enable external MongoDB configuration. When absent, the API uses a persistent local JSON data file for development.

## Docker

```bash
docker compose up --build
```

## Deploy the frontend to Vercel

The frontend lives in `frontend/`. In the Vercel project settings, use:

- **Root Directory:** `jss-stu-portal/frontend` (the directory containing `package.json`)
- **Framework Preset:** Vite
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

The frontend package includes Vite as a production dependency, and its build script runs `vite build`. After pushing changes to the configured production branch, verify that the new Vercel deployment uses the latest commit. If a deployment log reports `vite: command not found`, check that it is building from the frontend directory and that it has picked up the latest commit.
