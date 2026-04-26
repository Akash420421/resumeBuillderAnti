import { useState, useEffect } from 'react';
import { useResumeStore } from './hooks/useResumeStore';
import Navbar from './components/layout/Navbar';
import LandingPage from './pages/LandingPage';
import TemplateGallery from './pages/TemplateGallery';
import ResumeBuilder from './pages/ResumeBuilder';
import MyResumes from './pages/MyResumes';

function App() {
  const [activeScreen, setActiveScreen] = useState<'home' | 'templates' | 'builder' | 'my-resumes'>('home');
  const { activeResumeId, appTheme } = useResumeStore();

  // Sync activeScreen with activeResumeId
  useEffect(() => {
    if (activeResumeId) {
      setActiveScreen('builder');
    }
  }, [activeResumeId]);

  // Sync theme with body class
  useEffect(() => {
    if (appTheme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [appTheme]);

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <LandingPage onNavigate={setActiveScreen} />;
      case 'templates':
        return <TemplateGallery onNavigate={setActiveScreen} />;
      case 'builder':
        return <ResumeBuilder onNavigate={setActiveScreen} />;
      case 'my-resumes':
        return <MyResumes onNavigate={setActiveScreen} />;
      default:
        return <LandingPage onNavigate={setActiveScreen} />;
    }
  };

  return (
    <div className="h-screen flex flex-col font-sans transition-colors duration-300" style={{ backgroundColor: 'var(--background)', color: 'var(--text-primary)' }}>
      <Navbar activeScreen={activeScreen} onNavigate={setActiveScreen} />
      <main className="flex-1 overflow-hidden">
        {renderScreen()}
      </main>
    </div>
  );
}

export default App;
