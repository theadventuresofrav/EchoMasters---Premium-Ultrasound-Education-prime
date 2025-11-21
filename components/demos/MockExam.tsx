
import React, { useState, useEffect } from 'react';
import { MOCK_EXAM_QUESTIONS } from '../../constants/questions';
import { AIQuizQuestion } from '../../types';
import { ControlButton } from '../DemoWindow';

const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

const MockExam: React.FC = () => {
    const [examState, setExamState] = useState<'not_started' | 'in_progress' | 'finished'>('not_started');
    const [questions, setQuestions] = useState<AIQuizQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);

    const handleStart = () => {
        setQuestions(shuffleArray(MOCK_EXAM_QUESTIONS));
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setScore(0);
        setExamState('in_progress');
    };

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
            setExamState('finished');
        }
    };
    
    if (examState === 'not_started') {
        return (
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10 flex flex-col items-center text-center">
                <h2 className="text-3xl font-bold text-yellow-400 mb-4">SPI Mock Exam</h2>
                <p className="text-white/80 mb-8 max-w-lg">
                    Test your understanding of ultrasound physics with a randomized exam covering key topics. Get immediate feedback with detailed explanations to sharpen your knowledge.
                </p>
                <ControlButton onClick={handleStart}>Start Exam</ControlButton>
            </div>
        );
    }
    
     if (examState === 'finished') {
        const percentage = Math.round((score / questions.length) * 100);
        const isPassing = percentage >= 70;

        return (
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10 flex flex-col items-center text-center">
                <h2 className="text-3xl font-bold text-yellow-400 mb-4">Exam Complete!</h2>
                <p className="text-white/80 text-lg mb-4">You have completed the mock exam.</p>
                <div className={`text-6xl font-bold my-4 ${isPassing ? 'text-green-400' : 'text-red-400'}`}>
                    {percentage}%
                </div>
                <p className="text-white text-xl mb-8">
                    Your Score: <span className="font-bold">{score}</span> out of <span className="font-bold">{questions.length}</span> correct.
                </p>
                <ControlButton onClick={handleStart}>Take Again</ControlButton>
            </div>
        );
    }

    const currentQuestion = questions[currentQuestionIndex];
    const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;

    return (
        <div className="bg-white/5 rounded-2xl p-6 sm:p-8 border border-white/10">
            {/* Progress Bar and Counter */}
            <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-yellow-400">Progress</span>
                    <span className="text-sm text-white/70">{currentQuestionIndex + 1} / {questions.length}</span>
                </div>
                <div className="w-full bg-black/50 rounded-full h-2.5">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progressPercentage}%` }}></div>
                </div>
            </div>

            {/* Question */}
            <h3 className="text-xl font-semibold text-white mb-6 min-h-[6rem]">{currentQuestion.question}</h3>
            
            {/* Options */}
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

            {/* Explanation */}
            {isAnswered && (
                <div className="bg-black/40 p-4 rounded-lg mb-6 border border-white/10">
                    <h4 className="font-bold text-lg mb-2">Explanation</h4>
                    <p className="text-white/80">{currentQuestion.explanation}</p>
                </div>
            )}

            {/* Controls */}
            <div className="flex justify-end">
                {!isAnswered ? (
                     <ControlButton onClick={handleSubmit} secondary={!selectedAnswer}>
                        Submit Answer
                    </ControlButton>
                ) : (
                    <ControlButton onClick={handleNext}>
                       {currentQuestionIndex === questions.length - 1 ? 'Finish Exam' : 'Next Question'}
                    </ControlButton>
                )}
            </div>
        </div>
    );
};

export default MockExam;
