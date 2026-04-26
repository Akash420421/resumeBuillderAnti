import React from 'react';
import { TEMPLATES } from '../data/templates';
import { useResumeStore } from '../hooks/useResumeStore';
import { Layout, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface TemplateGalleryProps {
  onNavigate: (screen: any) => void;
}

const TemplateGallery: React.FC<TemplateGalleryProps> = ({ onNavigate }) => {
  const createResume = useResumeStore(state => state.createResume);

  const handleUseTemplate = (template: any) => {
    createResume(`New ${template.name}`, template.id, template.defaultData);
    onNavigate('builder');
  };

  return (
    <div className="h-full overflow-y-auto py-12 px-6 transition-colors duration-300" style={{ backgroundColor: 'var(--background)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Choose a Template</h2>
            <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>Select a starting point for your professional resume.</p>
          </div>
          <div className="flex gap-2">
            {['All', 'ATS Friendly', 'Minimal', 'Modern', 'Professional'].map(cat => (
              <button 
                key={cat}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${cat === 'All' ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/40' : 'text-slate-500 border hover:opacity-80 transition-colors'}`}
                style={{ backgroundColor: cat === 'All' ? '' : 'var(--accent-surface)', borderColor: 'var(--panel-border)' }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Blank Option */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="group relative border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary-500/50 hover:bg-primary-500/5 transition-all aspect-[4/5] shadow-xl"
            style={{ backgroundColor: 'var(--panel-bg)', borderColor: 'var(--panel-border)' }}
            onClick={() => {
              createResume('Untitled Resume', 'blank');
              onNavigate('builder');
            }}
          >
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-slate-500 mb-6 group-hover:text-primary-500 transition-colors shadow-inner" style={{ backgroundColor: 'var(--accent-surface)' }}>
              <Layout size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Blank Canvas</h3>
            <p className="text-sm mb-6 opacity-70" style={{ color: 'var(--text-secondary)' }}>Start with a clean slate and full creative control.</p>
            <button className="flex items-center gap-2 text-primary-500 font-bold text-sm group-hover:opacity-80 transition-opacity">
              Get Started <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {TEMPLATES.map((template, idx) => (
            <motion.div 
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="group rounded-3xl border overflow-hidden shadow-xl hover:border-primary-500/30 transition-all aspect-[4/5] flex flex-col"
              style={{ backgroundColor: 'var(--panel-bg)', borderColor: 'var(--panel-border)' }}
            >
              <div className="relative flex-1 bg-slate-900/10 overflow-hidden">
                <img 
                  src={template.thumbnail} 
                  alt={template.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <button 
                    onClick={() => handleUseTemplate(template)}
                    className="w-full py-3.5 bg-white text-slate-900 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary-50 active:scale-95 transition-all shadow-xl shadow-black/20"
                  >
                    Select Template
                  </button>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider text-primary-500 border border-primary-500/30 shadow-sm" style={{ backgroundColor: 'var(--panel-bg)' }}>
                    {template.category}
                  </span>
                </div>
              </div>
              <div className="p-6 border-t transition-colors" style={{ backgroundColor: 'var(--panel-bg)', borderTopColor: 'var(--panel-border)' }}>
                <h3 className="font-bold mb-1.5 text-lg" style={{ color: 'var(--text-primary)' }}>{template.name}</h3>
                <p className="text-xs line-clamp-2 leading-relaxed opacity-70" style={{ color: 'var(--text-secondary)' }}>{template.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TemplateGallery;
