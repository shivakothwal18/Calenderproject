import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Save, Feather } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NotesPanel = ({ startDate, endDate }) => {
  const [noteText, setNoteText] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const storageKey = startDate && endDate 
    ? `vedic_notes_${format(startDate, 'yyyy-MM-dd')}_${format(endDate, 'yyyy-MM-dd')}`
    : null;

  useEffect(() => {
    if (storageKey) {
      const savedNote = localStorage.getItem(storageKey);
      setNoteText(savedNote || '');
      setIsSaved(false);
    } else {
      setNoteText('');
    }
  }, [storageKey]);

  const handleSave = () => {
    if (storageKey) {
      localStorage.setItem(storageKey, noteText);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <AnimatePresence mode="wait">
      {!startDate || !endDate ? (
        <motion.div 
          key="empty"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="flex flex-row items-center justify-center p-4 sm:p-6 glass-panel border border-dashed border-slate-700/50 rounded-2xl text-center h-24 gap-4"
        >
          <div className="bg-slate-800 p-3 rounded-full shadow-inner border border-slate-700 hidden sm:block">
            <Feather size={20} className="text-gold/50" />
          </div>
          <div className="text-left">
            <p className="font-serif text-lg text-slate-300">Select an Auspicious Period</p>
            <p className="text-sm font-sans text-slate-500 mt-1 hidden sm:block">Pick a start and end date to log spiritual or personal notes.</p>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          key="panel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="glass-panel border-t border-slate-700/50 bg-slate-800/80 rounded-2xl p-4 sm:p-5 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full blur-[40px] pointer-events-none" />

          <div className="flex justify-between items-start sm:items-center mb-4 flex-col sm:flex-row gap-4 relative z-10">
            <div>
              <h3 className="text-xl font-bold text-gold-light font-serif">Chronicles</h3>
              <p className="text-sm text-slate-400 mt-1 font-sans">
                {format(startDate, 'MMM d, yyyy')} - {format(endDate, 'MMM d, yyyy')}
              </p>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold transition-colors shadow-lg
                ${isSaved 
                  ? 'bg-emerald-600 text-white shadow-emerald-500/20' 
                  : 'bg-gold text-slate-900 border border-gold-light/50 hover:bg-gold-light shadow-gold/20'
                }`}
            >
              <Save size={16} />
              {isSaved ? 'Inscribed!' : 'Inscribe'}
            </motion.button>
          </div>

          <textarea
            value={noteText}
            onChange={(e) => {
              setNoteText(e.target.value);
              setIsSaved(false);
            }}
            placeholder="Write your reflections here..."
            className="w-full h-20 sm:h-28 p-4 border border-slate-700/50 rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none resize-none bg-slate-900/50 text-slate-200 placeholder-slate-600 font-sans shadow-inner relative z-10"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NotesPanel;
