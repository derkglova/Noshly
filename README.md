# Jom Bina · Snack Scanner

Snap a Malaysian dish or kuih and get its name, allergens, halal notes and a question to ask the vendor, powered by ILMU vision.

- `frontend/`: React (Vite) app
- `backend/`: FastAPI server that calls ILMU
- `jom-bina-ui/`: design reference

## First-time setup

```bash
# backend
python3 -m venv .venv
.venv/bin/pip install -r backend/requirements.txt
cp backend/.env.example backend/.env   # then put your ILMU key in backend/.env

# frontend
cd frontend && npm install
```

## Start

Run each in its own terminal, from the project root.

**Backend** (http://localhost:8000, API docs at `/docs`):

```bash
cd backend && ../.venv/bin/uvicorn main:app --reload --port 8000
```

**Frontend** (http://localhost:5173):

```bash
cd frontend && npm run dev
```

The frontend forwards `/api/*` to the backend, so only the frontend needs to be opened.

## Open on a phone

The camera only works over `https://`, so use VS Code port forwarding:

1. Open the **PORTS** tab (Cmd+J) → **Forward a Port** → `5173`.
2. Right-click the row → **Port Visibility** → **Public**.
3. Open the **Forwarded Address** on the phone and tap **Continue** on the tunnel warning.

Only forward 5173. The laptop has to stay awake with both servers running.
