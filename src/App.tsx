import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Quran } from './pages/Quran';
import { Qibla } from './pages/Qibla';
import { Tasbeeh } from './pages/Tasbeeh';

const Settings = () => (
  <div className="py-12">
    <h1 className="text-3xl font-display italic text-emerald-deep mb-8">Settings</h1>
    <div className="space-y-4">
      {['Notifications', 'Reciter Selection', 'Language', 'Location Services', 'Theme Preferences'].map((item) => (
        <div key={item} className="glass-card rounded-3xl p-6 flex justify-between items-center group cursor-pointer hover:bg-white transition-all">
          <span className="font-medium text-emerald-deep/80">{item}</span>
          <div className="w-10 h-6 bg-emerald-deep/10 rounded-full p-1 transition-colors group-hover:bg-emerald-deep/20">
            <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/quran" element={<Quran />} />
          <Route path="/qibla" element={<Qibla />} />
          <Route path="/tasbeeh" element={<Tasbeeh />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
