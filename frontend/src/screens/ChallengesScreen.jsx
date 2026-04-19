import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { Zap, Trophy, Users, CheckCircle2, Clock } from 'lucide-react';

export default function ChallengesScreen() {
  const { user } = useAppContext();
  const [challenges, setChallenges] = useState([]);
  const [optedIn, setOptedIn] = useState(new Set());
  const [toastMsg, setToastMsg] = useState(null);

  useEffect(() => {
    axios.get('/api/challenges/').then(res => {
      if (res.data.challenges) setChallenges(res.data.challenges);
    }).catch(console.error);

    // Load previously opted-in challenges from localStorage
    const stored = JSON.parse(localStorage.getItem('optedChallenges') || '[]');
    setOptedIn(new Set(stored));
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleOptIn = (challenge) => {
    if (optedIn.has(challenge.id)) {
      showToast("Already opted in! Keep grinding 💪");
      return;
    }
    const newSet = new Set([...optedIn, challenge.id]);
    setOptedIn(newSet);
    localStorage.setItem('optedChallenges', JSON.stringify([...newSet]));
    showToast(`🔥 You're in! ${challenge.title}`);
  };

  const typeColors = {
    Weekly: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Daily: 'bg-accent-green/20 text-accent-green border-accent-green/30',
    Squad: 'bg-accent/20 text-accent border-accent/30',
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 pb-24 text-left">
      {/* Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-3 bg-code-bg border border-accent-green/50 text-accent-green rounded-full font-bold text-sm shadow-lg"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <h1 className="text-3xl font-bold mb-2">Challenges</h1>
      <p className="text-text-secondary text-sm mb-6">Opt in and commit publicly — your squad watches.</p>

      {challenges.length === 0 ? (
        <div className="text-text-secondary text-sm">Loading challenges...</div>
      ) : (
        <div className="space-y-4">
          {challenges.map((challenge, i) => {
            const joined = optedIn.has(challenge.id);
            return (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`bg-gradient-to-tr from-code-bg to-bg-dark border rounded-2xl p-5 ${joined ? 'border-accent-green/50 shadow-[0_0_15px_rgba(74,255,145,0.1)]' : 'border-border'}`}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-lg leading-tight">{challenge.title}</h3>
                  <span className={`border px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${typeColors[challenge.type] || 'bg-gray-500/20 text-gray-400'}`}>
                    {challenge.type}
                  </span>
                </div>
                <p className="text-sm text-text-secondary mb-4">🎯 {challenge.target}</p>

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-pact-amber" />
                    <span className="text-pact-amber font-mono font-bold text-sm">{challenge.coinReward} Coins</span>
                  </div>

                  <button
                    onClick={() => handleOptIn(challenge)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                      joined
                        ? 'bg-accent-green/20 text-accent-green border border-accent-green/30 cursor-default'
                        : 'bg-text-primary text-bg-dark hover:bg-accent-green transition-colors'
                    }`}
                  >
                    {joined ? <><CheckCircle2 className="w-4 h-4" /> Committed!</> : 'Opt In'}
                  </button>
                </div>

                {joined && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-3 pt-3 border-t border-accent-green/20"
                  >
                    <div className="flex items-center gap-2 text-xs text-accent-green font-medium">
                      <Zap className="w-3 h-3" />
                      You're committed — your squad is watching! 🔥
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
