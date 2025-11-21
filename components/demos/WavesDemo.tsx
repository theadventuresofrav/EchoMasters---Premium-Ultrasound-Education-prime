
import React, { useState, useEffect, useRef } from 'react';
import { DemoSection, DemoControls, ControlButton } from '../DemoWindow';

const WavesDemo: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(true);
    const [frequency, setFrequency] = useState(2); // Relative frequency factor
    const [amplitude, setAmplitude] = useState(40); // Pixels
    const [speed, setSpeed] = useState(2); // Relative speed factor

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const phaseRef = useRef(0);
    const animationFrameRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const render = () => {
            // Update phase
            if (isPlaying) {
                phaseRef.current += speed * 0.05;
            }

            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const width = canvas.width;
            const height = canvas.height;
            const centerY = height / 2;
            
            // Grid/Axis
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.lineWidth = 1;
            ctx.moveTo(0, centerY);
            ctx.lineTo(width, centerY);
            ctx.stroke();

            // Wave Parameters
            const wavelength = 200 / frequency; // Base wavelength modified by frequency
            const k = (2 * Math.PI) / wavelength; // Wave number
            
            // Draw Sine Wave Guide (Visual representation of the wave path)
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(255, 215, 0, 0.2)'; // Low opacity gold
            ctx.lineWidth = 2;
            for (let x = 0; x <= width; x += 2) {
                const y = centerY + Math.sin(k * x - phaseRef.current) * amplitude;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Draw Particles
            const particleCount = 40;
            const spacing = width / particleCount;

            for (let i = 0; i <= particleCount; i++) {
                const xBase = i * spacing;
                // Calculate y position based on sine wave equation
                const y = centerY + Math.sin(k * xBase - phaseRef.current) * amplitude;

                // Draw Particle
                ctx.beginPath();
                ctx.fillStyle = '#FFD700'; // Gold
                ctx.arc(xBase, y, 4, 0, Math.PI * 2);
                ctx.fill();

                // Glow effect
                ctx.shadowColor = '#FFD700';
                ctx.shadowBlur = 10;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
            
            animationFrameRef.current = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameRef.current);
        };
    }, [isPlaying, frequency, amplitude, speed]);

    const resetDefaults = () => {
        setFrequency(2);
        setAmplitude(40);
        setSpeed(2);
        setIsPlaying(true);
    };

    return (
        <DemoSection
            title="Wave Propagation"
            description="Sound waves oscillate particles within a medium. While sound is longitudinal, this sinusoidal visualization demonstrates the relationship between particle displacement (Amplitude), the rate of oscillation (Frequency), and how fast the energy travels (Propagation Speed)."
        >
            <div className="bg-black/40 rounded-xl border border-white/10 overflow-hidden relative h-64 flex items-center justify-center shadow-inner">
                <canvas 
                    ref={canvasRef} 
                    width={800} 
                    height={256} 
                    className="w-full h-full object-contain"
                />
                <div className="absolute bottom-3 right-4 text-xs text-white/40 font-mono bg-black/20 px-2 py-1 rounded">
                    y = A · sin(kx - ωt)
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 bg-white/5 p-5 rounded-xl border border-white/5">
                {/* Frequency Control */}
                <div className="space-y-3">
                    <div className="flex justify-between text-sm items-center">
                        <span className="text-white/70 font-medium">Frequency</span>
                        <span className="text-yellow-400 font-mono bg-yellow-400/10 px-2 py-0.5 rounded text-xs">
                            {frequency.toFixed(1)}x
                        </span>
                    </div>
                    <input 
                        type="range" min="0.5" max="5" step="0.1" 
                        value={frequency} 
                        onChange={(e) => setFrequency(parseFloat(e.target.value))}
                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-yellow-400 hover:bg-white/20 transition-colors"
                    />
                </div>

                {/* Amplitude Control */}
                <div className="space-y-3">
                    <div className="flex justify-between text-sm items-center">
                        <span className="text-white/70 font-medium">Amplitude</span>
                        <span className="text-yellow-400 font-mono bg-yellow-400/10 px-2 py-0.5 rounded text-xs">
                            {amplitude} px
                        </span>
                    </div>
                    <input 
                        type="range" min="10" max="100" step="1" 
                        value={amplitude} 
                        onChange={(e) => setAmplitude(parseFloat(e.target.value))}
                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-yellow-400 hover:bg-white/20 transition-colors"
                    />
                </div>

                {/* Speed Control */}
                <div className="space-y-3">
                    <div className="flex justify-between text-sm items-center">
                        <span className="text-white/70 font-medium">Propagation Speed</span>
                        <span className="text-yellow-400 font-mono bg-yellow-400/10 px-2 py-0.5 rounded text-xs">
                            {speed.toFixed(1)}x
                        </span>
                    </div>
                    <input 
                        type="range" min="0" max="10" step="0.5" 
                        value={speed} 
                        onChange={(e) => setSpeed(parseFloat(e.target.value))}
                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-yellow-400 hover:bg-white/20 transition-colors"
                    />
                </div>
            </div>

            <DemoControls>
                <ControlButton onClick={() => setIsPlaying(!isPlaying)}>
                    {isPlaying ? 'Pause Simulation' : 'Resume Simulation'}
                </ControlButton>
                <ControlButton onClick={resetDefaults} secondary>
                    Reset Parameters
                </ControlButton>
            </DemoControls>
        </DemoSection>
    );
};

export default WavesDemo;
