import React, { useState } from 'react';
import {
  Type, Briefcase, GraduationCap, Wrench, Award, Globe,
  Heart, Plus, Layout, UserCircle, AlignLeft, Square, GripVertical, Eye, EyeOff
} from 'lucide-react';
import { useResumeStore } from '../../hooks/useResumeStore';
import type { ResumeData, SectionType } from '../../types/resume';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface SidebarProps {
  resume: ResumeData;
}

const SECTION_OPTIONS: { type: SectionType; label: string; icon: React.ReactNode; description: string }[] = [
  { type: 'header',        label: 'Header',          icon: <UserCircle size={16} />,    description: 'Contact info' },
  { type: 'summary',       label: 'Summary',         icon: <Type size={16} />,         description: 'Professional bio' },
  { type: 'experience',    label: 'Work Experience', icon: <Briefcase size={16} />,    description: 'Job history' },
  { type: 'education',     label: 'Education',       icon: <GraduationCap size={16} />, description: 'Academic degree' },
  { type: 'skills',        label: 'Skills',          icon: <Wrench size={16} />,       description: 'Core strengths' },
  { type: 'projects',      label: 'Projects',        icon: <Layout size={16} />,       description: 'Personal work' },
  { type: 'certifications',label: 'Certifications',  icon: <Award size={16} />,        description: 'Professional IDs' },
  { type: 'languages',     label: 'Languages',       icon: <Globe size={16} />,        description: 'Speech & Writing' },
  { type: 'hobbies',       label: 'Interests',       icon: <Heart size={16} />,        description: 'Extra-curriculars' },
  { type: 'custom',        label: 'Custom Section',  icon: <Plus size={16} />,         description: 'Custom content' },
  { type: 'textbox',       label: 'Text Box',        icon: <AlignLeft size={16} />,    description: 'Free-form text' },
  { type: 'shape',         label: 'Shape / Divider', icon: <Square size={16} />,       description: 'Design elements' },
];

interface SortableItemProps {
  id: string;
  section: any;
  index: number;
}

const SortableSection: React.FC<SortableItemProps> = ({ id, section, index }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id });
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 1,
  };

  const toggleVisibility = () => {
    const updatedSections = useResumeStore.getState().resumes
      .find(r => r.id === useResumeStore.getState().activeResumeId)
      ?.sections.map(s => s.id === section.id ? { ...s, isVisible: !s.isVisible } : s);
    if (updatedSections) useResumeStore.getState().updateResume({ sections: updatedSections });
  };

  return (
    <div 
      ref={setNodeRef} 
      style={{ ...style, backgroundColor: 'var(--accent-surface)', borderColor: 'var(--panel-border)' }}
      className={`group flex items-center gap-3 p-3 border rounded-xl transition-all ${isDragging ? 'opacity-50 scale-102 shadow-2xl bg-primary-500/10 border-primary-500/50' : 'hover:border-primary-500/40'}`}
    >
      <div {...attributes} {...listeners} className="text-slate-500 hover:text-primary-500 cursor-grab active:cursor-grabbing p-1">
        <GripVertical size={14} />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
           <span className="text-[9px] font-bold w-4 h-4 rounded flex items-center justify-center" style={{ backgroundColor: 'var(--panel-bg)', color: 'var(--text-secondary)' }}>{index + 1}</span>
           <div className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>{section.title}</div>
        </div>
        <div className="text-[9px] capitalize ml-6" style={{ color: 'var(--text-secondary)' }}>{section.type}</div>
      </div>
      
      <button 
        onClick={toggleVisibility}
        className={`p-1.5 rounded-lg transition-colors ${section.isVisible ? 'text-emerald-500 hover:bg-emerald-500/10' : 'text-slate-400 hover:bg-white/10'}`}
      >
        {section.isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
      </button>
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ resume }) => {
  const [activeTab, setActiveTab] = useState<'content' | 'structure'>('content');
  const { addSection } = useResumeStore();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    
    if (active.id !== over?.id) {
      const oldIndex = resume.sections.findIndex((s) => s.id === active.id);
      const newIndex = resume.sections.findIndex((s) => s.id === over.id);
      
      const newSections = arrayMove(resume.sections, oldIndex, newIndex);
      useResumeStore.getState().updateResume({ sections: newSections });
    }
  };

  const handleAdd = (type: SectionType, label: string) => {
    if (type === 'shape') {
      useResumeStore.getState().updateResume({
        sections: [
          ...resume.sections,
          {
            id: Math.random().toString(36).slice(2),
            type: 'shape',
            title: 'Divider',
            isVisible: true,
            content: { shapeType: 'line', color: '#94a3b8', width: 400, height: 2, borderRadius: 0, opacity: 100 },
          },
        ],
      });
    } else {
      addSection(type, label);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden transition-colors" style={{ backgroundColor: 'var(--panel-bg)' }}>
      {/* Tabs */}
      <div className="flex-shrink-0 flex border-b p-1.5 gap-1 shadow-sm" style={{ borderBottomColor: 'var(--panel-border)' }}>
        {(['content', 'structure'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${
              activeTab === tab
                ? 'bg-primary-500/10 text-primary-500 shadow-sm'
                : 'text-slate-500 hover:text-primary-500 hover:bg-white/5'
            }`}
          >
            {tab === 'content' ? 'Add Content' : 'Structure'}
          </button>
        ))}
      </div>

      {/* Scrollable area */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 custom-scrollbar">
        {activeTab === 'content' ? (
          <div className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4" style={{ color: 'var(--text-secondary)' }}>Choose a Section</p>
            <div className="grid gap-2">
              {SECTION_OPTIONS.map((opt) => (
                <button
                  key={opt.type}
                  onClick={() => handleAdd(opt.type, opt.label)}
                  className="w-full flex items-center gap-3 p-3 text-left border rounded-2xl transition-all group relative overflow-hidden"
                  style={{ backgroundColor: 'var(--accent-surface)', borderColor: 'var(--panel-border)' }}
                >
                  <div className="w-9 h-9 border rounded-xl flex items-center justify-center text-slate-500 group-hover:text-primary-500 transition-colors shadow-inner flex-shrink-0" style={{ backgroundColor: 'var(--panel-bg)', borderColor: 'var(--panel-border)' }}>
                    {opt.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold group-hover:text-primary-500 mb-0.5" style={{ color: 'var(--text-primary)' }}>{opt.label}</div>
                    <div className="text-[9px] font-medium tracking-tight leading-none" style={{ color: 'var(--text-secondary)' }}>{opt.description}</div>
                  </div>
                  <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-8 h-8 opacity-0 group-hover:opacity-10 text-primary-500 transition-opacity">
                    <Plus size={32} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4" style={{ color: 'var(--text-secondary)' }}>Layout Order</p>
            {resume.sections.length === 0 ? (
              <div className="py-20 text-center">
                 <Layout size={32} className="mx-auto mb-3 opacity-20" style={{ color: 'var(--text-secondary)' }} />
                <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>Your resume is empty</p>
              </div>
            ) : (
              <DndContext 
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext 
                  items={resume.sections.map(s => s.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-2 pb-8">
                    {resume.sections.map((section, index) => (
                      <SortableSection 
                        key={section.id} 
                        id={section.id} 
                        section={section} 
                        index={index} 
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
