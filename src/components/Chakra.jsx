import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Chakra = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  // Calculate degrees for hands
  const secondDegrees = (seconds / 60) * 360;
  const minuteDegrees = ((minutes + seconds / 60) / 60) * 360;
  const hourDegrees = ((hours % 12 + minutes / 60) / 12) * 360;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none perspective-[1200px]" style={{ perspective: "1200px" }}>
      
      {/* 3D Tilted Container */}
      <div 
        className="relative flex items-center justify-center w-80 h-80 sm:w-[400px] sm:h-[400px]"
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateX(65deg) rotateY(15deg) rotateZ(0deg)",
        }}
      >
        {/* Glow / Shadow Behind */}
        <div 
          className="absolute inset-0 bg-gold/30 blur-[60px] rounded-full scale-[1.2]" 
          style={{ transform: "translateZ(-30px)" }}
        />

        {/* Shadow layer underneath for true 3D float */}
        <div 
          className="absolute inset-x-8 -bottom-16 h-12 bg-black/60 blur-xl rounded-full" 
          style={{ transform: "translateZ(-80px)" }}
        />

        {/* Background Spinning Chakra (The Rim and Spokes) */}
        <motion.div 
          animate={{ rotateZ: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 text-gold flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          <svg viewBox="0 0 100 100" className="w-[120%] h-[120%] opacity-80" fill="none" stroke="currentColor">
            <circle cx="50" cy="50" r="45" strokeWidth="2" className="text-gold" />
            <circle cx="50" cy="50" r="41" strokeWidth="1" strokeDasharray="2 3" />
            <circle cx="50" cy="50" r="39" strokeWidth="0.5" />
            {Array.from({ length: 24 }).map((_, i) => (
              <line 
                key={i}
                x1="50" y1="50" 
                x2={50 + 45 * Math.cos((i * 15 * Math.PI) / 180)} 
                y2={50 + 45 * Math.sin((i * 15 * Math.PI) / 180)} 
                strokeWidth="1"
                strokeLinecap="round"
                className="opacity-50"
              />
            ))}
          </svg>
        </motion.div>

        {/* Foreground Clock Layer (Does not continuously spin - tracks actual time) */}
        <div className="absolute inset-0 flex items-center justify-center text-gold-light" style={{ transformStyle: "preserve-3d" }}>
          <svg viewBox="0 0 100 100" className="w-[120%] h-[120%] drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] filter drop-shadow hover:drop-shadow-lg transition-all" fill="none" stroke="currentColor">
            {/* Inner Hub Ring */}
            <circle cx="50" cy="50" r="8" strokeWidth="2.5" />
            <circle cx="50" cy="50" r="3" fill="currentColor" />

            {/* Hour Hand */}
            <line 
              x1="50" y1="50" 
              x2="50" y2="28" 
              strokeWidth="3.5" 
              strokeLinecap="round" 
              style={{ transformOrigin: "50px 50px", transform: `rotate(${hourDegrees}deg)` }} 
            />
            {/* Minute Hand */}
            <line 
              x1="50" y1="50" 
              x2="50" y2="15" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              style={{ transformOrigin: "50px 50px", transform: `rotate(${minuteDegrees}deg)` }} 
            />
            {/* Second Hand */}
            <line 
              x1="50" y1="50" 
              x2="50" y2="8" 
              strokeWidth="1.5" 
              stroke="#ef4444" 
              strokeLinecap="round" 
              style={{ transformOrigin: "50px 50px", transform: `rotate(${secondDegrees}deg)` }} 
            />
            
            {/* Center Pin over hands */}
            <circle cx="50" cy="50" r="1.5" fill="#ef4444" stroke="none" />
          </svg>
        </div>

      </div>

    </div>
  );
};

export default Chakra;
