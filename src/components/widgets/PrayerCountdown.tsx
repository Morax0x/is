import React, { useState, useEffect } from 'react';
import { format, differenceInSeconds, parse } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { PrayerTimes } from '../../types';
import { Moon, Sun, Sunrise, CloudSun, Sunset, CloudMoon } from 'lucide-react';

const prayerNames = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

const prayerIcons: Record<string, any> = {
  Fajr: CloudMoon,
  Sunrise: Sunrise,
  Dhuhr: Sun,
  Asr: CloudSun,
  Maghrib: Sunset,
  Isha: Moon,
};

interface Props {
  times: PrayerTimes;
}

export const PrayerCountdown = ({ times }: Props) => {
  const [nextPrayer, setNextPrayer] = useState<{ name: string; time: string; diff: number } | null>(null);

  useEffect(() => {
    const calculateNext = () => {
      const now = new Date();
      let found = false;

      for (const name of prayerNames) {
        const prayerTimeStr = (times as any)[name];
        const prayerTime = parse(prayerTimeStr, 'HH:mm', now);
        
        const diff = differenceInSeconds(prayerTime, now);
        
        if (diff > 0) {
          setNextPrayer({ name, time: prayerTimeStr, diff });
          found = true;
          break;
        }
      }

      // If all prayers today passed, next is Fajr tomorrow
      if (!found) {
        setNextPrayer({ name: 'Fajr', time: times.Fajr, diff: 3600 }); // Simplified for UI
      }
    };

    calculateNext();
    const interval = setInterval(calculateNext, 1000);
    return () => clearInterval(interval);
  }, [times]);

  if (!nextPrayer) return null;

  const Icon = prayerIcons[nextPrayer.name] || Sun;

  const formatDiff = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="frosted-dark rounded-card p-6 text-white relative overflow-hidden mb-6">
      <div className="relative z-10">
        <div className="text-[12px] uppercase tracking-[1.5px] text-gold font-bold mb-1">
          Next Prayer: {nextPrayer.name}
        </div>
        
        <h2 className="text-[32px] font-light mb-3">
          {nextPrayer.time}
        </h2>

        <div className="inline-block bg-white/15 px-3 py-1.5 rounded-full text-[11px]">
          Ends in {formatDiff(nextPrayer.diff)}
        </div>
      </div>
      
      {/* Decorative Ornament */}
      <svg className="absolute -top-5 -right-5 w-24 h-24 opacity-10 pointer-events-none" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2"/>
      </svg>
    </div>
  );
};
