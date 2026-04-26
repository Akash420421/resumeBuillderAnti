import type { Template, ResumeStyle } from '../types/resume';

const BASE_STYLE: ResumeStyle = {
  fontFamily: 'Inter',
  fontSize: 10,
  lineHeight: 1.5,
  primaryColor: '#0f172a',
  secondaryColor: '#64748b',
  textColor: '#0f172a',
  backgroundColor: '#ffffff',
  margins: { top: 50, bottom: 50, left: 50, right: 50 },
  sectionSpacing: 20,
  itemSpacing: 10,
};

export const TEMPLATES: Template[] = [
  {
    id: 'ats-minimal',
    name: 'ATS Minimal',
    category: 'ATS Friendly',
    description: 'Clean, simple, and highly readable for applicant tracking systems.',
    thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=600&fit=crop',
    defaultData: {
      style: { ...BASE_STYLE }
    }
  },
  {
    id: 'modern-sidebar',
    name: 'Modern Sidebar',
    category: 'Modern',
    description: 'A stylish layout with a focused sidebar for contact and skills.',
    thumbnail: 'https://images.unsplash.com/photo-1544027993-37dbfe43552e?w=400&h=600&fit=crop',
    defaultData: {
      settings: { layout: 'double', pageSize: 'A4', orientation: 'portrait' },
      style: { ...BASE_STYLE, fontFamily: 'Outfit', primaryColor: '#0284c7' }
    }
  },
  {
    id: 'elegant-two-column',
    name: 'Elegant Two-Column',
    category: 'Professional',
    description: 'Sophisticated design that efficiently uses space for experienced pros.',
    thumbnail: 'https://images.unsplash.com/photo-1626197031507-c17099753214?w=400&h=600&fit=crop',
    defaultData: {
      style: { ...BASE_STYLE, primaryColor: '#4f46e5' }
    }
  },
  {
    id: 'classic-executive',
    name: 'Classic Executive',
    category: 'Professional',
    description: 'Traditional layout favored by higher-level corporate professionals.',
    thumbnail: 'https://images.unsplash.com/photo-1507679799987-c73774873658?w=400&h=600&fit=crop',
    defaultData: {
      style: { ...BASE_STYLE, fontFamily: 'Roboto' }
    }
  },
  {
    id: 'clean-fresher',
    name: 'Clean Fresher',
    category: 'Fresher',
    description: 'Perfect for students and recent graduates starting their careers.',
    thumbnail: 'https://images.unsplash.com/photo-1512485694743-9c9538b4e6e0?w=400&h=600&fit=crop',
    defaultData: {
      style: { ...BASE_STYLE, primaryColor: '#16a34a' }
    }
  },
  {
    id: 'creative-compact',
    name: 'Creative Compact',
    category: 'Creative',
    description: 'Bold yet professional design for designers and creative roles.',
    thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=600&fit=crop',
    defaultData: {
      style: { ...BASE_STYLE, primaryColor: '#d946ef' }
    }
  }
];
