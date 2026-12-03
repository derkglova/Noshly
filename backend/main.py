from dotenv import load_dotenv

load_dotenv()  # before importing ilmu, which reads ILMU_API_KEY

import logging
import time
from pathlib import Path

from fastapi import BackgroundTasks, FastAPI, Form, HTTPException, UploadFile
from fastapi.staticfiles import StaticFiles
from openai import OpenAIError

from ilmu import NotFoodError, ScanResult, analyze_food, warm_up

log = logging.getLogger("uvicorn.error")

ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}  # what ILMU accepts
MAX_BYTES = 10 * 1024 * 1024

app = FastAPI(title="Snack Scanner API")


@app.get("/api/health")
def health():
    return {"ok": True}


WARMUP_EVERY = 120  # seconds
last_warmup = 0.0


async def warm_up_quietly():
    try:
        await warm_up()
    except OpenAIError as e:
        log.warning("ILMU warm-up failed: %s", e)


@app.post("/api/warmup", status_code=202)
def warmup(background: BackgroundTasks):
    """Called when the camera opens, so ILMU is awake by the time the photo is taken."""
    global last_warmup
    if time.monotonic() - last_warmup > WARMUP_EVERY:
        last_warmup = time.monotonic()
        background.add_task(warm_up_quietly)
    return {"ok": True}


@app.post("/api/scan", response_model=ScanResult)
async def scan(photo: UploadFile, needs: str = Form("", max_length=300)):
    # needs: plain text like "Halal only, allergic to peanuts", used to tailor the vendor question
    if photo.content_type not in ALLOWED_TYPES:
        raise HTTPException(415, "Send a JPEG, PNG, WebP or GIF photo.")
    image = await photo.read()
    if len(image) > MAX_BYTES:
        raise HTTPException(413, "Photo is too big (max 10 MB).")

    try:
        return await analyze_food(image, photo.content_type, needs)
    except NotFoodError:
        raise HTTPException(422, "That doesn't look like food. Try a closer, brighter photo.")
    except OpenAIError as e:
        log.error("ILMU request failed: %s", e)
        raise HTTPException(502, "Couldn't reach the food scanner. Try again.")
    except ValueError as e:  # bad JSON or ValidationError (a ValueError subclass)
        log.error("ILMU reply didn't match ScanResult: %s", e)
        raise HTTPException(502, "Couldn't read the scan result. Try again.")


# In production the built React app (npm run build) is served from here, so one server does both.
# Mounted last so the /api routes above win.
DIST = Path(__file__).parent.parent / "frontend" / "dist"
if DIST.is_dir():
    app.mount("/", StaticFiles(directory=DIST, html=True), name="frontend")
