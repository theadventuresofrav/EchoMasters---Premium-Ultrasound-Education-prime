import React from 'react';
import { DemoSection, DemoControls, ControlButton } from '../DemoWindow';

const QualityAssuranceDemo: React.FC = () => {
    return (
        <DemoSection
            title="Quality Assurance"
            description="Master QA procedures with step-by-step equipment testing protocols and measurement technique guides."
        >
            <div className="h-64 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent"></div>
                <div className="text-center z-10">
                    <div className="text-6xl mb-4 opacity-80">✅</div>
                    <h3 className="text-xl font-bold text-white mb-2">Phantom Testing</h3>
                    <p className="text-white/50 max-w-md mx-auto px-4">
                        Virtual phantom testing for axial/lateral resolution, dead zone, and sensitivity measurements is coming soon.
                    </p>
                </div>
            </div>
            <DemoControls>
                <ControlButton onClick={() => {}} secondary>
                    Start QA Protocol
                </ControlButton>
            </DemoControls>
        </DemoSection>
    );
};

export default QualityAssuranceDemo;