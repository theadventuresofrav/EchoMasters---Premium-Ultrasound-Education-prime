import React from 'react';
import { DemoSection, DemoControls, ControlButton } from '../DemoWindow';

const ResolutionDemo: React.FC = () => {
    return (
        <DemoSection
            title="Axial & Lateral Resolution"
            description="Understand resolution concepts through precise beam width demonstrations and target separation exercises."
        >
            <div className="h-64 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 relative overflow-hidden">
                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-500/20 via-transparent to-transparent"></div>
                <div className="text-center z-10">
                    <div className="text-6xl mb-4 opacity-80">🔍</div>
                    <h3 className="text-xl font-bold text-white mb-2">Resolution Limits</h3>
                    <p className="text-white/50 max-w-md mx-auto px-4">
                        Interactive LARRD and LATA resolution visualizations with adjustable frequency and beam width controls are being built.
                    </p>
                </div>
            </div>
            <DemoControls>
                <ControlButton onClick={() => {}} secondary>
                    Adjust Frequency
                </ControlButton>
            </DemoControls>
        </DemoSection>
    );
};

export default ResolutionDemo;