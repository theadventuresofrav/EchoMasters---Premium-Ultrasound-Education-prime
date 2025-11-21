
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CourseGrid from './components/CourseGrid';
import Footer from './components/Footer';
import FloatingParticles from './components/FloatingParticles';
import DemoWindow from './components/DemoWindow';
import WavesDemo from './components/demos/WavesDemo';
import TransducersDemo from './components/demos/TransducersDemo';
import DopplerDemo from './components/demos/DopplerDemo';
import PulsedWaveDemo from './components/demos/PulsedWaveDemo';
import MockExam from './components/demos/MockExam';
import ArtifactsDemo from './components/demos/ArtifactsDemo';
import SafetyDemo from './components/demos/SafetyDemo';
import HemodynamicsDemo from './components/demos/HemodynamicsDemo';
import QualityAssuranceDemo from './components/demos/QualityAssuranceDemo';
import ResolutionDemo from './components/demos/ResolutionDemo';
import HarmonicsDemo from './components/demos/HarmonicsDemo';
import StudyPlanGenerator from './components/demos/StudyPlanGenerator';
import SPICourseView from './components/SPICourseView';
import { DemoModuleId } from './types';
import { COURSE_MODULES } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'demo' | 'spi-course'>('home');
  const [activeDemo, setActiveDemo] = useState<DemoModuleId>(null);

  const openModule = useCallback((moduleId: DemoModuleId) => {
    const moduleInfo = COURSE_MODULES.find(m => m.id === moduleId);
    if (!moduleInfo) return;

    if (!moduleInfo.isImplemented) {
      alert(`${moduleInfo.title} coming soon!\n\nThis will include:\n• Interactive animations\n• Step-by-step explanations\n• Practice exercises\n• Assessment tools`);
      return;
    }

    if (moduleId === 'spi-course') {
      setView('spi-course');
      setActiveDemo(null);
    } else {
      setActiveDemo(moduleId);
      setView('demo');
    }
  }, []);

  const closeView = useCallback(() => {
    setView('home');
    setActiveDemo(null);
  }, []);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeView();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeView]);


  const renderDemoContent = () => {
    switch (activeDemo) {
      case 'waves': return <WavesDemo />;
      case 'transducers': return <TransducersDemo />;
      case 'doppler': return <DopplerDemo />;
      case 'pulsed': return <PulsedWaveDemo />;
      case 'mock-exam': return <MockExam />;
      case 'artifacts': return <ArtifactsDemo />;
      case 'safety': return <SafetyDemo />;
      case 'hemodynamics': return <HemodynamicsDemo />;
      case 'qa': return <QualityAssuranceDemo />;
      case 'resolution': return <ResolutionDemo />;
      case 'harmonics': return <HarmonicsDemo />;
      case 'study-plan': return <StudyPlanGenerator />;
      default: return null;
    }
  };

  const activeModuleInfo = COURSE_MODULES.find(m => m.id === activeDemo);

  return (
    <div className="min-h-screen text-white overflow-x-hidden bg-gray-900">
      <FloatingParticles />
      
      {view === 'home' && (
        <>
          <Header />
          <main>
            <Hero />
            <CourseGrid onModuleClick={openModule} />
          </main>
          <Footer />
        </>
      )}

      {view === 'demo' && activeDemo && activeModuleInfo && (
        <DemoWindow title={`${activeModuleInfo.icon} ${activeModuleInfo.title}`} onClose={closeView}>
          {renderDemoContent()}
        </DemoWindow>
      )}

      {view === 'spi-course' && (
        <SPICourseView onClose={closeView} />
      )}
    </div>
  );
};

export default App;