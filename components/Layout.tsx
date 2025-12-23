
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  onReset?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, title, onReset }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">D</span>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              {title}
            </h1>
          </div>
          {onReset && (
            <button
              onClick={onReset}
              className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
            >
              Change Project
            </button>
          )}
        </div>
      </header>
      <main className="flex-1 bg-slate-50">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>
      <footer className="bg-white border-t border-slate-200 p-6">
        <div className="max-w-7xl mx-auto text-center text-slate-400 text-sm">
          Built for World-Class Project Presentations &copy; {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
};

export default Layout;
