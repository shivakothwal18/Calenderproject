import React, { useMemo } from 'react';
import { format, isToday } from 'date-fns';
import { motion } from 'framer-motion';

// Mock Vedic Subtext Generator
const getVedicDetails = (date) => {
  const dayOfMonth = date.getDate();
  const tithis = ["Pratipada", "Dvitiya", "Tritiya", "Chaturthi", "Panchami", "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami", "Ekadashi", "Dvadashi", "Trayodashi", "Chaturdashi", "Purnima", "Amavasya"];
  
  // Deterministic mock generation based on date
  const hash = (dayOfMonth + date.getMonth() * 30 + date.getFullYear() * 365) % 30;
  
  let tithi = tithis[hash % 15];
  if (hash === 14) tithi = "Purnima";
  if (hash === 29) tithi = "Amavasya";

  const isSpecial = hash === 14 || hash === 29 || hash === 10; // Purnima, Amavasya, Ekadashi

  return { tithi, isSpecial };
};

const DayCell = React.memo(({ 
  date, 
  isCurrentMonth, 
  isStart, 
  isEnd, 
  isInRange, 
  isHoverRange,
  onClick,
  onMouseEnter,
  onMouseLeave
}) => {
  const today = isToday(date);
  const { tithi, isSpecial } = useMemo(() => getVedicDetails(date), [date]);
  
  let baseClasses = "relative w-full h-12 sm:h-14 lg:h-16 rounded-xl flex flex-col items-center justify-center transition-colors duration-300 font-serif border border-transparent ";
  
  // Coloring Logic
  if (!isCurrentMonth) {
    baseClasses += "text-slate-600 ";
  } else {
    baseClasses += "text-slate-200 ";
  }

  if (isStart || isEnd) {
    baseClasses += "bg-gold text-slate-900 shadow-[0_0_20px_rgba(250,204,21,0.6)] z-10 font-bold scale-[1.03] ring-1 ring-gold-light ";
  } else if (isInRange) {
    // Fill active range
    baseClasses += "bg-gold/20 text-gold-light border-slate-700/0 rounded-md ";
  } else if (isHoverRange) {
    // Fill hovering range preview
    baseClasses += "bg-slate-700/40 text-gold-light border-slate-700/0 rounded-xl border border-dashed border-gold/30 ";
  } else {
    baseClasses += "hover:bg-slate-800/80 hover:border-slate-700/50 ";
  }

  // Today indicator ring (Subtle for dark theme)
  if (today && !isStart && !isEnd && !isInRange) {
    baseClasses += "ring-1 ring-gold/50 ";
  }

  return (
    <div 
      className="relative flex justify-center py-1"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Background connector for active range */}
      {(isInRange || isHoverRange) && !isStart && !isEnd && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`absolute inset-x-[-4px] inset-y-1 -z-10 ${isInRange ? 'bg-gold/20' : 'bg-slate-700/30 border-y border-gold/30 border-dashed'}`} 
        />
      )}
      {(isStart && (isInRange || isHoverRange)) && (
        <div className={`absolute right-[-4px] inset-y-1 w-1/2 -z-10 ${isInRange ? 'bg-gold/20' : 'bg-slate-700/30 border-y border-gold/30 border-dashed'}`} />
      )}
      {(isEnd && (isInRange || isHoverRange)) && (
        <div className={`absolute left-[-4px] inset-y-1 w-1/2 -z-10 ${isInRange ? 'bg-gold/20' : 'bg-slate-700/30 border-y border-gold/30 border-dashed'}`} />
      )}

      <motion.button 
        whileHover={{ scale: (isStart || isEnd) ? 1.05 : 1.02 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className={baseClasses}
        type="button"
      >
        {isSpecial && <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)]" />}
        
        <span className={`text-xl sm:text-2xl ${isStart || isEnd ? 'mb-0' : 'mb-1'}`}>
          {format(date, 'd')}
        </span>
        
        <span className={`text-[10px] sm:text-xs leading-none max-w-[90%] truncate
          ${isStart || isEnd ? 'text-slate-800 font-semibold' : 'text-slate-500 font-sans'}`}>
          {tithi}
        </span>
      </motion.button>
    </div>
  );
});

export default DayCell;
