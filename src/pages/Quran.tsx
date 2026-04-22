import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'motion/react';
import { QuranSurah } from '../types';
import { Search, BookOpen, ChevronRight } from 'lucide-react';

export const Quran = () => {
  const [surahs, setSurahs] = useState<QuranSurah[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const response = await axios.get('https://api.quran.com/api/v4/chapters?language=en');
        setSurahs(response.data.chapters);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch surahs');
        setLoading(false);
      }
    };
    fetchSurahs();
  }, []);

  const filteredSurahs = surahs.filter(s => 
    s.name_simple.toLowerCase().includes(search.toLowerCase()) ||
    s.id.toString() === search
  );

  return (
    <div className="space-y-6 pt-2">
      <header>
        <h1 className="text-2xl font-display text-emerald">Holy Quran</h1>
        <p className="text-xs text-black/40 font-medium tracking-wide uppercase">Reading Guidance</p>
      </header>

      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/20 group-focus-within:text-gold transition-colors" size={16} />
        <input 
          type="text" 
          placeholder="Search Surah, Number..."
          className="w-full pl-11 pr-4 py-3.5 bg-off-white border border-black/5 rounded-2xl outline-none focus:ring-2 focus:ring-gold/30 transition-all text-sm font-medium"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="space-y-3">
        {loading ? (
          Array(10).fill(0).map((_, i) => (
            <div key={i} className="h-16 bg-emerald/5 rounded-2xl animate-pulse" />
          ))
        ) : (
          filteredSurahs.map((surah, index) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              key={surah.id}
              className="bg-white border border-black/5 rounded-2xl p-4 flex items-center justify-between hover:border-gold/20 transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-off-white rounded-xl flex items-center justify-center font-bold text-sm text-emerald/60 group-hover:bg-gold/10 group-hover:text-gold transition-colors">
                  {surah.id}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-emerald">{surah.name_simple}</h3>
                  <p className="text-[10px] uppercase font-bold text-black/30">
                    {surah.verses_count} Verses
                  </p>
                </div>
              </div>
              <div className="text-right flex items-center gap-3">
                <span className="arabic-text text-lg text-emerald group-hover:text-gold transition-colors">{surah.name_arabic}</span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
