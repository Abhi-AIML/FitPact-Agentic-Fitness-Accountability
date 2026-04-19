import React, { createContext, useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap, Trophy, Heart } from 'lucide-react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [showNameModal, setShowNameModal] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [tempName, setTempName] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Hitting the actual backend to register/login in Firestore
  const loginAsDemo = () => {
    if (user) return;
    
    const savedUser = localStorage.getItem('fitpact_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      return;
    }

    setShowNameModal(true);
  };

  const handleFinalLogin = async () => {
    if (!tempName || isLoggingIn) return;
    setIsLoggingIn(true);
    
    try {
      // Use a predictable UID based on name so they can re-login to the same account
      const stableUid = "user_" + tempName.toLowerCase().replace(/\s+/g, '_');
      
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          uid: stableUid,
          displayName: tempName,
          email: "demo@fitpact.app"
        })
      });
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
        localStorage.setItem('fitpact_user', JSON.stringify(data.user));
        setShowNameModal(false);
        // Show welcome message
        setTimeout(() => setShowWelcome(true), 800);
      }
    } catch (e) {
      console.error("Login failed", e);
      alert("Failed to connect to backend. Please ensure 'python3 app.py' is running in the backend folder.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Auto-sync user state to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('fitpact_user', JSON.stringify(user));
    }
  }, [user]);

  // On mount, not only check storage but fetch LATEST from server
  useEffect(() => {
    const initUser = async () => {
      const savedUser = localStorage.getItem('fitpact_user');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        
        try {
          const uid = parsed.uid || parsed.id;
          const res = await fetch(`/api/auth/me?uid=${uid}`);
          const data = await res.json();
          if (data.user) {
            setUser(data.user);
          }
        } catch (e) {
          console.warn("Could not sync with server, using local data");
        }
      }
    };
    initUser();
  }, []);

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fitpact_user');
  };

  const updateCoins = (newTotal) => {
    setUser(prev => prev ? { ...prev, coins: newTotal } : null);
  };

  const addCoins = (amount) => {
    setUser(prev => prev ? { ...prev, coins: (prev.coins || 0) + amount } : null);
  };

  return (
    <AppContext.Provider value={{ user, setUser, loginAsDemo, logout, updateCoins, addCoins }}>
      {children}
      
      <AnimatePresence>
        {showNameModal && (
          <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="bg-bg-dark border border-border rounded-[2.5rem] p-8 w-full max-w-sm shadow-[0_0_50px_rgba(170,59,255,0.2)]"
            >
              <h2 className="text-3xl font-black text-white mb-2 uppercase italic tracking-tighter text-center">JOIN THE PACT</h2>
              <p className="text-text-secondary text-xs mb-8 text-center uppercase tracking-widest">Commit to your fitness journey today.</p>
              
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1 mb-2 block">YOUR FITNESS IDENTITY</label>
                  <input 
                    id="login-name-input"
                    type="text" 
                    placeholder="E.g., Peak Performer" 
                    className="w-full bg-code-bg border border-border rounded-2xl p-4 text-text-primary focus:border-accent outline-none font-bold transition-all text-center"
                    value={tempName}
                    onChange={e => setTempName(e.target.value)}
                    autoFocus
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-10">
                <button 
                  id="final-login-btn"
                  onClick={handleFinalLogin} 
                  disabled={!tempName || isLoggingIn}
                  className="w-full py-4 bg-accent text-white rounded-[1.5rem] font-black uppercase tracking-widest hover:brightness-110 shadow-[0_0_20px_rgba(170,59,255,0.4)] transition-all disabled:opacity-50"
                >
                  {isLoggingIn ? 'PREPARING...' : 'BEGIN JOURNEY'}
                </button>
                <button 
                  onClick={() => setShowNameModal(false)} 
                  className="w-full py-2 text-text-secondary font-bold text-xs uppercase tracking-widest hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {showWelcome && (
          <div className="fixed inset-0 bg-black/60 z-[110] flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-accent-green text-bg-dark rounded-3xl p-8 w-full max-w-sm text-center shadow-[0_0_50px_rgba(74,255,145,0.4)]"
            >
              <div className="bg-bg-dark/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-10 h-10 fill-current" />
              </div>
              <h2 className="text-4xl font-black mb-2 uppercase italic leading-none">WELCOME, {user?.displayName?.split(' ')[0]}!</h2>
              <p className="font-bold opacity-80 mb-8 lowercase tracking-tight">Your pact starts now. Let's make every rep count.</p>
              
              <button 
                onClick={() => setShowWelcome(false)}
                className="w-full py-4 bg-bg-dark text-white rounded-2xl font-black uppercase tracking-widest hover:brightness-110 shadow-lg"
              >
                LET'S CRUSH IT
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
