// Talks to the FastAPI backend. Vite forwards /api/* to localhost:8000 (see vite.config.js).

export async function scanPhoto(file, signal) {
  const body = new FormData();
  body.append("photo", await shrink(file), "photo.jpg");

  let res;
  try {
    res = await fetch("/api/scan", { method: "POST", body, signal });
  } catch (e) {
    if (e.name === "AbortError") throw e;
    throw new Error("Can't reach the server. Is the backend running?");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(typeof data.detail === "string" ? data.detail : "Something went wrong. Try again.");
  }
  return data;
}

// Phone photos are often 5+ MB. Resize to max 1280px JPEG: faster upload, same result.
async function shrink(file, maxSide = 1280) {
  try {
    const img = await createImageBitmap(file);
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  } catch {
    return file; // browser can't decode it here; let the server decide
  }
}
