
import React, { useState } from 'react';
import { spiCoursesExpanded } from '../constants/spiCoursesExpanded';
import { SPIModule, SPITopic } from '../types';
import SPIQuiz from './demos/SPIQuiz';
import { WaveTypesVisual, WaveParametersVisual, PulsePropertiesVisual, TimingParametersVisual, SoundFoundationVisual } from './demos/TopicVisuals';
import { useNarrator } from '../utils/audio';

const course = spiCoursesExpanded.courses[0];

const SPICourseView: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [selectedModule, setSelectedModule] = useState<SPIModule | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<SPITopic | null>(null);
  const [activeQuizModule, setActiveQuizModule] = useState<SPIModule | null>(null);

  const handleModuleSelect = (module: SPIModule) => {
    setSelectedModule(module);
    setSelectedTopic(null); // Reset topic when new module is selected
    setActiveQuizModule(null);
  };
  
  const handleTopicSelect = (topic: SPITopic) => {
      setSelectedTopic(topic);
      setActiveQuizModule(null);
  }

  const handleStartQuiz = (module: SPIModule) => {
    setSelectedTopic(null);
    setActiveQuizModule(module);
  }

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-full md:w-1/4 flex-shrink-0 bg-black/30 border-r border-white/10 flex flex-col">
        <div className="p-4 border-b border-white/10">
          <h2 className="text-xl font-bold text-yellow-400">SPI Curriculum</h2>
          <button onClick={onClose} className="text-sm text-white/60 hover:text-yellow-400 mt-1">&larr; Back to Home</button>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {course.modules.map(module => (
            <div key={module.id}>
              <button 
                onClick={() => handleModuleSelect(module)} 
                className={`w-full text-left p-3 rounded-lg font-semibold transition-colors ${selectedModule?.id === module.id ? 'bg-yellow-400/20 text-yellow-300' : 'hover:bg-white/10'}`}
              >
                {module.title}
              </button>
              {selectedModule?.id === module.id && (
                <div className="pl-4 mt-2 space-y-1 border-l-2 border-yellow-400/30">
                  {module.topics.map(topic => (
                    <button 
                      key={topic.id}
                      onClick={() => handleTopicSelect(topic)}
                      className={`w-full text-left p-2 rounded-md text-sm transition-colors ${selectedTopic?.id === topic.id ? 'bg-white/20 text-white' : 'text-white/70 hover:bg-white/10'}`}
                    >
                      {topic.title}
                    </button>
                  ))}
                   <button 
                      onClick={() => handleStartQuiz(module)}
                      className={`w-full text-left p-2 rounded-md text-sm font-bold transition-colors ${activeQuizModule?.id === module.id ? 'bg-green-500/30 text-green-300' : 'text-green-400/80 hover:bg-green-500/20'}`}
                    >
                      Start Quiz
                    </button>
                </div>
              )}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 sm:p-10">
        {activeQuizModule ? (
            <SPIQuiz module={activeQuizModule} onFinish={() => setActiveQuizModule(null)} />
        ) : selectedTopic ? (
          <TopicContent topic={selectedTopic} />
        ) : selectedModule ? (
          <ModuleOverview module={selectedModule} onStartQuiz={() => handleStartQuiz(selectedModule)} />
        ) : (
          <CourseWelcome />
        )}
      </main>
    </div>
  );
};

const CourseWelcome: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-4">{course.title}</h1>
        <p className="text-lg text-white/70 max-w-2xl">{course.description}</p>
        <p className="mt-8 text-white/60">&larr; Select a module from the sidebar to begin your learning journey.</p>
    </div>
);

const ModuleOverview: React.FC<{module: SPIModule, onStartQuiz: () => void}> = ({ module, onStartQuiz }) => (
    <div>
        <h2 className="text-3xl font-bold text-white mb-2">{module.title}</h2>
        <p className="text-lg text-white/70 mb-6">{module.description}</p>
        <div className="bg-white/5 p-6 rounded-lg border border-white/10">
            <h3 className="text-xl font-semibold text-yellow-400 mb-4">Learning Objectives</h3>
            <ul className="space-y-2 list-disc list-inside text-white/80">
                {module.learningObjectives.map((obj, i) => <li key={i}>{obj}</li>)}
            </ul>
        </div>
        <div className="mt-8">
             <button onClick={onStartQuiz} className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 bg-gradient-to-r from-green-400 to-emerald-500 text-black hover:shadow-lg hover:shadow-green-400/20 hover:-translate-y-0.5">
                Start Module Quiz
            </button>
        </div>
    </div>
);

const TopicContent: React.FC<{ topic: SPITopic }> = ({ topic }) => {
    const { isSpeaking, play } = useNarrator();

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-start mb-6 border-b-2 border-yellow-400/30 pb-3">
                <h2 className="text-3xl font-bold text-white">{topic.title}</h2>
                <button 
                    onClick={() => play(topic.content)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${isSpeaking ? 'bg-red-500/20 text-red-400 animate-pulse' : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                    {isSpeaking ? '🔊 Playing...' : '🔈 Listen to Lesson'}
                </button>
            </div>

            {/* Interactive Visuals Conditional Rendering */}
            {topic.id === '1-1' && <WaveTypesVisual />}
            {topic.id === '1-2' && <WaveParametersVisual />}
            {topic.id === '1-3' && <TimingParametersVisual />}
            {topic.id === '1-4' && <PulsePropertiesVisual />}
            {topic.id === '1-5' && <SoundFoundationVisual />}

            <div className="prose prose-invert prose-p:text-white/80 prose-headings:text-yellow-400 prose-strong:text-yellow-300 whitespace-pre-wrap text-lg leading-relaxed">
                {topic.content}
            </div>
            
            <div className="mt-10 bg-black/30 p-6 rounded-lg border border-yellow-400/20">
                <h3 className="text-xl font-bold text-yellow-400 mb-3">Key Points</h3>
                <ul className="space-y-2 list-disc list-inside text-white/90">
                    {topic.keyPoints.map((point, i) => <li key={i}>{point}</li>)}
                </ul>
            </div>
            <div className="mt-6 bg-red-500/10 p-6 rounded-lg border border-red-500/20">
                <h3 className="text-xl font-bold text-red-300 mb-3">Exam Focus</h3>
                <p className="text-white/90">{topic.examFocus}</p>
            </div>
        </div>
    );
};


export default SPICourseView;
