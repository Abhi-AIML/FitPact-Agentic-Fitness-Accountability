import React, { useState, useEffect, useRef } from 'react';
import CameraTracker from '../components/CameraTracker';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import confetti from 'canvas-confetti';
import { Trophy, Zap, Users, X, Share2 } from 'lucide-react';

function WorkoutSummaryModal({ reps, coinsEarned, exercise, onClose }) {
  useEffect(() => {
    // CONFETTI EXPLOSION 🎉
    const duration = 3000;
    const end = Date.now() + duration;
    const colors = ['#4aff91', '#aa3bff', '#f5c842', '#ffffff'];

    const frame = () => {
      confetti({ particleCount: 6, angle: 60, spread: 80, origin: { x: 0 }, colors });
      confetti({ particleCount: 6, angle: 120, spread: 80, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();

    // Big central burst
    setTimeout(() => {
      confetti({ particleCount: 150, spread: 100, startVelocity: 40, colors, origin: { y: 0.5 } });
    }, 200);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.5, y: 60, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="bg-code-bg border border-accent/40 rounded-3xl p-8 w-full max-w-sm text-center shadow-[0_0_60px_rgba(170,59,255,0.3)]"
      >
        <div className="text-6xl mb-4">🏆</div>
        <h2 className="text-3xl font-black text-accent-green mb-1">PACT COMPLETE!</h2>
        <p className="text-text-secondary mb-6">{exercise?.name} — Workout done!</p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-bg-dark rounded-2xl p-4 border border-border">
            <p className="text-text-secondary text-xs uppercase tracking-wider mb-1">Reps Done</p>
            <p className="text-4xl font-black text-text-primary">{reps}</p>
          </div>
          <div className="bg-bg-dark rounded-2xl p-4 border border-border">
            <p className="text-text-secondary text-xs uppercase tracking-wider mb-1">Coins Earned</p>
            <p className="text-4xl font-black text-pact-amber">+{coinsEarned}</p>
          </div>
        </div>

        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: 3, duration: 0.5 }}
          className="text-xl font-bold text-accent-green mb-6"
        >
          🔥 Keep the streak alive!
        </motion.div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-gradient-to-r from-accent to-blue-500 rounded-2xl font-black text-white text-lg hover:brightness-110 transition-all shadow-[0_0_20px_rgba(170,59,255,0.4)]"
        >
          BACK TO HOME
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function WorkoutScreen() {
  const { user, updateCoins, addCoins } = useAppContext();
  const [exercises, setExercises] = useState([]);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [repsDone, setRepsDone] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const coinsEarnedRef = useRef(0);

  useEffect(() => {
    axios.get('/api/workouts/exercises').then(res => {
      if (res.data.exercises) setExercises(res.data.exercises);
    }).catch(console.error);
  }, []);

  const handleRepCounted = () => {
    setRepsDone(prev => prev + 1);
    if (selectedExercise && user) {
      const coinRate = selectedExercise.coinRate || 2;
      coinsEarnedRef.current += coinRate;
      addCoins(coinRate);
      // Sync to backend in background
      axios.post('/api/workouts/log', {
        uid: user.uid || user.id,
        exerciseType: selectedExercise.type,
        reps: 1
      }).then(res => {
        if (res.data.new_total_coins && res.data.new_total_coins > 0) {
          updateCoins(res.data.new_total_coins);
        }
      }).catch(console.error);
    }
  };

  const handleFinishWorkout = () => {
    if (repsDone > 0) {
      setShowSummary(true);
    } else {
      setSelectedExercise(null);
    }
  };

  const handleCloseAndReset = () => {
    setShowSummary(false);
    setSelectedExercise(null);
    setRepsDone(0);
    coinsEarnedRef.current = 0;
  };

  return (
    <>
      <AnimatePresence>
        {showSummary && (
          <WorkoutSummaryModal
            reps={repsDone}
            coinsEarned={coinsEarnedRef.current}
            exercise={selectedExercise}
            onClose={handleCloseAndReset}
          />
        )}
      </AnimatePresence>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 pb-24 text-left">
        <h1 className="text-3xl font-bold mb-4">Workout</h1>

        {!selectedExercise ? (
          <div>
            <h2 className="text-lg text-text-secondary mb-4">Select an exercise to begin tracking:</h2>
            <div className="grid grid-cols-1 gap-3">
              {exercises.map(ex => (
                <button
                  key={ex.id}
                  onClick={() => { setSelectedExercise(ex); setRepsDone(0); coinsEarnedRef.current = 0; }}
                  className="bg-code-bg border border-border rounded-xl p-4 flex justify-between items-center text-left hover:border-accent transition-colors"
                >
                  <div>
                    <h3 className="font-bold text-text-primary text-lg">{ex.name}</h3>
                    <p className="text-xs text-text-secondary">{ex.instruction}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-bold uppercase text-pact-amber">Reward</span>
                    <span className="font-mono font-bold text-text-primary">+{ex.coinRate} <span className="text-[10px]">coins/rep</span></span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-accent-green">{selectedExercise.name}</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => { setSelectedExercise(null); setRepsDone(0); coinsEarnedRef.current = 0; }}
                  className="text-sm px-3 py-1 bg-border rounded-full hover:bg-opacity-80"
                >
                  Change
                </button>
              </div>
            </div>

            <CameraTracker exercise={selectedExercise} onRepCounted={handleRepCounted} />

            <div className="mt-6 flex flex-col items-center justify-center p-6 border border-border rounded-2xl bg-gradient-to-b from-code-bg to-bg-dark">
              <span className="text-sm font-bold text-text-secondary uppercase tracking-widest mb-2">Reps Counted</span>
              <motion.span
                key={repsDone}
                initial={{ scale: 1.5, color: '#4aff91' }}
                animate={{ scale: 1, color: '#ffffff' }}
                className="text-7xl font-mono font-black"
              >
                {repsDone}
              </motion.span>
              <p className="text-pact-amber font-bold mt-2">+{coinsEarnedRef.current} coins earned</p>
            </div>

            {repsDone > 0 && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={handleFinishWorkout}
                className="mt-4 w-full py-4 bg-gradient-to-r from-accent-green/80 to-accent/80 rounded-2xl font-black text-white text-lg hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(74,255,145,0.3)]"
              >
                <Trophy className="w-5 h-5" />
                Finish Workout ({repsDone} reps)
              </motion.button>
            )}
          </div>
        )}
      </motion.div>
    </>
  );
}
