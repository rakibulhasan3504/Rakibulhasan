
import React, { useState, useEffect } from 'react';
import { Page } from './types';
import Home from './pages/Home';
import Profile from './pages/Profile';
import PDFViewer from './pages/PDFViewer';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  // Simple hash-based navigation for browser back button support
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as Page;
      if (Object.values(Page).includes(hash)) {
        setCurrentPage(hash);
      } else {
        setCurrentPage(Page.HOME);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Handle initial load

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: Page) => {
    window.location.hash = page;
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return <Home onNavigate={navigateTo} />;
      case Page.PROFILE:
        return <Profile onBack={() => navigateTo(Page.HOME)} />;
      case Page.PIPE:
        return <PDFViewer title="Pipe Layout" fileName="Pipe.pdf" onBack={() => navigateTo(Page.HOME)} />;
      case Page.PRINT:
        return <PDFViewer title="Print Format" fileName="print.pdf" onBack={() => navigateTo(Page.HOME)} />;
      case Page.MIXER:
        return <PDFViewer title="HDPE Mixer Details" fileName="Mixer.pdf" onBack={() => navigateTo(Page.HOME)} />;
      default:
        return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-blue transition-all duration-500 ease-in-out">
      {renderPage()}
    </div>
  );
};

export default App;
