
import React, { useState } from 'react';
import { Page } from '../types';
import { PDF_FILES, ICONS } from '../constants';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPdfs = PDF_FILES.filter(pdf => 
    pdf.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome Header */}
      <header className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight font-['Hind_Siliguri'] drop-shadow-lg">
          রাকিবুল হাসান এর পক্ষ থেকে আপনাকে স্বাগতম
        </h1>
        <p className="text-blue-200 text-lg opacity-80">Rakibul Hasan App Portfolio</p>
      </header>

      {/* Global Search Card */}
      <div className="glass-card rounded-3xl p-6 mb-8 shadow-2xl transition-all hover:border-blue-500/50">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">🔍</span>
          <h2 className="text-xl font-semibold text-white">Global Search</h2>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search all PDF files..."
            className="w-full bg-slate-900/50 border border-white/10 rounded-2xl py-4 px-12 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white placeholder-slate-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            {ICONS.SEARCH}
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-400 italic">Quickly find and open your documents</p>
      </div>

      {/* Grid Layout for Files */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {filteredPdfs.map((pdf) => (
          <button
            key={pdf.id}
            onClick={() => onNavigate(pdf.id)}
            className="glass-card card-hover rounded-3xl p-8 flex flex-col items-center justify-center gap-4 group transition-all duration-300 hover:bg-blue-600/20 hover:scale-[1.02] active:scale-95 shadow-lg"
          >
            <div className="text-5xl group-hover:scale-110 transition-transform duration-300">{pdf.icon}</div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">{pdf.title}</h3>
              <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Document View</p>
            </div>
          </button>
        ))}
      </div>

      {/* Profile Card - Full Width */}
      <button
        onClick={() => onNavigate(Page.PROFILE)}
        className="glass-card card-hover w-full rounded-3xl p-6 flex items-center gap-6 group transition-all duration-300 hover:bg-indigo-600/20 shadow-xl"
      >
        <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center text-3xl overflow-hidden border-2 border-blue-400/50 group-hover:border-blue-400">
          <img 
            src="https://picsum.photos/seed/rakib/150/150" 
            alt="Profile" 
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/user/150/150';
            }}
          />
        </div>
        <div className="text-left">
          <h3 className="text-xl font-bold text-white">Creator Profile</h3>
          <p className="text-slate-400">View personal information and contact</p>
        </div>
        <div className="ml-auto text-3xl group-hover:translate-x-2 transition-transform duration-300">👤</div>
      </button>

      {/* Footer Decoration */}
      <footer className="mt-16 text-center text-slate-500 text-sm">
        <p>&copy; 2024 Rakibul Hasan App. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
