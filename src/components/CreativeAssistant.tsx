import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, Terminal, Brain } from 'lucide-react';
import { getCreativeAdvice } from '../services/gemini';

const CreativeAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'SOY EL HEAD OF ART AI. ¿TENÉS LO QUE SE NECESITA PARA ESTAR EN BROTHER?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const aiResponse = await getCreativeAdvice(userMsg);
      setMessages(prev => [...prev, { role: 'ai', text: aiResponse || 'ERROR EN EL SISTEMA. REINTENTA.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: 'CONEXIÓN PERDIDA. EL SERVIDOR ESTÁ SATURADO DE IDEAS.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Toggle: Recipe 3 Aesthetic */}
      <motion.button
        whileHover={{ scale: 1.05, rotate: 2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-[200] bg-lime text-black p-4 rounded-none shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] flex items-center justify-center group border border-black"
      >
        <div className="relative flex items-center gap-3">
          <Brain className="w-5 h-5" />
          <span className="font-bebas text-lg tracking-widest uppercase hidden tablet:block">Head of Art AI</span>
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-black rounded-full animate-pulse"></span>
        </div>
        {/* Creative Tape Label */}
        <div className="absolute -top-3 -left-4 tape-effect text-[6px] font-mono text-white tracking-widest uppercase rotate-[-10deg] px-2 py-0.5">Active_System</div>
      </motion.button>

      {/* Chat Window: Recipe 3 + 11 Aesthetic */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-[210] w-[calc(100vw-3rem)] tablet:w-[320px] h-[450px] bg-black border border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header: Industrial Workbench Style */}
            <div className="bg-[#111] p-3 border-b border-white/5 flex justify-between items-center relative">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-lime/30 to-transparent"></div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-lime flex items-center justify-center text-black">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bebas text-sm tracking-[0.1em] text-white">HEAD OF ART AI</div>
                  <div className="font-mono text-[6px] tracking-[0.2em] text-lime/50 uppercase">Diagnostic_Module // v2.6</div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="w-8 h-8 flex items-center justify-center text-[#444] hover:text-white transition-colors border border-white/5 hover:border-white/20">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages: Clean Minimalist Style */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide brother-grid bg-black/40">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[90%] p-4 relative ${
                    msg.role === 'user' 
                      ? 'bg-lime text-black font-barlow font-bold text-xs uppercase tracking-wider' 
                      : 'bg-[#0a0a0a] text-[#aaa] font-mono text-[10px] leading-relaxed border-l-2 border-lime/30 shadow-lg'
                  }`}>
                    {msg.role === 'ai' && (
                      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                        <div className="w-full h-full brother-grid"></div>
                      </div>
                    )}
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#0a0a0a] p-3 border-l-2 border-lime/30 flex gap-2">
                    <span className="w-1 h-1 bg-lime animate-bounce"></span>
                    <span className="w-1 h-1 bg-lime animate-bounce [animation-delay:0.1s]"></span>
                    <span className="w-1 h-1 bg-lime animate-bounce [animation-delay:0.2s]"></span>
                  </div>
                </div>
              )}
            </div>

            {/* Input: Pro Tool Style */}
            <div className="p-4 bg-[#080808] border-t border-white/5">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="ESCRIBÍ TU CONSULTA..."
                    className="w-full bg-black border border-white/10 px-4 py-3 font-mono text-[9px] text-white focus:outline-none focus:border-lime transition-all placeholder:text-[#333] uppercase tracking-widest"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[6px] text-[#222]">CMD+ENT</div>
                </div>
                <button
                  onClick={handleSend}
                  disabled={isLoading}
                  className="bg-lime text-black px-4 hover:bg-white transition-all disabled:opacity-50 flex items-center justify-center border border-black"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CreativeAssistant;
