// Segmented recorder.
//
// A single MediaRecorder only produces a valid, playable file when it is stopped:
// timeslice chunks of a long recording are NOT standalone files. So every
// SEGMENT_MS we stop the recorder and start a fresh one on the same mic stream.
// Each finished segment is a complete audio file, kept in memory.

export const SEGMENT_MS = 120_000; // ~2 min, safely under the 180 s / 25 MB limits

const CANDIDATE_TYPES = [
  "audio/webm;codecs=opus", // Chrome, Edge, Firefox, Android
  "audio/webm",
  "audio/mp4", // Safari / iOS
  "audio/ogg;codecs=opus",
];

export function pickMimeType() {
  if (typeof MediaRecorder === "undefined") return null;
  return CANDIDATE_TYPES.find((t) => MediaRecorder.isTypeSupported(t)) ?? "";
}

export function extensionFor(mimeType = "") {
  if (mimeType.includes("webm")) return "webm";
  if (mimeType.includes("ogg")) return "ogg";
  if (mimeType.includes("mp4")) return "m4a";
  return "webm";
}

export class SegmentedRecorder {
  constructor({ segmentMs = SEGMENT_MS } = {}) {
    this.segmentMs = segmentMs;
    this.mimeType = pickMimeType();
    this.segments = []; // Blobs, in order
    this.stream = null;
    this.recorder = null;
    this.timer = null;
    this.active = false;
  }

  async start() {
    this.segments = [];
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.active = true;
    this.#startSegment();
  }

  #startSegment() {
    const options = this.mimeType ? { mimeType: this.mimeType } : undefined;
    const recorder = new MediaRecorder(this.stream, options);
    const chunks = [];
    this.recorder = recorder;

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };

    recorder.onstop = () => {
      if (chunks.length) {
        this.segments.push(new Blob(chunks, { type: recorder.mimeType || this.mimeType || "audio/webm" }));
      }
      if (this.active) {
        this.#startSegment(); // rolled over: keep recording
      } else {
        this.stream.getTracks().forEach((t) => t.stop());
        this._resolveStop?.(this.segments);
      }
    };

    recorder.start();
    this.timer = setTimeout(() => {
      if (recorder.state === "recording") recorder.stop(); // onstop starts the next one
    }, this.segmentMs);
  }

  /** Stops recording and resolves with all segments (Blob[]). */
  stop() {
    return new Promise((resolve) => {
      this._resolveStop = resolve;
      this.active = false;
      clearTimeout(this.timer);
      if (this.recorder.state === "recording") this.recorder.stop();
      else resolve(this.segments);
    });
  }
}
