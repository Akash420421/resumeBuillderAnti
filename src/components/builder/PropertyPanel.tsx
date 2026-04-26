import React, { useState } from 'react';
import {
  Type, Palette, Maximize, Minus, Plus,
  Square, Circle, Minus as LineIcon, Triangle,
  PaintBucket, AlignLeft, Layout, ChevronRight, X
} from 'lucide-react';
import { useResumeStore } from '../../hooks/useResumeStore';
import type { ResumeData } from '../../types/resume';

interface PropertyPanelProps {
  resume: ResumeData;
}

// ── Font catalog ──────────────────────────────────────────────────────────────
const FONTS = [
  { label: 'Inter', value: 'Inter', category: 'Sans-serif' },
  { label: 'Outfit', value: 'Outfit', category: 'Sans-serif' },
  { label: 'Poppins', value: 'Poppins', category: 'Sans-serif' },
  { label: 'Plus Jakarta Sans', value: 'Plus Jakarta Sans', category: 'Sans-serif' },
  { label: 'DM Sans', value: 'DM Sans', category: 'Sans-serif' },
  { label: 'Work Sans', value: 'Work Sans', category: 'Sans-serif' },
  { label: 'Syne', value: 'Syne', category: 'Sans-serif' },
  { label: 'Roboto', value: 'Roboto', category: 'Classic' },
  { label: 'Open Sans', value: 'Open Sans', category: 'Classic' },
  { label: 'Playfair Display', value: 'Playfair Display', category: 'Serif' },
  { label: 'Lora', value: 'Lora', category: 'Serif' },
];

const COLOR_PRESETS = [
  '#0f172a', '#1e293b', '#0284c7', '#4f46e5',
  '#7c3aed', '#db2777', '#dc2626', '#16a34a',
  '#475569', '#1d4ed8',
];

type Tab = 'style' | 'page' | 'sections';

const CollapsibleSection = ({ 
  title, 
  icon, 
  children, 
  defaultOpen = false 
}: { 
  title: string; 
  icon: React.ReactNode; 
  children: React.ReactNode; 
  defaultOpen?: boolean 
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border-b" style={{ borderBottomColor: 'var(--panel-border)' }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 hover:bg-black/5 transition-colors group"
      >
        <div className="flex items-center gap-3">
          <span className={`${isOpen ? 'text-primary-500' : 'text-slate-500'} group-hover:text-primary-500 transition-colors`}>{icon}</span>
          <span className={`text-[11px] font-black uppercase tracking-widest group-hover:opacity-80 transition-colors ${isOpen ? '' : 'opacity-60'}`} style={{ color: 'var(--text-primary)' }}>{title}</span>
        </div>
        <ChevronRight size={14} className={`text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-90 text-primary-500' : ''}`} />
      </button>
      {isOpen && (
        <div className="px-4 pb-6 space-y-5 animate-in fade-in slide-in-from-top-1 duration-200">
          {children}
        </div>
      )}
    </div>
  );
};

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[10px] font-black uppercase tracking-widest mb-2 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
    {children}
  </p>
);

const PropertyPanel: React.FC<PropertyPanelProps> = ({ resume }) => {
  const { updateResume } = useResumeStore();
  const { style, sections } = resume;
  const [activeTab, setActiveTab] = useState<Tab>('style');
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);

  const updateStyle = (patch: Record<string, any>) => {
    updateResume({ style: { ...style, ...patch } });
  };

  const selectedSection = sections.find(s => s.id === selectedSectionId);
  const updateSectionStyle = (patch: Record<string, any>) => {
    if (!selectedSection) return;
    const updatedSections = sections.map(s =>
      s.id === selectedSectionId
        ? { ...s, sectionStyle: { ...s.sectionStyle, ...patch } }
        : s
    );
    updateResume({ sections: updatedSections });
  };

  const addShape = (shapeType: 'rectangle' | 'circle' | 'line' | 'triangle') => {
    const newSection = {
      id: Math.random().toString(36).slice(2),
      type: 'shape' as const,
      title: shapeType.charAt(0).toUpperCase() + shapeType.slice(1),
      isVisible: true,
      content: {
        shapeType,
        color: '#0284c7',
        width: 200, height: shapeType === 'line' ? 2 : 40,
        borderRadius: shapeType === 'circle' ? 50 : 0,
        opacity: 100,
      },
    };
    updateResume({ sections: [...sections, newSection] });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden transition-colors" style={{ backgroundColor: 'var(--panel-bg)', color: 'var(--text-primary)' }}>
      {/* Tab Navigation */}
      <div className="flex border-b p-1.5 gap-1 transition-colors" style={{ borderBottomColor: 'var(--panel-border)', backgroundColor: 'var(--panel-bg)' }}>
        {(['style', 'page', 'sections'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${
              activeTab === tab
                ? 'bg-primary-500/10 text-primary-500 shadow-sm'
                : 'text-slate-500 hover:text-primary-500 hover:bg-black/5'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {activeTab === 'style' && (
          <div className="pb-8">
            <CollapsibleSection title="Typography" icon={<Type size={16} />} defaultOpen>
              <div>
                <Label>Font Family</Label>
                <div className="grid grid-cols-1 gap-1 max-h-48 overflow-y-auto p-1 rounded-xl border transition-colors" style={{ backgroundColor: 'var(--accent-surface)', borderColor: 'var(--panel-border)' }}>
                  {FONTS.map(font => (
                    <button
                      key={font.value}
                      onClick={() => updateStyle({ fontFamily: font.value })}
                      className={`px-3 py-2 rounded-lg text-left text-xs transition-all ${
                        style.fontFamily === font.value
                          ? 'bg-primary-500/20 text-primary-500 border border-primary-500/30'
                          : 'hover:bg-black/5 text-slate-500 hover:text-primary-500'
                      }`}
                      style={{ fontFamily: font.value }}
                    >
                      {font.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Size <span className="ml-auto text-primary-500">{style.fontSize}pt</span></Label>
                  <input 
                    type="range" min={8} max={16} step={0.5} 
                    value={style.fontSize} 
                    onChange={e => updateStyle({ fontSize: parseFloat(e.target.value) })}
                    className="w-full accent-primary-500 h-1"
                  />
                </div>
                <div>
                  <Label>Height <span className="ml-auto text-primary-500">{style.lineHeight}</span></Label>
                  <input 
                    type="range" min={1} max={2} step={0.1} 
                    value={style.lineHeight} 
                    onChange={e => updateStyle({ lineHeight: parseFloat(e.target.value) })}
                    className="w-full accent-primary-500 h-1"
                  />
                </div>
              </div>
            </CollapsibleSection>

            <CollapsibleSection title="Colors" icon={<Palette size={16} />}>
              <div>
                <Label>Accent Color</Label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {COLOR_PRESETS.map(c => (
                    <button
                      key={c}
                      onClick={() => updateStyle({ primaryColor: c })}
                      className={`w-6 h-6 rounded-full border-2 transition-all hover:scale-110 ${style.primaryColor === c ? 'border-white scale-110 shadow-lg' : 'border-transparent'}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <div className="relative w-6 h-6 rounded-full border border-slate-700/30 overflow-hidden">
                    <input type="color" value={style.primaryColor} onChange={e => updateStyle({ primaryColor: e.target.value })} className="absolute inset-0 w-full h-full scale-150 cursor-pointer" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Text Color</Label>
                  <input type="color" value={style.textColor} onChange={e => updateStyle({ textColor: e.target.value })} className="w-8 h-4 rounded-sm bg-transparent cursor-pointer" />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Page Background</Label>
                  <input type="color" value={style.backgroundColor} onChange={e => updateStyle({ backgroundColor: e.target.value })} className="w-8 h-4 rounded-sm bg-transparent cursor-pointer" />
                </div>
              </div>
            </CollapsibleSection>

            <CollapsibleSection title="Spacing" icon={<Maximize size={16} />}>
              <div className="space-y-5">
                <div>
                  <Label>Section Gap <span className="ml-auto text-primary-500">{style.sectionSpacing}px</span></Label>
                  <input type="range" min={0} max={60} step={2} value={style.sectionSpacing} onChange={e => updateStyle({ sectionSpacing: parseInt(e.target.value) })} className="w-full accent-primary-500 h-1" />
                </div>
                <div>
                  <Label>Item Gap <span className="ml-auto text-primary-500">{style.itemSpacing}px</span></Label>
                  <input type="range" min={0} max={40} step={2} value={style.itemSpacing} onChange={e => updateStyle({ itemSpacing: parseInt(e.target.value) })} className="w-full accent-primary-500 h-1" />
                </div>
                
                <div>
                  <Label>Margins (All)</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {['top', 'bottom', 'left', 'right'].map(side => (
                      <div key={side} className="flex flex-col p-2 rounded-lg border transition-colors" style={{ backgroundColor: 'var(--accent-surface)', borderColor: 'var(--panel-border)' }}>
                        <span className="text-[8px] uppercase font-black mb-1" style={{ color: 'var(--text-secondary)' }}>{side}</span>
                        <div className="flex items-center justify-between">
                          <button onClick={() => updateStyle({ margins: { ...style.margins, [side]: Math.max(0, (style.margins as any)[side] - 5) } })} className="text-slate-500 hover:text-primary-500"><Minus size={10} /></button>
                          <span className="text-[10px] font-bold" style={{ color: 'var(--text-primary)' }}>{(style.margins as any)[side]}</span>
                          <button onClick={() => updateStyle({ margins: { ...style.margins, [side]: Math.min(100, (style.margins as any)[side] + 5) } })} className="text-slate-500 hover:text-primary-500"><Plus size={10} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CollapsibleSection>
          </div>
        )}

        {activeTab === 'page' && (
          <div className="p-4 space-y-6">
            <div>
              <Label>Paper Size</Label>
              <div className="grid grid-cols-2 gap-2">
                {['A4', 'Letter', 'A3'].map(size => (
                  <button
                    key={size}
                    onClick={() => updateResume({ settings: { ...resume.settings, pageSize: size as any } })}
                    className={`py-2.5 text-[10px] font-black uppercase rounded-lg border transition-all ${resume.settings.pageSize === size ? 'bg-primary-500/10 border-primary-500 text-primary-500 shadow-lg' : 'hover:border-primary-500/30'}`}
                    style={{ backgroundColor: 'var(--accent-surface)', borderColor: 'var(--panel-border)', color: resume.settings.pageSize === size ? '' : 'var(--text-secondary)' }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label>Orientation</Label>
              <div className="flex gap-2">
                {['portrait', 'landscape'].map(o => (
                  <button
                    key={o}
                    onClick={() => updateResume({ settings: { ...resume.settings, orientation: o as any } })}
                    className={`flex-1 flex items-center justify-center py-2.5 text-[10px] font-black uppercase rounded-lg border transition-all ${resume.settings.orientation === o ? 'bg-primary-500/10 border-primary-500 text-primary-500 shadow-lg' : 'hover:border-primary-500/30'}`}
                    style={{ backgroundColor: 'var(--accent-surface)', borderColor: 'var(--panel-border)', color: resume.settings.orientation === o ? '' : 'var(--text-secondary)' }}
                  >
                    {o === 'portrait' ? <Layout size={12} className="mr-2" /> : <Layout size={12} className="mr-2 rotate-90" />}
                    {o}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sections' && (
          <div className="pb-8">
            <CollapsibleSection title="Insert Shape" icon={<Square size={16} />} defaultOpen>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { type: 'rectangle' as const, icon: <Square size={18} /> },
                  { type: 'line' as const, icon: <LineIcon size={18} /> },
                  { type: 'circle' as const, icon: <Circle size={18} /> },
                  { type: 'triangle' as const, icon: <Triangle size={18} /> },
                ].map(s => (
                  <button 
                    key={s.type} 
                    onClick={() => addShape(s.type)}
                    className="flex aspect-square items-center justify-center border rounded-xl text-slate-500 hover:text-primary-500 hover:border-primary-500/50 hover:bg-primary-500/5 transition-all shadow-sm"
                    style={{ backgroundColor: 'var(--accent-surface)', borderColor: 'var(--panel-border)' }}
                  >
                    {s.icon}
                  </button>
                ))}
              </div>
            </CollapsibleSection>

            <CollapsibleSection title="Active Section Tuning" icon={<PaintBucket size={16} />}>
               <div className="space-y-4">
                  <div>
                    <Label>Select Section</Label>
                    <select 
                      value={selectedSectionId || ''} 
                      onChange={e => setSelectedSectionId(e.target.value || null)}
                      className="w-full border rounded-lg px-3 py-2 text-xs font-bold transition-colors focus:outline-none focus:ring-1 focus:ring-primary-500"
                      style={{ backgroundColor: 'var(--accent-surface)', borderColor: 'var(--panel-border)', color: 'var(--text-primary)' }}
                    >
                      <option value="">-- Click to select --</option>
                      {sections.filter(s => s.type !== 'shape').map(s => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                      ))}
                    </select>
                  </div>

                  {selectedSection ? (
                    <div className="animate-in fade-in slide-in-from-right-2 duration-300">
                      <div className="flex items-center justify-between p-2 bg-primary-500/5 rounded-lg border border-primary-500/10 mb-5">
                         <span className="text-[10px] font-black text-primary-500 uppercase tracking-tighter">Editing: {selectedSection.title}</span>
                         <button onClick={() => setSelectedSectionId(null)} className="text-slate-500 hover:text-red-500 transition-colors"><X size={14} /></button>
                      </div>

                      <div className="space-y-5">
                         <div>
                            <Label>Section BG</Label>
                            <div className="flex items-center gap-3">
                               <input type="color" value={selectedSection.sectionStyle?.backgroundColor || '#ffffff'} onChange={e => updateSectionStyle({ backgroundColor: e.target.value })} className="w-8 h-8 rounded-lg bg-transparent border cursor-pointer transition-colors" style={{ borderColor: 'var(--panel-border)' }} />
                               <button onClick={() => updateSectionStyle({ backgroundColor: 'transparent' })} className="text-[9px] font-black uppercase text-slate-500 hover:text-red-500 transition-colors">Clear BG</button>
                            </div>
                         </div>

                         <div>
                            <div className="flex justify-between mb-2">
                               <Label>Padding</Label>
                               <span className="text-[10px] font-bold text-primary-500">{selectedSection.sectionStyle?.padding || 0}px</span>
                            </div>
                            <input type="range" min={0} max={40} value={selectedSection.sectionStyle?.padding || 0} onChange={e => updateSectionStyle({ padding: parseInt(e.target.value) })} className="w-full accent-primary-500 h-1" />
                         </div>

                         <div>
                            <div className="flex justify-between mb-2">
                               <Label>Border</Label>
                               <span className="text-[10px] font-bold text-primary-500">{selectedSection.sectionStyle?.borderWidth || 0}px</span>
                            </div>
                            <input type="range" min={0} max={5} value={selectedSection.sectionStyle?.borderWidth || 0} onChange={e => updateSectionStyle({ borderWidth: parseInt(e.target.value) })} className="w-full accent-primary-500 h-1" />
                         </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-8 rounded-2xl border border-dashed text-center" style={{ backgroundColor: 'var(--accent-surface)', borderColor: 'var(--panel-border)' }}>
                       <AlignLeft size={20} className="text-slate-400 mx-auto mb-2 opacity-40" />
                       <p className="text-[10px] text-slate-500 font-bold px-4">Choose a section above to customize its background and spacing</p>
                    </div>
                  )}
               </div>
            </CollapsibleSection>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t flex items-center justify-between transition-colors" style={{ borderTopColor: 'var(--panel-border)', backgroundColor: 'var(--panel-bg)' }}>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Studio Active</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyPanel;
