import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Coins, Flame, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const { user, logout } = useAppContext();

  if (!user) return null;

  return (
    <div className="sticky top-0 z-40 bg-bg-dark/80 backdrop-blur-md border-b border-border p-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent-green to-blue-500 flex items-center justify-center text-bg-dark font-bold text-lg">
          {user.displayName.charAt(0)}
        </div>
        <div>
          <h2 className="text-sm font-medium text-text-primary m-0 p-0 leading-tight">Sup, {user.displayName.split(' ')[0]}</h2>
          <div className="flex items-center text-orange-400 text-xs font-bold mt-1">
            <Flame className="w-3 h-3 mr-1" /> {user.streak} Day Streak
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <motion.div 
          key={user.coins}
          initial={{ scale: 1.2, color: "#4AFF91" }}
          animate={{ scale: 1, color: "#f5c842" }}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-code-bg rounded-full border border-border"
        >
          <Coins className="w-4 h-4 text-pact-amber" />
          <span className="font-mono font-bold text-text-primary">{user.coins}</span>
        </motion.div>
        
        <button 
          onClick={logout}
          className="flex flex-col items-center gap-0.5 text-text-secondary hover:text-red-500 transition-colors"
          title="Logout"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-[7px] font-black uppercase tracking-widest opacity-60">Logout</span>
        </button>
      </div>
    </div>
  );
}
