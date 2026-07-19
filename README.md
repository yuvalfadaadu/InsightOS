# InsightOS — AI Decision Intelligence Platform for MSME Toy Manufacturers

## Structure
```
insightos/
  frontend/   React + Vite + Tailwind + Recharts + Lucide
  backend/    FastAPI mock AI logic layer (wide-open CORS)
```

## Run the frontend
```bash
cd insightos/frontend
npm install
npm run dev
```
Opens at http://localhost:5173 — the 14-step wizard runs entirely client-side
against `src/data/mockEngine.js`, so the dashboard works with **no backend running**.

## Run the backend (optional)
```bash
cd insightos/backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```
Serves at http://localhost:8000. Endpoints:
- `POST /api/generate-report` — full dashboard payload from wizard data
- `POST /api/advisor` — conversational advisor response for a query
- `GET /api/health` — health check

The frontend does not currently call the backend (it computes everything locally
in `mockEngine.js` for zero-dependency demos); the FastAPI layer mirrors the same
logic 1:1 if you want to wire `fetch('http://localhost:8000/api/generate-report')`
into `src/App.jsx` for a real client-server split.

## Notes
- No Node.js/npm was available in the environment this was built in, so
  `npm install` / `npm run dev` have **not** been run or visually verified here.
  Run the commands above locally to install dependencies and confirm the UI.
