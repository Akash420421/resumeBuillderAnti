export type SectionType = 
  | 'header'
  | 'contact'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'languages'
  | 'hobbies'
  | 'custom'
  | 'shape'
  | 'textbox';

export interface ResumeStyle {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  backgroundColor: string;
  margins: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  sectionSpacing: number;
  itemSpacing: number;
}

export interface SectionStyle {
  backgroundColor?: string;
  textColor?: string;
  padding?: number;
  borderRadius?: number;
  borderColor?: string;
  borderWidth?: number;
}

export interface ShapeData {
  shapeType: 'rectangle' | 'circle' | 'line' | 'triangle';
  color: string;
  width: number;
  height: number;
  borderRadius?: number;
  opacity?: number;
}

export interface ResumeItem {
  id: string;
  title?: string;
  subtitle?: string;
  date?: string;
  location?: string;
  description?: string;
  bullets?: string[];
  link?: string;
}

export interface ResumeSection {
  id: string;
  type: SectionType;
  title: string;
  isVisible: boolean;
  sectionStyle?: SectionStyle;
  content: any;
}

export interface ResumeData {
  id: string;
  name: string;
  templateId: string;
  version: string;
  createdAt: number;
  updatedAt: number;
  settings: {
    pageSize: 'A4' | 'A3' | 'A5' | 'Letter' | 'Legal';
    orientation: 'portrait' | 'landscape';
    layout: 'single' | 'double';
  };
  style: ResumeStyle;
  sections: ResumeSection[];
}

export interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  thumbnail: string;
  defaultData: Partial<ResumeData>;
}
