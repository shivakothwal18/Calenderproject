import React, { useMemo } from 'react';
import { 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth
} from 'date-fns';
import DayCell from './DayCell';

const CalendarGrid = ({ 
  currentMonth, 
  onDateClick, 
  setHoverDate,
  isStart, 
  isEnd, 
  isInRange,
  isHoverRange
}) => {
  const daysInGrid = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    return eachDayOfInterval({
      start: startDate,
      end: endDate,
    });
  }, [currentMonth]);

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="w-full h-full flex flex-col">
      <div className="grid grid-cols-7 mb-4">
        {weekDays.map((day) => (
          <div key={day} className="text-center text-xs font-bold tracking-widest text-gold/70 uppercase">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2 flex-1 relative">
        {daysInGrid.map((date, index) => {
          const isCurrentMonth = isSameMonth(date, currentMonth);
          const dStart = isStart(date);
          const dEnd = isEnd(date);
          const dInRange = isInRange(date);
          const dHoverRange = isHoverRange(date);
          
          return (
            <DayCell 
              key={date.toISOString()}
              date={date}
              isCurrentMonth={isCurrentMonth}
              isStart={dStart}
              isEnd={dEnd}
              isInRange={dInRange}
              isHoverRange={dHoverRange}
              onClick={() => onDateClick(date)}
              onMouseEnter={() => setHoverDate(date)}
              onMouseLeave={() => setHoverDate(null)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
