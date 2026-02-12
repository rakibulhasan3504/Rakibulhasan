
import React from 'react';
import { ICONS } from '../constants';

interface PDFViewerProps {
  title: string;
  fileName: string;
  onBack: () => void;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ title, fileName, onBack }) => {
  const handleDownload = () => {
    // In a real app, this would trigger a download of the actual asset
    alert(`Initiating download for ${fileName}...`);
  };

  return (
    <div className="h-screen flex flex-col bg-slate-900 animate-in fade-in slide-in-from-right-8 duration-500">
      {/* Top Bar Navigation */}
      <nav className="p-3 md:p-4 flex items-center justify-between glass-card shadow-lg z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-white"
          >
            {ICONS.BACK}
          </button>
          <div className="flex flex-col">
            <h1 className="text-lg font-bold text-white leading-tight">{title}</h1>
            <span className="text-[10px] text-blue-400 uppercase tracking-widest">{fileName}</span>
          </div>
        </div>
        
        <button 
          onClick={handleDownload}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl font-semibold transition-all shadow-lg active:scale-95"
        >
          <span className="hidden md:inline">Download</span>
          {ICONS.DOWNLOAD}
        </button>
      </nav>

      {/* PDF Content Area */}
      <div className="flex-1 w-full bg-slate-950 relative overflow-hidden">
        {/* Fallback Message for iframe if needed */}
        <div className="absolute inset-0 flex flex-col items-center justify-center -z-10 text-slate-500">
          <div className="text-6xl mb-4">📄</div>
          <p className="font-medium">Loading document viewer...</p>
        </div>
        
        {/* 
          Using Google Docs Viewer as a reliable proxy for mobile browsers/WebView 
          if the file is publicly hosted, otherwise standard browser iframe behavior 
        */}
        <iframe
          src={`./${fileName}`}
          className="w-full h-full border-none"
          title={title}
          allow="fullscreen"
        />
      </div>

      {/* Mobile Sticky Footer Info */}
      <div className="md:hidden p-2 text-center text-[10px] text-slate-600 bg-black/20">
        Touch to scroll • Pinch to zoom
      </div>
    </div>
  );
};

export default PDFViewer;
