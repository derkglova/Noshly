"""ILMU vision client: photo bytes in, ScanResult out.

ILMU's API is OpenAI-compatible (https://docs.ilmu.ai), so we use the openai SDK
pointed at ILMU's base URL. The prompt asks for as little as the Results screen needs:
fewer output tokens = faster scans.
"""
import base64
import json
import os
import re
from typing import List, Literal

from openai import AsyncOpenAI
from pydantic import BaseModel, BeforeValidator, Field, model_validator
from typing_extensions import Annotated

ILMU_BASE_URL = "https://api.ilmu.ai/v1"

ALLERGEN_KEYS = {"peanuts", "treeNuts", "egg", "milk", "gluten", "soy", "fish", "shellfish", "sesame", "coconut"}
ALLERGEN_ALIASES = {
    "peanut": "peanuts", "nuts": "treeNuts", "tree nuts": "treeNuts", "treenuts": "treeNuts",
    "eggs": "egg", "dairy": "milk", "wheat": "gluten", "prawn": "shellfish", "shrimp": "shellfish",
    "crab": "shellfish", "seafood": "shellfish",
}


def one_of(allowed, fallback):
    """Accept an unexpected model answer as `fallback` instead of failing the scan."""
    return BeforeValidator(lambda v: v if v in allowed else fallback)


def clean_allergens(values):
    out = []
    for v in values or []:
        key = v if v in ALLERGEN_KEYS else ALLERGEN_ALIASES.get(str(v).strip().lower())
        if key and key not in out:
            out.append(key)
    return out


# meat / beef / pork / alcohol: what diet rules (vegan, no pork, halal...) check against.
HAS_ALIASES = {
    "meat": {"meat"}, "poultry": {"meat"}, "chicken": {"meat"}, "ayam": {"meat"}, "duck": {"meat"},
    "mutton": {"meat"}, "lamb": {"meat"}, "kambing": {"meat"},
    "beef": {"beef", "meat"}, "daging": {"beef", "meat"}, "lembu": {"beef", "meat"},
    "pork": {"pork", "meat"}, "babi": {"pork", "meat"}, "lard": {"pork"},
    "alcohol": {"alcohol"}, "wine": {"alcohol"}, "arak": {"alcohol"},
}
# Safety net: flag an ingredient from its name even if the model forgot to.
NAME_FLAGS = [
    (re.compile(r"\b(pork|babi|bacon|ham|lard|char siu|siu yuk|lap cheong|chinese sausage)\b", re.I), {"pork", "meat"}),
    (re.compile(r"\b(beef|daging|lembu|rendang daging)\b", re.I), {"beef", "meat"}),
    (re.compile(r"\b(chicken|ayam|duck|itik|mutton|lamb|kambing|meat|liver|hati|satay|sate)\b", re.I), {"meat"}),
    (re.compile(r"\b(wine|arak|beer|rum|mirin|shaoxing|alcohol|liquor|brandy)\b", re.I), {"alcohol"}),
]


def clean_has(values):
    out = set()
    for v in values or []:
        out |= HAS_ALIASES.get(str(v).strip().lower(), set())
    return sorted(out)


# Must match frontend/ingredientIcons.js (from ingredient-icons/).
ICON_NAMES = [
    "chicken", "beef", "mutton", "pork", "fish", "anchovies", "prawn", "squid", "shell", "egg", "tofu",
    "rice", "noodles", "flour", "wheat", "bread", "coconut", "chilli", "sambal", "onion", "aromatics", "leaf",
    "vegetable", "tomato", "root", "fruit", "beans", "peanut", "tree-nut", "sesame", "milk", "sugar", "spices",
    "oil", "sauce", "curry", "jelly",
]
# Backup when the model gives no icon or an unknown one: guess from the ingredient name.
ICON_GUESSES = [
    ("anchovies", r"ikan bilis|anchov"), ("prawn", r"udang|prawn|shrimp|belacan"), ("squid", r"sotong|squid"),
    ("shell", r"ketam|crab|kerang|cockle|clam|mussel|lala"), ("fish", r"ikan|fish"),
    ("chicken", r"ayam|chicken|duck|itik"), ("beef", r"daging|beef|lembu"), ("mutton", r"kambing|mutton|lamb"),
    ("pork", r"babi|pork|char siu|bacon|lard"), ("egg", r"telur|egg"), ("tofu", r"tauhu|tofu|tempe|soy ?bean"),
    ("flour", r"tepung|flour|starch"), ("noodles", r"mee|mi |noodle|bihun|kuey ?teow|laksa"),
    ("rice", r"nasi|rice|beras|pulut"), ("coconut", r"kelapa|coconut|santan|kerisik"), ("wheat", r"wheat|gandum"),
    ("bread", r"roti|bread|pastry|bun"), ("sambal", r"sambal|rempah|paste"), ("chilli", r"cili|cabai|chil"),
    ("curry", r"kari|curry|kuah|soup|gravy|broth"), ("sauce", r"kicap|sauce|sos"), ("oil", r"minyak|oil"),
    ("milk", r"susu|milk|butter|ghee|cheese|cream"), ("sugar", r"gula|sugar|syrup|honey"),
    ("spices", r"garam|salt|turmeric|kunyit|cumin|spice|pepper|lada"), ("onion", r"bawang|onion|shallot|garlic"),
    ("aromatics", r"serai|lemongrass|halia|ginger|lengkuas|galangal"), ("tomato", r"tomato"),
    ("peanut", r"kacang tanah|peanut"), ("tree-nut", r"cashew|almond|gajus"), ("sesame", r"bijan|sesame"),
    ("beans", r"kacang|bean|lentil|dhal|dal"), ("root", r"ubi|keledek|tapioca|cassava|potato|yam"),
    ("fruit", r"pisang|banana|durian|mango|jackfruit|nangka|pineapple|nanas|fruit"),
    ("jelly", r"agar|jelly|gelatin"), ("vegetable", r"timun|cucumber|kangkung|taugeh|sprout|cabbage|kubis|sayur|vegetable|bean ?sprout|carrot|lettuce"),
    ("leaf", r"pandan|daun|leaf|leaves|herb|coriander|ketumbar|basil|mint"),
]
ICON_GUESSES = [(name, re.compile(pattern, re.I)) for name, pattern in ICON_GUESSES]


class Ingredient(BaseModel):
    name: str
    allergens: Annotated[List[str], BeforeValidator(clean_allergens)] = Field(default_factory=list)
    has: Annotated[List[str], BeforeValidator(clean_has)] = Field(default_factory=list)
    icon: str = ""

    @model_validator(mode="after")
    def flag_from_name(self):
        flags = set(self.has)
        for pattern, adds in NAME_FLAGS:
            if pattern.search(self.name):
                flags |= adds
        self.has = sorted(flags)
        if self.icon not in ICON_NAMES:
            self.icon = next((name for name, pattern in ICON_GUESSES if pattern.search(self.name)), "leaf")
        return self


class VendorQuestion(BaseModel):
    malay: str
    english: str


class ScanResult(BaseModel):
    name: str
    description: str = ""
    otherGuesses: List[str] = Field(default_factory=list)
    ingredients: List[Ingredient] = Field(default_factory=list)
    halal: Annotated[Literal["friendly", "not", "unsure"], one_of({"friendly", "not", "unsure"}, "unsure")] = "unsure"
    has: Annotated[List[str], BeforeValidator(clean_has)] = Field(default_factory=list)  # whole dish, incl. ingredients
    spice: Annotated[Literal["none", "mild", "hot"], one_of({"none", "mild", "hot"}, "mild")] = "none"
    vendorQuestion: VendorQuestion

    @model_validator(mode="after")
    def combine_has(self):
        flags = set(self.has)
        for ing in self.ingredients:
            flags |= set(ing.has)
        self.has = sorted(flags)
        if {"pork", "alcohol"} & flags:
            self.halal = "not"
        return self


class NotFoodError(Exception):
    pass


PROMPT = """Identify the Malaysian food in this photo for an international student.
Reply with ONLY compact JSON in this shape:
{"name":"Nasi Lemak Ayam","description":"Coconut rice with chicken · Has meat","otherGuesses":["Nasi Kerabu"],
"ingredients":[{"name":"Fried chicken","icon":"chicken","has":["meat"]},{"name":"Coconut rice","icon":"rice","allergens":["coconut"]},
{"name":"Peanuts","icon":"peanut","allergens":["peanuts"]},{"name":"Ikan bilis","icon":"anchovies","allergens":["fish"]},{"name":"Cucumber","icon":"vegetable"}],
"halal":"friendly","spice":"mild",
"vendorQuestion":{"malay":"Sambal ni pedas tak?","english":"Is the sambal spicy?"}}
Rules:
- description: very short type · diet tag (e.g. "Vegetarian", "Has meat"). otherGuesses: at most 2.
- ingredients: the 4 to 7 main ones, including any meat. "name" is the specific ingredient (e.g. "Lemongrass",
  "Shallots"), never a category. "icon" is the closest of:
  ICON_LIST
  Then add only what applies:
  "allergens" with these keys: peanuts, treeNuts, egg, milk, gluten, soy, fish, shellfish, sesame, coconut
  (santan = coconut, ikan bilis = fish, belacan = shellfish, soy sauce = soy + gluten);
  "has" with any of: "meat" (any meat or poultry), "beef", "pork", "alcohol". Fish and seafood are not meat.
- halal: "friendly" (no pork or alcohol usually), "not", or "unsure".
- spice: "none" (no chilli), "mild" (a little chilli, most people are fine) or "hot" (clearly spicy:
  sambal-heavy, masak merah, asam pedas, spicy curry, mee kari, cili padi).
- vendorQuestion: one short casual question in Bahasa Malaysia to ask the vendor, plus English.
If it is not food, reply {"name":"Not food"}.""".replace("ICON_LIST", ", ".join(ICON_NAMES))


def build_prompt(needs: str) -> str:
    if not needs:
        return PROMPT
    return PROMPT + f"\nThe student's food needs: {needs}. Make the vendor question about the most relevant one."


client = AsyncOpenAI(
    base_url=ILMU_BASE_URL,
    api_key=os.environ["ILMU_API_KEY"],
    timeout=30,
)
MODEL = os.environ.get("ILMU_MODEL", "ilmu-v3.1")


# 64x64 grey PNG for the warm-up call.
WARMUP_IMAGE = (
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAAS0lEQVR42u3PMQ0AAAwDoEqv9ErYvQQckD4XAQEB"
    "AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAYHLAB8+AWnmfUycAAAAAElFTkSuQmCC"
)


async def warm_up() -> None:
    """ILMU is slow (10-18s) on the first call after a few idle minutes. A tiny image call wakes it up."""
    await client.chat.completions.create(
        model=MODEL,
        max_tokens=1,
        messages=[{
            "role": "user",
            "content": [{"type": "text", "text": "Hi"}, {"type": "image_url", "image_url": {"url": WARMUP_IMAGE}}],
        }],
    )


async def analyze_food(image: bytes, content_type: str, needs: str = "") -> ScanResult:
    data_url = f"data:{content_type};base64,{base64.b64encode(image).decode()}"
    response = await client.chat.completions.create(
        model=MODEL,
        temperature=0.2,
        max_tokens=700,
        response_format={"type": "json_object"},
        messages=[{
            "role": "user",
            "content": [
                {"type": "text", "text": build_prompt(needs)},
                {"type": "image_url", "image_url": {"url": data_url}},
            ],
        }],
    )
    data = json.loads(response.choices[0].message.content or "{}")
    if str(data.get("name", "")).strip().lower() in ("", "not food"):
        raise NotFoodError()
    return ScanResult.model_validate(data)
