import React from 'react';
import { DemoSection, DemoControls, ControlButton } from '../DemoWindow';

const ArtifactsDemo: React.FC = () => {
    return (
        <DemoSection
            title="Imaging Artifacts"
            description="Identify and understand imaging artifacts through side-by-side comparisons and interactive troubleshooting guides."
        >
            <div className="h-64 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/20 via-transparent to-transparent"></div>
                <div className="text-center z-10">
                    <div className="text-6xl mb-4 opacity-80">🎨</div>
                    <h3 className="text-xl font-bold text-white mb-2">Artifacts Simulation</h3>
                    <p className="text-white/50 max-w-md mx-auto px-4">
                        Interactive demonstrations of reverberation, shadowing, enhancement, and mirror image artifacts are under development.
                    </p>
                </div>
            </div>
            <DemoControls>
                <ControlButton onClick={() => {}} secondary>
                    Select Artifact Type
                </ControlButton>
            </DemoControls>
        </DemoSection>
    );
};

export default ArtifactsDemo;