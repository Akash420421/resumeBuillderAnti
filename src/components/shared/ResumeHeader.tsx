import { useResumeStore } from '../../hooks/useResumeStore';

const ResumeHeader = ({ section, style }: any) => {
  const { updateSection } = useResumeStore();
  const content = section.content;

  const handleChange = (field: string, value: string) => {
    updateSection(section.id, { ...content, [field]: value });
  };

  return (
    <div className="text-center space-y-2 mb-6">
      <input 
        className="text-4xl font-display font-black tracking-tight text-center bg-transparent border-none focus:ring-0 p-0 w-full"
        style={{ color: style.primaryColor }}
        placeholder="YOUR NAME"
        value={content.name || ''}
        onChange={(e) => handleChange('name', e.target.value)}
      />
      <input 
        className="text-lg font-bold text-slate-500 text-center bg-transparent border-none focus:ring-0 p-0 w-full uppercase tracking-widest"
        placeholder="JOB TITLE"
        value={content.title || ''}
        onChange={(e) => handleChange('title', e.target.value)}
      />
      
      <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-sm font-medium text-slate-600 mt-4">
        <input 
          className="bg-transparent border-none focus:ring-0 p-0 text-center min-w-[150px]"
          placeholder="email@example.com"
          value={content.email || ''}
          onChange={(e) => handleChange('email', e.target.value)}
        />
        <div className="w-1 h-1 bg-slate-300 rounded-full" />
        <input 
          className="bg-transparent border-none focus:ring-0 p-0 text-center min-w-[120px]"
          placeholder="+1 234 567 890"
          value={content.phone || ''}
          onChange={(e) => handleChange('phone', e.target.value)}
        />
        <div className="w-1 h-1 bg-slate-300 rounded-full" />
        <input 
          className="bg-transparent border-none focus:ring-0 p-0 text-center min-w-[150px]"
          placeholder="City, Country"
          value={content.location || ''}
          onChange={(e) => handleChange('location', e.target.value)}
        />
      </div>
    </div>
  );
};

export default ResumeHeader;
