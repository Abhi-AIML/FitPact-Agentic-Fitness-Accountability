import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function SquadScreen() {
  const [squads, setSquads] = useState([]);

  useEffect(() => {
    axios.get('/api/squad/').then(res => {
      if (res.data.squads) setSquads(res.data.squads);
    }).catch(console.error);
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 pb-24 text-left">
      <h1 className="text-3xl font-bold mb-6">Global Squads</h1>
      <div className="space-y-4">
        {squads.map((squad, index) => (
          <div key={squad.id} className="bg-code-bg border border-border rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="font-mono text-2xl font-black text-text-secondary opacity-50 w-6">#{index + 1}</div>
              <div>
                <h3 className="font-bold text-lg">{squad.name}</h3>
                <p className="text-xs text-text-secondary">{squad.memberUids?.length || 0} Members</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-pact-amber font-mono font-bold">{squad.totalCoins}</div>
              <div className="text-[10px] tracking-wider uppercase text-text-secondary">Coins</div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
