"""API tests that run without an ILMU key: analyze_food is monkeypatched."""
import os

os.environ.setdefault("ILMU_API_KEY", "test-key")  # ilmu.py requires one at import time

import pytest
from fastapi.testclient import TestClient

import main
from ilmu import Ingredient, ScanResult, VendorQuestion

client = TestClient(main.app)

# 1x1 white JPEG (a real, decodable file).
JPEG = bytes.fromhex(
    "ffd8ffe000104a46494600010100000100010000"
    "ffdb004300ffffffffffffffffffffffffffffffffffffffffffffffffffffffff"
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"
    "c000060110001100011100011000ffd9"
)


def fake_scan_result():
    return ScanResult(
        name="Nasi Lemak",
        description="Coconut rice with chicken",
        ingredients=[Ingredient(name="Fried chicken", icon="chicken", has=["meat"])],
        halal="friendly",
        spice="mild",
        has=["meat"],
        vendorQuestion=VendorQuestion(malay="Pedas tak?", english="Is it spicy?"),
    )


def test_health():
    r = client.get("/api/health")
    assert r.status_code == 200
    assert r.json() == {"ok": True}


def test_scan_rejects_text_file():
    r = client.post("/api/scan", files={"photo": ("notes.txt", b"hello", "text/plain")})
    assert r.status_code == 415


def test_scan_rejects_oversized_photo():
    r = client.post(
        "/api/scan",
        files={"photo": ("big.jpg", b"\x00" * (10 * 1024 * 1024 + 1), "image/jpeg")},
    )
    assert r.status_code == 413


def test_scan_returns_result(monkeypatch):
    async def fake_analyze_food(image, content_type, needs=""):
        return fake_scan_result()

    monkeypatch.setattr(main, "analyze_food", fake_analyze_food)
    r = client.post("/api/scan", files={"photo": ("photo.jpg", JPEG, "image/jpeg")})
    assert r.status_code == 200
    body = r.json()
    assert body["name"] == "Nasi Lemak"
    assert body["halal"] == "friendly"
    assert body["ingredients"][0]["name"] == "Fried chicken"
    assert body["vendorQuestion"]["english"] == "Is it spicy?"
