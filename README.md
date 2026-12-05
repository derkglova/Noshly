# Jom Bina · Snack Scanner

**Try it (on your phone):** https://noshly-8xj4.onrender.com

Snap a Malaysian dish or kuih and get its name, allergens, halal notes and a question to ask the vendor, powered by ILMU vision.

- `frontend/`: React (Vite) app
- `backend/`: FastAPI server that calls ILMU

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

## Run tests

```bash
pip install -r backend/requirements-dev.txt
cd backend && pytest
```

The tests use FastAPI's TestClient and monkeypatch the ILMU call, so no API key is needed.

## Deploy

Hosted on Render (free tier, Docker). Render builds the root Dockerfile: Node builds `frontend/`, then FastAPI serves the API and `frontend/dist`. Set `ILMU_API_KEY` in Render's environment settings.

## Tools used

- **ILMU vision model**: identifies the dish, ingredients and allergens
- **ILMUcode**: tests, README, Dockerfile for the Render deploy, repo cleanup
- **Claude Code**: core app build (UI, backend, deploy config). I'm a backend dev and new to frontend. The UI was designed in Claude Design, which hands off directly into Claude Code, so I used Claude Code to build the React UI from those designs.
- **Demo video**: explainroo, ElevenLabs (voice), Pixabay music ("Chill Deep House" by Kulakovka)
