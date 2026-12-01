"""ILMU vision client: photo bytes in, ScanResult out.

ILMU's API is OpenAI-compatible (https://docs.ilmu.ai), so we use the openai SDK
pointed at ILMU's base URL.
"""
import base64
import os
from typing import List, Literal

from openai import AsyncOpenAI
from pydantic import BaseModel, Field

ILMU_BASE_URL = "https://api.ilmu.ai/v1"


class Note(BaseModel):
    type: Literal["ok", "warn", "info"] = "info"
    title: str
    detail: str = ""


class VendorQuestion(BaseModel):
    malay: str
    english: str


class ScanResult(BaseModel):
    # Same shape the frontend's Results screen uses.
    name: str
    description: str = ""
    confidence: Literal["high", "medium", "low"] = "medium"
    ingredients: List[str] = Field(default_factory=list)
    notes: List[Note] = Field(default_factory=list)
    vendorQuestion: VendorQuestion


class NotFoodError(Exception):
    pass


PROMPT = """You are helping an international student in Malaysia understand a food item from a photo.
Identify the Malaysian food or snack in the image and reply with ONLY a JSON object:
{
  "name": "common name of the dish, e.g. Kuih Lapis",
  "description": "one short line describing it",
  "confidence": "high" | "medium" | "low",
  "ingredients": ["4 to 6 likely ingredients"],
  "notes": [
    {"type": "ok" | "warn" | "info", "title": "short dietary or allergen note", "detail": "one short line"}
  ],
  "vendorQuestion": {
    "malay": "one short casual question in Bahasa Malaysia the student can ask the vendor before eating",
    "english": "the English translation"
  }
}
Give 2 to 3 notes. Use "warn" for common allergens (peanuts, tree nuts, egg, dairy, gluten, shellfish, fish, coconut),
"ok" for good news like vegetarian, "info" for anything else.
If the image is not food, set "name" to "Not food" and "confidence" to "low"."""

client = AsyncOpenAI(
    base_url=ILMU_BASE_URL,
    api_key=os.environ["ILMU_API_KEY"],
    timeout=30,
)
MODEL = os.environ.get("ILMU_MODEL", "ilmu-v3.1")


async def analyze_food(image: bytes, content_type: str) -> ScanResult:
    data_url = f"data:{content_type};base64,{base64.b64encode(image).decode()}"
    response = await client.chat.completions.create(
        model=MODEL,
        temperature=0.2,
        response_format={"type": "json_object"},
        messages=[{
            "role": "user",
            "content": [
                {"type": "text", "text": PROMPT},
                {"type": "image_url", "image_url": {"url": data_url}},
            ],
        }],
    )
    result = ScanResult.model_validate_json(response.choices[0].message.content or "")
    if result.name.strip().lower() == "not food":
        raise NotFoodError()
    return result
