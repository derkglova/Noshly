// Talks to the FastAPI backend. Vite forwards /api/* to localhost:8000 (see vite.config.js).

export class ScanError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.status = status; // 422 = not food
  }
}

// photo: File or Blob. needs: plain text like "Halal only; allergic to Peanuts".
// crop: optional { x, y, w, h } in image pixels; only that part is sent to ILMU.
export async function scanPhoto(photo, needs, signal, crop) {
  const body = new FormData();
  body.append("photo", await shrink(photo, crop), "photo.jpg");
  body.append("needs", needs);

  let res;
  try {
    res = await fetch("/api/scan", { method: "POST", body, signal });
  } catch (e) {
    if (e.name === "AbortError") throw e;
    throw new ScanError("Can't reach the server. Check your connection and try again.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ScanError(typeof data.detail === "string" ? data.detail : "Something went wrong. Try again.", res.status);
  }
  return data;
}

// Phone photos are often 5+ MB. Crop (if given) and resize to max 1280px JPEG: faster upload, same result.
async function shrink(file, crop, maxSide = 1280) {
  try {
    const img = await createImageBitmap(file);
    const { x = 0, y = 0, w = img.width, h = img.height } = crop || {};
    const scale = Math.min(1, maxSide / Math.max(w, h));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    canvas.getContext("2d").drawImage(img, x, y, w, h, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  } catch {
    return file; // browser can't decode it here; let the server decide
  }
}
