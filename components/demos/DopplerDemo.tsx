
import React, { useState, useEffect } from 'react';
import { DemoSection, DemoControls, ControlButton } from '../DemoWindow';

const SoundWave: React.FC = () => (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute border-2 border-yellow-400/60 rounded-full animate-waveExpansion" />
    </div>
);


const DopplerDemo: React.FC = () => {
    const [direction, setDirection] = useState<'normal' | 'reverse'>('normal');
    const [speed, setSpeed] = useState(3);
    const [waves, setWaves] = useState<number[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            setWaves(w => [...w, Date.now()]);
        }, 500);
        return () => clearInterval(interval);
    }, []);

    const changeSpeed = () => {
        setSpeed(s => (s === 2 ? 5 : s - 1));
    };

    return (
        <DemoSection
            title="Frequency Shift Demonstration"
            description="Objects moving toward the transducer increase frequency, while objects moving away decrease frequency."
        >
            <div className="h-48 bg-gradient-to-r from-teal-400/10 to-red-400/10 rounded-xl relative flex items-center">
                <div className="absolute top-1/2 left-[10%] -translate-y-1/2 w-4 h-10 bg-gray-400 rounded-sm" />
                
                <div 
                    className="absolute top-1/2 -translate-y-1/2 w-8 h-8 bg-red-500 rounded-full animate-targetMovement"
                    style={{
                        animationDirection: direction,
                        animationDuration: `${speed}s`
                    }}
                />

                <div className="absolute left-[10%] top-0 h-full w-px">
                     {waves.map(w => <SoundWave key={w} />)}
                </div>
            </div>
            <DemoControls>
                <ControlButton onClick={() => setDirection(d => d === 'normal' ? 'reverse' : 'normal')}>
                    Reverse Direction
                </ControlButton>
                <ControlButton onClick={changeSpeed} secondary>
                    Change Speed ({speed}s)
                </ControlButton>
            </DemoControls>
        </DemoSection>
    );
};

export default DopplerDemo;
