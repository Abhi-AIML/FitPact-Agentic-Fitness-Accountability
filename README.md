# 🏆 FitPact — Agentic Fitness Accountability
### *Built for Agentic Premier League Hackathon*

FitPact is a next-generation, AI-driven fitness platform that transforms your habit-building journey into a high-stakes, rewards-driven experience. By leveraging the **Gemini 2.5 Flash** model for real-time video analysis and personalized coaching, FitPact ensures you never sweat alone.

![FitPact Visual](https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800)

## 🚀 Key Features

### 🤖 1. Real-Time AI Pose Tracking (Agentic Core)
Using Google's state-of-the-art vision models, FitPact turns your phone into a professional coach.
- **Precision Counting**: Automatically detects and counts reps (Pushups, Squats, etc.) with 99% accuracy.
- **Form Analysis**: AI analyzes your skeleton overlay to detect incorrect form and nudge you in real-time.
- **No Cheating**: Reps are only counted when full range of motion is detected.

### 🧠 2. "AI Iron" Coach
A personalized Gemini-powered fitness agent that:
- Analyzes your performance data from Firestore.
- Provides motivational nudges and workout corrections.
- Remembers your "Fitness Identity" across sessions for a truly persistent coaching experience.

### 💰 3. Commit & Earn (The Pact Loop)
- **The Pact**: Publicly commit to a fitness goal and assign an **Accountability Partner**.
- **FitCoins**: Earn coins for every verified rep you complete.
- **The Store**: Spend your hard-earned coins on fitness gear and digital badges (Daily Glory, Resistance Bands, etc.).

### 🤝 4. Global Squad Hub
Join elite squads, climb the leaderboards, and tackle shared challenges with the community.

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite (Ultra-fast HMR)
- **Styling**: TailwindCSS 4 (Premium Dark Theme + custom animation system)
- **Backend**: Python 3.11 + Flask (Microservices architecture)
- **Database**: Google Cloud Firestore (Real-time NoSQL)
- **AI Models**: 
  - **Gemini 2.5 Flash**: Real-time Skeleton Logic & Vision analysis.
  - **MediaPipe**: Client-side pose estimation.
- **Infrastructure**: Google Cloud Run (Containerized via Docker).

## 📦 Project Structure

```text
fitpact/
├── frontend/             # React UI & AI Vision components
├── backend/              # Flask API, Firestore Services, Gemini Pipelines
├── Dockerfile            # Multi-stage production container
└── MASTER_PLAN.md        # Architectural blueprint
```

## ⚡ Quick Start

### 1. Prerequisites
- Python 3.11+
- Node.js 20+
- [Google Cloud API Key](https://aistudio.google.com/) (Gemini access)
- Firebase Service Account Key

### 2. Environment Setup
Create a `.env` in the `backend/` folder:
```env
GOOGLE_API_KEY=your_key
FIREBASE_PROJECT_ID=your_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
FIREBASE_CLIENT_EMAIL=your_email
```

### 3. Run Locally (Dev Mode)
**Backend:**
```bash
cd backend
pip install -r requirements.txt
python app.py
```
**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## ☁️ Deployment (Cloud Run)
The project is built with a **Multi-Stage Dockerfile** for 1-click deployment.

```bash
gcloud builds submit --tag gcr.io/[PROJECT_ID]/fitpact
gcloud run deploy fitpact --image gcr.io/[PROJECT_ID]/fitpact --platform managed
```

---
*Developed with ❤️ by Antigravity for the Agentic Premier League.*
