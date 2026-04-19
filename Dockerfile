# --- STAGE 1: Build Frontend ---
FROM node:20-slim AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# --- STAGE 2: Build Backend & Serve ---
FROM python:3.11-slim
WORKDIR /app

# Install dependencies
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY backend/ .

# Copy frontend build from Stage 1 to a folder named 'static' (as configured in app.py)
COPY --from=frontend-builder /app/frontend/dist ./static

# Set production environment variables
ENV FLASK_ENV=production
ENV PORT=5000

# Start with Gunicorn for production performance and safety
CMD exec gunicorn --bind :$PORT --workers 1 --threads 8 --timeout 0 app:app
