import React from 'react';
import { DemoSection, DemoControls, ControlButton } from '../DemoWindow';

const SafetyDemo: React.FC = () => {
    return (
        <DemoSection
            title="Bioeffects and Safety"
            description="Explore thermal and mechanical bioeffects with detailed tissue interaction models and safety protocol animations."
        >
            <div className="h-64 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-green-500/20 via-transparent to-transparent"></div>
                <div className="text-center z-10">
                    <div className="text-6xl mb-4 opacity-80">🛡️</div>
                    <h3 className="text-xl font-bold text-white mb-2">Safety Protocols</h3>
                    <p className="text-white/50 max-w-md mx-auto px-4">
                        Modules for Thermal Index (TI) and Mechanical Index (MI) monitoring and ALARA principle applications are coming soon.
                    </p>
                </div>
            </div>
            <DemoControls>
                <ControlButton onClick={() => {}} secondary>
                    View Safety Indices
                </ControlButton>
            </DemoControls>
        </DemoSection>
    );
};

export default SafetyDemo;