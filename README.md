# Voxible AI

**Online AI-Assisted Adaptive Communication Platform for Speech and Hearing Accessibility**

[![Next.js](https://img.shields.io/badge/Next.js-16.4-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=000)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=fff)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=fff)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres_%26_Realtime-3ECF8E?style=flat-square&logo=supabase&logoColor=fff)](https://supabase.com/)

Voxible AI bridges the communication gap between Deaf, Hard of Hearing (HoH), and non-speaking individuals and the hearing world. Instead of relying on static offline phrasebooks, it provides a responsive, cloud-ready bidirectional workspace combining real-time speech transcription, ASL sign gloss cues, neural text-to-speech, predictive typing, and a self-adapting AAC phrase engine.

---

## Key Features

- **Live Bidirectional Stream & ASL Glossing**
  - Captures nearby spoken dialogue via the Web Speech API with self-echo filtering and displays live transcripts alongside ASL sign gloss cues (`[GOOD]`, `[MORNING]`, `[HOW]`, `[YOU]`).
  - Converts typed or tapped responses into natural browser speech synthesis (TTS) with instant fallback chips when recognition confidence drops below 75%.
- **Continuous Ambient Listener & Context-Aware Quick Replies**
  - Listens to nearby conversation in real time and surfaces contextually relevant one-tap reply suggestions that automatically localize to the selected language.
- **Self-Adapting AAC Phrase Engine**
  - Dynamically ranks frequently and recently used phrases by environment (`Conversation`, `Reception Desk`, `Doctor Consultation`, `Nurse & Inpatient Care`, `Pharmacy Dispensary`, `Classroom & Lecture`, `Emergency Distress`, and `General Daily Life`) to minimize navigation taps.
- **Hospital Pain & Symptom Mapping**
  - Dedicated 0–10 visual pain scale, anatomical body-region selector, and clinical symptom presets for fast, unambiguous bedside communication.
- **Multilingual & WCAG Accessibility Support**
  - Supports **English (`en`)**, **Hindi (`hi`)**, **Kannada (`kn`)**, **Spanish (`es`)**, and **Telugu (`te`)**.
  - Includes **High Contrast Mode**, **Text Size scaling** (`normal`, `large`, `xlarge`), and **Reduced Motion** preferences persisted locally.
- **Adaptive Micro-Survey & OTA UI Optimization**
  - Built-in 3-step feedback workflow that logs communication friction and dynamically adjusts layout ergonomics or injects custom vocabulary.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16.4 (App Router, Turbopack) |
| **UI & Styling** | React 19.3, Tailwind CSS v4, Lucide React |
| **Language** | TypeScript 5 |
| **Speech & Audio** | Web Speech API (`SpeechRecognition` & `speechSynthesis`) |
| **Backend & Telemetry** | Supabase (`@supabase/supabase-js`) with local fallback |

---

## Project Structure

```text
├── public/                     # Static assets & SVG icons
├── src/
│   ├── app/
│   │   ├── about/page.tsx      # Platform overview, safety & privacy boundaries
│   │   ├── patient/page.tsx    # Main adaptive communication workspace
│   │   ├── settings/page.tsx   # Language, contrast, text size & motion settings
│   │   ├── globals.css         # Tailwind v4 theme, high-contrast & reduced-motion rules
│   │   ├── layout.tsx          # Root layout & AppProvider wrapper
│   │   └── page.tsx            # Landing page
│   ├── components/             # Modular UI & communication components
│   │   ├── AdaptiveFeedbackModal.tsx
│   │   ├── AdaptiveFeedbackWidget.tsx
│   │   ├── AdaptivePhraseEngine.tsx
│   │   ├── AIUpdateOverlay.tsx
│   │   ├── AmbientResponsePanel.tsx
│   │   ├── AppHeader.tsx
│   │   ├── BidirectionalHub.tsx
│   │   ├── CommunicationModeTabs.tsx
│   │   ├── ContextSelector.tsx
│   │   ├── HospitalPainMap.tsx
│   │   ├── MessageEditor.tsx
│   │   ├── MobileNavigation.tsx
│   │   ├── QuickPhraseGrid.tsx
│   │   ├── SpeechRecognitionPanel.tsx
│   │   └── TextToSpeechButton.tsx
│   ├── context/
│   │   └── AppContext.tsx      # Global state, speech engine, local persistence & telemetry
│   ├── data/
│   │   └── phrases.ts          # Multilingual AAC phrase bank across environments
│   ├── lib/
│   │   └── supabase.ts         # Supabase client & telemetry sync helpers
│   └── types/
│       └── index.ts            # Shared TypeScript interfaces & union types
├── supabase_schema.sql         # PostgreSQL tables, RLS policies & realtime setup
├── .env.example                # Environment variable template
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.18+ (or 20+ recommended)
- **npm** (comes with Node.js)
- A Chromium-based browser (Chrome or Edge) or Safari for Web Speech API support

### 1. Clone the Repository

```bash
git clone https://github.com/rishithsgowda13/Voxible-AI.git
cd Voxible-AI
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables (Optional)

Voxible AI works out of the box with local browser persistence. To enable Supabase cloud telemetry and realtime sync, copy `.env.example` to `.env.local` and add your Supabase project credentials:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

If using Supabase, run [`supabase_schema.sql`](./supabase_schema.sql) in the Supabase SQL Editor to create the `dialogue_sessions`, `dialogue_messages`, `adaptive_phrases`, `clinical_pain_reports`, and `survey_feedback_logs` tables along with Row Level Security and Realtime publications.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser and select **Launch Assistant** to open `/patient`.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build and runs TypeScript checks |
| `npm run start` | Runs the compiled production server |
| `npm run lint` | Runs ESLint across the codebase |

---

## Safety & Privacy Notice

Voxible AI is strictly a **non-clinical assistive communication bridge**. It does not diagnose medical conditions, prescribe treatments, or replace certified speech-language pathologists, medical interpreters, or emergency triage personnel. User preferences and phrase frequency metrics are stored locally on the client device unless cloud telemetry is explicitly configured via Supabase.
