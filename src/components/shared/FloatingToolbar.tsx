import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Bold, Italic, Underline, Strikethrough, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

const FONTS = [
  'Inter', 'Outfit', 'Poppins', 'Plus Jakarta Sans', 'DM Sans', 'Work Sans',
  'Space Grotesk', 'Urbanist', 'Nunito', 'Rubik', 'Karla', 'Josefin Sans',
  'Raleway', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Source Sans 3',
  'IBM Plex Sans', 'Quicksand', 'Playfair Display', 'Lora', 'Merriweather',
  'EB Garamond', 'Cormorant Garamond', 'Crimson Text', 'PT Serif',
];

const FONT_SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 28, 32, 36, 48, 64, 72];

const TEXT_COLORS = [
  '#0f172a', '#374151', '#64748b', '#94a3b8', '#ffffff',
  '#0284c7', '#0369a1', '#4f46e5', '#7c3aed', '#db2777',
  '#dc2626', '#d97706', '#16a34a', '#059669', '#f59e0b',
];

const HIGHLIGHT_COLORS = [
  'transparent', '#fef08a', '#bfdbfe', '#bbf7d0', '#fecaca',
  '#e9d5ff', '#fed7aa', '#cffafe', '#fce7f3',
];

interface FloatingToolbarProps {
  canvasRef: React.RefObject<HTMLElement | null>;
}

let savedRange: Range | null = null;

// Expose a way for external code to apply formatting (for panel buttons)
export function applyFormatToSavedSelection(command: string, value?: string) {
  if (!savedRange) return;
  const sel = window.getSelection();
  if (sel) {
    sel.removeAllRanges();
    sel.addRange(savedRange);
    document.execCommand(command, false, value);
  }
}

export function getSavedRange(): Range | null {
  return savedRange;
}

const FloatingToolbar: React.FC<FloatingToolbarProps> = ({ canvasRef }) => {
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [showFontDrop, setShowFontDrop] = useState(false);
  const [showSizeDrop, setShowSizeDrop] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showHighlight, setShowHighlight] = useState(false);
  const [currentFont, setCurrentFont] = useState('');
  const [currentSize, setCurrentSize] = useState('');
  const toolbarRef = useRef<HTMLDivElement>(null);

  const saveAndShowToolbar = useCallback(() => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.toString().trim().length === 0) {
      setVisible(false);
      return;
    }
    // Check if selection is inside the canvas
    const anchorNode = sel.anchorNode;
    if (!anchorNode || !canvasRef.current?.contains(anchorNode)) {
      setVisible(false);
      return;
    }

    savedRange = sel.getRangeAt(0).cloneRange();

    const rect = savedRange.getBoundingClientRect();
    setPos({
      x: rect.left + rect.width / 2,
      y: rect.top + window.scrollY - 54,
    });

    // Try to detect current font/size
    const parentEl = anchorNode.parentElement as HTMLElement | null;
    if (parentEl) {
      const computed = window.getComputedStyle(parentEl);
      setCurrentFont(computed.fontFamily?.split(',')[0]?.replace(/"/g, '').trim() || '');
      setCurrentSize(computed.fontSize?.replace('px', '') || '');
    }

    setVisible(true);
  }, [canvasRef]);

  useEffect(() => {
    const handleMouseUp = (e: MouseEvent) => {
      if (toolbarRef.current?.contains(e.target as Node)) return;
      setTimeout(saveAndShowToolbar, 10);
    };
    const handleKeyUp = () => setTimeout(saveAndShowToolbar, 10);
    const handleMouseDown = (e: MouseEvent) => {
      if (!toolbarRef.current?.contains(e.target as Node)) {
        // Don't hide immediately so panel buttons can still use savedRange
        setTimeout(() => {
          const sel = window.getSelection();
          if (!sel || sel.isCollapsed) setVisible(false);
        }, 200);
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('keyup', handleKeyUp);
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [saveAndShowToolbar]);

  const restoreAndExec = (command: string, value?: string) => {
    if (savedRange) {
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(savedRange);
        document.execCommand(command, false, value ?? undefined);
        // Update savedRange after command
        if (sel.rangeCount > 0) savedRange = sel.getRangeAt(0).cloneRange();
      }
    }
    setShowFontDrop(false);
    setShowSizeDrop(false);
    setShowColorPicker(false);
    setShowHighlight(false);
  };

  const btn = (title: string, onClick: () => void, children: React.ReactNode, active?: boolean) => (
    <button
      title={title}
      onMouseDown={(e) => { e.preventDefault(); onClick(); }}
      className={`px-1.5 py-1 rounded text-sm hover:bg-slate-700 transition-colors flex items-center justify-center ${active ? 'bg-primary-500/20 text-primary-400' : 'text-slate-300'}`}
    >
      {children}
    </button>
  );

  if (!visible) return null;

  return (
    <div
      ref={toolbarRef}
      className="no-print fixed z-[9999] bg-[#1e293b] rounded-xl shadow-2xl border border-slate-700/50 flex items-center gap-0.5 px-1.5 py-1.5 backdrop-blur-xl"
      style={{ left: pos.x, top: pos.y, transform: 'translateX(-50%)' }}
      onMouseDown={(e) => e.preventDefault()}
    >
      {/* Font Family Dropdown */}
      <div className="relative">
        <button
          onMouseDown={(e) => { e.preventDefault(); setShowFontDrop(!showFontDrop); setShowSizeDrop(false); setShowColorPicker(false); setShowHighlight(false); }}
          className="flex items-center gap-1 px-2 py-1 text-xs font-bold text-slate-300 hover:bg-slate-700 rounded-lg border border-slate-700/50 min-w-[100px] justify-between transition-all"
        >
          <span style={{ fontFamily: currentFont }} className="truncate max-w-[80px]">{currentFont || 'Font'}</span>
          <span className="text-slate-500 text-[10px]">▼</span>
        </button>
        {showFontDrop && (
          <div className="absolute top-full left-0 mt-1 bg-[#1e293b] border border-slate-700/50 rounded-xl shadow-2xl z-[10000] w-48 max-h-64 overflow-y-auto custom-scrollbar p-1">
            {FONTS.map(f => (
              <button
                key={f}
                onMouseDown={(e) => { e.preventDefault(); restoreAndExec('fontName', f); setCurrentFont(f); }}
                className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:bg-primary-500/20 hover:text-primary-300 transition-colors rounded-lg"
                style={{ fontFamily: f }}
              >
                {f}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="w-px h-5 bg-slate-700 mx-0.5" />

      {/* Font Size */}
      <div className="relative">
        <button
          onMouseDown={(e) => { e.preventDefault(); setShowSizeDrop(!showSizeDrop); setShowFontDrop(false); setShowColorPicker(false); setShowHighlight(false); }}
          className="flex items-center gap-1 px-2 py-1 text-xs font-bold text-slate-300 hover:bg-slate-700 rounded-lg border border-slate-700/50 w-16 justify-between transition-all"
        >
          <span>{currentSize ? Math.round(parseFloat(currentSize)) : '–'}</span>
          <span className="text-slate-500 text-[10px]">▼</span>
        </button>
        {showSizeDrop && (
          <div className="absolute top-full left-0 mt-1 bg-[#1e293b] border border-slate-700/50 rounded-xl shadow-2xl z-[10000] w-20 max-h-56 overflow-y-auto custom-scrollbar p-1">
            {FONT_SIZES.map(s => (
              <button
                key={s}
                onMouseDownCapture={(e) => {
                  e.preventDefault();
                  if (savedRange) {
                    const sel = window.getSelection();
                    if (sel) {
                      sel.removeAllRanges();
                      sel.addRange(savedRange);
                      const span = document.createElement('span');
                      span.style.fontSize = `${s}pt`;
                      try {
                        savedRange.surroundContents(span);
                      } catch {
                        document.execCommand('insertHTML', false, `<span style="font-size:${s}pt">${sel.toString()}</span>`);
                      }
                      setCurrentSize(String(s));
                      setShowSizeDrop(false);
                    }
                  }
                }}
                className="w-full text-center px-3 py-1.5 text-sm text-slate-300 hover:bg-primary-500/20 hover:text-primary-300 transition-colors rounded-lg font-bold"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="w-px h-5 bg-slate-700 mx-0.5" />

      {/* Formatting */}
      {btn('Bold (Ctrl+B)', () => restoreAndExec('bold'), <Bold size={14} />)}
      {btn('Italic (Ctrl+I)', () => restoreAndExec('italic'), <Italic size={14} />)}
      {btn('Underline (Ctrl+U)', () => restoreAndExec('underline'), <Underline size={14} />)}
      {btn('Strikethrough', () => restoreAndExec('strikeThrough'), <Strikethrough size={14} />)}

      <div className="w-px h-5 bg-slate-700 mx-0.5" />

      {/* Text Align */}
      {btn('Align Left', () => restoreAndExec('justifyLeft'), <AlignLeft size={14} />)}
      {btn('Align Center', () => restoreAndExec('justifyCenter'), <AlignCenter size={14} />)}
      {btn('Align Right', () => restoreAndExec('justifyRight'), <AlignRight size={14} />)}

      <div className="w-px h-5 bg-slate-700 mx-0.5" />

      {/* Text Color */}
      <div className="relative">
        <button
          onMouseDown={(e) => { e.preventDefault(); setShowColorPicker(!showColorPicker); setShowFontDrop(false); setShowSizeDrop(false); setShowHighlight(false); }}
          className="flex items-center gap-1 px-1.5 py-1 rounded-lg hover:bg-slate-700 transition-colors"
          title="Text Color"
        >
          <span className="text-sm font-bold text-white border-b-2 border-primary-500">A</span>
        </button>
        {showColorPicker && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-[#1e293b] border border-slate-700/50 rounded-xl shadow-2xl z-[10000] p-3 w-44">
            <p className="text-[10px] font-bold text-slate-500 uppercase mb-2 tracking-widest">Text Color</p>
            <div className="grid grid-cols-5 gap-1.5 mb-3">
              {TEXT_COLORS.map(c => (
                <button
                  key={c}
                  onMouseDown={(e) => { e.preventDefault(); restoreAndExec('foreColor', c); }}
                  className="w-6 h-6 rounded-md border border-slate-700 flex-shrink-0 hover:scale-110 transition-transform active:scale-95 shadow-lg"
                  style={{ backgroundColor: c }}
                  title={c}
                />
              ))}
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-slate-700/50">
              <input
                type="color"
                className="w-6 h-6 rounded-md cursor-pointer p-0 border-0 bg-transparent"
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => restoreAndExec('foreColor', e.target.value)}
              />
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Custom</span>
            </div>
          </div>
        )}
      </div>

      {/* Highlight */}
      <div className="relative">
        <button
          onMouseDown={(e) => { e.preventDefault(); setShowHighlight(!showHighlight); setShowFontDrop(false); setShowSizeDrop(false); setShowColorPicker(false); }}
          className="flex items-center gap-1 px-1.5 py-1 rounded-lg hover:bg-slate-700 transition-colors"
          title="Highlight Color"
        >
          <span className="text-sm rounded bg-primary-500/20 text-primary-400 px-1 font-bold">H</span>
        </button>
        {showHighlight && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-[#1e293b] border border-slate-700/50 rounded-xl shadow-2xl z-[10000] p-3 w-40">
            <p className="text-[10px] font-bold text-slate-500 uppercase mb-2 tracking-widest">Highlight</p>
            <div className="grid grid-cols-4 gap-1.5">
              {HIGHLIGHT_COLORS.map(c => (
                <button
                  key={c}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    restoreAndExec('hiliteColor', c === 'transparent' ? 'transparent' : c);
                  }}
                  className="w-6 h-6 rounded-md border border-slate-700 hover:scale-110 transition-transform active:scale-95 shadow-lg flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: c === 'transparent' ? undefined : c }}
                  title={c === 'transparent' ? 'No highlight' : c}
                >
                  {c === 'transparent' && <div className="w-full h-0.5 bg-red-500 rotate-45 transform" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Close */}
      <div className="w-px h-5 bg-slate-700 mx-0.5" />
      <button
        onMouseDown={(e) => { e.preventDefault(); setVisible(false); savedRange = null; }}
        className="p-1 px-2 text-slate-500 hover:text-white rounded-lg hover:bg-slate-700 transition-colors font-bold text-xs"
        title="Close toolbar"
      >
        ✕
      </button>
    </div>
  );
};

export default FloatingToolbar;
