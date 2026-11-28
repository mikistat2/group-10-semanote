# Sema Note (prototype)

Record a lecture in the browser → transcribe in Amharic with Addis AI Scribe → get a short Amharic summary.
No auth, no payments, no polish.

```
client/   React (Vite) + Tailwind CSS      → http://localhost:5173
server/   Express + PostgreSQL + Drizzle   → http://localhost:3001
```

## Requirements
- Node.js 20.6+ (tested on 22)
- PostgreSQL running locally (or any `DATABASE_URL`)
- An Addis AI API key: https://addisassistant.com/apikeys

## Run it

```bash
# 1. Server
cd server
cp .env.example .env        # then fill in ADDIS_API_KEY and DATABASE_URL
npm install
createdb sema_note          # or create the database however you like
npm run db:migrate
npm run dev

# 2. Client (second terminal)
cd client
npm install
npm run dev
```

Open http://localhost:5173, allow the microphone, press **Record**, then **Stop**.

## Test Addis without the UI

```bash
cd server
npm run test:transcribe -- path/to/lecture.m4a
```

Prints the Amharic transcript. Does not touch the database.

## How it works
- The browser records with `MediaRecorder` and restarts it every ~120 s, so each segment is a standalone audio file. Segments are kept in memory.
- On Stop, all segments go to `POST /api/lectures` in one multipart request. The server transcribes them **in order**, joins the text, summarizes it, saves it, and returns the lecture.
- `GET /api/lectures/:id` returns a saved lecture.
- All Addis calls live in `server/src/services/addis.js` (`transcribe`, `summarize`). The API key is only read there, on the server.

## Notes
- The Vite dev server proxies `/api` to `localhost:3001`. If you change `PORT`, update `client/vite.config.js`.
- Microphone access needs `https` or `localhost`. Opening the dev server from a phone over plain `http://<your-ip>:5173` will NOT allow the mic; use a tunnel (e.g. ngrok / cloudflared) or test on desktop.
- Keep the tab open and the screen on while recording.
