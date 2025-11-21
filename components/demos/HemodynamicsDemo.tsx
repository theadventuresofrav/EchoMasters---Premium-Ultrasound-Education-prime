import React from 'react';
import { DemoSection, DemoControls, ControlButton } from '../DemoWindow';

const HemodynamicsDemo: React.FC = () => {
    return (
        <DemoSection
            title="Hemodynamics"
            description="Study blood flow dynamics with beautiful fluid simulations and vessel compliance demonstrations."
        >
            <div className="h-64 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 relative overflow-hidden">
                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-500/20 via-transparent to-transparent"></div>
                <div className="text-center z-10">
                    <div className="text-6xl mb-4 opacity-80">❤️</div>
                    <h3 className="text-xl font-bold text-white mb-2">Blood Flow Dynamics</h3>
                    <p className="text-white/50 max-w-md mx-auto px-4">
                        Interactive fluid dynamics simulations for laminar vs. turbulent flow and pressure gradients are in production.
                    </p>
                </div>
            </div>
            <DemoControls>
                <ControlButton onClick={() => {}} secondary>
                    Adjust Vessel Resistance
                </ControlButton>
            </DemoControls>
        </DemoSection>
    );
};

export default HemodynamicsDemo;