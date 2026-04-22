import React, { useState, useEffect } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';
import { Compass, RotateCcw, Target } from 'lucide-react';

export const Tasbeeh = () => {
  const [count, setCount] = useState(0);
  const [goal, setGoal] = useState(33);
  const [vibrating, setVibrating] = useState(false);

  const increment = () => {
    if (navigator.vibrate) navigator.vibrate(50);
    setCount(prev => prev + 1);
    setVibrating(true);
    setTimeout(() => setVibrating(false), 150);
  };

  const reset = () => {
    setCount(0);
  };

  const progress = (count % goal) / goal;
  const rotation = progress * 360;

  return (
    <div className="h-full flex flex-col items-center justify-between py-6">
      <header className="text-center">
        <h1 className="text-2xl font-display text-emerald mb-1">Smart Tasbeeh</h1>
        <p className="text-[11px] font-bold text-black/30 tracking-widest uppercase">Remembrance</p>
      </header>

      <div className="relative flex items-center justify-center">
        {/* Progress Ring */}
        <svg className="w-72 h-72 -rotate-90">
          <circle
            cx="144"
            cy="144"
            r="120"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-emerald/5"
          />
          <motion.circle
            cx="144"
            cy="144"
            r="120"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeDasharray={754}
            animate={{ strokeDashoffset: 754 - (754 * progress) }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="text-gold"
            strokeLinecap="round"
          />
        </svg>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={increment}
          className="absolute w-56 h-56 bg-white rounded-full shadow-[0_20px_50px_rgba(6,78,59,0.08)] flex flex-col items-center justify-center border border-black/5 active:bg-off-white transition-colors"
        >
          <motion.span 
            animate={{ scale: vibrating ? 1.1 : 1 }}
            className="text-6xl font-light text-emerald"
          >
            {count}
          </motion.span>
          <span className="text-[10px] font-bold text-black/20 uppercase tracking-[2px] mt-2 font-sans">Subhanallah</span>
        </motion.button>
      </div>

      <div className="w-full flex justify-around items-center px-4">
        <button 
          onClick={reset}
          className="flex flex-col items-center gap-2"
        >
          <div className="icon-circle hover:text-red-500">
            <RotateCcw size={20} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-black/30">Reset</span>
        </button>

        <div className="flex flex-col items-center gap-2">
          <div className="w-20 h-14 bg-off-white border border-black/5 rounded-icon flex items-center justify-center font-bold text-emerald shadow-sm">
            {goal}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-black/30">Target</span>
        </div>

        <button className="flex flex-col items-center gap-2">
          <div className="icon-circle hover:text-gold">
            <Target size={20} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-black/30">History</span>
        </button>
      </div>
    </div>
  );
};
