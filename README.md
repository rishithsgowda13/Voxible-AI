<div align="center">
  <img src="./public/favicon.svg" alt="Voxible AI Logo" width="72" height="72" />
  <h1>Voxible AI</h1>
  <p><strong>AI-assisted adaptive communication for speech and hearing accessibility</strong></p>
  <p>
    A Next.js bidirectional communication workspace combining live speech transcription, rule-based ASL sign gloss cues,
    browser text-to-speech, predictive typing, and a frequency-ranked AAC phrase engine.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16.4-000000?style=flat-square&logo=nextdotjs" alt="Next.js 16.4" />
    <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=000" alt="React 19.3" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=fff" alt="TypeScript 5" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=fff" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Web_Speech_API-STT_%26_TTS-059669?style=flat-square" alt="Web Speech API" />
    <img src="https://img.shields.io/badge/Supabase-Optional_Telemetry-3ECF8E?style=flat-square&logo=supabase&logoColor=fff" alt="Supabase" />
  </p>
</div>

---

## Problem & Solution

Deaf, Hard of Hearing (HoH), and non-speaking individuals often face fragmented assistive tools—separate apps for speech-to-text, text-to-speech, and multi-level Augmentative and Alternative Communication (AAC) menus that require excessive tapping in time-sensitive settings.

**Voxible AI** provides a unified, bidirectional web workspace (`/patient`) tailored for everyday conversations, hospital care, classrooms, and emergencies:
- **Incoming speech** is transcribed continuously via the browser's Web Speech API, filtered for self-echo, paired with rule-based ASL sign glosses, and matched with context-aware quick replies.
- **Outgoing responses** can be composed with predictive word/bi-gram suggestions, selected from environment-specific AAC cards, or triggered from a frequency-recency ranked quick bar and spoken aloud via `speechSynthesis`.

---

## Key Features

- **Continuous Ambient Listener & Self-Echo Filtering**: Uses `SpeechRecognition` / `webkitSpeechRecognition` (`AppContext`) to transcribe nearby speech in real time while filtering out audio echoed from the device's own TTS playback.
- **Bidirectional Dialogue Stream & Failure Recovery**: Displays two-way dialogue with confidence badges and rule-based ASL sign gloss tokens (stopword-filtered uppercase keywords). Includes a simulated partner speech mode and automatic fallback chips when confidence drops below `75%`.
- **Browser Text-to-Speech (TTS)**: Speaks typed messages, AAC cards, pain reports, and emergency alerts aloud using `window.speechSynthesis`.
- **Rule-Based Predictive Composer & Quick Replies**:
  - `MessageEditor` provides prefix matching and bi-gram next-word suggestions from a local clinical/conversational corpus and recent dialogue.
  - `AmbientResponsePanel` surfaces rule-based quick replies matched to the latest spoken phrase, localized across 5 languages.
- **Self-Adapting AAC Phrase Engine**: Ranks phrases client-side by usage count, recency, active environment, and custom-added status across 8 contexts (`Conversation`, `Reception`, `Doctor`, `Nurse`, `Pharmacy`, `Classroom`, `Emergency`, `General`).
- **Hospital Pain & Symptom Map**: Interactive `0–10` pain scale, 6 anatomical regions, and clinical symptom presets that generate structured bedside reports.
- **Multilingual & Accessibility Controls**: Supports English (`en`), Hindi (`hi`), Kannada (`kn`), Spanish (`es`), and Telugu (`te`), plus persistent High Contrast mode, Text Size scaling (`normal`, `large`, `xlarge`), and Reduced Motion.
- **Adaptive Micro-Survey & Simulated OTA Patch**: A 3-step feedback modal logs friction telemetry and runs a simulated 3.5-second Over-The-Air (OTA) UI adjustment (flattening layout, enlarging targets, or injecting custom phrases locally).
- **Optional Supabase Cloud Sync**: Syncs dialogue messages, adaptive phrase counts, pain reports, and survey logs to PostgreSQL when Supabase credentials are configured, with automatic `localStorage` fallback.

---

## System Architecture

```mermaid
flowchart LR
    subgraph Input["User & Environment Input"]
        Mic["Nearby Speech (Mic)"]
        Type["Text Composer & AAC Cards"]
        Pain["Pain Map & Feedback Survey"]
    end

    subgraph Core["Client Engine (AppContext & Components)"]
        STT["Web Speech STT + Echo Filter"]
        Pred["Rule-Based Predictor & Gloss Tagger"]
        Rank["Frequency-Recency AAC Ranker"]
    end

    subgraph Storage["Persistence & Optional Cloud"]
        Local["Browser localStorage"]
        Supa["Supabase Postgres (Optional)"]
    end

    subgraph Output["Accessible Output"]
        Stream["Live Transcript + ASL Glosses"]
        Replies["Localized Quick Replies"]
        TTS["Web Speech TTS Audio"]
    end

    Mic --> STT
    Type --> Pred
    Type --> Rank
    Pain --> Core

    STT --> Stream
    STT --> Replies
    Pred --> TTS
    Rank --> TTS

    Core --> Local
    Core -.-> Supa
```

---

## Project Structure

```text
├── public/                     # Favicon SVG and static assets
├── src/
│   ├── app/
│   │   ├── about/page.tsx      # Platform overview, safety & privacy boundaries
│   │   ├── patient/page.tsx    # Main bidirectional AAC & environment workspace
│   │   ├── settings/page.tsx   # Language, contrast, text size & motion settings
│   │   ├── globals.css         # Tailwind v4 theme, high-contrast & reduced-motion styles
│   │   ├── layout.tsx          # Root layout & AppProvider
│   │   └── page.tsx            # Landing page
│   ├── components/             # UI modules (BidirectionalHub, AmbientResponsePanel,
│   │                           # MessageEditor, AdaptivePhraseEngine, HospitalPainMap, etc.)
│   ├── context/
│   │   └── AppContext.tsx      # Global state, Web Speech STT/TTS, localStorage & Supabase sync
│   ├── data/
│   │   └── phrases.ts          # Pre-configured multilingual AAC phrases & glosses
│   ├── lib/
│   │   └── supabase.ts         # Supabase client & telemetry service
│   └── types/
│       └── index.ts            # Shared TypeScript types
├── docs/
│   ├── PITCH_DECK.md           # Ideathon pitch deck & roadmap
│   └── supabase_schema.sql     # PostgreSQL schema, RLS policies & realtime publications
├── .env.example                # Optional Supabase environment variable template
└── package.json                # Dependencies & scripts
```

---

## Getting Started (Local Setup)

### Prerequisites
- **Node.js** 18.18+ (20+ recommended) and **npm**
- **Chrome**, **Edge**, or **Safari** (required for Web Speech API `SpeechRecognition` and `speechSynthesis`)

### 1. Clone the repository
```bash
git clone https://github.com/rishithsgowda13/Voxible-AI.git
cd Voxible-AI
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables (optional)
Voxible AI runs out of the box using browser `localStorage`. To enable Supabase cloud telemetry:
```bash
cp .env.example .env.local
```
Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`, then run [`docs/supabase_schema.sql`](./docs/supabase_schema.sql) in your Supabase SQL Editor.

### 4. Start the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) and click **Launch Assistant** to open `/patient`.

### Available Scripts
- `npm run dev` — Start the Next.js development server
- `npm run build` — Build for production and run TypeScript checks
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint

---

## Documentation & License

- **Database Schema:** [`docs/supabase_schema.sql`](./docs/supabase_schema.sql)
- **Ideation & Pitch Deck:** [`docs/PITCH_DECK.md`](./docs/PITCH_DECK.md)
- **License:** [MIT](./LICENSE)

---

## Screenshots / Demo

<!-- TODO: Add screenshots or 5-second demo GIF in ./assets/ -->
