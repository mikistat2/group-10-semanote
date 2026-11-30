import { extensionFor } from "./recorder.js";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
const apiUrl = (path) => `${API_BASE_URL}${path}`;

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
    res = await fetch(apiUrl("/api/lectures"), { method: "POST", body: form });
  } catch {
    throw { message: "Could not reach the server. Is it running?" };
  }

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw { message: body?.error?.message || `Server error (${res.status})`, lecture: body?.lecture };
  }
  return body;
}

export async function listLectures() {
  const res = await fetch(apiUrl("/api/lectures"));
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.error?.message || `Server error (${res.status})`);
  return body;
}

export async function generateLectureRevision(id) {
  const res = await fetch(apiUrl(`/api/lectures/${encodeURIComponent(id)}/revision`), { method: "POST" });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.error?.message || `Server error (${res.status})`);
  return body;
}
