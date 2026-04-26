import { nanoid } from 'nanoid';
import type { ResumeData } from '../types/resume';

export const getSampleResumeData = (): Partial<ResumeData> => {
  return {
    sections: [
      {
        id: nanoid(),
        type: 'header',
        title: 'Personal Info',
        isVisible: true,
        content: {
          name: 'ALEX RIVERA',
          title: 'Senior Frontend Engineer',
          email: 'alex.rivera@example.com',
          phone: '+1 (555) 000-1122',
          location: 'San Francisco, CA'
        }
      },
      {
        id: nanoid(),
        type: 'summary',
        title: 'Professional Summary',
        isVisible: true,
        content: {
          text: 'Passionate Senior Frontend Engineer with over 8 years of experience building high-performance web applications. Expert in React, TypeScript, and modern CSS architectures. Proven track record of leading teams and delivering scalable solutions.'
        }
      },
      {
        id: nanoid(),
        type: 'experience',
        title: 'Work Experience',
        isVisible: true,
        content: {
          items: [
            {
              title: 'Lead Frontend Engineer',
              subtitle: 'TechNova Solutions, San Francisco',
              date: 'Jan 2021 - Present',
              description: 'Leading the frontend architecture for a multi-million user SaaS platform. Implementing design systems and optimizing performance.'
            },
            {
              title: 'Senior Software Engineer',
              subtitle: 'Global Systems Inc.',
              date: 'Mar 2017 - Dec 2020',
              description: 'Developed complex dashboards and data visualization tools using React and D3.js. Reduced load times by 40%.'
            }
          ]
        }
      },
      {
        id: nanoid(),
        type: 'skills',
        title: 'Technical Skills',
        isVisible: true,
        content: {
          items: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Next.js', 'GraphQL', 'AWS', 'Docker']
        }
      }
    ]
  };
};
