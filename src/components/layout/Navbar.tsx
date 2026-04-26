import React from 'react';
import { FileText, Plus, ShieldCheck, Sun, Moon } from 'lucide-react';
import { useResumeStore } from '../../hooks/useResumeStore';

interface NavbarProps {
  activeScreen: string;
  onNavigate: (screen: any) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeScreen, onNavigate }) => {
  const { setActiveResumeId, appTheme, toggleAppTheme } = useResumeStore();

  const handleNewResume = () => {
    setActiveResumeId(null);
    onNavigate('templates');
  };

  return (
    <nav className="h-16 bg-[#0f172a] border-b border-slate-800 px-6 flex items-center justify-between z-50 no-print sticky top-0 shadow-lg shadow-black/20">
      <div 
        className="flex items-center gap-2 cursor-pointer" 
        onClick={() => { setActiveResumeId(null); onNavigate('home'); }}
      >
        <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary-900/40">
          <FileText size={20} />
        </div>
        <div>
          <h1 className="font-display font-bold text-lg leading-tight text-white">Resume Studio</h1>
          <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Professional Builder</p>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <button 
          onClick={() => onNavigate('home')}
          className={`text-sm font-semibold transition-all hover:scale-105 active:scale-95 ${activeScreen === 'home' ? 'text-primary-400' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Home
        </button>
        <button 
          onClick={() => onNavigate('templates')}
          className={`text-sm font-semibold transition-all hover:scale-105 active:scale-95 ${activeScreen === 'templates' ? 'text-primary-400' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Templates
        </button>
        <button 
          onClick={() => onNavigate('my-resumes')}
          className={`text-sm font-semibold transition-all hover:scale-105 active:scale-95 ${activeScreen === 'my-resumes' ? 'text-primary-400' : 'text-slate-400 hover:text-slate-200'}`}
        >
          My Resumes
        </button>
      </div>

      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button 
          onClick={toggleAppTheme}
          className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all border border-slate-800/60 active:scale-90"
          title={`Switch to ${appTheme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {appTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-[#1e293b] rounded-full text-[11px] font-bold text-slate-400 border border-slate-700/50">
          <ShieldCheck size={12} className="text-emerald-500" />
          LOCAL PROTECTION
        </div>
        <button 
          onClick={handleNewResume}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-primary-900/40 active:scale-95"
        >
          <Plus size={16} />
          <span>CREATE RESUME</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
