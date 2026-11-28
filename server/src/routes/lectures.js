import { Router } from "express";
import multer from "multer";
import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { lectures } from "../db/schema.js";
import { summarize } from "../services/addis.js";
import { transcribeSaar } from "../services/saar-asr.js";

const router = Router();

// Segments are small (~2 min each), so keep them in memory. Nothing hits disk.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024, files: 100 },
});

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function extFor(mimetype = "") {
  if (mimetype.includes("webm")) return "webm";
  if (mimetype.includes("ogg")) return "ogg";
  if (mimetype.includes("mp4") || mimetype.includes("m4a") || mimetype.includes("aac")) return "m4a";
  if (mimetype.includes("mpeg") || mimetype.includes("mp3")) return "mp3";
  if (mimetype.includes("wav")) return "wav";
  return "webm";
}

const fail = (res, status, code, message, extra = {}) =>
  res.status(status).json({ error: { code, message }, ...extra });

// POST /api/lectures  (multipart: title, audio[] in recording order)
router.post("/", upload.array("audio", 100), async (req, res) => {
  const files = req.files ?? [];
  if (files.length === 0) {
    return fail(res, 400, "NO_AUDIO", "Send at least one file in the `audio` field.");
  }

  const title = (req.body?.title || "").trim() || "Untitled lecture";
  const [lecture] = await db.insert(lectures).values({ title }).returning();
  const markFailed = (patch = {}) =>
    db.update(lectures).set({ ...patch, status: "failed" }).where(eq(lectures.id, lecture.id)).returning();

  try {
    // Sequential on purpose: keeps order and stays under Addis concurrency limits.
    const parts = [];
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      const text = await transcribeSaar(f.buffer, {
        filename: `segment-${String(i + 1).padStart(3, "0")}.${extFor(f.mimetype)}`,
        mimetype: f.mimetype,
      });
      parts.push(text);
    }
    const transcript = parts.filter(Boolean).join("\n\n");

    if (!transcript) {
      const [failed] = await markFailed();
      return fail(res, 422, "EMPTY_TRANSCRIPT", "No speech was recognized in the recording.", { lecture: failed });
    }

    // Save the transcript first so it is not lost if summarizing fails.
    await db.update(lectures).set({ transcript }).where(eq(lectures.id, lecture.id));

    let summary;
    try {
      summary = await summarize(transcript);
    } catch (err) {
      console.error("Summary failed:", err.message);
      const [failed] = await markFailed(); // row keeps the transcript
      return fail(res, 502, "SUMMARY_FAILED", err.message, { lecture: failed });
    }

    const [done] = await db
      .update(lectures)
      .set({ summary, status: "done" })
      .where(eq(lectures.id, lecture.id))
      .returning();
    return res.status(201).json(done);
  } catch (err) {
    console.error("Processing failed:", err.message); // message only, never headers/keys
    const [failed] = await markFailed();
    return fail(res, 502, err.code || "PROCESSING_FAILED", err.message, { lecture: failed });
  }
});

// GET /api/lectures/:id
router.get("/:id", async (req, res) => {
  if (!UUID_RE.test(req.params.id)) {
    return fail(res, 400, "BAD_ID", "Invalid lecture id.");
  }
  const [lecture] = await db.select().from(lectures).where(eq(lectures.id, req.params.id));
  if (!lecture) return fail(res, 404, "NOT_FOUND", "Lecture not found.");
  res.json(lecture);
});

export default router;
