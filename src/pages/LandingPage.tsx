import React from 'react';
import { MousePointer2, Layout, FileJson, Download, Zap, Shield, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface LandingPageProps {
  onNavigate: (screen: any) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="h-full overflow-y-auto transition-colors duration-300" style={{ backgroundColor: 'var(--background)', color: 'var(--text-secondary)' }}>
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 overflow-hidden">
        {/* Background Gradients (Subtle) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-30 pointer-events-none" style={{ background: 'radial-gradient(circle at center, var(--color-primary-500) 0%, transparent 70%)' }} />
        
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-500 text-xs font-bold uppercase tracking-widest mb-6 border border-primary-500/20 shadow-sm">
              100% Client-Side & Free
            </span>
            <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight mb-6 leading-tight" style={{ color: 'var(--text-primary)' }}>
              Build your professional resume <br className="hidden md:block" />
              <span className="text-primary-500">in minutes, not hours.</span>
            </h1>
            <p className="text-xl mb-10 max-w-2xl mx-auto leading-relaxed opacity-80" style={{ color: 'var(--text-secondary)' }}>
              A modern, intuitive, and privacy-first resume builder. No accounts, no subscriptions, no tracking. Your data never leaves your browser.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => onNavigate('templates')}
                className="w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-bold text-lg shadow-2xl shadow-primary-500/20 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                Start From Template
                <Zap size={20} fill="currentColor" />
              </button>
              <button 
                onClick={() => onNavigate('templates')}
                className="w-full sm:w-auto px-8 py-4 border-2 rounded-xl font-bold text-lg transition-all active:scale-95 shadow-xl hover:opacity-80 transition-colors"
                style={{ backgroundColor: 'var(--panel-bg)', borderColor: 'var(--panel-border)', color: 'var(--text-primary)' }}
              >
                Start Blank
              </button>
            </div>
            
            <div className="mt-12 flex items-center justify-center gap-8 text-sm opacity-60" style={{ color: 'var(--text-secondary)' }}>
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-emerald-500" />
                Privacy First
              </div>
              <div className="flex items-center gap-2">
                <Check size={16} className="text-emerald-500" />
                No Signup Required
              </div>
              <div className="flex items-center gap-2">
                <Download size={16} className="text-emerald-500" />
                Export as PDF
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 border-y shadow-inner transition-colors" style={{ backgroundColor: 'var(--accent-surface)', borderColor: 'var(--panel-border)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Powerful Features for Your Career</h2>
            <div className="w-20 h-1.5 bg-primary-500 mx-auto rounded-full shadow-lg shadow-primary-500/30" />
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<MousePointer2 className="text-primary-500" />}
              title="Drag & Drop Interface"
              description="Easily rearrange sections, move items across pages, and control layout with professional precision."
            />
            <FeatureCard 
              icon={<Layout className="text-primary-500" />}
              title="Smart Templates"
              description="Choose from 10+ professional, ATS-friendly templates designed by career experts and designers."
            />
            <FeatureCard 
              icon={<Zap className="text-primary-500" />}
              title="Instant Customization"
              description="Change fonts, colors, spacing, and styles globally with a single click. See results in real-time."
            />
            <FeatureCard 
              icon={<FileJson className="text-primary-500" />}
              title="JSON Import/Export"
              description="Save your progress as a JSON file and resume editing anytime, or use it with JSON Resume tools."
            />
            <FeatureCard 
              icon={<Download className="text-primary-500" />}
              title="High-Quality PDF"
              description="Export clean, professional, and readable PDFs directly from your browser's print engine."
            />
            <FeatureCard 
              icon={<Shield className="text-primary-500" />}
              title="Data Ownership"
              description="Your personal information is stored only in your browser's localStorage. No server, no risk."
            />
          </div>
        </div>
      </section>

      {/* Footer / CTA */}
      <section className="py-24 text-center">
        <h3 className="text-3xl font-display font-bold mb-8" style={{ color: 'var(--text-primary)' }}>Ready to land your dream job?</h3>
        <button 
          onClick={() => onNavigate('templates')}
          className="px-12 py-5 bg-primary-600 hover:bg-primary-500 text-white rounded-2xl font-bold text-xl transition-all active:scale-95 shadow-2xl shadow-primary-500/20"
        >
          Create Your Free Resume
        </button>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="p-8 rounded-3xl border transition-all group scale-100 hover:scale-[1.02]" style={{ backgroundColor: 'var(--panel-bg)', borderColor: 'var(--panel-border)' }}>
    <div className="w-14 h-14 bg-primary-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
      {icon}
    </div>
    <h4 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{title}</h4>
    <p className="leading-relaxed font-medium text-sm opacity-70" style={{ color: 'var(--text-secondary)' }}>{description}</p>
  </div>
);

export default LandingPage;
