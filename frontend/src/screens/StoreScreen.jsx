import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Trophy, ShoppingBag, Zap } from 'lucide-react';

export default function StoreScreen() {
  const { user, updateCoins } = useAppContext();
  const [items, setItems] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    axios.get('/api/store/').then(res => {
      if (res.data.items) {
        setItems(res.data.items);
      }
    }).catch(console.error);
  }, []);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleBuy = async (item) => {
    if (!user) return;

    if (user.coins < item.price) {
      const needed = item.price - user.coins;
      showToast(`ALMOST THERE! 🚀 You need ${needed} more coins. Crush your next workout to unlock this! 💪`, 'motivate');
      return;
    }

    try {
      const res = await axios.post('/api/store/buy', {
        uid: user.uid || user.id,
        itemId: item.id,
        currentCoins: user.coins
      });
      showToast(res.data.message, 'success');
      updateCoins(res.data.remaining_coins);
    } catch (e) {
      showToast(e.response?.data?.error || "Failed to buy item", 'error');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 pb-24 text-left min-h-screen bg-bg-dark">
      {/* Motivational Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className={`fixed top-6 left-4 right-4 z-[200] p-4 rounded-2xl border shadow-2xl flex items-center gap-3 ${
              toast.type === 'motivate' ? 'bg-code-bg border-pact-amber/50 text-pact-amber shadow-pact-amber/20' :
              toast.type === 'success' ? 'bg-code-bg border-accent-green/50 text-accent-green shadow-accent-green/20' :
              'bg-code-bg border-red-500/50 text-red-500 shadow-red-500/20'
            }`}
          >
            <div className="bg-white/5 p-2 rounded-xl">
              {toast.type === 'motivate' ? <Zap className="w-5 h-5" /> : <Trophy className="w-5 h-5" />}
            </div>
            <p className="text-sm font-bold leading-snug">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="mb-8">
        <h1 className="text-4xl font-black text-white tracking-tight flex items-center gap-3">
          FITSTORE <ShoppingBag className="w-8 h-8 text-accent" />
        </h1>
        <p className="text-text-secondary text-sm font-medium mt-1">Exchange your sweat for premium gear.</p>
      </header>
      
      <div className="grid grid-cols-2 gap-4">
        {items.map(item => (
          <motion.div 
            key={item.id} 
            whileHover={{ y: -4 }}
            className="group bg-code-bg border border-border rounded-[2rem] overflow-hidden flex flex-col shadow-lg hover:border-accent/40 transition-all duration-300"
          >
            <div className="relative h-40 overflow-hidden">
              <img src={item.image_url} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                <span className="text-[10px] uppercase font-black text-white tracking-widest">{item.category}</span>
              </div>
            </div>
            
            <div className="p-5 flex flex-col flex-grow">
              <h3 className="font-bold text-base text-white leading-tight mb-4 flex-grow">{item.name}</h3>
              
              <button 
                onClick={() => handleBuy(item)}
                className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                  user?.coins >= item.price 
                    ? 'bg-pact-amber text-bg-dark hover:brightness-110 shadow-[0_0_15px_rgba(245,200,66,0.3)]' 
                    : 'bg-white/5 text-text-secondary border border-border hover:bg-white/10'
                }`}
              >
                {item.price} COINS
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
