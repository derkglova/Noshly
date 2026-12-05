<div align="center">

<h1>Noshly</h1>

<p><b>Snap a Malaysian dish. Know what's in it.</b></p>

<p>Name, allergens, halal notes and a question to ask the vendor in Malay, powered by ILMU vision.<br>Made for international students in Malaysia · Jom Bina hackathon</p>

<a href="https://noshly-8xj4.onrender.com"><img src="docs/noshly-demo.gif" width="800" alt="Noshly demo"></a>

<p><b><a href="https://noshly-8xj4.onrender.com">Try it on your phone →</a></b></p>

</div>



https://github.com/user-attachments/assets/8245f853-ea2c-417a-8632-18e0bb9a808b

## Why ILMU

Noshly's hardest job is local knowledge: telling Char Kuey Teow from Hokkien Mee,
knowing that belacan means shellfish, santan means coconut and ikan bilis means fish,
and writing a question a mamak vendor actually understands. ILMU is built for exactly that.

- **Made in Malaysia, for Malaysia.** ILMU is YTL AI Labs' Malaysian model, trained on
  local language and data to understand Malaysian culture and context.
- **Speaks like a local.** It's fluent in Bahasa Melayu, Manglish and local dialects, so
  the vendor question sounds natural, not like a textbook translation.
- **Sees food.** ILMU is multimodal, so one photo is enough. No menu, no barcode, no label.

## How Noshly uses ILMU

1. **You set your needs once.** Halal, no pork, vegetarian, allergies and spice level are saved on the phone.
2. **You snap a dish.** The app crops to the green frame and shrinks the photo to 1280 px so it uploads fast.
   When the camera opens, the backend sends ILMU a tiny warm-up call, so it's awake by the time you shoot.
3. **ILMU reads the photo** (`ilmu-v3.1` via ILMU's OpenAI-compatible API, JSON mode). In one call it returns:
   - the dish name, plus up to 2 other guesses
   - its 4 to 7 main ingredients, each with allergens (peanuts, tree nuts, egg, milk, gluten, soy, fish, shellfish, sesame, coconut)
   - meat, beef, pork or alcohol flags, halal status and spice level
   - one short question to ask the vendor in Bahasa Malaysia, with English, about *your* most important need
4. **The backend double-checks** (`backend/ilmu.py`). It flags pork and alcohol from ingredient names too
   (lard, char siu, mirin...), and anything with pork or alcohol is never shown as halal-friendly.
5. **Noshly compares the result with your needs.** Clashing ingredients turn red, and one tap reads
   the Malay question out loud.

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
- **Claude Code**: core app build (UI, backend). Our team specialises more in backend and is newer to frontend. The UI was designed in Claude Design, which hands off directly into Claude Code, so we used Claude Code to build the React UI from those designs.
- **Demo video**: explainroo, ElevenLabs (voice), Pixabay music ("Chill Deep House" by Kulakovka)
