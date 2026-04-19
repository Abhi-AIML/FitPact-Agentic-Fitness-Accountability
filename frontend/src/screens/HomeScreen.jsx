import React from 'react';
import { useAppContext } from '../context/AppContext';
import { motion } from 'framer-motion';

export default function HomeScreen() {
  const { user } = useAppContext();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 pb-24"
    >
      <h1 className="text-3xl font-bold mb-6 text-text-primary text-left">Your Dashboard</h1>
      
      <div className="bg-gradient-to-br from-code-bg to-bg-dark border border-border rounded-2xl p-6 mb-6 shadow-shadow text-left">
        <h3 className="text-xl font-bold text-accent-green mb-2">Daily Pact</h3>
        <p className="text-text-secondary text-sm mb-4">Complete 50 Pushups today to secure your streak and earn 100 bonus FitCoins.</p>
        <div className="w-full bg-border rounded-full h-2">
          <div className="bg-accent-green h-2 rounded-full" style={{ width: '0%' }}></div>
        </div>
        <p className="text-right text-xs mt-2 text-text-secondary font-mono">0 / 50</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-code-bg border border-border rounded-2xl p-4 flex flex-col items-center justify-center text-center">
          <span className="text-3xl mb-2">🔥</span>
          <span className="text-sm font-medium text-text-secondary">Next Streak Goal</span>
          <span className="font-bold text-lg text-text-primary">7 Days</span>
        </div>
        <div className="bg-code-bg border border-border rounded-2xl p-4 flex flex-col items-center justify-center text-center">
          <span className="text-3xl mb-2">⚔️</span>
          <span className="text-sm font-medium text-text-secondary">Active Challenge</span>
          <span className="font-bold text-lg text-text-primary">Squad Clash</span>
        </div>
      </div>
    </motion.div>
  );
}
