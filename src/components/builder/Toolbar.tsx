import React, { useState, useEffect, useMemo } from 'react';
import { 
  Undo2, 
  Redo2, 
  FileJson,
  ChevronLeft,
  Plus,
  Eraser,
  FileText,
  Eye,
  EyeOff,
  BarChart3
} from 'lucide-react';
import { useResumeStore } from '../../hooks/useResumeStore';
import type { ResumeData } from '../../types/resume';

interface ToolbarProps {
  resume: ResumeData;
  zoom: number;
  setZoom: (z: number) => void;
  onNavigate: (s: any) => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ resume, onNavigate }) => {
  const { undo, redo, updateResume, setActiveResumeId } = useResumeStore();
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');
  const [isPreview, setIsPreview] = useState(false);

  // Toggle Preview Mode (hides UI elements globally)
  useEffect(() => {
    if (isPreview) {
      document.body.classList.add('preview-mode');
    } else {
      document.body.classList.remove('preview-mode');
    }
  }, [isPreview]);

  // Character Count logic
  const charCount = useMemo(() => {
    let text = resume.name;
    resume.sections.forEach(s => {
      text += s.title;
      // Crude way to get text from HTML/objects
      const contentStr = JSON.stringify(s.content);
      const cleanText = contentStr.replace(/<[^>]*>?/gm, '').replace(/[^\w\s]/gi, ' ');
      text += cleanText;
    });
    return text.length;
  }, [resume]);

  // Auto-save feedback
  useEffect(() => {
    setSaveStatus('saving');
    const timer = setTimeout(() => {
      setSaveStatus('saved');
    }, 800);
    return () => clearTimeout(timer);
  }, [resume]);

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(resume, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${resume.name.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (data && data.sections) {
          updateResume(data);
        } else {
          alert('Invalid resume data format');
        }
      } catch (err) {
        alert('Failed to parse JSON file');
      }
    };
    reader.readAsText(file);
  };

  const handlePrint = () => {
    const scaleWrapper = document.getElementById('resume-scale-wrapper') as HTMLElement | null;
    const originalTransform = scaleWrapper?.style.transform ?? '';
    if (scaleWrapper) scaleWrapper.style.transform = 'none';

    setTimeout(() => {
      window.print();
      setTimeout(() => {
        if (scaleWrapper) scaleWrapper.style.transform = originalTransform;
      }, 500);
    }, 150);
  };

  const handleClearCanvas = () => {
    if (confirm('Clear everything? This will remove all sections and content.')) {
      updateResume({ sections: [] });
    }
  };


  return (
    <div className="h-14 bg-[#0f172a] border-b border-slate-800 px-4 flex items-center justify-between z-30 no-print sticky top-0 shadow-lg shadow-black/20">
      {/* Left: Branding & Status */}
      <div className="flex items-center gap-3">
        <button 
          onClick={() => { setActiveResumeId(null); onNavigate('my-resumes'); }}
          className="p-2 hover:bg-[#1e293b] rounded-xl text-slate-400 transition-all hover:scale-110 active:scale-95"
          title="Back"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="w-px h-6 bg-slate-800" />
        <div className="flex flex-col">
          <input 
            type="text" value={resume.name}
            onChange={(e) => updateResume({ name: e.target.value })}
            className="text-sm font-bold text-slate-100 bg-transparent border-none focus:ring-0 focus:bg-[#1e293b] p-0 hover:bg-[#1e293b] rounded px-1 transition-all w-40 truncate"
          />
          <div className="flex items-center gap-1.5 px-1 mt-0.5">
            <div className={`w-1.5 h-1.5 rounded-full ${saveStatus === 'saving' ? 'bg-amber-400 animate-pulse' : 'bg-emerald-500'}`} />
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-none">
              {saveStatus === 'saving' ? 'Syncing...' : 'Saved to Local'}
            </span>
          </div>
        </div>
      </div>

      {/* Middle: Professional Stats & Tools */}
      <div className="hidden md:flex items-center gap-4 bg-[#1e293b]/50 border border-slate-800/50 p-1 rounded-2xl shadow-inner">
        <div className="flex items-center gap-4 px-3 py-1">
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase leading-none mb-1">Length</span>
            <div className="flex items-center gap-1 text-slate-300">
              <BarChart3 size={12} className="text-primary-400" />
              <span className="text-xs font-bold">{charCount} <span className="text-[9px] font-medium text-slate-500">chars</span></span>
            </div>
          </div>
          <div className="w-px h-6 bg-slate-800" />
          <div className="flex gap-0.5">
            <ToolButtonSmall icon={<Eraser size={16} />} onClick={handleClearCanvas} title="Clear Page" />
            <ToolButtonSmall 
              icon={isPreview ? <EyeOff size={16} /> : <Eye size={16} />} 
              onClick={() => setIsPreview(!isPreview)} 
              title={isPreview ? "Exit Preview" : "Live Preview"} 
              active={isPreview}
            />
          </div>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1">
        <div className="hidden sm:flex items-center gap-0.5 mr-2">
          <ActionButton icon={<Undo2 size={18} />} onClick={undo} title="Undo (Ctrl+Z)" />
          <ActionButton icon={<Redo2 size={18} />} onClick={redo} title="Redo (Ctrl+Y)" />
        </div>
        
        <div className="w-px h-6 bg-slate-800 mx-1 hidden sm:block" />
        
        <div className="flex items-center gap-1">
          <label className="cursor-pointer p-2 hover:bg-[#1e293b] rounded-xl text-slate-400 transition-all hover:scale-105 active:scale-95" title="Import JSON">
            <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
            <Plus size={20} />
          </label>
          <button onClick={handleExportJSON} className="p-2 hover:bg-[#1e293b] rounded-xl text-slate-400 transition-all hover:scale-105 active:scale-95" title="Export Backup">
            <FileJson size={20} />
          </button>
        </div>

        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-xl text-xs font-bold transition-all hover:bg-primary-500 active:scale-95 shadow-lg shadow-primary-900/40 ml-2 group"
        >
          <FileText size={16} className="group-hover:rotate-12 transition-transform" />
          <span>Save PDF</span>
        </button>
      </div>
    </div>
  );
};

const ToolButtonSmall = ({ icon, onClick, title, active }: any) => (
  <button 
    onClick={onClick}
    className={`p-1.5 rounded-lg transition-all active:scale-90 ${active ? 'bg-primary-500/20 text-primary-400' : 'hover:bg-[#1e293b] hover:text-primary-400 text-slate-500 shadow-sm'}`}
    title={title}
  >
    {icon}
  </button>
);

const ActionButton = ({ icon, onClick, title }: any) => (
  <button 
    onClick={onClick}
    className="p-2 hover:bg-[#1e293b] text-slate-400 rounded-xl transition-all hover:scale-110 active:scale-90"
    title={title}
  >
    {icon}
  </button>
);

export default Toolbar;
