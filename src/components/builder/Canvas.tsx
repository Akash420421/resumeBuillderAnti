import React, { useRef } from 'react';
import type { ResumeData } from '../../types/resume';
import ResumeSectionRenderer from '../shared/ResumeSectionRenderer';
import FloatingToolbar from '../shared/FloatingToolbar';

interface CanvasProps {
  resume: ResumeData;
}

const PAGE_SIZES = {
  A4: { width: '210mm', height: '297mm' },
  A3: { width: '297mm', height: '420mm' },
  A5: { width: '148mm', height: '210mm' },
  Letter: { width: '215.9mm', height: '279.4mm' },
  Legal: { width: '215.9mm', height: '355.6mm' },
};

const Canvas: React.FC<CanvasProps> = ({ resume }) => {
  const { style, sections, settings } = resume;
  const canvasRef = useRef<HTMLDivElement>(null);

  const pageSize = settings.pageSize || 'A4';
  const orientation = settings.orientation || 'portrait';
  
  const width = orientation === 'portrait' ? PAGE_SIZES[pageSize].width : PAGE_SIZES[pageSize].height;
  const height = orientation === 'portrait' ? PAGE_SIZES[pageSize].height : PAGE_SIZES[pageSize].width;

  return (
    <>
      {/* Floating text-format toolbar – appears on selection inside canvas */}
      <FloatingToolbar canvasRef={canvasRef as React.RefObject<HTMLElement | null>} />

      <div
        ref={canvasRef}
        className="resume-page bg-white shadow-2xl mx-auto relative transition-all duration-500"
        style={{
          width,
          minHeight: height,
          padding: `${style.margins.top}px ${style.margins.right}px ${style.margins.bottom}px ${style.margins.left}px`,
          fontFamily: style.fontFamily,
          fontSize: `${style.fontSize}pt`,
          lineHeight: style.lineHeight,
          color: style.textColor,
          backgroundColor: style.backgroundColor,
        }}
      >
        <div className="flex flex-col min-h-full" style={{ gap: `${style.sectionSpacing}px` }}>
          {sections.map((section) => (
            <ResumeSectionRenderer
              key={section.id}
              section={section}
              style={style}
            />
          ))}

          {sections.length === 0 && (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-300 border-2 border-dashed border-slate-100 rounded-2xl p-12 mt-8">
              <p className="text-sm font-bold uppercase tracking-widest">A4 Page Canvas</p>
              <p className="text-[10px] mt-2">Add sections from the sidebar to begin</p>
            </div>
          )}
        </div>

        {/* Page indicator */}
        <div className="no-print absolute top-4 right-4 text-[10px] font-bold text-slate-300 pointer-events-none select-none">
          PAGE 1
        </div>
      </div>
    </>
  );
};

export default Canvas;
