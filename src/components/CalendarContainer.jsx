import React, { useState, useMemo } from 'react';
import { 
  format, 
  addMonths, 
  subMonths, 
  isSameDay, 
  isBefore, 
  isAfter, 
  startOfDay
} from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Moon } from 'lucide-react';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';

const CalendarContainer = () => {
  const [currentMonth, setCurrentMonth] = useState(startOfDay(new Date()));
  const [direction, setDirection] = useState(0);

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);

  const handlePreviousMonth = () => {
    setDirection(-1);
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setDirection(1);
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const handleDateClick = (date) => {
    const clickedDate = startOfDay(date);
    
    // Reset if both are selected
    if (startDate && endDate) {
      setStartDate(clickedDate);
      setEndDate(null);
      setHoverDate(null);
      return;
    }
    
    // Initial Start Date
    if (!startDate) {
      setStartDate(clickedDate);
      return;
    }
    
    // Set End Date or Override/Toggle Start
    if (startDate && !endDate) {
      if (isSameDay(clickedDate, startDate)) {
        setStartDate(null); // Toggle off if clicked again
        return;
      }
      if (isBefore(clickedDate, startDate)) {
        setStartDate(clickedDate);
      } else {
        setEndDate(clickedDate);
      }
    }
  };

  const isInRange = useMemo(() => (date) => {
    if (!startDate || !endDate) return false;
    return isAfter(date, startDate) && isBefore(date, endDate);
  }, [startDate, endDate]);

  const isHoverRange = useMemo(() => (date) => {
    if (!startDate || endDate || !hoverDate) return false;
    if (isBefore(hoverDate, startDate)) {
      return isAfter(date, hoverDate) && isBefore(date, startDate);
    }
    return isAfter(date, startDate) && isBefore(date, hoverDate);
  }, [startDate, endDate, hoverDate]);

  const isStart = useMemo(() => (date) => startDate && isSameDay(date, startDate), [startDate]);
  const isEnd = useMemo(() => (date) => endDate && isSameDay(date, endDate), [endDate]);

  // Framer Motion constraints
  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir < 0 ? 100 : -100, opacity: 0 }),
  };

  return (
    <div className="flex flex-col h-full space-y-8 h-full min-h-[650px]">
      <div className="flex items-center justify-between px-2">
        <div>
          <h2 className="text-3xl font-extrabold text-gold-light tracking-tight font-serif flex items-center gap-3">
            <Moon className="text-gold" size={24} />
            {format(currentMonth, 'MMMM yyyy')}
          </h2>
          <p className="text-slate-400 mt-1 text-sm font-medium">Select a period for auspicious notes</p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex glass-panel rounded-xl p-1 gap-1">
            <button 
              onClick={handlePreviousMonth} 
              className="p-2 text-slate-300 hover:text-gold hover:bg-slate-800/50 rounded-lg transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={handleNextMonth} 
              className="p-2 text-slate-300 hover:text-gold hover:bg-slate-800/50 rounded-lg transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden px-2 rounded-2xl">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={currentMonth.toString()}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
            className="w-full absolute inset-0"
          >
            <CalendarGrid 
              currentMonth={currentMonth} 
              onDateClick={handleDateClick}
              setHoverDate={setHoverDate}
              isStart={isStart}
              isEnd={isEnd}
              isInRange={isInRange}
              isHoverRange={isHoverRange}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pt-4 px-2">
        <NotesPanel startDate={startDate} endDate={endDate} />
      </div>
    </div>
  );
};

export default CalendarContainer;
