# MISSION: AI AGENT

## Goal
Implement the core Gemini AI features: Multimodal Rep Verification and Adaptive Workout Planning.

## Gemini Integration
- **Model**: `gemini-2.5-pro` (Vision & Text).
- **Vision Tracking**: Analyze video frames to count reps and evaluate posture.
- **Coach Logic**: Personalize responses based on user fitness data.

## Tasks
1. **Core Service**: `backend/services/gemini_service.py`
   - `verify_rep(base64_frame, exercise_type)`: Determine if a rep occurred and provide feedback.
   - `generate_workout_plan(user_data)`: Weekly JSON output.
   - `chat_coach(prompt, history)`: Motivational persona.
2. **Frontend Capture**: `frontend/src/services/gemini.js`
   - Helper to convert HTML5 Canvas images to Base64.
3. **Tracking Component**: `frontend/src/components/CameraTracker.jsx`
   - Use `navigator.mediaDevices.getUserMedia`.
   - Implement "frame sampling" logic (send frame every 500ms).
   - Display real-time UI feedback (Rep Counter, Progress Bar).

## Verification
- Test vision accuracy for Squats and Pushups.
- Confirm coach's awareness of user streak/coins.
