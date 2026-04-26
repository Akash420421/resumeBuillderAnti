import React, { useRef, useState, useEffect } from 'react';
import type { ResumeSection, ResumeStyle } from '../../types/resume';
import { useResumeStore } from '../../hooks/useResumeStore';
import { Trash2, Plus, GripVertical } from 'lucide-react';
import ResumeHeader from './ResumeHeader';

interface ResumeSectionRendererProps {
  section: ResumeSection;
  style: ResumeStyle;
}

// ── Rich text div (contenteditable) ──────────────────────────────────────────
interface RichTextProps {
  html: string;
  onChange: (html: string) => void;
  placeholder?: string;
  className?: string;
  style?: any;
  rows?: number;
}

const RichText: React.FC<RichTextProps> = ({ html, onChange, placeholder, className = '', style: inlineStyle }) => {
  const ref = useRef<HTMLDivElement>(null);
  const lastHtml = useRef(html);

  // Only set innerHTML on mount or when html changes externally
  const handleInput = () => {
    if (ref.current) {
      const newHtml = ref.current.innerHTML;
      if (newHtml !== lastHtml.current) {
        lastHtml.current = newHtml;
        onChange(newHtml);
      }
    }
  };

  // Sync if content changed from outside (rare)
  React.useEffect(() => {
    if (ref.current && ref.current.innerHTML !== html && html !== lastHtml.current) {
      ref.current.innerHTML = html;
      lastHtml.current = html;
    }
  }, [html]);

  return (
    <div className="group/richtext relative">
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        className={`outline-none empty:before:content-[attr(data-placeholder)] empty:before:text-slate-300 ${className}`}
        style={inlineStyle}
        data-placeholder={placeholder}
        dangerouslySetInnerHTML={lastHtml.current === html ? undefined : { __html: html }}
      />
    </div>
  );
};

// ── Main Renderer ─────────────────────────────────────────────────────────────
const ResumeSectionRenderer: React.FC<ResumeSectionRendererProps> = ({ section, style }) => {
  const { removeSection, updateSection } = useResumeStore();
  const [isHovered, setIsHovered] = useState(false);

  const handleTitleChange = (newTitle: string) => {
    const store = useResumeStore.getState();
    const resume = store.resumes.find(r => r.id === store.activeResumeId);
    if (!resume) return;
    const updatedSections = resume.sections.map(s =>
      s.id === section.id ? { ...s, title: newTitle } : s
    );
    store.updateResume({ sections: updatedSections });
  };

  const renderContent = () => {
    switch (section.type) {
      case 'header':
        return <ResumeHeader section={section} style={style} />;

      case 'summary':
      case 'custom':
      case 'hobbies':
        return (
          <div className="space-y-2">
            <RichText
              html={section.content.html || section.content.text || ''}
              onChange={(html) => updateSection(section.id, { ...section.content, html, text: html })}
              placeholder="Click here and start typing..."
              className="min-h-[48px] text-[inherit] leading-[inherit] w-full"
            />
          </div>
        );

      case 'textbox':
        return (
          <RichText
            html={section.content.html || section.content.text || ''}
            onChange={(html) => updateSection(section.id, { ...section.content, html, text: html })}
            placeholder="Type freely here. Select text to format it with the toolbar above."
            className="min-h-[32px] w-full"
          />
        );

      case 'experience':
        return (
          <div className="space-y-5">
            {(section.content.items || []).map((item: any, idx: number) => (
              <div key={idx} className="relative">
                <div className="flex justify-between items-start gap-2 mb-0.5">
                  <input
                    className="font-bold text-[1.05em] text-slate-900 bg-transparent border-none focus:ring-0 p-0 flex-1 outline-none"
                    placeholder="Job Title"
                    value={item.title || ''}
                    onChange={(e) => {
                      const items = [...(section.content.items || [])];
                      items[idx] = { ...items[idx], title: e.target.value };
                      updateSection(section.id, { ...section.content, items });
                    }}
                  />
                  <input
                    className="text-right text-[0.85em] text-slate-600 font-bold bg-transparent border-none focus:ring-0 p-0 w-28 outline-none"
                    placeholder="Jan 2020 – Present"
                    value={item.date || ''}
                    onChange={(e) => {
                      const items = [...(section.content.items || [])];
                      items[idx] = { ...items[idx], date: e.target.value };
                      updateSection(section.id, { ...section.content, items });
                    }}
                  />
                </div>
                <input
                  className="block text-[0.95em] text-slate-800 font-bold bg-transparent border-none focus:ring-0 p-0 w-full mb-1.5 outline-none"
                  placeholder="Company Name, City"
                  value={item.subtitle || ''}
                  onChange={(e) => {
                    const items = [...(section.content.items || [])];
                    items[idx] = { ...items[idx], subtitle: e.target.value };
                    updateSection(section.id, { ...section.content, items });
                  }}
                />
                <RichText
                  html={item.descHtml || item.description || ''}
                  onChange={(html) => {
                    const items = [...(section.content.items || [])];
                    items[idx] = { ...items[idx], descHtml: html, description: html };
                    updateSection(section.id, { ...section.content, items });
                  }}
                  placeholder="Key responsibilities and achievements..."
                  className="text-[0.9em] text-slate-800 min-h-[32px] leading-relaxed"
                />
                {(section.content.items || []).length > 1 && (
                  <button className="no-print absolute top-0 right-0 text-[10px] text-red-400 hover:text-red-600 transition-colors" onClick={() => {
                    const items = section.content.items.filter((_: any, i: number) => i !== idx);
                    updateSection(section.id, { ...section.content, items });
                  }}>✕</button>
                )}
              </div>
            ))}
            <button className="no-print text-primary-600 text-[10px] font-bold uppercase tracking-widest hover:underline flex items-center gap-1 transition-colors"
              onClick={() => { const items = [...(section.content.items || []), { title: '', subtitle: '', date: '', description: '' }]; updateSection(section.id, { ...section.content, items }); }}>
              <Plus size={12} /> Add Entry
            </button>
          </div>
        );

      case 'education':
        return (
          <div className="space-y-4">
            {(section.content.items || []).map((item: any, idx: number) => (
              <div key={idx}>
                <div className="flex justify-between gap-2 mb-0.5">
                  <input className="font-bold text-[1.05em] text-slate-900 bg-transparent border-none focus:ring-0 p-0 flex-1 outline-none" placeholder="Degree / Certificate" value={item.title || ''} onChange={(e) => { const items = [...(section.content.items || [])]; items[idx] = { ...items[idx], title: e.target.value }; updateSection(section.id, { ...section.content, items }); }} />
                  <input className="text-right text-[0.85em] text-slate-600 font-bold bg-transparent border-none focus:ring-0 p-0 w-24 outline-none" placeholder="2022" value={item.date || ''} onChange={(e) => { const items = [...(section.content.items || [])]; items[idx] = { ...items[idx], date: e.target.value }; updateSection(section.id, { ...section.content, items }); }} />
                </div>
                <input className="block text-[0.95em] text-slate-800 font-bold bg-transparent border-none focus:ring-0 p-0 w-full outline-none" placeholder="University / Institution" value={item.subtitle || ''} onChange={(e) => { const items = [...(section.content.items || [])]; items[idx] = { ...items[idx], subtitle: e.target.value }; updateSection(section.id, { ...section.content, items }); }} />
              </div>
            ))}
            <button className="no-print text-primary-600 text-[10px] font-bold uppercase tracking-widest hover:underline flex items-center gap-1"
              onClick={() => { const items = [...(section.content.items || []), { title: '', subtitle: '', date: '' }]; updateSection(section.id, { ...section.content, items }); }}>
              <Plus size={12} /> Add Entry
            </button>
          </div>
        );

      case 'skills':
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {(section.content.items || []).map((skill: string, idx: number) => (
                <div key={idx} className="group/skill relative">
                  <span className="px-3 py-1 bg-slate-100 text-slate-900 rounded-md text-[0.9em] font-bold border border-slate-200 inline-block shadow-sm">{skill}</span>
                  <button className="no-print absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-[8px] font-bold hidden group-hover/skill:flex items-center justify-center shadow-lg" onClick={() => { const items = section.content.items.filter((_: string, i: number) => i !== idx); updateSection(section.id, { ...section.content, items }); }}>✕</button>
                </div>
              ))}
              <input className="no-print text-[0.9em] bg-slate-50 border border-dashed border-slate-300 focus:border-primary-500 focus:bg-white focus:ring-0 px-2.5 py-1 rounded-md w-32 outline-none transition-all placeholder:text-slate-400 font-bold" placeholder="+ Add skill"
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); const val = (e.target as HTMLInputElement).value.trim(); if (val) { updateSection(section.id, { ...section.content, items: [...(section.content.items || []), val] }); (e.target as HTMLInputElement).value = ''; } } }} />
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="space-y-4">
            {(section.content.items || []).map((item: any, idx: number) => (
              <div key={idx}>
                <div className="flex justify-between gap-2 mb-0.5">
                  <input className="font-bold text-[1.05em] text-slate-900 bg-transparent border-none focus:ring-0 p-0 flex-1 outline-none" placeholder="Project Name" value={item.title || ''} onChange={(e) => { const items = [...(section.content.items || [])]; items[idx] = { ...items[idx], title: e.target.value }; updateSection(section.id, { ...section.content, items }); }} />
                  <input className="text-right text-[0.85em] text-slate-600 font-bold bg-transparent border-none focus:ring-0 p-0 w-20 outline-none" placeholder="2024" value={item.date || ''} onChange={(e) => { const items = [...(section.content.items || [])]; items[idx] = { ...items[idx], date: e.target.value }; updateSection(section.id, { ...section.content, items }); }} />
                </div>
                <RichText html={item.descHtml || item.description || ''} onChange={(html) => { const items = [...(section.content.items || [])]; items[idx] = { ...items[idx], descHtml: html, description: html }; updateSection(section.id, { ...section.content, items }); }} placeholder="Brief description..." className="text-[0.95em] text-slate-800 min-h-[24px]" />
              </div>
            ))}
            <button className="no-print text-primary-600 text-[10px] font-bold uppercase tracking-widest hover:underline flex items-center gap-1"
              onClick={() => { const items = [...(section.content.items || []), { title: '', description: '', date: '' }]; updateSection(section.id, { ...section.content, items }); }}>
              <Plus size={12} /> Add Project
            </button>
          </div>
        );

      case 'certifications':
        return (
          <div className="space-y-2">
            {(section.content.items || []).map((item: any, idx: number) => (
              <div key={idx} className="flex justify-between items-center gap-2">
                <input className="font-bold text-[0.95em] text-slate-900 bg-transparent border-none focus:ring-0 p-0 flex-1 outline-none" placeholder="Certification Name" value={item.title || ''} onChange={(e) => { const items = [...(section.content.items || [])]; items[idx] = { ...items[idx], title: e.target.value }; updateSection(section.id, { ...section.content, items }); }} />
                <input className="text-right text-[0.85em] text-slate-600 font-bold bg-transparent border-none focus:ring-0 p-0 w-24 outline-none" placeholder="2023" value={item.date || ''} onChange={(e) => { const items = [...(section.content.items || [])]; items[idx] = { ...items[idx], date: e.target.value }; updateSection(section.id, { ...section.content, items }); }} />
              </div>
            ))}
            <button className="no-print text-primary-600 text-[10px] font-bold uppercase tracking-widest hover:underline flex items-center gap-1"
              onClick={() => { const items = [...(section.content.items || []), { title: '', date: '' }]; updateSection(section.id, { ...section.content, items }); }}>
              <Plus size={12} /> Add
            </button>
          </div>
        );

      case 'languages':
        return (
          <div className="flex flex-wrap gap-4">
            {(section.content.items || []).map((item: any, idx: number) => (
              <input key={idx} className="font-bold text-[0.95em] text-slate-900 bg-transparent border-none focus:ring-0 p-0 w-28 outline-none border-b border-slate-100 focus:border-primary-300 transition-all" placeholder="Language" value={typeof item === 'string' ? item : item.language || ''} onChange={(e) => { const items = [...(section.content.items || [])]; items[idx] = e.target.value; updateSection(section.id, { ...section.content, items }); }} />
            ))}
            <button className="no-print text-primary-600 text-[10px] font-bold hover:underline flex items-center gap-1"
              onClick={() => { const items = [...(section.content.items || []), '']; updateSection(section.id, { ...section.content, items }); }}>
              <Plus size={12} /> Add
            </button>
          </div>
        );

      case 'shape':
        return null; // handled below

      default:
        return (
          <RichText
            html={section.content.html || section.content.text || ''}
            onChange={(html) => updateSection(section.id, { ...section.content, html, text: html })}
            placeholder="Write your content here..."
            className="min-h-[32px] w-full text-slate-800 leading-relaxed font-medium"
          />
        );
    }
  };

  // ── Section-level style ────────────────────────────────────────────────────
  const ss = section.sectionStyle || {};
  const wrapperStyle: React.CSSProperties = {
    backgroundColor: ss.backgroundColor || undefined,
    color: ss.textColor || undefined,
    padding: ss.padding ? `${ss.padding}px` : undefined,
    borderRadius: ss.borderRadius ? `${ss.borderRadius}px` : undefined,
    border: ss.borderWidth ? `${ss.borderWidth}px solid ${ss.borderColor || '#e2e8f0'}` : undefined,
  };

  // ── Shape block ────────────────────────────────────────────────────────────
  if (section.type === 'shape') {
    const { shapeType = 'rectangle', color = '#0284c7', width = 200, height = 8, borderRadius = 0, opacity = 100 } = section.content || {};
    return (
      <ShapeBlock
        color={color} shapeType={shapeType} width={width} height={height}
        borderRadius={borderRadius} opacity={opacity}
        onUpdate={(patch) => updateSection(section.id, { ...section.content, ...patch })}
        onRemove={() => removeSection(section.id)}
      />
    );
  }

  return (
    <div className="relative section-block" style={wrapperStyle} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      {/* Controls */}
      {isHovered && (
        <div className="no-print absolute top-0 right-0 flex items-center gap-1 z-10">
          <button
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); removeSection(section.id); }}
            className="flex items-center gap-1 px-2 py-1 bg-red-50 border border-red-200 text-red-500 hover:bg-red-100 rounded-lg text-[10px] font-bold transition-all shadow-sm"
          >
            <Trash2 size={11} /> Remove
          </button>
          <div className="p-1.5 bg-white border border-slate-200 text-slate-300 cursor-grab rounded-lg shadow-sm">
            <GripVertical size={12} />
          </div>
        </div>
      )}

      {/* Section title — hidden for header and textbox */}
      {section.type !== 'header' && section.type !== 'textbox' && (
        <div className="mb-3">
          <input
            className="text-[1.1em] font-display font-bold bg-transparent border-none focus:ring-0 p-0 w-full outline-none pb-1"
            style={{ color: ss.textColor || style.primaryColor, borderBottom: `2px solid ${ss.textColor || style.primaryColor}` }}
            value={section.title}
            onChange={(e) => handleTitleChange(e.target.value)}
          />
        </div>
      )}

      <div className="section-content">{renderContent()}</div>
    </div>
  );
};

// ── Professional Shape Block ──────────────────────────────────────────────────
interface ShapeBlockProps {
  color: string; shapeType: string; width: number; height: number;
  borderRadius: number; opacity: number;
  onUpdate: (patch: any) => void;
  onRemove: () => void;
}

const HANDLE_SIZE = 8;

const ShapeBlock: React.FC<ShapeBlockProps> = ({ color, shapeType, width, height, borderRadius, opacity, onUpdate, onRemove }) => {
  const [selected, setSelected] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Click outside to deselect
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setSelected(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const startResize = (handle: 'right' | 'bottom' | 'corner' | 'left' | 'top' | 'tl' | 'tr' | 'bl') =>
    (e: React.MouseEvent) => {
      e.preventDefault(); e.stopPropagation();
      const startX = e.clientX; const startY = e.clientY;
      const startW = width; const startH = height;

      const onMove = (mv: MouseEvent) => {
        const dx = mv.clientX - startX;
        const dy = mv.clientY - startY;
        const patch: any = {};
        if (handle === 'right') patch.width = Math.max(10, startW + dx);
        if (handle === 'left') patch.width = Math.max(10, startW - dx);
        if (handle === 'bottom') patch.height = Math.max(2, startH + dy);
        if (handle === 'top') patch.height = Math.max(2, startH - dy);
        if (handle === 'corner') { patch.width = Math.max(10, startW + dx); patch.height = Math.max(2, startH + dy); }
        if (handle === 'tr') { patch.width = Math.max(10, startW + dx); patch.height = Math.max(2, startH - dy); }
        if (handle === 'bl') { patch.width = Math.max(10, startW - dx); patch.height = Math.max(2, startH + dy); }
        if (handle === 'tl') { patch.width = Math.max(10, startW - dx); patch.height = Math.max(2, startH - dy); }
        onUpdate(patch);
      };
      const onUp = () => { document.removeEventListener('mousemove', onMove); document.removeEventListener('mouseup', onUp); };
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    };

  const getShapeStyle = (): React.CSSProperties => {
    const base = { width: `${width}px`, height: `${height}px`, opacity: (opacity ?? 100) / 100, display: 'block' };
    if (shapeType === 'line') return { ...base, height: 0, borderBottom: `${height}px solid ${color}`, backgroundColor: 'transparent' };
    if (shapeType === 'circle') return { ...base, backgroundColor: color, borderRadius: '50%' };
    if (shapeType === 'triangle') return { width: 0, height: 0, borderLeft: `${width / 2}px solid transparent`, borderRight: `${width / 2}px solid transparent`, borderBottom: `${height}px solid ${color}`, opacity: (opacity ?? 100) / 100, display: 'block' };
    return { ...base, backgroundColor: color, borderRadius: `${borderRadius}px` };
  };

  const H = HANDLE_SIZE;
  const handles: { id: string; style: React.CSSProperties; cursor: string }[] = selected ? [
    { id: 'tl',     cursor: 'nwse-resize', style: { top: -H/2, left: -H/2 } },
    { id: 'top',    cursor: 'ns-resize',   style: { top: -H/2, left: '50%', transform: 'translateX(-50%)' } },
    { id: 'tr',     cursor: 'nesw-resize', style: { top: -H/2, right: -H/2 } },
    { id: 'left',   cursor: 'ew-resize',   style: { top: '50%', left: -H/2, transform: 'translateY(-50%)' } },
    { id: 'right',  cursor: 'ew-resize',   style: { top: '50%', right: -H/2, transform: 'translateY(-50%)' } },
    { id: 'bl',     cursor: 'nesw-resize', style: { bottom: -H/2, left: -H/2 } },
    { id: 'bottom', cursor: 'ns-resize',   style: { bottom: -H/2, left: '50%', transform: 'translateX(-50%)' } },
    { id: 'corner', cursor: 'nwse-resize', style: { bottom: -H/2, right: -H/2 } },
  ] : [];

  return (
    <div ref={containerRef} className="relative inline-block" style={{ padding: selected ? `${H}px` : '0', margin: selected ? `-${H}px` : '0' }}>
      {/* Selection border */}
      {selected && (
        <div className="no-print absolute inset-0 border-2 border-dashed border-primary-500 rounded pointer-events-none" style={{ zIndex: 5 }} />
      )}

      {/* Shape */}
      <div 
        style={getShapeStyle()} 
        onClick={() => setSelected(true)} 
        className={`cursor-default transition-shadow ${selected ? 'ring-2 ring-primary-500 ring-offset-2 ring-offset-white shadow-xl' : 'hover:ring-1 hover:ring-slate-300'}`} 
      />

      {/* Resize handles - only show when selected */}
      {selected && handles.map(h => (
        <div
          key={h.id}
          className="no-print absolute bg-white border-2 border-primary-500 rounded-[1px] hover:bg-primary-500 z-10 shadow-lg transition-transform hover:scale-125"
          style={{ width: H, height: H, cursor: h.cursor, ...h.style, position: 'absolute' }}
          onMouseDown={startResize(h.id as any)}
        >
          {/* Subtle inner detail to look like pro handles */}
          <div className="absolute inset-[1px] bg-white rounded-[0.5px]" />
        </div>
      ))}

      {/* Floating control bar when selected */}
      {selected && (
        <div className="no-print absolute -top-12 left-0 flex items-center gap-2.5 bg-[#1e293b] border border-slate-700/50 rounded-2xl px-3 py-2 shadow-2xl z-20 backdrop-blur-xl whitespace-nowrap animate-in fade-in slide-in-from-top-2 duration-300">
          {/* Color */}
          <label className="flex items-center gap-2 cursor-pointer group" title="Shape color">
            <div className="w-5 h-5 rounded-lg border border-slate-700 shadow-inner overflow-hidden flex-shrink-0 relative">
               <div className="absolute inset-0" style={{ backgroundColor: color }} />
            </div>
            <input type="color" value={color} onChange={e => onUpdate({ color: e.target.value })} className="sr-only" />
            <span className="text-[10px] font-bold text-slate-400 group-hover:text-primary-400 transition-colors uppercase tracking-widest">{color}</span>
          </label>
          <div className="w-px h-5 bg-slate-700 mx-1" />
          
          {/* Opacity */}
          <div className="flex items-center gap-2">
            <input type="range" min={10} max={100} value={opacity ?? 100} onChange={e => onUpdate({ opacity: parseInt(e.target.value) })} className="w-16 accent-primary-500 h-1 cursor-pointer" title="Opacity" />
            <span className="text-[10px] font-bold text-slate-300 min-w-[28px] tabular-nums">{opacity ?? 100}%</span>
          </div>
          
          {/* Border radius (only for rectangle) */}
          {shapeType === 'rectangle' && (
            <>
              <div className="w-px h-5 bg-slate-700 mx-1" />
              <div className="flex items-center gap-2">
                <input type="range" min={0} max={Math.min(width, height) / 2} value={borderRadius} onChange={e => onUpdate({ borderRadius: parseInt(e.target.value) })} className="w-16 accent-primary-500 h-1 cursor-pointer" title="Corner radius" />
                <span className="text-[10px] font-bold text-slate-300 min-w-[24px] tabular-nums">{borderRadius}px</span>
              </div>
            </>
          )}
          
          <div className="w-px h-5 bg-slate-700 mx-1" />
          
          {/* Size display */}
          <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-800/80 rounded-lg border border-slate-700/50">
            <span className="text-[10px] text-slate-500 font-mono font-bold leading-none">{Math.round(width)}</span>
            <span className="text-[8px] text-slate-600 font-bold leading-none">×</span>
            <span className="text-[10px] text-slate-500 font-mono font-bold leading-none">{Math.round(height)}</span>
          </div>
          
          <div className="w-px h-5 bg-slate-700 mx-1" />
          
          <button 
            onMouseDown={() => onRemove()} 
            className="w-7 h-7 flex items-center justify-center rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 text-xs font-bold transition-colors active:scale-90"
            title="Delete shape"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};

export default ResumeSectionRenderer;
