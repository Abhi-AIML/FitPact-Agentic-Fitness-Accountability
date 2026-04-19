# FitPact Master Plan — Hackathon Version

## 1. Project Overview
FitPact is a gamified fitness accountability app where users commit to "Goal Pacts," track workouts via AI Vision, earn FitCoins, and compete in Squads.

## 2. Tech Stack
- **Frontend**: React 18, Vite, TailwindCSS (Dark Theme), Axios.
- **Backend**: Python 3.11, Flask, APScheduler.
- **AI**: Gemini 2.5 Pro (Chat & Vision).
- **Database/Auth**: Firebase Firestore & Auth.
- **Infrastructure**: Google Cloud Run (Frontend & Backend), GitHub.

## 3. Directory Structure
```text
fitpact/
├── frontend/             # Vite + React
│   ├── src/
│   │   ├── components/   # Reusable UI
│   │   ├── screens/      # Page components
│   │   ├── services/     # API/Firebase/Gemini logic
│   │   ├── context/      # Auth/Global state
│   │   └── assets/       # Styles/Images
├── backend/              # Flask API
│   ├── routes/           # Blueprint controllers
│   ├── services/         # Business logic (Gemini, Firebase, Coins)
│   ├── models/           # (Optional) Pydantic/Data schemas
│   ├── config.py         # App config & Firebase init
│   └── app.py            # Entry point
├── agents/               # Sub-agent mission files
├── MASTER_PLAN.md        # This file
└── BUILD_LOG.md          # Progress tracker
```

## 4. Key Features
- **AI Camera Tracking**: Real-time rep counting and form feedback using Gemini Vision.
- **Goal Pacts**: Users stake "reputation" or coins on fitness goals.
- **Squad Hub**: Local/Global leaderboards and shared challenges.
- **FitStore**: Redeem coins for real/digital fitness rewards (Sports gear focus).
- **AI Coach**: Personalized workout recommendations and motivational chat.

## 5. Development Phases (Agent Workflow)
1. **DevOps Setup**: Folder setup, dependency installation, boilerplate initialization.
2. **Database Design**: Firestore schema, seed data, security rules.
3. **Backend Development**: Flask API routes, business logic, notification system.
4. **AI Integration**: Gemini 2.5 Pro pose tracking and LLM workout planning.
5. **Frontend Development**: React UI, state management, connecting to API.
6. **Production Deployment**: Google Cloud Run + GitHub Repository setup.
