import { extensionFor } from "./recorder.js";

/** Uploads all segments (in order) and returns the lecture JSON. Throws {message, lecture?}. */
export async function createLecture(title, segments) {
  const form = new FormData();
  form.append("title", title);
  segments.forEach((blob, i) => {
    const name = `segment-${String(i + 1).padStart(3, "0")}.${extensionFor(blob.type)}`;
    form.append("audio", blob, name);
  });

  let res;
  try {
    res = await fetch("/api/lectures", { method: "POST", body: form });
  } catch {
    throw { message: "Could not reach the server. Is it running?" };
  }

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw { message: body?.error?.message || `Server error (${res.status})`, lecture: body?.lecture };
  }
  return body;
}
