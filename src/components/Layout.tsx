import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navigation } from './Navigation';
import { motion, AnimatePresence } from 'motion/react';

export const Layout = () => {
  return (
    <div className="w-[360px] h-[720px] bg-white rounded-app shadow-premium relative flex flex-col overflow-hidden border-4 border-gray-900/5">
      <div className="h-11 px-8 flex justify-between items-center text-[11px] font-bold opacity-40">
        <span>9:41</span>
        <div className="flex gap-2">
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>
      <main className="flex-1 px-6 overflow-y-auto scrollbar-hide pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Navigation />
    </div>
  );
};
