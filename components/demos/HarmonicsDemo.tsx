import React from 'react';
import { DemoSection, DemoControls, ControlButton } from '../DemoWindow';

const HarmonicsDemo: React.FC = () => {
    return (
        <DemoSection
            title="Harmonic Imaging"
            description="Explore harmonic imaging with frequency spectrum analyzers and contrast enhancement visualizations."
        >
            <div className="h-64 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 relative overflow-hidden">
                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-pink-500/20 via-transparent to-transparent"></div>
                <div className="text-center z-10">
                    <div className="text-6xl mb-4 opacity-80">🎵</div>
                    <h3 className="text-xl font-bold text-white mb-2">Non-Linear Propagation</h3>
                    <p className="text-white/50 max-w-md mx-auto px-4">
                        Visualizations of fundamental vs. harmonic frequencies and tissue harmonic generation are coming soon.
                    </p>
                </div>
            </div>
            <DemoControls>
                <ControlButton onClick={() => {}} secondary>
                    Toggle Harmonics
                </ControlButton>
            </DemoControls>
        </DemoSection>
    );
};

export default HarmonicsDemo;