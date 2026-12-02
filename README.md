# ShlokaVani (श्लोकवाणी)

**ShlokaVani** is an NLP-oriented Sanskrit pronunciation coach: it compares your recitation to reference audio using grapheme-to-phoneme mapping, phonetic alignment, and segment-level scoring—so learners see *where* to improve, not only a single score.

> **Note:** This codebase extends an earlier semester micro-project (shared with permission) with rebranding, refreshed academic documentation, and minor UX updates.

## Features

- **Phonetic evaluation** — Compare speech against Sanskrit phonetic targets in near real time.
- **Reference audio** — Curated shloka library with listen-before-you-record workflow.
- **Custom verses** — Enter IAST transliteration and view Devanagari output for ad-hoc practice.
- **Segment feedback** — Highlight mismatched phonemes between hypothesis and reference.
- **Practice reports** — Export a PDF summary of scores and feedback, or **JSON** for lab submission archives.
- **Practice log** — Last 25 analyzed sessions stored locally with scores (Sessions menu).
- **Personal best** — Per-verse high score badge after you analyze at least once.
- **Live recording timer** — On-screen clock while the microphone is active.
- **API status pill** — Shows whether the FastAPI backend at `/health` is reachable.
- **Guru / test modes** — Conversational drills for recall and pronunciation (frontend modules).
- **Responsive UI** — Light/dark theme, glassmorphic layout, Framer Motion transitions.

## Technology Stack

### Frontend
- [Next.js](https://nextjs.org/) (App Router), [Tailwind CSS](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/)
- Local auth context (demo accounts persisted in `localStorage`)

### Backend
- [FastAPI](https://fastapi.tiangolo.com/) — G2P (`g2p.py`), alignment (`alignment.py`), scoring (`scoring.py`)
- Optional NLLB-based translation hooks (see env vars in `backend/main.py`)

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+
- Git
- FFmpeg (required for audio analysis)

On Windows, install FFmpeg from PowerShell:
```powershell
winget install --id Gyan.FFmpeg.Shared --exact
```
Close and reopen PowerShell, then verify it is available with `ffmpeg -version`.

### 1. Clone your fork
```bash
git clone https://github.com/<your-username>/ShlokaVani.git
cd ShlokaVani
```

### 2. Python environment (repo root)
```bash
python -m venv .venv
# Linux / WSL
source .venv/bin/activate
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
```

### 3. Backend
```bash
cd backend
pip install -r requirements.txt
python main.py
```
API: **http://localhost:8000**

### 4. Frontend (new terminal)
```bash
cd frontend
Copy-Item .env.example .env.local   # Windows PowerShell; add your Anthropic API key
npm ci
npm run dev
```
App: **http://localhost:3000**
The Guru Claude API feature needs a valid `ANTHROPIC_API_KEY` in `frontend/.env.local`.

### Project layout
```
ShlokaVani/
├── backend/          # FastAPI pronunciation engine
├── frontend/         # Next.js client
└── README.md         # Includes academic draft sections below
```

## Usage
1. Sign up or log in (local demo auth).
2. Pick a shloka or open **Custom Practice**.
3. Play reference audio, record your chant, and review alignment scores.
4. Download the PDF report when you want a submission artifact.

---

## Academic Write-Up (Draft)

### Abstract
ShlokaVani targets a gap in computer-assisted Sanskrit learning: learners rarely receive immediate, phoneme-level feedback during shloka recitation. The system pipelines transliterated or Devanagari input through a Sanskrit-aware grapheme-to-phoneme stage, aligns learner audio with reference phonetic units, and surfaces interpretable correction hints. By coupling structured content, custom verse entry, and measurable scoring, the platform supports self-paced iteration without replacing human instruction.

### Literature Survey
Computer-assisted language learning research shows that timely, specific feedback improves pronunciation more than delayed holistic grades. Speech-evaluation pipelines often use forced or flexible alignment between reference and learner phoneme sequences. For Indic languages, transliteration and G2P modules bridge orthography and acoustic models. Alignment-based analysis localizes errors in time and symbol space, which aids pedagogy. Many commercial apps remain language-agnostic or weak on Sanskrit phonology and script-aware workflows.

### Limitations of Existing Work
1. Tools that output only a single score hide *which* sounds were wrong.
2. Few Sanskrit tutors combine recording, alignment, and custom transliteration in one flow.
3. Generic ASR stacks under-fit retroflex, aspiration, and length contrasts in Sanskrit.
4. Feedback is often not exportable for academic or self-study records.

### Novelty (Project Contribution)
1. End-to-end flow: verse selection → reference audio → record → G2P → align → score → PDF.
2. Sanskrit-tuned G2P plus alignment for segment-level diagnostics.
3. Dual content modes: curated shloka set and user-supplied IAST input.
4. Web UX aimed at repeated micro-sessions (login history, themed studio layout).

### Problem Statement
Sanskrit learners lack accessible, precise digital feedback on recitation quality. Traditional media emphasize listening alone; learners need objective comparison against a stable reference and actionable guidance on mispronounced segments.

### Objectives
1. Implement an AI-assisted pronunciation evaluation stack for shloka practice.
2. Expose phoneme- or segment-level diagnostics, not only aggregate accuracy.
3. Support curated and custom textual input with transliteration support.
4. Deliver a demonstrable web application suitable for micro-project evaluation.

### Proposed Design
1. **Input** — Shloka picker or custom IAST text.
2. **Text processing** — Transliteration to Devanagari; G2P feature generation.
3. **Reference** — Stored audio + phonetic target sequence.
4. **Capture** — Browser microphone upload to backend.
5. **Analysis** — Alignment and similarity scoring (`alignment.py`, `scoring.py`).
6. **Feedback** — UI highlighting deviant segments; optional Guru Q&A routes.
7. **Progress** — Session metadata via client-side auth/history.

---

*Term work — NLP micro-project (implementation phase).*