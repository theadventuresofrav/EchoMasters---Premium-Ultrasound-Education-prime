
export type DemoModuleId = 
  | 'waves'
  | 'transducers'
  | 'doppler'
  | 'pulsed'
  | 'artifacts'
  | 'safety'
  | 'hemodynamics'
  | 'qa'
  | 'resolution'
  | 'harmonics'
  | 'mock-exam'
  | 'spi-course'
  | 'study-plan'
  | null;

export interface CourseModuleInfo {
  id: DemoModuleId;
  badge: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  isImplemented: boolean;
}

export interface AIQuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface SPIQuizQuestion {
  id: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface SPITopic {
  id: string;
  title: string;
  content: string;
  keyPoints: string[];
  examFocus: string;
}

export interface SPIModule {
  id: string;
  title: string;
  description: string;
  learningObjectives: string[];
  topics: SPITopic[];
  quiz: {
    questions: SPIQuizQuestion[];
  };
}

export interface SPICourse {
  id: string;
  title: string;
  description: string;
  modules: SPIModule[];
}