import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BookOpen, Compass, Hash, Settings } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: BookOpen, label: 'Quran', path: '/quran' },
  { icon: Compass, label: 'Qibla', path: '/qibla' },
  { icon: Hash, label: 'Tasbeeh', path: '/tasbeeh' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export const Navigation = () => {
  return (
    <nav className="absolute bottom-0 left-0 right-0 h-[70px] bg-white/90 backdrop-blur-[10px] border-t border-black/5 flex justify-around items-center px-4 pb-2 z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            cn(
              "relative flex flex-col items-center gap-1 transition-colors duration-300",
              isActive ? "text-emerald" : "text-black/30"
            )
          }
        >
          {({ isActive }) => (
            <>
              <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="w-1 h-1 bg-gold rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};
