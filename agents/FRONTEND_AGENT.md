# MISSION: FRONTEND AGENT

## Goal
Build a premium, high-performance React dashboard for FitPact.

## UI Requirements
- **Theme**: Premium Dark (Glassmorphism, Neon Green accents).
- **Navigation**: Bottom Bar (6 tabs).
- **Real-time**: Listen to Firestore for leaderboard updates.

## Screens
1. **Home**: Dashboard with current streak, coins, and quick-start exercise.
2. **Workout**: The AI tracking interface.
3. **Squads**: Leaderboards and squad chat.
4. **Challenges**: Grid of active community quests.
5. **Goals**: The "Pact" wall.
6. **Store**: Product list with "Buy" buttons.

## Components
- `Header`: User profile + Animated Coin Counter.
- `AICoach`: Sidebar overlay for coach chat.
- `ActionCard`: Interactive cards for goals/squads.

## Tasks
1. **Context/State**: Build `AppContext.jsx` using `useReducer` or `Signals`.
2. **Firebase Auth**: Implement `services/auth.js` for Google Login.
3. **API Integration**: Connect all screens to Flask using Axios.
4. **Animations**: Use `framer-motion` for page transitions.

## Verification
- End-to-end navigation.
- Real-time coin updates during workout.
