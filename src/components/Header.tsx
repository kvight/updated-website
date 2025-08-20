import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Header: React.FC = () => {
  const { theme } = useTheme();

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          text: 'text-white',
          accent: 'text-violet-400',
          bg: 'bg-black/90 backdrop-blur-sm border-violet-500/20'
        };
      case 'light':
        return {
          text: 'text-slate-900',
          accent: 'text-indigo-600',
          bg: 'bg-black/90 backdrop-blur-sm border-indigo-200/30'
        };
      case 'neon':
        return {
          text: 'text-white',
          accent: 'text-emerald-400',
          bg: 'bg-black/95 backdrop-blur-sm border-emerald-400/30'
        };
    }
  };

  const colors = getThemeColors();

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 ${colors.bg} border-b`}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between py-2">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center px-6 py-2 rounded-xl border backdrop-blur-sm bg-slate-800/50 border-violet-500/30 hover:bg-slate-700/50 hover:border-violet-400/50 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:shadow-lg focus:shadow-violet-500/25"
          >
            <img 
              src="/images/my-logo-with-text.png" 
              alt="Machow Solutions" 
             className="h-8 w-auto object-contain"
             style={{
               filter: 'invert(1) hue-rotate(180deg)',
               mixBlendMode: 'difference'
             }}
            />
          </button>
          
          <button className={`px-5 py-2 rounded-lg font-semibold bg-violet-600 hover:bg-violet-500 text-white transition-all duration-300 hover:scale-105 shadow-lg shadow-violet-500/25`}>
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;