# JSS STU Student E-Governance Portal

Prototype React and FastAPI application for JSS Science and Technology University, Mysuru.

## Demo accounts

- Student: `01JST24UIS003` / `81230` or `82600`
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
