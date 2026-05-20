import React from 'react';

function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <a href="/" className="text-xl font-bold tracking-tight">
          <span className="text-sky-400">Expense</span> Tracker
          <span className="text-slate-400 ml-1">Lite</span>
        </a>
      </div>
    </header>
  );
}

export default Header;
