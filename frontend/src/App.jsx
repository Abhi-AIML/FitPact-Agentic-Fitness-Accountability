import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Zap, Trophy, Users, Star, ArrowRight } from 'lucide-react';

// Components
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import AICoach from './components/AICoach';

// Screens
import HomeScreen from './screens/HomeScreen';
import WorkoutScreen from './screens/WorkoutScreen';
import SquadScreen from './screens/SquadScreen';
import ChallengesScreen from './screens/ChallengesScreen';
import GoalsScreen from './screens/GoalsScreen';
import StoreScreen from './screens/StoreScreen';

import './App.css';

const FeatureCard = ({ icon: Icon, title, desc, highlight }) => (
  <div className={`flex-shrink-0 w-[280px] p-8 rounded-[2.5rem] backdrop-blur-2xl border transition-all duration-500 mx-4 ${highlight ? 'bg-accent/15 border-accent/40 shadow-[0_0_30px_rgba(170,59,255,0.15)]' : 'bg-white/5 border-white/10'}`}>
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-inner ${highlight ? 'bg-accent text-white' : 'bg-white/10 text-accent-green'}`}>
      <Icon className="w-7 h-7" />
    </div>
    <h3 className="text-white font-black text-xl mb-3 uppercase tracking-tighter italic">{title}</h3>
    <p className="text-text-secondary text-sm leading-relaxed font-medium whitespace-normal">{desc}</p>
  </div>
);

function LandingPage() {
  const { loginAsDemo } = useAppContext();
  
  const features = [
    { icon: Camera, title: "AI Pose Tracking", desc: "Real-time skeleton estimation. Perfect form, every single rep.", highlight: true },
    { icon: Zap, title: "Earn Rewards", desc: "Convert calories into Pact Coins. Unlock premium gear.", highlight: false },
    { icon: Users, title: "Group Pacts", desc: "Stake your status with global accountability partners.", highlight: false },
    { icon: Trophy, title: "Leaderboards", desc: "Compete with squads globally and dominate the rankings.", highlight: false },
    { icon: Star, title: "Iron Coach", desc: "Intelligent form correction powered by Google Gemini.", highlight: false },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-bg-dark text-text-primary p-6 overflow-hidden relative">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-accent/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-500/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Hero Header - Condensed */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 text-center mb-10 px-4"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full mb-6 backdrop-blur-md">
          <div className="w-1 h-1 bg-accent-green rounded-full animate-pulse" />
          <span className="text-[9px] font-black tracking-[0.3em] text-text-secondary uppercase">
            The Future of Fitness
          </span>
        </div>
        
        <h1 className="text-6xl font-black mb-4 tracking-tighter italic uppercase text-white leading-none relative">
          FIT<span className="text-accent">PACT</span>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-2/3 h-1 bg-accent-green/40 blur-[1px] rounded-full" />
        </h1>
        
        <p className="text-text-secondary font-bold text-lg max-w-sm mx-auto leading-tight italic">
          Stop working out alone. Commit. Track. Earn.
        </p>
      </motion.div>

      {/* Feature Marquee - Condensed Vertical Spacing */}
      <div className="w-screen relative py-6 mb-12">
        <motion.div 
          className="flex whitespace-nowrap px-10"
          animate={{ x: [0, -1560] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        >
          {[...features, ...features].map((f, i) => (
            <FeatureCard key={i} {...f} />
          ))}
        </motion.div>
        
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bg-dark via-bg-dark/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bg-dark via-bg-dark/80 to-transparent z-10 pointer-events-none" />
      </div>

      {/* USP Section - Condensed */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 w-full max-w-md px-4 space-y-6"
      >
        <div className="p-6 bg-gradient-to-br from-code-bg/80 to-bg-dark border border-accent-green/30 rounded-[2.5rem] relative overflow-hidden backdrop-blur-xl group">
          <div className="absolute -top-2 -right-2 p-6 opacity-10 group-hover:scale-105 transition-transform duration-700">
            <Camera className="w-16 h-16 text-accent-green" />
          </div>
          <div className="relative z-10">
            <span className="text-accent-green font-black text-[9px] uppercase tracking-[0.3em] mb-2 block">OUR CORE TECHNOLOGY</span>
            <h3 className="text-white font-black text-2xl mb-2 italic tracking-tighter uppercase leading-none">Real-Time AI Vision</h3>
            <p className="text-text-secondary text-xs font-medium leading-relaxed opacity-90">
              Proprietary pose-tracking that counts reps and analyzes form in real-time on your mobile.
            </p>
          </div>
        </div>

        <div className="space-y-4 text-center">
          <button 
            onClick={loginAsDemo}
            className="w-full py-5 bg-white text-bg-dark rounded-[2.5rem] font-black text-xl uppercase tracking-tighter shadow-2xl hover:bg-accent-green hover:scale-[1.02] transition-all flex items-center justify-center gap-4 active:scale-95"
          >
            Start Your Journey
            <ArrowRight className="w-6 h-6" />
          </button>
          
          <div className="flex flex-col items-center gap-1.5 opacity-60">
            <div className="flex items-center gap-1.5">
              <Star className="w-3 h-3 text-accent" />
              <p className="text-[9px] font-black tracking-widest uppercase">Powered by Google Gemini 2.5 Flash</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function AppContent() {
  const { user } = useAppContext();

  return (
    <AnimatePresence mode="wait">
      {!user ? (
        <motion.div key="landing" exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <LandingPage />
        </motion.div>
      ) : (
        <motion.div 
          key="app" 
          initial={{ opacity: 0, x: 20 }} 
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-screen pb-20 w-full max-w-md mx-auto bg-bg-dark flex flex-col shadow-2xl"
        >
          <Header />
          <div className="flex-grow overflow-x-hidden">
            <Routes>
              <Route path="/" element={<HomeScreen />} />
              <Route path="/workout" element={<WorkoutScreen />} />
              <Route path="/squad" element={<SquadScreen />} />
              <Route path="/challenges" element={<ChallengesScreen />} />
              <Route path="/goals" element={<GoalsScreen />} />
              <Route path="/store" element={<StoreScreen />} />
            </Routes>
          </div>
          <AICoach />
          <BottomNav />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
