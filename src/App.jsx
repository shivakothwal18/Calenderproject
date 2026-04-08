import React from 'react';
import CalendarContainer from './components/CalendarContainer';
import Chakra from './components/Chakra';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-start md:items-center justify-center p-4 sm:p-8 relative overflow-y-auto overflow-x-hidden">
      {/* Background Decorators */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-7xl w-full glass rounded-3xl overflow-hidden flex flex-col md:flex-row min-h-[850px] relative z-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] my-auto">
        {/* Hero Section with Animation (Now visible on mobile, positioned on top) */}
        <div className="w-full md:w-[380px] shrink-0 bg-slate-950 relative block overflow-hidden h-[450px] sm:h-[500px] md:h-auto">
          <Chakra />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-slate-900/20 flex flex-col justify-end p-8 md:p-12 pointer-events-none z-10">
            <h1 className="text-5xl md:text-6xl font-bold text-gold-light tracking-tight font-serif drop-shadow-md text-center md:text-left">Ghaṭī</h1>
          </div>
        </div>

        {/* Right Side: Interactive Calendar & Notes */}
        <div className="flex-1 p-6 sm:p-10 lg:p-12 flex flex-col h-full relative z-10 glass overflow-y-auto">
          <CalendarContainer />
        </div>
      </div>
    </div>
  );
}

export default App;
