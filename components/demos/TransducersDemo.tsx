
import React, { useState } from 'react';
import { DemoSection, DemoControls, ControlButton } from '../DemoWindow';

const TransducersDemo: React.FC = () => {
    const [isVibrating, setIsVibrating] = useState(true);
    const [frequency, setFrequency] = useState(0.3);

    const crystals = Array.from({ length: 8 });
    const frequencies = [0.1, 0.3, 0.5];

    const changeFrequency = () => {
        const currentIndex = frequencies.indexOf(frequency);
        const nextIndex = (currentIndex + 1) % frequencies.length;
        setFrequency(frequencies[nextIndex]);
    };

    return (
        <DemoSection
            title="Piezoelectric Crystal Vibration"
            description="Piezoelectric crystals convert electrical energy to mechanical vibrations, generating acoustic waves."
        >
            <div className="h-48 bg-gradient-to-r from-yellow-400/10 to-red-400/10 rounded-xl flex items-center justify-center">
                <div className="flex flex-col gap-2">
                    {crystals.map((_, i) => (
                        <div
                            key={i}
                            className="w-20 h-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded animate-crystalVibration"
                            style={{
                                animationPlayState: isVibrating ? 'running' : 'paused',
                                animationDuration: `${frequency}s`,
                                animationDelay: `${i * 0.05}s`
                            }}
                        />
                    ))}
                </div>
            </div>
            <DemoControls>
                <ControlButton onClick={() => setIsVibrating(!isVibrating)}>
                    {isVibrating ? 'Stop' : 'Start'}
                </ControlButton>
                <ControlButton onClick={changeFrequency} secondary>
                    Change Frequency ({frequency}s)
                </ControlButton>
            </DemoControls>
        </DemoSection>
    );
};

export default TransducersDemo;
