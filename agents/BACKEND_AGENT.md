# MISSION: BACKEND AGENT

## Goal
Build the API engine and business logic for FitPact.

## Blueprints
- `auth`: Handle Google Auth verification / Session management.
- `workouts`: Log sessions, verify reps (hook into AI service), update user coins.
- `squad`: Join/Leave squads, fetch leaderboard.
- `challenges`: Fetch active challenges, participate in daily quests.
- `goals`: Create/Manage Pacts, check deadlines via APScheduler.
- `store`: Process FitCoin transactions and "purchase" history.
- `ai`: Proxy for Chat Coach.

## Tasks
1. **App Factory**: Build `backend/app.py` with Blueprint registration.
2. **Coin Logic**: Implement `services/coins_service.py` (Add/Subtract coins, ensure server-side authority).
3. **Notifications**: Build `services/notification_service.py` using FCM for squad updates.
4. **Scheduler**: Set up APScheduler to check for expired Goals every 24h.
5. **Route Implementation**: Standard REST endpoints for all features.

## Verification
- Comprehensive API testing (curl/Postman).
- Ensure coin balance logic is atomic and fraud-resistant.
