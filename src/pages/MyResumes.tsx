import React from 'react';
import { useResumeStore } from '../hooks/useResumeStore';
import { FileText, Trash2, Edit3, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

interface MyResumesProps {
  onNavigate: (screen: any) => void;
}

const MyResumes: React.FC<MyResumesProps> = ({ onNavigate }) => {
  const { resumes, setActiveResumeId, deleteResume } = useResumeStore();

  const handleOpen = (id: string) => {
    setActiveResumeId(id);
    onNavigate('builder');
  };

  const formatDate = (timestamp: number) => {
    return new Intl.DateTimeFormat('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    }).format(new Date(timestamp));
  };

  return (
    <div className="h-full overflow-y-auto py-12 px-6 transition-colors duration-300" style={{ backgroundColor: 'var(--studio-bg)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2" style={{ color: 'var(--text-primary)' }}>My Saved Resumes</h2>
            <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>Manage and edit your previously created resumes.</p>
          </div>
          <button 
           onClick={() => onNavigate('templates')}
           className="px-6 py-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-primary-500/20 transition-all active:scale-95"
          >
            Create New
          </button>
        </div>

        {resumes.length === 0 ? (
          <div className="rounded-3xl border p-20 text-center shadow-lg transition-colors duration-300" style={{ backgroundColor: 'var(--panel-bg)', borderColor: 'var(--panel-border)' }}>
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: 'var(--accent-surface)', color: 'var(--text-secondary)' }}>
              <FileText size={40} />
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No resumes found</h3>
            <p className="mb-8 max-w-sm mx-auto" style={{ color: 'var(--text-secondary)' }}>Get started by choosing a template or building one from scratch.</p>
            <button 
              onClick={() => onNavigate('templates')}
              className="px-8 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-bold transition-all active:scale-95 shadow-lg shadow-primary-500/40"
            >
              Choose a Template
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume, idx) => (
              <motion.div 
                key={resume.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="group rounded-2xl border p-5 hover:border-primary-500/50 hover:shadow-2xl hover:shadow-primary-500/10 transition-all cursor-pointer relative overflow-hidden"
                style={{ backgroundColor: 'var(--panel-bg)', borderColor: 'var(--panel-border)' }}
                onClick={() => handleOpen(resume.id)}
              >
                {/* Content Layer */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-14 rounded-lg flex items-center justify-center transition-colors" style={{ backgroundColor: 'var(--accent-surface)', color: 'var(--text-secondary)' }}>
                      <FileText size={24} />
                    </div>
                    {/* Move Delete Button outside main flow or give it highest z-index */}
                  </div>
                  
                  <h3 className="text-lg font-bold mb-1 group-hover:text-primary-500 transition-colors" style={{ color: 'var(--text-primary)' }}>{resume.name}</h3>
                  
                  <div className="flex items-center gap-4 text-xs font-medium mt-4 pt-4 border-t" style={{ color: 'var(--text-secondary)', borderTopColor: 'var(--panel-border)' }}>
                    <div className="flex items-center gap-1.5">
                      <Calendar size={12} />
                      {formatDate(resume.updatedAt)}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Edit3 size={12} />
                      {resume.templateId === 'blank' ? 'Blank' : 'Template'}
                    </div>
                  </div>
                </div>

                {/* Hover Action Blur */}
                <div className="absolute inset-0 bg-primary-500/5 backdrop-blur-[1.5px] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl flex items-center justify-center z-20">
                   <div className="px-6 py-2 bg-primary-600 text-white rounded-full font-bold text-sm shadow-xl shadow-primary-500/20 active:scale-95 transition-transform cursor-pointer">
                     Edit Resume
                   </div>
                </div>

                {/* Absolute Delete Button - Highest Layer */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    if (window.confirm('Are you sure you want to delete this resume?')) {
                      deleteResume(resume.id);
                    }
                  }}
                  className="absolute top-5 right-5 p-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg transition-all z-50 group/delete active:scale-90"
                  title="Delete Resume"
                >
                  <Trash2 size={18} />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyResumes;
