import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Users, Calendar, CheckCircle, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function GoalsScreen() {
  const { user } = useAppContext();
  const [goals, setGoals] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [partner, setPartner] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchGoals = () => {
    if(!user) return;
    const uid = user.uid || user.id;
    axios.get(`/api/goals/${uid}`).then(res => {
      if (res.data.goals) setGoals(res.data.goals);
    }).catch(console.error);
  };

  useEffect(() => {
    fetchGoals();
  }, [user]);

  const handleAddGoal = async () => {
    if(!newTitle || !user) return;
    setIsSubmitting(true);
    const deadlineStr = new Date(Date.now() + 86400000).toISOString(); // Default 1 day
    
    try {
      await axios.post('/api/goals/', {
        uid: user.uid || user.id,
        title: newTitle,
        partner: partner,
        deadline: deadlineStr
      });
      
      // Celebrate Pact creation!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#aa3bff', '#4aff91']
      });

      setShowModal(false);
      setNewTitle('');
      setPartner('');
      fetchGoals();
    } catch(e) {
      console.error(e);
      alert("Failed to create pact. Is the backend running?");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="p-4 pb-24 text-left relative min-h-screen bg-bg-dark"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-white">MY PACTS</h1>
          <p className="text-text-secondary text-sm">Commit publicly. Stake your reputation.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)} 
          className="p-4 bg-accent rounded-2xl text-white shadow-[0_0_20px_rgba(170,59,255,0.4)] hover:scale-105 transition-transform"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-4">
        {goals.map((goal, index) => (
          <motion.div 
            key={goal.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden bg-gradient-to-br from-code-bg to-bg-dark border border-border rounded-3xl p-6 hover:border-accent transition-all duration-300"
          >
            {/* Visual background element */}
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Flame className="w-24 h-24 text-white" />
            </div>

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-black text-xl text-white uppercase">{goal.title}</h3>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  goal.status === 'active' ? 'bg-accent/20 text-accent border border-accent/30' : 'bg-accent-green/20 text-accent-green border border-accent-green/30'
                }`}>
                  {goal.status}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-4 text-xs font-bold">
                <div className="flex items-center gap-2 text-text-secondary bg-white/5 px-3 py-1.5 rounded-xl">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>DUE {new Date(goal.deadline).toLocaleDateString()}</span>
                </div>
                
                {goal.partner && (
                  <div className="flex items-center gap-2 text-pact-amber bg-pact-amber/10 px-3 py-1.5 rounded-xl border border-pact-amber/20">
                    <Users className="w-3.5 h-3.5" />
                    <span className="uppercase">PARTNER: {goal.partner}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {goals.length === 0 && (
          <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-border rounded-3xl">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
              <Plus className="w-8 h-8 text-text-secondary opacity-20" />
            </div>
            <p className="text-text-secondary font-bold">No active pacts.</p>
            <p className="text-text-secondary text-xs mt-1">Start by creating your first accountability goal.</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-bg-dark border border-border rounded-[2.5rem] p-8 w-full max-w-sm shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <h2 className="text-3xl font-black text-white mb-2 uppercase italic tracking-tighter">CREATE A PACT</h2>
              <p className="text-text-secondary text-xs mb-8">What will you commit to today?</p>
              
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1 mb-2 block">The Goal</label>
                  <input 
                    type="text" 
                    placeholder="E.g., 50 Pushups every morning" 
                    className="w-full bg-code-bg border border-border rounded-2xl p-4 text-text-primary focus:border-accent outline-none font-bold transition-all"
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1 mb-2 block">Accountability Partner</label>
                  <input 
                    type="text" 
                    placeholder="@username or friend's name" 
                    className="w-full bg-code-bg border border-border rounded-2xl p-4 text-text-primary focus:border-accent outline-none font-bold transition-all"
                    value={partner}
                    onChange={e => setPartner(e.target.value)}
                  />
                  <p className="text-[9px] text-text-secondary mt-2 italic px-1">They'll get a notification to track your progress.</p>
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-10">
                <button 
                  onClick={handleAddGoal} 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-accent text-white rounded-[1.5rem] font-black uppercase tracking-widest hover:brightness-110 shadow-[0_0_20px_rgba(170,59,255,0.4)] transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'COMMITTING...' : 'STAKE IT'}
                </button>
                <button 
                  onClick={() => setShowModal(false)} 
                  className="w-full py-2 text-text-secondary font-bold text-xs uppercase tracking-widest hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
