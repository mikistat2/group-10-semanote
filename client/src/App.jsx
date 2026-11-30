import { useEffect, useRef, useState } from "react";
import { SegmentedRecorder, pickMimeType } from "./recorder.js";
import { createLecture, generateLectureRevision, listLectures } from "./api.js";

const fmt = (seconds) => {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const remainder = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${remainder}`;
};

const cybersecurityDemo = {
  id: "cybersecurity-demo",
  title: "የሳይበር ደህንነት መግቢያ",
  artwork: "security",
  summary: `የሳይበር ደህንነት ኮምፒውተሮችን፣ ኔትወርኮችን፣ አፕሊኬሽኖችን፣ መረጃዎችን እና ተጠቃሚዎችን ከዲጂታል ጥቃቶች፣ ያልተፈቀደ መዳረሻ፣ ጉዳት ወይም መስተጓጎል የመጠበቅ ልምምድ ነው።

ዋና ዋና ምድቦች፡-
• የአውታረ መረብ ደህንነት፡ የአውታረ መረብ ግንኙነቶችን እና ትራፊክን ይጠብቃል።
• የመተግበሪያ ደህንነት፡ ሶፍትዌርን ከተጋላጭነት ይጠብቃል።
• የመረጃ ደህንነት፡ የውሂብ ሚስጥራዊነትን፣ ታማኝነትን እና ተገኝነትን ይጠብቃል።
• የደመና ደህንነት፡ የደመና ስርዓቶችን እና መረጃዎችን ይጠብቃል።
• የመጨረሻ ነጥብ ደህንነት፡ እንደ ስልኮች እና ላፕቶፖች ያሉ መሳሪያዎችን ይጠብቃል።
• የአሠራር ደህንነት፡ በድርጅቶች የሚጠቀሙባቸውን ሂደቶች እና ሂደቶች ይቆጣጠራል።
• የማንነት እና የመዳረሻ አስተዳደር፡ ተጠቃሚዎችን ያረጋግጣል እና ፈቃዶቻቸውን ይገድባል።
• የአደጋ ማገገሚያ እና የንግድ ቀጣይነት፡ ከአደጋ በኋላ ስርዓቶችን ወደነበረበት ይመልሳል።

የተለመዱ ስጋቶች ማልዌር፣ ፊሺንግ፣ ራንሰምዌር፣ ማህበራዊ ምህንድስና፣ የአገልግሎት መከልከል ጥቃቶች፣ የይለፍ ቃል ጥቃቶች፣ የውስጥ አደጋዎች፣ የውሂብ ጥሰቶች እና የተጋላጭነት ብዝበዛን ያካትታሉ።

ዋና የደህንነት መርሆዎች፡-
• ሚስጥራዊነት፡ የተፈቀደላቸው ሰዎች ብቻ መረጃ ማግኘት ይችላሉ።
• ታማኝነት፡ መረጃ ትክክለኛ እና ያልተሻሻለ ሆኖ ይቆያል።
• ተገኝነት፡ የተፈቀደላቸው ተጠቃሚዎች አስፈላጊ በሚሆንበት ጊዜ ስርዓቶችን መድረስ ይችላሉ።
• ዝቅተኛ መብት፡ ተጠቃሚዎች የሚያስፈልጋቸውን መዳረሻ ብቻ ያገኛሉ።
• በጥልቀት መከላከል፡ በርካታ የደህንነት ንብርብሮች ንብረቶችን ይጠብቃሉ።

መሰረታዊ የመከላከያ ልምዶች ጠንካራ ልዩ የይለፍ ቃሎችን፣ ባለብዙ ደረጃ ማረጋገጫን፣ የሶፍትዌር ዝመናዎችን፣ ምትኬዎችን፣ የአውታረ መረብ ክትትልን፣ የጸረ-ቫይረስ መሳሪያዎችን፣ ፋየርዎሎችን፣ ምስጠራን፣ የደህንነት ግንዛቤ ስልጠናን እና የአደጋ ምላሽ እቅድን ያካትታሉ።`,
  transcript: `የሳይበር ደህንነት መግቢያ

የሳይበር ደህንነት ኮምፒውተሮችን፣ ኔትወርኮችን፣ አፕሊኬሽኖችን፣ መረጃዎችን እና ተጠቃሚዎችን ከዲጂታል ጥቃቶች፣ ያልተፈቀደ መዳረሻ፣ ጉዳት ወይም መስተጓጎል የመጠበቅ ልምምድ ነው።

ዋና ዋና ምድቦች፡-
• የአውታረ መረብ ደህንነት፡ የአውታረ መረብ ግንኙነቶችን እና ትራፊክን ይጠብቃል።
• የመተግበሪያ ደህንነት፡ ሶፍትዌርን ከተጋላጭነት ይጠብቃል።
• የመረጃ ደህንነት፡ የውሂብ ሚስጥራዊነትን፣ ታማኝነትን እና ተገኝነትን ይጠብቃል።
• የደመና ደህንነት፡ የደመና ስርዓቶችን እና መረጃዎችን ይጠብቃል።
• የመጨረሻ ነጥብ ደህንነት፡ እንደ ስልኮች እና ላፕቶፖች ያሉ መሳሪያዎችን ይጠብቃል።
• የአሠራር ደህንነት፡ በድርጅቶች የሚጠቀሙባቸውን ሂደቶች እና ሂደቶች ይቆጣጠራል።
• የማንነት እና የመዳረሻ አስተዳደር፡ ተጠቃሚዎችን ያረጋግጣል እና ፈቃዶቻቸውን ይገድባል።
• የአደጋ ማገገሚያ እና የንግድ ቀጣይነት፡ ከአደጋ በኋላ ስርዓቶችን ወደነበረበት ይመልሳል።

የተለመዱ ስጋቶች ማልዌር፣ ፊሺንግ፣ ራንሰምዌር፣ ማህበራዊ ምህንድስና፣ የአገልግሎት መከልከል ጥቃቶች፣ የይለፍ ቃል ጥቃቶች፣ የውስጥ አደጋዎች፣ የውሂብ ጥሰቶች እና የተጋላጭነት ብዝበዛን ያካትታሉ።

ዋና የደህንነት መርሆዎች፡-
• ሚስጥራዊነት፡ የተፈቀደላቸው ሰዎች ብቻ መረጃ ማግኘት ይችላሉ።
• ታማኝነት፡ መረጃ ትክክለኛ እና ያልተሻሻለ ሆኖ ይቆያል።
• ተገኝነት፡ የተፈቀደላቸው ተጠቃሚዎች አስፈላጊ በሚሆንበት ጊዜ ስርዓቶችን መድረስ ይችላሉ።
• ዝቅተኛ መብት፡ ተጠቃሚዎች የሚያስፈልጋቸውን መዳረሻ ብቻ ያገኛሉ።
• በጥልቀት መከላከል፡ በርካታ የደህንነት ንብርብሮች ንብረቶችን ይጠብቃሉ።

መሰረታዊ የመከላከያ ልምዶች ጠንካራ ልዩ የይለፍ ቃሎችን፣ ባለብዙ ደረጃ ማረጋገጫን፣ የሶፍትዌር ዝመናዎችን፣ ምትኬዎችን፣ የአውታረ መረብ ክትትልን፣ የጸረ-ቫይረስ መሳሪያዎችን፣ ፋየርዎሎችን፣ ምስጠራን፣ የደህንነት ግንዛቤ ስልጠናን እና የአደጋ ምላሽ እቅድን ያካትታሉ።`,
};

const DEMO_HISTORY_SEEDS = [
  {
    id: "sample-internet-foundations",
    title: "የበይነመረብ መሠረቶች",
    artwork: "general",
    date: "Nov 26, 2026",
    summary: `በይነመረብ በዓለም ዙሪያ ያሉ ኮምፒውተሮችንና ኔትወርኮችን የሚያገናኝ ዓለም አቀፍ ስርዓት ነው።

ድረ-ገጾች፣ ኢሜይል፣ የቪዲዮ ጥሪ እና የፋይል ማጋራት በዚህ ግንኙነት ላይ የሚመሠረቱ አገልግሎቶች ናቸው።

መረጃዎች በትንንሽ ክፍሎች ተከፍለው በኔትወርክ ላይ ይጓዛሉ፣ ከዚያም በመድረሻቸው ይሰበሰባሉ።`,
    transcript: `የበይነመረብ መሠረቶች

በይነመረብ በዓለም ዙሪያ ያሉ ኮምፒውተሮችንና ኔትወርኮችን የሚያገናኝ ዓለም አቀፍ ስርዓት ነው።

ድረ-ገጾች፣ ኢሜይል፣ የቪዲዮ ጥሪ እና የፋይል ማጋራት በዚህ ግንኙነት ላይ የሚመሠረቱ አገልግሎቶች ናቸው። መረጃዎች በትንንሽ ክፍሎች ተከፍለው በኔትወርክ ላይ ይጓዛሉ እና በመድረሻቸው ይሰበሰባሉ።`,
  },
  {
    id: "sample-effective-learning",
    title: "ውጤታማ የመማር ልምዶች",
    artwork: "general",
    date: "Nov 24, 2026",
    summary: `ውጤታማ መማር ግልጽ ግብ በማውጣት እና ትምህርቱን በአጭር ክፍሎች በመከፋፈል ይጀምራል።

ከማንበብ በኋላ መረጃውን በራስዎ ቃላት መድገም እና የተማሩትን በተግባር ላይ ማዋል ማስታወስን ያጠናክራል።

አጭር እረፍት፣ ቋሚ የመማር ጊዜ እና በቂ እንቅልፍ ትኩረትን ይጨምራሉ።`,
    transcript: `ውጤታማ የመማር ልምዶች

ውጤታማ መማር ግልጽ ግብ በማውጣት እና ትምህርቱን በአጭር ክፍሎች በመከፋፈል ይጀምራል።

ከማንበብ በኋላ መረጃውን በራስዎ ቃላት መድገም፣ የተማሩትን በተግባር ላይ ማዋል፣ አጭር እረፍት ማድረግ እና ቋሚ የመማር ጊዜ መኖር ይረዳሉ። በቂ እንቅልፍም ትኩረትን እና ማስታወስን ያጠናክራል።`,
  },
];

const initialNotes = [];
const HISTORY_STORAGE_KEY = "sema-note-history";
const WAVEFORM_IDLE = [0.18, 0.3, 0.42, 0.26, 0.58, 0.36, 0.22, 0.46, 0.68, 0.35, 0.24, 0.52, 0.31, 0.74, 0.43, 0.25, 0.48, 0.62, 0.32, 0.2, 0.44, 0.71, 0.38, 0.24, 0.54, 0.33, 0.63, 0.4, 0.22, 0.47, 0.68, 0.34, 0.2, 0.51, 0.37, 0.61, 0.28, 0.46, 0.7, 0.32, 0.22, 0.5, 0.36, 0.64, 0.28, 0.44, 0.6, 0.25];

const DEMO_STREAM_TEXT = `${cybersecurityDemo.title}\n\n${cybersecurityDemo.summary.split("\n\n")[0]}`;
const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

const pageFromHash = () => (window.location.hash === "#/history" ? "history" : "recorder");

function parseRevisions(value) {
  if (!value) return [];
  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function backendNote(lecture) {
  return {
    id: lecture.id,
    title: lecture.title || "Untitled lecture",
    artwork: "general",
    date: lecture.createdAt ? new Date(lecture.createdAt).toLocaleString() : "Just now",
    summary: lecture.summary || "",
    transcript: lecture.transcript || "",
    revisions: parseRevisions(lecture.revisions),
  };
}

function Icon({ name, size = 20 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  if (name === "wave") {
    return <svg {...common}><path d="M3 12h2l2-6 4 12 3-9 2 6 2-3h3" /></svg>;
  }
  if (name === "search") {
    return <svg {...common}><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></svg>;
  }
  if (name === "arrow") {
    return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
  }
  if (name === "mic") {
    return <svg {...common}><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-4 0h8" /></svg>;
  }
  if (name === "spark") {
    return <svg {...common}><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" /></svg>;
  }
  return null;
}

function NoteArtwork({ variant = "security", className = "" }) {
  const security = variant === "security";
  return (
    <div className={`note-artwork ${security ? "artwork-security" : "artwork-general"} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 260 160" fill="none">
        <circle cx="206" cy="40" r="54" fill="currentColor" opacity=".09" />
        <circle cx="42" cy="137" r="44" fill="currentColor" opacity=".1" />
        <path d="M30 43h200M30 117h200" stroke="currentColor" opacity=".1" />
        {security ? (
          <>
            <path d="M130 31 171 47v30c0 25-16 42-41 54-25-12-41-29-41-54V47l41-16Z" fill="currentColor" opacity=".17" />
            <path d="M130 42 160 54v23c0 19-11 32-30 42-19-10-30-23-30-42V54l30-12Z" stroke="currentColor" strokeWidth="2" opacity=".8" />
            <rect x="117" y="68" width="26" height="21" rx="5" fill="currentColor" opacity=".82" />
            <path d="M123 68v-5a7 7 0 0 1 14 0v5" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="130" cy="78" r="2" fill="white" />
            <path d="M60 75h25m90 0h25M75 64v22m110-22v22" stroke="currentColor" strokeWidth="2" opacity=".4" />
            <circle cx="61" cy="75" r="4" fill="currentColor" opacity=".65" />
            <circle cx="199" cy="75" r="4" fill="currentColor" opacity=".65" />
          </>
        ) : (
          <>
            <path d="m74 89 39-35 33 25 40-35" stroke="currentColor" strokeWidth="3" opacity=".68" />
            <circle cx="74" cy="89" r="7" fill="currentColor" opacity=".5" />
            <circle cx="113" cy="54" r="7" fill="currentColor" opacity=".65" />
            <circle cx="146" cy="79" r="7" fill="currentColor" opacity=".5" />
            <circle cx="186" cy="44" r="7" fill="currentColor" opacity=".8" />
            <path d="M76 110h108" stroke="currentColor" strokeWidth="2" opacity=".25" />
          </>
        )}
      </svg>
      <span>{security ? "FIELD NOTES / 01" : "AUDIO NOTES"}</span>
    </div>
  );
}

function VoiceVisualizer({ stream, active }) {
  const [levels, setLevels] = useState(WAVEFORM_IDLE);

  useEffect(() => {
    if (!active || !stream) {
      setLevels(WAVEFORM_IDLE);
      return undefined;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return undefined;

    const context = new AudioContextClass();
    const analyser = context.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.78;
    const source = context.createMediaStreamSource(stream);
    source.connect(analyser);
    const spectrum = new Uint8Array(analyser.frequencyBinCount);
    let frameId;
    let lastPaint = 0;

    context.resume().catch(() => {});
    const sample = (timestamp) => {
      frameId = requestAnimationFrame(sample);
      if (timestamp - lastPaint < 48) return;
      lastPaint = timestamp;
      analyser.getByteFrequencyData(spectrum);
      const next = Array.from({ length: 48 }, (_, index) => {
        const from = Math.floor((index / 48) * spectrum.length);
        const to = Math.max(from + 1, Math.floor(((index + 1) / 48) * spectrum.length));
        let total = 0;
        for (let bin = from; bin < to; bin += 1) total += spectrum[bin];
        const energy = total / (to - from) / 255;
        return Math.max(0.06, Math.min(1, 0.06 + energy * 2.5));
      });
      setLevels(next);
    };
    frameId = requestAnimationFrame(sample);

    return () => {
      cancelAnimationFrame(frameId);
      source.disconnect();
      analyser.disconnect();
      context.close().catch(() => {});
    };
  }, [active, stream]);

  return (
    <div className={`voice-visualizer ${active ? "is-live" : ""}`} role="img" aria-label={active ? "Live microphone frequency visualization" : "Audio waveform"}>
      {levels.map((level, index) => (
        <span
          key={index}
          className="wave-bar"
          style={{ "--bar-level": level, "--bar-height": `${Math.round(level * 55 + 4)}px`, "--bar-index": index }}
        />
      ))}
    </div>
  );
}

function NoteCard({ note, index, selected, onSelect }) {
  const preview = (note.summary || note.transcript || "").split("\n").find((line) => line.trim()) || "No summary yet.";
  return (
    <button
      className={`note-row ${selected ? "is-selected" : ""}`}
      onClick={onSelect}
      style={{ "--row-index": index }}
      aria-pressed={selected}
    >
      <NoteArtwork variant={note.artwork} className="note-row-art" />
      <span className="note-row-copy">
        <span className="note-row-title">{note.title || "Untitled lecture"}</span>
        <span className="note-row-preview">{preview}</span>
        <span className="note-row-date">{note.date || "Just now"}</span>
      </span>
      <span className="note-row-arrow"><Icon name="arrow" size={18} /></span>
    </button>
  );
}

function ResultCard({ heading, text }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="result-card">
      <div className="result-card-heading">
        <h3>{heading}</h3>
        <button className="copy-button" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
      </div>
      <p className="font-ethiopic result-text">{text}</p>
    </section>
  );
}

function RevisionCards({ cards }) {
  if (!cards?.length) return null;
  return (
    <section className="revision-section">
      <h3>AI revision cards</h3>
      <div className="revision-grid">
        {cards.map((card, index) => (
          <details className="revision-card" key={`${card.question}-${index}`}>
            <summary>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong className="font-ethiopic" lang="am">{card.question}</strong>
            </summary>
            <p className="font-ethiopic" lang="am">{card.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [title, setTitle] = useState("");
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [phase, setPhase] = useState("idle");
  const [notes, setNotes] = useState(initialNotes);
  const [latestNote, setLatestNote] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [historyReady, setHistoryReady] = useState(false);
  const [historyError, setHistoryError] = useState("");
  const [error, setError] = useState("");
  const [processingStatus, setProcessingStatus] = useState("");
  const [processingPreview, setProcessingPreview] = useState("");
  const [page, setPage] = useState(pageFromHash);
  const [historySearch, setHistorySearch] = useState("");
  const [stream, setStream] = useState(null);
  const [revisionLoading, setRevisionLoading] = useState(false);
  const [revisionError, setRevisionError] = useState("");
  const recorderRef = useRef(null);
  const tickRef = useRef(null);
  const unsupported = pickMimeType() === null || !navigator.mediaDevices?.getUserMedia;
  const searchTerm = historySearch.trim().toLocaleLowerCase();
  const visibleNotes = notes.filter((note) =>
    `${note.title || ""}\n${note.summary || ""}\n${note.transcript || ""}`.toLocaleLowerCase().includes(searchTerm)
  );
  const selectedNote = visibleNotes.find((note) => note.id === selectedId) || visibleNotes[0];

  useEffect(() => () => clearInterval(tickRef.current), []);

  useEffect(() => {
    const handleHashChange = () => setPage(pageFromHash());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function loadHistory() {
      let savedNotes = [];
      try {
        const saved = window.localStorage.getItem(HISTORY_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (!Array.isArray(parsed) || parsed.some((note) => !note || typeof note.id !== "string")) {
            throw new Error("Saved history has an invalid format.");
          }
          savedNotes = parsed;
        }
      } catch (err) {
        console.error("Could not load note history:", err.message);
      }

      try {
        const lectures = await listLectures();
        if (cancelled) return;
        const backendNotes = lectures.filter((lecture) => lecture.status === "done").map(backendNote);
        const ids = new Set([...backendNotes.map((note) => note.id), ...savedNotes.map((note) => note.id)]);
        const history = [
          ...backendNotes,
          ...savedNotes.filter((note) => !backendNotes.some((backend) => backend.id === note.id)),
          ...DEMO_HISTORY_SEEDS.filter((note) => !ids.has(note.id)),
        ];
        setNotes(history);
        setSelectedId(history[0]?.id || null);
      } catch (err) {
        if (cancelled) return;
        console.warn("Backend history unavailable:", err.message);
        const ids = new Set(savedNotes.map((note) => note.id));
        const history = [...savedNotes, ...DEMO_HISTORY_SEEDS.filter((note) => !ids.has(note.id))];
        setNotes(history);
        setSelectedId(history[0]?.id || null);
        setHistoryError("Server history is unavailable. Showing notes stored on this device.");
      } finally {
        if (!cancelled) setHistoryReady(true);
      }
    }
    loadHistory();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!historyReady) return;
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(notes));
    } catch (err) {
      console.error("Could not save note history:", err.message);
      setHistoryError("History could not be saved in this browser. Keep this page open to access your notes.");
    }
  }, [historyReady, notes]);

  async function startRecording() {
    setError("");
    setElapsed(0);
    setLatestNote(null);
    try {
      const recorder = new SegmentedRecorder();
      await recorder.start();
      recorderRef.current = recorder;
      setStream(recorder.stream);
      setRecording(true);
      setPhase("recording");
      tickRef.current = setInterval(() => setElapsed((seconds) => seconds + 1), 1000);
    } catch (err) {
      setPhase("error");
      setError(
        err?.name === "NotAllowedError"
          ? "Microphone permission was denied. Allow it in your browser settings and try again."
          : `Could not start recording: ${err?.message || "unknown error"}`
      );
    }
  }

  async function stopRecording() {
    clearInterval(tickRef.current);
    setRecording(false);
    setStream(null);
    setPhase("uploading");
    setProcessingStatus("Listening to your recording…");
    setProcessingPreview("");
    setError("");
    setHistorySearch("");

    let segments;
    try {
      segments = await recorderRef.current.stop();
      recorderRef.current = null;
    } catch (err) {
      recorderRef.current = null;
      setPhase("error");
      setError(`Could not finish recording: ${err?.message || "unknown error"}`);
      return;
    }

    if (segments.length === 0) {
      setPhase("error");
      setError("Nothing was recorded.");
      return;
    }

    setProcessingStatus("Transcribing the audio in Amharic…");
    setProcessingPreview("ጽሑፍ እየተሰራ ነው");

    try {
      const lecture = await createLecture(title.trim(), segments);
      setProcessingStatus("Generating an AI summary…");
      const note = backendNote(lecture);
      setNotes((current) => [note, ...current.filter((item) => item.id !== note.id)]);
      setLatestNote(note);
      setSelectedId(note.id);
      setTitle("");
      setPhase("done");
      setError("");
    } catch (err) {
      const failedLecture = err?.lecture;
      setPhase("error");
      setError(err?.message || "The recording could not be processed.");
      if (failedLecture?.id) {
        setNotes((current) => [backendNote(failedLecture), ...current.filter((item) => item.id !== failedLecture.id)]);
      }
    }
  }

  async function generateRevision(note) {
    if (!note?.id) return;
    setRevisionLoading(true);
    setRevisionError("");
    try {
      const updated = await generateLectureRevision(note.id);
      const revised = backendNote(updated);
      revised.revisions = parseRevisions(updated.revisions);
      setNotes((current) => current.map((item) => (item.id === revised.id ? revised : item)));
      if (latestNote?.id === revised.id) setLatestNote(revised);
    } catch (err) {
      setRevisionError(err?.message || "Revision cards could not be generated.");
    } finally {
      setRevisionLoading(false);
    }
  }

  function addDemoNote() {
    const note = {
      ...cybersecurityDemo,
      id: `demo-${Date.now()}`,
      date: new Date().toLocaleString(),
    };
    setNotes((current) => [note, ...current]);
    setSelectedId(note.id);
    window.location.hash = "#/history";
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Sema Note home">
          <span className="brand-mark"><Icon name="wave" size={22} /></span>
          <span className="brand-name">sema<span>.</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className={`nav-link ${page === "history" ? "active" : ""}`} href="#/history">History</a>
          <a className={`nav-link ${page === "recorder" ? "active" : ""}`} href="#/recorder">Recorder</a>
        </nav>
        <div className="topbar-status"><span className="status-dot" /> Your ideas, in one place</div>
      </header>

      <main className="workspace">
        {page === "recorder" ? (
          <>
            <section className="welcome-row">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> YOUR PERSONAL LEARNING SPACE</p>
                <h1>Make room for <em>every idea.</em></h1>
                <p className="welcome-subtitle">Record a thought. Keep what matters.</p>
              </div>
              <div className="welcome-amharic font-ethiopic" lang="am">
                <span>ሰላም</span>
                <span>ሀሳቦችዎን ያስቀምጡ</span>
              </div>
            </section>

            <section className={`recorder-panel ${recording ? "recording-active" : ""}`} id="recorder">
              <div className="recorder-topline">
                <div className="recorder-label"><span className="recorder-label-icon"><Icon name="mic" size={17} /></span> VOICE MEMO</div>
                <div className={`live-badge ${recording ? "on-air" : ""}`}><span />{recording ? "RECORDING LIVE" : "READY WHEN YOU ARE"}</div>
              </div>
              <div className="recorder-main">
                <div className="recorder-intro">
                  <p className="recorder-overline">{recording ? "WE'RE LISTENING" : "CAPTURE THE MOMENT"}</p>
                  <h2>{recording ? "Let it flow." : "Say it out loud."}</h2>
                  <p>{recording ? "Your voice is turning into a visual rhythm." : "Your next great idea is just a thought away."}</p>
                </div>
                <div className="recording-clock" aria-live="polite">
                  <span className="clock-indicator" />
                  <span>{fmt(elapsed)}</span>
                </div>
              </div>
              <VoiceVisualizer stream={stream} active={recording} />
              <div className="wave-caption"><span>{recording ? "LIVE AUDIO FREQUENCY" : "YOUR VOICE, VISUALIZED"}</span><span>{recording ? "MICROPHONE ON" : "READY TO RECORD"}</span></div>
              <div className="recorder-controls">
                <label className="title-field">
                  <span className="sr-only">Note title</span>
                  <input
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    disabled={recording || phase === "uploading"}
                    placeholder="Give this note a title (optional)"
                  />
                </label>
                <button
                  className={`record-button ${recording ? "stop-button" : ""}`}
                  onClick={recording ? stopRecording : startRecording}
                  disabled={unsupported || phase === "uploading"}
                >
                  <span className="record-button-icon">
                    {recording ? <span className="stop-square" /> : phase === "uploading" ? <span className="button-spinner" /> : <Icon name="mic" size={19} />}
                  </span>
                  {recording ? "Finish recording" : phase === "uploading" ? "Creating your note…" : "Start recording"}
                </button>
              </div>
              {unsupported && <p className="inline-message warning-message">Microphone recording needs a supported browser and permission to use your mic.</p>}
              {phase === "error" && <p className="inline-message error-message" role="alert">{error}</p>}
              {phase === "done" && error && <p className="inline-message demo-message" role="status">{error}</p>}
            </section>

            {phase === "uploading" && (
              <div className="history-processing recorder-processing">
                <span className="processing-spinner" aria-hidden="true" />
                <div className="history-processing-copy">
                  <span className="processing-demo-label">SIMULATED DEMO</span>
                  <p className="processing-status" role="status" aria-live="polite">{processingStatus}</p>
                  <p className="processing-preview font-ethiopic" lang="am" aria-hidden="true">
                    {processingPreview}<span className="typing-caret" />
                  </p>
                </div>
              </div>
            )}

            {phase === "done" && latestNote && (
              <section className="latest-note" aria-labelledby="latest-note-title">
                <div className="latest-note-heading">
                  <div>
                    <span className="latest-note-label">JUST CREATED</span>
                    <h2 className="font-ethiopic" lang="am" id="latest-note-title">{latestNote.title}</h2>
                    <p>{latestNote.date}</p>
                  </div>
                  <NoteArtwork variant={latestNote.artwork} className="latest-note-art" />
                </div>
                <ResultCard heading="Note summary" text={latestNote.summary} />
                {latestNote.transcript && (
                  <details className="transcript-details">
                    <summary>Read full transcript</summary>
                    <p className="font-ethiopic transcript-text" lang="am">{latestNote.transcript}</p>
                  </details>
                )}
                {latestNote.revisions?.length ? (
                  <RevisionCards cards={latestNote.revisions} />
                ) : (
                  <button className="revision-button" onClick={() => generateRevision(latestNote)} disabled={revisionLoading}>
                    {revisionLoading ? "Generating revisions…" : "Generate AI revisions"}
                  </button>
                )}
                {revisionError && <p className="inline-message error-message" role="alert">{revisionError}</p>}
              </section>
            )}

            <section className="demo-feature">
              <span className="demo-feature-icon"><Icon name="spark" size={20} /></span>
              <div className="demo-feature-copy">
                <h2>Just exploring?</h2>
                <p>Preview the app with a ready-made Amharic cybersecurity note.</p>
              </div>
              <button className="demo-feature-button" onClick={addDemoNote}>
                Add sample note <Icon name="arrow" size={16} />
              </button>
            </section>
          </>
        ) : (
          <section className="history-page" id="history">
            <div className="history-page-heading">
              <p className="eyebrow"><span className="eyebrow-line" /> YOUR RECORDINGS</p>
              <h1>History<span className="note-count">{notes.length}</span></h1>
              <p>Your previous recordings, plus a few examples to explore.</p>
            </div>

            <div className="history-toolbar">
              <label className="history-search">
                <Icon name="search" size={18} />
                <span className="sr-only">Search note history</span>
                <input
                  value={historySearch}
                  onChange={(event) => setHistorySearch(event.target.value)}
                  placeholder="Search your notes"
                />
              </label>
              <span className="history-device"><Icon name="spark" size={15} /> Saved on this device</span>
            </div>

            {historyError && <p className="history-warning" role="status">{historyError}</p>}
            <div className="notes-layout">
              <div className="notes-list" aria-label="Notes, newest first">
                {visibleNotes.map((note, index) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    index={index}
                    selected={note.id === selectedNote?.id}
                    onSelect={() => setSelectedId(note.id)}
                  />
                ))}
                {visibleNotes.length === 0 && (
                  <div className="empty-notes">
                    <span className="empty-icon"><Icon name={notes.length === 0 ? "wave" : "search"} size={24} /></span>
                    <h3>{notes.length === 0 ? "Your history is waiting." : "No notes found."}</h3>
                    <p>{notes.length === 0 ? "Record a note or add a sample to see it here." : "Try another search or clear the search field."}</p>
                    {notes.length === 0 && <button className="empty-action" onClick={addDemoNote}>Add sample note</button>}
                  </div>
                )}
              </div>
              {selectedNote && (
                <article className="note-detail" key={selectedNote.id}>
                  <div className="detail-art-wrap"><NoteArtwork variant={selectedNote.artwork} className="detail-art" /></div>
                  <div className="detail-content">
                    <div className="detail-meta">{selectedNote.date || "Just now"}</div>
                    <h3 className="font-ethiopic" lang="am">{selectedNote.title || "Untitled lecture"}</h3>
                    <div className="detail-rule" />
                    {selectedNote.summary ? (
                      <ResultCard heading="Note summary" text={selectedNote.summary} />
                    ) : (
                      <p className="detail-placeholder">Your transcript and summary will appear here when the recording is ready.</p>
                    )}
                    {selectedNote.transcript && (
                      <details className="transcript-details">
                        <summary>Read full transcript</summary>
                        <p className="font-ethiopic transcript-text" lang="am">{selectedNote.transcript}</p>
                      </details>
                    )}
                    {selectedNote.revisions?.length ? (
                      <RevisionCards cards={selectedNote.revisions} />
                    ) : (
                      selectedNote.summary && (
                        <button className="revision-button" onClick={() => generateRevision(selectedNote)} disabled={revisionLoading}>
                          {revisionLoading ? "Generating revisions…" : "Generate AI revisions"}
                        </button>
                      )
                    )}
                    {revisionError && <p className="inline-message error-message" role="alert">{revisionError}</p>}
                  </div>
                </article>
              )}
            </div>
          </section>
        )}
        <footer className="page-footer"><span>sema<span className="footer-period">.</span></span><span>Listen to your ideas.</span></footer>
      </main>
    </div>
  );
}
