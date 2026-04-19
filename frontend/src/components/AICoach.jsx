import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Bot, Send, X, MessageSquare } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function AICoach() {
  const { user } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "I'm AI Iron. I see your stats. Let's crush those goals today." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if(!input.trim()) return;
    
    const newMsgs = [...messages, { role: 'user', content: input }];
    setMessages(newMsgs);
    setInput('');
    setIsLoading(true);

    try {
      const res = await axios.post('/api/ai/coach', {
        message: input,
        user_context: {
          streak: user?.streak,
          coins: user?.coins
        }
      });
      setMessages([...newMsgs, { role: 'assistant', content: res.data.response }]);
    } catch(err) {
      setMessages([...newMsgs, { role: 'assistant', content: "Connection error. Give me 10 more reps while I reconnect!" }]);
    }
    setIsLoading(false);
  };

  return (
    <>
      {!isOpen && (
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed bottom-24 right-16 bg-accent-green text-bg-dark px-3 py-1.5 rounded-2xl rounded-br-none text-[10px] font-black uppercase tracking-tighter shadow-lg z-40 border border-bg-dark/10"
        >
          Need tips? 👋
        </motion.div>
      )}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-4 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(170,59,255,0.4)] z-40 hover:scale-110 transition-transform"
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 right-4 w-[calc(100vw-32px)] max-w-[340px] bg-bg-dark border border-border rounded-2xl shadow-shadow z-50 overflow-hidden flex flex-col h-[400px]"
          >
            <div className="bg-code-bg p-3 border-b border-border flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Bot className="text-accent" />
                <span className="font-bold text-sm">AI Iron Coach</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-text-secondary hover:text-text-primary p-1">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-grow p-3 overflow-y-auto flex flex-col gap-3">
              {messages.map((msg, i) => (
                <div key={i} className={`max-w-[85%] p-2.5 rounded-xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-border text-text-primary self-end rounded-tr-sm' 
                    : 'bg-accent/10 border border-accent/20 text-text-primary self-start rounded-tl-sm'
                }`}>
                  {msg.content}
                </div>
              ))}
              {isLoading && (
                <div className="self-start text-xs text-text-secondary animate-pulse px-2">typing...</div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3 bg-code-bg border-t border-border flex gap-2">
              <input 
                type="text" 
                className="flex-grow bg-bg-dark border border-border rounded-full px-4 py-1.5 text-sm min-w-0 outline-none focus:border-accent"
                placeholder="Ask your coach..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="w-8 h-8 flex-shrink-0 bg-accent text-white rounded-full flex items-center justify-center disabled:opacity-50"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
