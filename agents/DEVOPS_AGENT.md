# MISSION: DEVOPS AGENT

## Goal
Set up the engineering foundation for FitPact to ensure smooth development for all subsequent agents.

## Tasks
1. **Directory Structure**: Build the path map defined in `MASTER_PLAN.md`.
2. **Frontend Init**: 
   - `npm create vite@latest frontend -- --template react`
   - Install dependencies: `react-router-dom axios firebase lucide-react @google/generative-ai framer-motion`
   - Install TailwindCSS and configure `.config.js` with the theme.
3. **Backend Init**:
   - Set up Python 3.11 environment.
   - Install: `flask flask-cors firebase-admin apscheduler python-dotenv google-generative-ai gunicorn`
   - Generate `requirements.txt`.
4. **Environment Configuration**:
   - Create `backend/.env.example`
   - Create `frontend/.env.example`
   - Configure `vite.config.js` with a proxy to `http://localhost:5000/api`.
5. **Theme Setup**:
   - `tailwind.config.js` should include:
     - `bg-dark: #080B0F`
     - `accent-green: #4AFF91`
     - `pact-amber: #F5C842`

6. **GitHub Setup**: 
   - Initialize git repository.
   - Create `.gitignore` for React and Python.
7. **Cloud Deployment (Agent 6 Preview)**:
   - Create `Dockerfile` for both frontend and backend.
   - Prepare `cloudbuild.yaml` for Google Cloud Build.
   - Ensure `gcloud` CLI compatibility for `gcr.io` images.

## Verification
- Run `npm run dev` in frontend.
- Run `python app.py` (basic hello world) in backend.
- Confirm proxy works by hitting `/api/health`.
- Test `docker build` locally to ensure dependencies are resolved.
