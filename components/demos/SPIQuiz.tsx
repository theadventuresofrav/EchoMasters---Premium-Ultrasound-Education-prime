
import React, { useState, useEffect } from 'react';
import { SPIModule, SPIQuizQuestion } from '../../types';
import { ControlButton } from '../DemoWindow';

const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

interface SPIQuizProps {
    module: SPIModule;
    onFinish: () => void;
}

const SPIQuiz: React.FC<SPIQuizProps> = ({ module, onFinish }) => {
    const [questions, setQuestions] = useState<SPIQuizQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    
    // AI Feedback State
    const [aiFeedback, setAiFeedback] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    useEffect(() => {
        setQuestions(shuffleArray(module.quiz.questions));
    }, [module]);

    const handleAnswerSelect = (option: string) => {
        if (isAnswered) return;
        setSelectedAnswer(option);
    };

    const handleSubmit = () => {
        if (!selectedAnswer) return;
        setIsAnswered(true);
        if (selectedAnswer === questions[currentQuestionIndex].correctAnswer) {
            setScore(s => s + 1);
        }
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(i => i + 1);
            setSelectedAnswer(null);
            setIsAnswered(false);
        } else {
            setIsFinished(true);
        }
    };

    const handleRestart = () => {
        setQuestions(shuffleArray(module.quiz.questions));
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setScore(0);
        setIsFinished(false);
        setAiFeedback(null);
        setIsAnalyzing(false);
    };

    const handleRequestAiReview = () => {
        setIsAnalyzing(true);
        
        // Simulate AI processing delay
        setTimeout(() => {
            const percentage = (score / questions.length) * 100;
            const randomTopic = module.topics[Math.floor(Math.random() * module.topics.length)];
            
            let feedback = "";
            
            if (percentage < 60) {
                feedback = `**Analysis:** Your score of ${Math.round(percentage)}% indicates some foundational gaps in ${module.title}.
                
**Strategy:** Focus heavily on "${randomTopic?.title || "Core Concepts"}".
**Action:** Review the key points section again and try to draw the concepts out (Visual learning). Retake this quiz only after a full review.`;
            } else if (percentage < 85) {
                 feedback = `**Analysis:** Good work! You have a solid grasp of ${module.title} (${Math.round(percentage)}%), but missed a few nuances.
                
**Strategy:** Skim "${randomTopic?.title || "Advanced Concepts"}" to catch the details you missed.
**Action:** Try explaining the incorrect answers to yourself aloud (Auditory reinforcement) to solidify the logic.`;
            } else {
                 feedback = `**Analysis:** Outstanding! You've mastered ${module.title} with ${Math.round(percentage)}%.
                
**Strategy:** You are ready to move to the next module.
**Action:** Challenge yourself by applying these concepts in the "Mock Exam" module which mixes topics. Teaching this to a peer would be your final mastery step.`;
            }
            
            setAiFeedback(feedback);
            setIsAnalyzing(false);
        }, 2000);
    };
    
    if (isFinished) {
        const percentage = Math.round((score / questions.length) * 100);
        const isPassing = percentage >= 70;

        return (
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10 flex flex-col items-center text-center max-w-2xl mx-auto animate-fadeIn">
                <h2 className="text-3xl font-bold text-yellow-400 mb-4">Quiz Complete!</h2>
                <p className="text-white/80 text-lg mb-4">You finished the quiz for "{module.title}".</p>
                
                {!aiFeedback && !isAnalyzing && (
                    <>
                        <div className={`text-6xl font-bold my-4 ${isPassing ? 'text-green-400' : 'text-red-400'}`}>
                            {percentage}%
                        </div>
                        <p className="text-white text-xl mb-8">
                            Your Score: <span className="font-bold">{score}</span> out of <span className="font-bold">{questions.length}</span> correct.
                        </p>
                    </>
                )}

                {isAnalyzing && (
                     <div className="my-8 flex flex-col items-center">
                        <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="text-yellow-400 font-mono animate-pulse">Analyzing performance patterns...</p>
                    </div>
                )}

                {aiFeedback && (
                    <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 border border-purple-500/30 p-6 rounded-xl text-left w-full mb-8 animate-fadeIn">
                        <div className="flex items-center gap-2 mb-4">
                             <span className="text-2xl">🤖</span>
                             <h3 className="text-xl font-bold text-purple-300">AI Performance Review</h3>
                        </div>
                        <div className="prose prose-invert prose-p:text-white/90 prose-strong:text-purple-300 whitespace-pre-wrap">
                            {aiFeedback}
                        </div>
                    </div>
                )}

                <div className="flex gap-4 flex-wrap justify-center">
                    {!aiFeedback && !isAnalyzing && (
                         <ControlButton onClick={handleRequestAiReview}>
                            ✨ Get AI Review
                        </ControlButton>
                    )}
                    <ControlButton onClick={handleRestart} secondary={!aiFeedback}>Take Again</ControlButton>
                    <ControlButton onClick={onFinish} secondary>Back to Module</ControlButton>
                </div>
            </div>
        );
    }
    
    if (questions.length === 0) {
        return <div>Loading quiz...</div>;
    }

    const currentQuestion = questions[currentQuestionIndex];
    const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;

    return (
        <div className="bg-white/5 rounded-2xl p-6 sm:p-8 border border-white/10 max-w-3xl mx-auto">
             <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-yellow-400">{module.title} Quiz</span>
                    <span className="text-sm text-white/70">{currentQuestionIndex + 1} / {questions.length}</span>
                </div>
                <div className="w-full bg-black/50 rounded-full h-2.5">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progressPercentage}%` }}></div>
                </div>
            </div>

            <h3 className="text-xl font-semibold text-white mb-6 min-h-[4rem]">{currentQuestion.questionText}</h3>
            
            <div className="space-y-3 mb-6">
                {currentQuestion.options.map((option, index) => {
                    let optionClass = "border-white/20 bg-white/10 hover:bg-white/20";
                    if (isAnswered) {
                        if (option === currentQuestion.correctAnswer) {
                            optionClass = "border-green-500 bg-green-500/20";
                        } else if (option === selectedAnswer) {
                            optionClass = "border-red-500 bg-red-500/20";
                        } else {
                             optionClass = "border-white/20 bg-white/10 opacity-60";
                        }
                    } else if (option === selectedAnswer) {
                        optionClass = "border-yellow-400 bg-yellow-400/20";
                    }

                    return (
                        <button 
                            key={index}
                            onClick={() => handleAnswerSelect(option)}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${optionClass}`}
                            disabled={isAnswered}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>

            {isAnswered && (
                <div className="bg-black/40 p-4 rounded-lg mb-6 border border-white/10">
                    <h4 className="font-bold text-lg mb-2 text-yellow-300">Explanation</h4>
                    <p className="text-white/80">{currentQuestion.explanation}</p>
                </div>
            )}

            <div className="flex justify-end">
                {!isAnswered ? (
                     <ControlButton onClick={handleSubmit} secondary={!selectedAnswer}>
                        Submit
                    </ControlButton>
                ) : (
                    <ControlButton onClick={handleNext}>
                       {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next'}
                    </ControlButton>
                )}
            </div>
        </div>
    );
};

export default SPIQuiz;
