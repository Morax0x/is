import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Compass as CompassIcon, Navigation, Info } from 'lucide-react';
import { cn } from '../lib/utils';

export const Qibla = () => {
  const [heading, setHeading] = useState(0);
  const [qiblaDirection, setQiblaDirection] = useState(0);
  const [permission, setPermission] = useState<PermissionState | 'unsupported'>('prompt');

  // Kaaba coordinates
  const KAABA_LAT = 21.4225;
  const KAABA_LNG = 39.8262;

  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      const alpha = e.alpha || 0;
      setHeading(alpha);
    };

    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', handleOrientation, true);
    }

    // Get location to calculate Qibla angle
    navigator.geolocation.getCurrentPosition((pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      
      const y = Math.sin(KAABA_LNG * Math.PI/180 - lng * Math.PI/180);
      const x = Math.cos(lat * Math.PI/180) * Math.sin(KAABA_LAT * Math.PI/180) -
                Math.sin(lat * Math.PI/180) * Math.cos(KAABA_LAT * Math.PI/180) * Math.cos(KAABA_LNG * Math.PI/180 - lng * Math.PI/180);
      
      const angle = (Math.atan2(y, x) * 180/Math.PI + 360) % 360;
      setQiblaDirection(angle);
    });

    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  // Normalize angle to 0-360
  const normalizedHeading = (heading + 360) % 360;
  const normalizedQibla = (qiblaDirection + 360) % 360;
  
  // The relative angle between the device top and Kaaba
  const relativeAngle = (normalizedQibla - normalizedHeading + 360) % 360;
  
  // Aligned if relative angle is near 0 or 360
  const isAligned = relativeAngle < 4 || relativeAngle > 356;

  return (
    <div className="h-full flex flex-col items-center justify-between py-6">
      <header className="text-center">
        <h1 className="text-2xl font-display text-emerald mb-1">Qibla Finder</h1>
        <p className="text-[11px] font-bold text-black/30 tracking-widest uppercase">Direction</p>
      </header>

      <div className="relative flex items-center justify-center">
        <motion.div 
          animate={{ rotate: -heading }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
          className="relative w-72 h-72 flex items-center justify-center"
        >
          {/* Compass Ring */}
          <div className="absolute inset-0 border-[0.5px] border-black/5 rounded-full" />
          <div className="absolute inset-4 border-[0.5px] border-black/5 rounded-full" />
          
          {/* Cardinal Directions */}
          <span className="absolute top-6 font-bold text-black/20 text-[9px]">N</span>
          <span className="absolute right-6 font-bold text-black/20 text-[9px]">E</span>
          <span className="absolute bottom-6 font-bold text-black/20 text-[9px]">S</span>
          <span className="absolute left-6 font-bold text-black/20 text-[9px]">W</span>

          {/* Qibla Needle */}
          <motion.div 
            animate={{ rotate: qiblaDirection }}
            className="absolute w-full h-full flex flex-col items-center transition-all duration-300"
          >
            <div className={cn(
              "w-1 h-24 rounded-full transition-colors duration-500",
              isAligned ? "bg-gold shadow-[0_0_15px_#D4AF37]" : "bg-emerald/30"
            )} />
            <div className="mt-[-8px] w-5 h-5 bg-gold rounded-full flex items-center justify-center shadow-lg">
               <Navigation className="text-white fill-white rotate-180" size={10} />
            </div>
          </motion.div>
        </motion.div>

        {/* Center Point */}
        <div className="absolute w-3 h-3 bg-white border border-black/10 rounded-full z-10 shadow-sm" />
      </div>

      <motion.div 
        animate={{ scale: isAligned ? 1.05 : 1 }}
        className={cn(
          "px-6 py-3.5 rounded-card transition-all duration-500 flex flex-col items-center",
          isAligned ? "bg-gold text-white shadow-lg" : "bg-white border border-black/5 text-emerald"
        )}
      >
        <div className="flex items-center gap-2.5 mb-0.5">
          <CompassIcon className={cn("transition-transform duration-500", isAligned && "rotate-45")} size={20} />
          <span className="text-lg font-display">
            {isAligned ? 'Correct Alignment' : 'Find Your Way'}
          </span>
        </div>
        <p className="text-[9px] uppercase font-bold tracking-[0.2em] opacity-50">
          Rotate your device slowly
        </p>
      </motion.div>

      <div className="flex items-center gap-2 text-[10px] font-bold text-black/20 uppercase tracking-widest">
        <Info size={12} />
        <span>Precision Magnetometer</span>
      </div>
    </div>
  );
};
