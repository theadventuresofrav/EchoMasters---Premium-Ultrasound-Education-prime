
import React, { useState, useRef, useEffect } from 'react';
import { DemoSection, DemoControls, ControlButton } from '../DemoWindow';

// --- Types for the Generator ---

type LearningStyle = 'Visual' | 'Auditory' | 'Reading' | 'Kinesthetic';
type ZodiacSign = 'Aries' | 'Taurus' | 'Gemini' | 'Cancer' | 'Leo' | 'Virgo' | 'Libra' | 'Scorpio' | 'Sagittarius' | 'Capricorn' | 'Aquarius' | 'Pisces';
type ChineseZodiac = 'Rat' | 'Ox' | 'Tiger' | 'Rabbit' | 'Dragon' | 'Snake' | 'Horse' | 'Goat' | 'Monkey' | 'Rooster' | 'Dog' | 'Pig';

interface UserProfile {
  name: string;
  dob: string; // YYYY-MM-DD
  learningScores: Record<LearningStyle, number>;
  calculated: {
    lifePath: number;
    zodiac: ZodiacSign;
    chineseZodiac: ChineseZodiac;
    primaryStyle: LearningStyle;
  } | null;
}

interface GeneratedLesson {
  title: string;
  format: string;
  strategy: string;
  modules: string[];
}

// --- Logic Engines ---

const calculateLifePath = (dob: string): number => {
  const digits = dob.replace(/-/g, '').split('').map(Number);
  let sum = digits.reduce((a, b) => a + b, 0);
  
  while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
    sum = sum.toString().split('').map(Number).reduce((a, b) => a + b, 0);
  }
  return sum;
};

const getZodiacSign = (dateString: string): ZodiacSign => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1;

    if ((month == 1 && day <= 20) || (month == 12 && day >=22)) return "Capricorn";
    if ((month == 1 && day >= 21) || (month == 2 && day <= 18)) return "Aquarius";
    if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) return "Pisces";
    if ((month == 3 && day >= 21) || (month == 4 && day <= 20)) return "Aries";
    if ((month == 4 && day >= 21) || (month == 5 && day <= 20)) return "Taurus";
    if ((month == 5 && day >= 21) || (month == 6 && day <= 21)) return "Gemini";
    if ((month == 6 && day >= 22) || (month == 7 && day <= 22)) return "Cancer";
    if ((month == 7 && day >= 23) || (month == 8 && day <= 23)) return "Leo";
    if ((month == 8 && day >= 24) || (month == 9 && day <= 23)) return "Virgo";
    if ((month == 9 && day >= 24) || (month == 10 && day <= 23)) return "Libra";
    if ((month == 10 && day >= 24) || (month == 11 && day <= 22)) return "Scorpio";
    if ((month == 11 && day >= 23) || (month == 12 && day <= 21)) return "Sagittarius";
    return "Capricorn";
};

const getChineseZodiac = (year: number): ChineseZodiac => {
    const animals: ChineseZodiac[] = ['Monkey', 'Rooster', 'Dog', 'Pig', 'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat'];
    return animals[year % 12];
};

// --- Component ---

const StudyPlanGenerator: React.FC = () => {
  const [step, setStep] = useState<'intake' | 'quiz' | 'processing' | 'results'>('intake');
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [lessonPlan, setLessonPlan] = useState<GeneratedLesson | null>(null);

  // VARK Quiz Data
  const questions = [
    {
      q: "When learning a new ultrasound machine, you prefer to:",
      a: [
        { text: "Look at diagrams and the screen layout", style: "Visual" },
        { text: "Listen to an expert explain it", style: "Auditory" },
        { text: "Read the manual", style: "Reading" },
        { text: "Start pressing buttons and scanning", style: "Kinesthetic" }
      ]
    },
    {
      q: "To remember physics formulas, you:",
      a: [
        { text: "Picture the equation in your mind", style: "Visual" },
        { text: "Repeat them aloud to yourself", style: "Auditory" },
        { text: "Write them down multiple times", style: "Reading" },
        { text: "Use them in practice problems", style: "Kinesthetic" }
      ]
    },
    {
      q: "What distracts you most while studying?",
      a: [
        { text: "Messy environments", style: "Visual" },
        { text: "Background noise", style: "Auditory" },
        { text: "Small text or bad formatting", style: "Reading" },
        { text: "Sitting still for too long", style: "Kinesthetic" }
      ]
    }
  ];

  const handleIntakeSubmit = () => {
    if (name && dob) setStep('quiz');
  };

  const handleQuizAnswer = (style: string) => {
    const styleIndex = ['Visual', 'Auditory', 'Reading', 'Kinesthetic'].indexOf(style);
    setQuizAnswers([...quizAnswers, styleIndex]);
    
    if (quizAnswers.length + 1 === questions.length) {
      generateProfile(style);
    }
  };

  const generateProfile = (lastStyle: string) => {
    setStep('processing');
    
    // Process Quiz
    const scores: Record<LearningStyle, number> = { Visual: 0, Auditory: 0, Reading: 0, Kinesthetic: 0 };
    const allAnswers = [...quizAnswers, ['Visual', 'Auditory', 'Reading', 'Kinesthetic'].indexOf(lastStyle)];
    
    // Map numeric indices back to styles for scoring (simple tally)
    const map = ['Visual', 'Auditory', 'Reading', 'Kinesthetic'];
    allAnswers.forEach(idx => {
        scores[map[idx] as LearningStyle]++;
    });

    const primaryStyle = Object.entries(scores).reduce((a, b) => a[1] > b[1] ? a : b)[0] as LearningStyle;

    // Process Numerology/Astrology
    const dateObj = new Date(dob);
    const lp = calculateLifePath(dob);
    const zodiac = getZodiacSign(dob);
    const cZodiac = getChineseZodiac(dateObj.getFullYear());

    const userProfile: UserProfile = {
      name,
      dob,
      learningScores: scores,
      calculated: {
        lifePath: lp,
        zodiac,
        chineseZodiac: cZodiac,
        primaryStyle
      }
    };

    setProfile(userProfile);

    // Artificial delay for "AI Processing" effect
    setTimeout(() => {
      generateLessonPlan(userProfile);
      setStep('results');
    }, 2000);
  };

  const generateLessonPlan = (user: UserProfile) => {
    if (!user.calculated) return;
    
    const { lifePath, primaryStyle, zodiac } = user.calculated;
    
    let strategy = "";
    let format = "";
    let modules = [];

    // Numerology Logic Matrix
    if ([1, 8, 22].includes(lifePath)) {
        strategy = "Your Life Path suggests you are a leader and achiever. You prefer efficiency and clear goals.";
        modules = ["Mock Exam (Challenge Mode)", "Hemodynamics (Complex Systems)"];
    } else if ([4, 6].includes(lifePath)) {
        strategy = "Your Life Path indicates a love for structure, detail, and stability. You learn best with step-by-step foundations.";
        modules = ["Pulsed Wave (Timing Diagrams)", "Quality Assurance (Protocols)"];
    } else if ([3, 5].includes(lifePath)) {
        strategy = "Your Life Path suggests you are dynamic and creative. You need variety and hate boredom.";
        modules = ["Doppler Effect (Interactive)", "Artifacts (Visual Puzzle Solving)"];
    } else if ([7, 9, 11, 33].includes(lifePath)) {
        strategy = "Your Life Path indicates you are a deep thinker and intuitive learner. You want to understand the 'why' behind the physics.";
        modules = ["Waves & Sound (Core Theory)", "Safety (Bioeffects & Ethics)"];
    } else { // 2
        strategy = "Your Life Path suggests you are cooperative and detail-oriented. You thrive on connecting concepts.";
        modules = ["Resolution (Fine Details)", "Transducers (Component Interaction)"];
    }

    // Learning Style Logic Overlay
    if (primaryStyle === 'Visual') {
        format = "Visual-heavy: Focus on diagrams, animations, and color-coding flows.";
    } else if (primaryStyle === 'Auditory') {
        format = "Auditory: Read explanations aloud, use mnemonics, and discuss concepts.";
    } else if (primaryStyle === 'Kinesthetic') {
        format = "Hands-on: Use the interactive sliders in simulations. manipulate variables to see cause-and-effect.";
    } else {
        format = "Reading/Writing: Focus on the text descriptions, take notes, and rewrite definitions.";
    }

    setLessonPlan({
        title: `Personalized SPI Strategy for ${user.name}`,
        format,
        strategy,
        modules
    });
  };

  return (
    <DemoSection
      title="AI Automated Lesson Generation System"
      description="This system analyzes your cognitive profile using Numerology, Astrology, and Learning Style logic to generate a custom study plan tailored to your unique brain."
    >
      <div className="min-h-[400px] flex flex-col items-center justify-center">
        
        {step === 'intake' && (
          <div className="w-full max-w-md bg-white/5 p-8 rounded-xl border border-white/10 animate-fadeIn">
            <h3 className="text-xl font-bold text-yellow-400 mb-6 text-center">Student Profile Intake</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-white/70 mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/40 border border-white/20 rounded-lg p-3 text-white focus:border-yellow-400 focus:outline-none transition-colors"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-1">Date of Birth</label>
                <input 
                  type="date" 
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full bg-black/40 border border-white/20 rounded-lg p-3 text-white focus:border-yellow-400 focus:outline-none transition-colors"
                />
              </div>
              <ControlButton onClick={handleIntakeSubmit} secondary={!name || !dob}>
                Start Assessment
              </ControlButton>
            </div>
          </div>
        )}

        {step === 'quiz' && (
           <div className="w-full max-w-lg bg-white/5 p-8 rounded-xl border border-white/10 animate-fadeIn">
             <div className="mb-6 flex justify-between items-center">
                <h3 className="text-xl font-bold text-yellow-400">Learning Style Analysis</h3>
                <span className="text-xs text-white/50">Question {quizAnswers.length + 1} of {questions.length}</span>
             </div>
             
             <p className="text-lg mb-6">{questions[quizAnswers.length].q}</p>
             
             <div className="grid grid-cols-1 gap-3">
                {questions[quizAnswers.length].a.map((opt, i) => (
                    <button
                        key={i}
                        onClick={() => handleQuizAnswer(opt.style)}
                        className="text-left p-4 rounded-lg bg-white/10 border border-white/10 hover:bg-yellow-400/20 hover:border-yellow-400/50 transition-all"
                    >
                        {opt.text}
                    </button>
                ))}
             </div>
           </div>
        )}

        {step === 'processing' && (
            <div className="text-center animate-fadeIn">
                <div className="inline-block w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mb-6"></div>
                <h3 className="text-2xl font-bold text-white mb-2">Analyzing Profile...</h3>
                <div className="space-y-1 text-white/50 text-sm font-mono">
                    <p className="animate-pulse">Calculating Life Path Number...</p>
                    <p className="animate-pulse" style={{animationDelay: '0.5s'}}>Mapping Zodiac Charts...</p>
                    <p className="animate-pulse" style={{animationDelay: '1s'}}>Classifying Learning Vectors...</p>
                    <p className="animate-pulse" style={{animationDelay: '1.5s'}}>Generating Content Matrix...</p>
                </div>
            </div>
        )}

        {step === 'results' && profile && lessonPlan && (
             <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
                
                {/* Profile Card */}
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                    <h3 className="text-lg font-bold text-yellow-400 mb-4 border-b border-white/10 pb-2">Student Profile</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-white/60">Life Path Number</span>
                            <span className="text-2xl font-bold text-white bg-white/10 px-3 py-1 rounded-lg">{profile.calculated?.lifePath}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-white/60">Western Zodiac</span>
                            <span className="text-lg font-semibold text-purple-300">{profile.calculated?.zodiac}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-white/60">Chinese Zodiac</span>
                            <span className="text-lg font-semibold text-red-300">{profile.calculated?.chineseZodiac}</span>
                        </div>
                         <div className="flex items-center justify-between">
                            <span className="text-white/60">Dominant Style</span>
                            <span className="text-lg font-semibold text-green-300">{profile.calculated?.primaryStyle}</span>
                        </div>
                    </div>
                </div>

                {/* The Plan */}
                <div className="bg-gradient-to-br from-yellow-400/10 to-orange-500/10 rounded-xl p-6 border border-yellow-400/30">
                    <h3 className="text-lg font-bold text-white mb-4 border-b border-white/10 pb-2">{lessonPlan.title}</h3>
                    
                    <div className="mb-4">
                        <h4 className="text-sm font-bold text-yellow-400 uppercase tracking-wider mb-1">Strategy Engine</h4>
                        <p className="text-sm text-white/80 leading-relaxed">{lessonPlan.strategy}</p>
                    </div>

                    <div className="mb-4">
                        <h4 className="text-sm font-bold text-green-400 uppercase tracking-wider mb-1">Recommended Format</h4>
                        <p className="text-sm text-white/80 leading-relaxed">{lessonPlan.format}</p>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-2">Priority Modules</h4>
                        <div className="flex flex-wrap gap-2">
                            {lessonPlan.modules.map((mod, i) => (
                                <span key={i} className="bg-white/10 px-3 py-1 rounded-full text-sm border border-white/20">
                                    {mod}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2 flex justify-center mt-4">
                    <ControlButton onClick={() => {
                        setStep('intake');
                        setName('');
                        setDob('');
                        setQuizAnswers([]);
                    }} secondary>
                        Generate New Profile
                    </ControlButton>
                </div>

             </div>
        )}
      </div>
    </DemoSection>
  );
};

export default StudyPlanGenerator;
