# MISSION: DATABASE AGENT

## Goal
Design and seed the Firebase Firestore schema that powers the FitPact economy and social layer.

## Collections Schema
1. **users**: `{ uid, email, displayName, bio, coins, streak, photoURL, currentSquadId }`
2. **squads**: `{ id, name, memberUids, totalCoins, rank }`
3. **exercises**: `{ type, name, coinRate, instruction }`
4. **challenges**: `{ id, title, type, target, coinReward, expiry, participants }`
5. **goals**: `{ id, userUid, title, deadline, status (active/pact_broken/completed) }`
6. **store**: `{ id, name, price, category, image_url }`

## Tasks
1. **Firebase Config**: Initialize Firebase Admin SDK in `backend/config.py`.
2. **Helper Service**: Create `backend/services/firebase_service.py` with generic CRUD methods.
3. **Seed Script**: Create `backend/seed.py` to:
   - Add 8 Sports Gear items (foam roller, jump rope, etc.)
   - Add 6 exercises (Pushups, Squats, Lunges, Burpees, Jumping Jacks, Planks)
   - Add 1 Hackathon Demo Squad.
4. **Security Rules**: Write `firestore.rules`.

## Verification
- Run `python seed.py`.
- Confirm data structure in Firebase console.
