from dotenv import load_dotenv

load_dotenv()  # before importing ilmu, which reads ILMU_API_KEY

import logging

from fastapi import FastAPI, HTTPException, UploadFile
from openai import OpenAIError
from pydantic import ValidationError

from ilmu import NotFoodError, ScanResult, analyze_food

log = logging.getLogger("uvicorn.error")

ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}  # what ILMU accepts
MAX_BYTES = 10 * 1024 * 1024

app = FastAPI(title="Snack Scanner API")


@app.get("/api/health")
def health():
    return {"ok": True}


@app.post("/api/scan", response_model=ScanResult)
async def scan(photo: UploadFile):
    if photo.content_type not in ALLOWED_TYPES:
        raise HTTPException(415, "Send a JPEG, PNG, WebP or GIF photo.")
    image = await photo.read()
    if len(image) > MAX_BYTES:
        raise HTTPException(413, "Photo is too big (max 10 MB).")

    try:
        return await analyze_food(image, photo.content_type)
    except NotFoodError:
        raise HTTPException(422, "That doesn't look like food. Try a closer, brighter photo.")
    except OpenAIError as e:
        log.error("ILMU request failed: %s", e)
        raise HTTPException(502, "Couldn't reach the food scanner. Try again.")
    except ValidationError as e:
        log.error("ILMU reply didn't match ScanResult: %s", e)
        raise HTTPException(502, "Couldn't read the scan result. Try again.")
