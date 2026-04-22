import React from 'react';
import { useGeolocation } from '../hooks/useGeolocation';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import { PrayerCountdown } from '../components/widgets/PrayerCountdown';
import { motion } from 'motion/react';
import { Bell, MapPin, Search, ChevronRight, Book, Compass, Hash, Heart } from 'lucide-react';
import { cn } from '../lib/utils';

const FeatureCard = ({ icon: Icon, label, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="flex flex-col items-center gap-2"
  >
    <div className="icon-circle">
      <Icon size={20} />
    </div>
    <span className="text-[11px] font-bold text-emerald">{label}</span>
  </motion.div>
);

export const Dashboard = () => {
  const { location } = useGeolocation();
  const { times, loading } = usePrayerTimes(location);

  return (
    <div className="space-y-6 pt-2">
      <header className="mb-4">
        <p className="text-[13px] text-black/60 font-medium mb-1">
          12 Ramadan, 1445 AH • London, UK
        </p>
        <h1 className="text-2xl font-display text-emerald">Salam, Ahmed</h1>
      </header>

      {loading ? (
        <div className="h-44 bg-emerald/5 rounded-card animate-pulse" />
      ) : (
        times && <PrayerCountdown times={times} />
      )}

      <section>
        <div className="grid grid-cols-4 gap-2">
          <FeatureCard icon={Book} label="Quran" delay={0.1} />
          <FeatureCard icon={Compass} label="Qibla" delay={0.2} />
          <FeatureCard icon={Hash} label="Tasbeeh" delay={0.3} />
          <FeatureCard icon={Heart} label="Azkar" delay={0.4} />
        </div>
      </section>

      <section className="relative">
        <div className="bg-white border border-gold/20 rounded-[24px] p-5 pt-7 relative mt-4">
          <span className="absolute -top-2 left-5 bg-gold text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
            Daily Hadith
          </span>
          <p className="text-emerald italic leading-relaxed text-sm">
            "The best among you are those who have the best manners and character."
          </p>
          <span className="text-[11px] text-black/30 mt-3 block font-medium">— Sahih Al-Bukhari</span>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-[16px] font-bold text-emerald">Reading Progress</h3>
          <span className="text-[12px] text-gold font-bold">Continue</span>
        </div>
        <div className="bg-off-white/50 border border-black/5 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-10 h-10 bg-emerald rounded-xl flex items-center justify-center text-white font-bold">18</div>
          <div>
            <div className="text-sm font-bold text-emerald">Al-Kahf</div>
            <div className="text-[11px] text-black/40">Last read: Ayah 45 • 2 days ago</div>
          </div>
        </div>
      </section>
    </div>
  );
};
