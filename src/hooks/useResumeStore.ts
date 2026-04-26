import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { ResumeData, ResumeSection, ResumeStyle } from '../types/resume';
import { nanoid } from 'nanoid';

interface ResumeState {
  resumes: ResumeData[];
  activeResumeId: string | null;
  history: ResumeData[];
  historyIndex: number;
  appTheme: 'dark' | 'light';
  
  // Actions
  setResumes: (resumes: ResumeData[]) => void;
  setActiveResumeId: (id: string | null) => void;
  createResume: (name: string, templateId: string, initialData?: Partial<ResumeData>) => void;
  updateResume: (data: Partial<ResumeData>) => void;
  deleteResume: (id: string) => void;
  setAppTheme: (theme: 'dark' | 'light') => void;
  toggleAppTheme: () => void;
  
  // History Actions
  undo: () => void;
  redo: () => void;
  saveToHistory: (data: ResumeData) => void;
  
  // Section Actions
  addSection: (type: any, title: string) => void;
  updateSection: (sectionId: string, content: any) => void;
  removeSection: (sectionId: string) => void;
  reorderSections: (startIndex: number, endIndex: number) => void;
}

const DEFAULT_STYLE: ResumeStyle = {
  fontFamily: 'Inter',
  fontSize: 10,
  lineHeight: 1.5,
  primaryColor: '#0284c7',
  secondaryColor: '#64748b',
  textColor: '#0f172a',
  backgroundColor: '#ffffff',
  margins: { top: 40, bottom: 40, left: 40, right: 40 },
  sectionSpacing: 20,
  itemSpacing: 10,
};

export const useResumeStore = create<ResumeState>()(
  persist(
    (set, get) => ({
      resumes: [],
      activeResumeId: null,
      history: [],
      historyIndex: -1,
      appTheme: 'dark',

      setResumes: (resumes) => set({ resumes }),
      
      setActiveResumeId: (id) => set({ activeResumeId: id }),

      setAppTheme: (theme) => set({ appTheme: theme }),
      
      toggleAppTheme: () => set((state) => ({ 
        appTheme: state.appTheme === 'dark' ? 'light' : 'dark' 
      })),

      createResume: (name, templateId, initialData) => {
        const id = nanoid();
        const now = Date.now();
        const newResume: ResumeData = {
          id,
          name,
          templateId,
          version: '1.0.0',
          createdAt: now,
          updatedAt: now,
          settings: { pageSize: 'A4', orientation: 'portrait', layout: 'single' },
          style: { ...DEFAULT_STYLE, ...initialData?.style },
          sections: initialData?.sections || [],
          ...initialData,
        };
        set((state) => ({
          resumes: [...state.resumes, newResume],
          activeResumeId: id,
        }));
      },

      updateResume: (data) => {
        const { activeResumeId, resumes } = get();
        if (!activeResumeId) return;

        const updatedResumes = resumes.map((r) =>
          r.id === activeResumeId ? { ...r, ...data, updatedAt: Date.now() } : r
        );
        
        const currentResume = updatedResumes.find(r => r.id === activeResumeId);
        if (currentResume) {
          get().saveToHistory(currentResume);
        }

        set({ resumes: updatedResumes });
      },

      deleteResume: (id) => set((state) => ({
        resumes: state.resumes.filter((r) => r.id !== id),
        activeResumeId: state.activeResumeId === id ? null : state.activeResumeId,
      })),

      saveToHistory: (data) => {
        set((state) => {
          const newHistory = state.history.slice(0, state.historyIndex + 1);
          newHistory.push(JSON.parse(JSON.stringify(data)));
          if (newHistory.length > 50) newHistory.shift();
          return {
            history: newHistory,
            historyIndex: newHistory.length - 1,
          };
        });
      },

      undo: () => {
        const { history, historyIndex } = get();
        if (historyIndex > 0) {
          const prevData = history[historyIndex - 1];
          set((state) => ({
            historyIndex: historyIndex - 1,
            resumes: state.resumes.map(r => r.id === prevData.id ? prevData : r)
          }));
        }
      },

      redo: () => {
        const { history, historyIndex } = get();
        if (historyIndex < history.length - 1) {
          const nextData = history[historyIndex + 1];
          set((state) => ({
            historyIndex: historyIndex + 1,
            resumes: state.resumes.map(r => r.id === nextData.id ? nextData : r)
          }));
        }
      },

      addSection: (type, title) => {
        const { activeResumeId, resumes } = get();
        if (!activeResumeId) return;
        const newSection: ResumeSection = {
          id: nanoid(),
          type,
          title,
          isVisible: true,
          content: type === 'skills' ? [] : type === 'experience' ? [] : {},
        };
        get().updateResume({
          sections: [...(resumes.find(r => r.id === activeResumeId)?.sections || []), newSection]
        });
      },

      updateSection: (sectionId, content) => {
        const { activeResumeId, resumes } = get();
        if (!activeResumeId) return;
        const resume = resumes.find(r => r.id === activeResumeId);
        if (!resume) return;
        const updatedSections = resume.sections.map(s => 
          s.id === sectionId ? { ...s, content } : s
        );
        get().updateResume({ sections: updatedSections });
      },

      removeSection: (sectionId) => {
        const { activeResumeId, resumes } = get();
        if (!activeResumeId) return;
        const resume = resumes.find(r => r.id === activeResumeId);
        if (!resume) return;
        get().updateResume({ sections: resume.sections.filter(s => s.id !== sectionId) });
      },

      reorderSections: (startIndex, endIndex) => {
        const { activeResumeId, resumes } = get();
        if (!activeResumeId) return;
        const resume = resumes.find(r => r.id === activeResumeId);
        if (!resume) return;
        const newSections = Array.from(resume.sections);
        const [removed] = newSections.splice(startIndex, 1);
        newSections.splice(endIndex, 0, removed);
        get().updateResume({ sections: newSections });
      },
    }),
    {
      name: 'resume-studio-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        resumes: state.resumes,
        activeResumeId: state.activeResumeId,
      }),
    }
  )
);
