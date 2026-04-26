import React, { useState, useCallback, useEffect } from 'react';
import { useResumeStore } from '../hooks/useResumeStore';
import Sidebar from '../components/builder/Sidebar';
import PropertyPanel from '../components/builder/PropertyPanel';
import Canvas from '../components/builder/Canvas';
import { 
  PanelLeft, PanelRight, Download, Share2, Undo2, Redo2 
} from 'lucide-react';

interface ResumeBuilderProps {
  onNavigate: (screen: any) => void;
}

const ResumeBuilder: React.FC<ResumeBuilderProps> = ({ onNavigate }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [panelOpen, setPanelOpen] = useState(true);
  const [sidebarWidth, setSidebarWidth] = useState(280);
  const [panelWidth, setPanelWidth] = useState(320);
  const [isResizingSidebar, setIsResizingSidebar] = useState(false);
  const [isResizingPanel, setIsResizingPanel] = useState(false);
  const [zoom, setZoom] = useState(0.8);
  
  const activeResumeId = useResumeStore(state => state.activeResumeId);
  const resumes = useResumeStore(state => state.resumes);
  const resume = resumes.find(r => r.id === activeResumeId);

  // Resize Handlers
  const startResizingSidebar = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizingSidebar(true);
  }, []);

  const startResizingPanel = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizingPanel(true);
  }, []);

  const stopResizing = useCallback(() => {
    setIsResizingSidebar(false);
    setIsResizingPanel(false);
  }, []);

  const resize = useCallback((e: MouseEvent) => {
    if (isResizingSidebar) {
      const newWidth = e.clientX;
      if (newWidth > 180 && newWidth < 500) {
        setSidebarWidth(newWidth);
      }
    } else if (isResizingPanel) {
      const newWidth = window.innerWidth - e.clientX;
      if (newWidth > 220 && newWidth < 600) {
        setPanelWidth(newWidth);
      }
    }
  }, [isResizingSidebar, isResizingPanel]);

  useEffect(() => {
    if (isResizingSidebar || isResizingPanel) {
      window.addEventListener('mousemove', resize);
      window.addEventListener('mouseup', stopResizing);
    } else {
      window.removeEventListener('mousemove', resize);
      window.removeEventListener('mouseup', stopResizing);
    }
    return () => {
      window.removeEventListener('mousemove', resize);
      window.removeEventListener('mouseup', stopResizing);
    };
  }, [isResizingSidebar, isResizingPanel, resize, stopResizing]);

  if (!resume) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">No Active Resume</h2>
        <button 
          onClick={() => onNavigate('templates')}
          className="px-6 py-2 bg-primary-600 text-white rounded-lg"
        >
          Select a Template
        </button>
      </div>
    );
  }

  return (
    <div className={`h-full flex flex-col overflow-hidden print:bg-transparent print:overflow-visible transition-colors duration-300 ${isResizingSidebar || isResizingPanel ? 'cursor-col-resize select-none' : ''}`} style={{ backgroundColor: 'var(--studio-bg)' }}>
      {/* Studio Header - Integrated & Clean */}
      <header className="h-14 border-b px-6 flex items-center justify-between no-print z-50 shrink-0 transition-colors duration-300" style={{ backgroundColor: 'var(--panel-bg)', borderColor: 'var(--panel-border)' }}>
        <div className="flex items-center gap-8">
           <div className="flex items-center gap-1.5 p-1 rounded-xl border transition-colors" style={{ backgroundColor: 'var(--accent-surface)', borderColor: 'var(--panel-border)' }}>
             <button onClick={() => {}} className="p-2 text-slate-500 hover:text-primary-500 hover:bg-white/10 rounded-lg transition-all" title="Undo (Ctrl+Z)"><Undo2 size={15} /></button>
             <button onClick={() => {}} className="p-2 text-slate-500 hover:text-primary-500 hover:bg-white/10 rounded-lg transition-all" title="Redo (Ctrl+Y)"><Redo2 size={15} /></button>
           </div>
           
           <div className="h-4 w-px transition-colors" style={{ backgroundColor: 'var(--panel-border)' }} />
           
           <div className="flex items-center gap-2 px-1">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
             <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>Auto-saved to Cloud</span>
           </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 mr-2">
            <button onClick={() => onNavigate('dashboard')} className="px-3 py-1.5 text-[10px] font-black hover:text-primary-500 uppercase tracking-widest transition-colors" style={{ color: 'var(--text-secondary)' }}>Dashboard</button>
            <button onClick={() => onNavigate('templates')} className="px-3 py-1.5 text-[10px] font-black hover:text-primary-500 uppercase tracking-widest transition-colors" style={{ color: 'var(--text-secondary)' }}>Templates</button>
          </div>
          
          <button 
            onClick={() => window.print()} 
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-[11px] font-black uppercase tracking-widest transition-all shadow-lg shadow-primary-500/20 active:scale-95 border border-primary-400/20"
          >
            <Download size={14} /> Download PDF
          </button>
          
          <button className="p-2.5 hover:text-primary-500 hover:bg-white/10 rounded-xl transition-all border transition-colors" style={{ color: 'var(--text-secondary)', borderColor: 'var(--panel-border)' }}>
            <Share2 size={16} />
          </button>
        </div>
      </header>
      
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Sidebar */}
        <aside 
          className="border-r flex flex-col z-20 no-print overflow-hidden relative shadow-2xl transition-all duration-300"
          style={{ 
            width: sidebarOpen ? `${sidebarWidth}px` : '0px', 
            transition: isResizingSidebar ? 'none' : 'width 250ms cubic-bezier(0.4, 0, 0.2, 1)',
            backgroundColor: 'var(--panel-bg)',
            borderColor: 'var(--panel-border)'
          }}
        >
          {sidebarOpen && <Sidebar resume={resume} />}
          
          {/* Resize Handle Sidebar */}
          {sidebarOpen && (
            <div 
              onMouseDown={startResizingSidebar}
              className="absolute top-0 -right-2 w-4 h-full cursor-col-resize hover:bg-primary-500/10 transition-all z-50 group flex items-center justify-center"
            >
              <div className="w-[1.5px] h-12 bg-slate-400/30 group-hover:bg-primary-500 group-hover:h-24 rounded-full transition-all duration-300" />
            </div>
          )}
        </aside>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden relative flex flex-col transition-colors duration-300" style={{ backgroundColor: 'var(--studio-bg)' }}>
          {/* Main scroll container */}
          <div className="flex-1 overflow-auto p-12 scroll-smooth custom-scrollbar flex flex-col items-center">
            <div 
              id="resume-scale-wrapper"
              className="origin-top my-4 shadow-[0_20px_80px_rgba(0,0,0,0.15)] bg-white ring-1 ring-black/5"
              style={{ 
                transform: `scale(${zoom})`,
                transition: isResizingSidebar || isResizingPanel ? 'none' : 'transform 200ms ease-out'
              }}
            >
              <Canvas resume={resume} />
            </div>
          </div>
          
          {/* Float Controls - Premium glassmorphism */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-1.5 backdrop-blur-2xl border px-2 py-1.5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-30 no-print transition-all hover:scale-105" style={{ backgroundColor: 'var(--panel-bg)', borderColor: 'var(--panel-border)' }}>
             <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`p-2.5 rounded-xl transition-all ${sidebarOpen ? 'bg-primary-500/10 text-primary-500' : 'text-slate-500 hover:bg-white/10'}`}
              title="Toggle Sidebar"
            >
              <PanelLeft size={16} />
            </button>
            <div className="w-px h-5 mx-1" style={{ backgroundColor: 'var(--panel-border)' }} />
            <div className="flex items-center gap-3 px-3">
              <button onClick={() => setZoom(Math.max(0.4, zoom - 0.1))} className="text-slate-400 hover:text-primary-500 font-black transition-all hover:scale-125 px-1">−</button>
              <span className="text-[10px] font-black tabular-nums min-w-[36px] text-center tracking-tighter" style={{ color: 'var(--text-primary)' }}>{Math.round(zoom * 100)}%</span>
              <button onClick={() => setZoom(Math.min(1.5, zoom + 0.1))} className="text-slate-400 hover:text-primary-500 font-black transition-all hover:scale-125 px-1">+</button>
            </div>
            <div className="w-px h-5 mx-1" style={{ backgroundColor: 'var(--panel-border)' }} />
             <button 
              onClick={() => setPanelOpen(!panelOpen)}
              className={`p-2.5 rounded-xl transition-all ${panelOpen ? 'bg-primary-500/10 text-primary-500' : 'text-slate-500 hover:bg-white/10'}`}
              title="Toggle Properties"
            >
              <PanelRight size={16} />
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <aside 
          className="border-l flex flex-col z-20 no-print overflow-hidden relative shadow-2xl transition-all duration-300"
          style={{ 
            width: panelOpen ? `${panelWidth}px` : '0px', 
            transition: isResizingPanel ? 'none' : 'width 250ms cubic-bezier(0.4, 0, 0.2, 1)',
            backgroundColor: 'var(--panel-bg)',
            borderColor: 'var(--panel-border)'
           }}
        >
          {/* Resize Handle Panel */}
          {panelOpen && (
            <div 
              onMouseDown={startResizingPanel}
              className="absolute top-0 -left-2 w-4 h-full cursor-col-resize hover:bg-primary-500/10 transition-all z-50 group flex items-center justify-center"
            >
              <div className="w-[1.5px] h-12 bg-slate-400/30 group-hover:bg-primary-500 group-hover:h-24 rounded-full transition-all duration-300" />
            </div>
          )}
          {panelOpen && <PropertyPanel resume={resume} />}
        </aside>
      </div>
    </div>
  );
};

export default ResumeBuilder;
