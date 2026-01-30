
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-powerPink via-powerPurple to-powerGreen rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-powerPurple/20">
            P
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-powerPurple to-powerPink">
              PowerHub Review
            </h1>
            <p className="text-[10px] text-slate-500 font-medium tracking-widest uppercase">Sentiment Analytics</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <button className="text-sm font-semibold text-slate-600 hover:text-powerPurple transition-colors">Dashboard</button>
          <button className="text-sm font-semibold text-slate-600 hover:text-powerPurple transition-colors">History</button>
          <button className="px-4 py-2 bg-powerPurple text-white rounded-full text-sm font-bold shadow-md hover:opacity-90 transition-all">
            Upgrade Pro
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
