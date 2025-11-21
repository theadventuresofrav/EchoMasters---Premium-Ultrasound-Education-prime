
import React, { useState, useEffect, useRef } from 'react';

// --- Topic 1-1: Wave Types (Transverse vs Longitudinal) ---

export const WaveTypesVisual: React.FC = () => {
    const [waveType, setWaveType] = useState<'longitudinal' | 'transverse'>('longitudinal');
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const frameRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const particles: {x: number, y: number, basePathX: number, basePathY: number}[] = [];
        const rows = 8;
        const cols = 20;
        const spacingX = canvas.width / cols;
        const spacingY = canvas.height / rows;

        // Initialize particles grid
        for(let r=1; r<rows; r++) {
            for(let c=1; c<cols; c++) {
                particles.push({
                    x: c * spacingX,
                    y: r * spacingY,
                    basePathX: c * spacingX,
                    basePathY: r * spacingY
                });
            }
        }

        let time = 0;

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Background grid hint
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            for(let r=1; r<rows; r++) {
                ctx.moveTo(0, r*spacingY);
                ctx.lineTo(canvas.width, r*spacingY);
            }
            ctx.stroke();

            time += 0.05;

            // Draw Particles
            ctx.fillStyle = waveType === 'longitudinal' ? '#4ade80' : '#facc15'; // Green for Long, Yellow for Trans
            
            particles.forEach(p => {
                let offsetX = 0;
                let offsetY = 0;
                const frequency = 0.3;
                const amplitude = 15;
                const wavelength = 0.1;

                if (waveType === 'transverse') {
                    // Particles move Perpendicular (Y axis) to wave direction (X axis)
                    offsetY = Math.sin(time - p.basePathX * wavelength) * amplitude;
                } else {
                    // Particles move Parallel (X axis) to wave direction (X axis)
                    offsetX = Math.sin(time - p.basePathX * wavelength) * amplitude;
                }

                const x = p.basePathX + offsetX;
                const y = p.basePathY + offsetY;

                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fill();
            });

            // Draw Propagation Arrow
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(50, canvas.height - 20);
            ctx.lineTo(150, canvas.height - 20);
            ctx.lineTo(140, canvas.height - 25);
            ctx.moveTo(150, canvas.height - 20);
            ctx.lineTo(140, canvas.height - 15);
            ctx.stroke();
            ctx.fillStyle = 'white';
            ctx.font = '12px Inter';
            ctx.fillText('Wave Energy Direction', 50, canvas.height - 30);

            // Draw Particle Motion Arrow
            ctx.strokeStyle = waveType === 'longitudinal' ? '#4ade80' : '#facc15';
            const arrowX = canvas.width - 100;
            const arrowY = canvas.height - 20;
            ctx.beginPath();
            if (waveType === 'transverse') {
                // Up/Down arrow
                ctx.moveTo(arrowX, arrowY - 15);
                ctx.lineTo(arrowX, arrowY + 15);
                ctx.moveTo(arrowX, arrowY - 15); ctx.lineTo(arrowX - 5, arrowY - 10);
                ctx.moveTo(arrowX, arrowY + 15); ctx.lineTo(arrowX - 5, arrowY + 10);
            } else {
                // Left/Right arrow
                ctx.moveTo(arrowX - 15, arrowY);
                ctx.lineTo(arrowX + 15, arrowY);
                ctx.moveTo(arrowX - 15, arrowY); ctx.lineTo(arrowX - 10, arrowY - 5);
                ctx.moveTo(arrowX + 15, arrowY); ctx.lineTo(arrowX + 10, arrowY - 5);
            }
            ctx.stroke();
            ctx.fillStyle = waveType === 'longitudinal' ? '#4ade80' : '#facc15';
            ctx.fillText('Particle Motion', arrowX - 40, canvas.height - 45);


            frameRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => cancelAnimationFrame(frameRef.current);
    }, [waveType]);

    return (
        <div className="my-8 bg-black/40 border border-white/10 rounded-xl overflow-hidden">
            <div className="p-4 bg-white/5 border-b border-white/10 flex justify-between items-center">
                <h4 className="font-bold text-white">Interactive: Wave Types</h4>
                <div className="flex gap-2">
                    <button 
                        onClick={() => setWaveType('longitudinal')}
                        className={`px-3 py-1 rounded text-sm transition-colors ${waveType === 'longitudinal' ? 'bg-green-500 text-black font-bold' : 'bg-white/10 text-white'}`}
                    >
                        Longitudinal (Sound)
                    </button>
                    <button 
                        onClick={() => setWaveType('transverse')}
                        className={`px-3 py-1 rounded text-sm transition-colors ${waveType === 'transverse' ? 'bg-yellow-500 text-black font-bold' : 'bg-white/10 text-white'}`}
                    >
                        Transverse
                    </button>
                </div>
            </div>
            <div className="relative h-64 w-full flex items-center justify-center">
                <canvas ref={canvasRef} width={600} height={250} className="max-w-full h-full" />
            </div>
            <div className="p-4 bg-white/5 border-t border-white/10 text-sm text-white/70">
                {waveType === 'longitudinal' 
                    ? "In longitudinal waves (like sound), particles oscillate parallel to the energy transfer. Notice the compression (squeezed) and rarefaction (stretched) zones moving across." 
                    : "In transverse waves, particles oscillate perpendicular (90°) to the direction of energy transfer."}
            </div>
        </div>
    );
};

// --- Topic 1-2: Wave Parameters (Wavelength, Freq, Period, Amplitude) ---

export const WaveParametersVisual: React.FC = () => {
    const [frequency, setFrequency] = useState(2); // MHz
    const [amplitude, setAmplitude] = useState(50); // %
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const frameRef = useRef(0);
    
    // Constants for simulation
    const speedOfSound = 1540; // m/s
    
    // Derived values for display
    const wavelengthMm = (speedOfSound / (frequency * 1000000)) * 1000; // mm
    const periodUs = (1 / (frequency * 1000000)) * 1000000; // µs

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let phase = 0;
        
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const width = canvas.width;
            const height = canvas.height;
            const centerY = height / 2;
            
            // Draw Axis
            ctx.strokeStyle = 'rgba(255,255,255,0.2)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, centerY); ctx.lineTo(width, centerY);
            ctx.stroke();

            // Draw Sine Wave
            ctx.beginPath();
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#60a5fa'; // Blue-400

            const scaleFactor = 20; // Visual scaling for wavelength
            // Higher frequency = shorter wavelength visually
            const waveK = (frequency * 0.5); 
            
            for (let x = 0; x < width; x++) {
                const y = centerY + Math.sin((x * 0.05 * waveK) - phase) * (amplitude * 0.8);
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
            
            // Draw Amplitude Indicator
            const peakX = width / 2;
            const peakY = centerY - (amplitude * 0.8);
            ctx.strokeStyle = '#f87171'; // Red
            ctx.setLineDash([5, 3]);
            ctx.beginPath();
            ctx.moveTo(peakX, centerY);
            ctx.lineTo(peakX, peakY);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = '#f87171';
            if (amplitude > 20) ctx.fillText("Amplitude", peakX + 5, (centerY + peakY) / 2);

            // Draw Wavelength Indicator (approximate visual representation)
            // Find two peaks
            /* Visual only - not exact scale to the mm value but relative */
            
            phase += 0.05; // Move wave
            frameRef.current = requestAnimationFrame(animate);
        };
        animate();
        return () => cancelAnimationFrame(frameRef.current);
    }, [frequency, amplitude]);

    return (
        <div className="my-8 bg-black/40 border border-white/10 rounded-xl overflow-hidden">
            <div className="p-4 bg-white/5 border-b border-white/10">
                <h4 className="font-bold text-white">Interactive: Wave Parameters</h4>
            </div>
            
            <div className="flex flex-col md:flex-row">
                <div className="relative h-64 w-full md:w-2/3 bg-black/20">
                     <canvas ref={canvasRef} width={500} height={250} className="w-full h-full" />
                     <div className="absolute bottom-2 left-2 text-xs text-white/30 font-mono">Speed (c) = 1540 m/s (Constant)</div>
                </div>
                
                <div className="w-full md:w-1/3 p-6 bg-white/5 border-l border-white/10 flex flex-col justify-center gap-6">
                    {/* Frequency Control */}
                    <div>
                        <label className="flex justify-between text-sm text-white/80 mb-2">
                            <span>Frequency (Source)</span>
                            <span className="text-blue-400 font-bold">{frequency} MHz</span>
                        </label>
                        <input 
                            type="range" min="1" max="10" step="0.5"
                            value={frequency}
                            onChange={(e) => setFrequency(parseFloat(e.target.value))}
                            className="w-full accent-blue-400 bg-white/10 h-2 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>

                    {/* Amplitude Control */}
                    <div>
                        <label className="flex justify-between text-sm text-white/80 mb-2">
                            <span>Amplitude (Power)</span>
                            <span className="text-red-400 font-bold">{amplitude}%</span>
                        </label>
                        <input 
                            type="range" min="10" max="100" step="1"
                            value={amplitude}
                            onChange={(e) => setAmplitude(parseFloat(e.target.value))}
                            className="w-full accent-red-400 bg-white/10 h-2 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>

                    {/* Calculated Outputs */}
                    <div className="bg-black/40 p-4 rounded-lg space-y-3 border border-white/5">
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-white/60">Period (T)</span>
                            <span className="font-mono text-yellow-400">{periodUs.toFixed(3)} µs</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-white/60">Wavelength (λ)</span>
                            <span className="font-mono text-green-400">{wavelengthMm.toFixed(3)} mm</span>
                        </div>
                         <div className="text-xs text-white/40 pt-2 border-t border-white/10">
                            Notice: Increasing frequency decreases both Period and Wavelength.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Topic 1-3: PRF, PRP, DF ---

export const TimingParametersVisual: React.FC = () => {
    const [depth, setDepth] = useState(10); // cm
    const pulseDuration = 2; // us, fixed for simplification
    
    // Physics Calculations (13us rule)
    const prp = depth * 13; // us
    const prf = (1 / (prp * 0.000001)); // Hz
    const df = (pulseDuration / prp) * 100; // %

    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const width = canvas.width;
        const height = canvas.height;
        ctx.clearRect(0, 0, width, height);

        const centerY = height / 2;

        // Visualization Scaling
        // We need to show the "Transmit" vs "Receive" time.
        // The Transmit (PD) is very short compared to Receive.
        // We'll exaggerate PD slightly for visibility, but keep the ratio dynamic.
        
        // Let's represent the timeline bar
        const barHeight = 40;
        const margin = 50;
        const barWidth = width - (margin * 2);
        
        // Draw Base Bar (Listening/Receive Time)
        ctx.fillStyle = '#1e293b'; // slate-800
        ctx.fillRect(margin, centerY - barHeight/2, barWidth, barHeight);

        // Calculate visual width of PD
        // Since PD is constant (2us) and PRP changes (26us to 260us),
        // the visual fraction of PD = PD / PRP
        const pdFraction = pulseDuration / prp;
        const pdPixelWidth = Math.max(barWidth * pdFraction, 4); // Min 4px for visibility
        
        // Draw Transmit Bar (PD)
        ctx.fillStyle = '#facc15'; // yellow-400
        ctx.fillRect(margin, centerY - barHeight/2, pdPixelWidth, barHeight);

        // Draw PRP Bracket
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(margin, centerY + 30);
        ctx.lineTo(margin, centerY + 40);
        ctx.lineTo(margin + barWidth, centerY + 40);
        ctx.lineTo(margin + barWidth, centerY + 30);
        ctx.stroke();
        
        ctx.fillStyle = 'white';
        ctx.font = '14px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(`PRP (Total Time): ${prp} µs`, margin + barWidth/2, centerY + 60);

        // Draw PD Label (Top)
        ctx.fillStyle = '#facc15';
        ctx.font = '12px Inter';
        ctx.fillText(`Transmit (PD)`, margin, centerY - 30);
        ctx.fillText(`${pulseDuration}µs`, margin, centerY - 45);
        
        // Draw Listening Label (Top)
        ctx.fillStyle = '#94a3b8'; // slate-400
        ctx.fillText(`Receive (Listening Time)`, margin + barWidth/2, centerY - 30);
        
        // Draw Depth Relation Visual
        // Draw a "skin line" and a "reflector line"
        const visualDepthScale = 200; // pixels down
        ctx.globalAlpha = 0.3;
        ctx.fillStyle = '#ec4899'; // pink
        // Skin
        ctx.fillRect(margin - 20, height - 10, 40, 5);
        // Reflector (moves based on depth)
        // Max depth 20cm maps to full width
        // Actually, let's just animate a "ping"
        
    }, [depth, prp, prf, df]);

    return (
        <div className="my-8 bg-black/40 border border-white/10 rounded-xl overflow-hidden">
            <div className="p-4 bg-white/5 border-b border-white/10">
                <h4 className="font-bold text-white">Interactive: Depth, PRP & PRF</h4>
            </div>
            
            <div className="flex flex-col md:flex-row">
                <div className="relative h-64 w-full md:w-2/3 bg-black/20 flex items-center justify-center">
                     <canvas ref={canvasRef} width={500} height={250} className="w-full h-full" />
                </div>
                
                <div className="w-full md:w-1/3 p-6 bg-white/5 border-l border-white/10 flex flex-col justify-center gap-6">
                    {/* Depth Control */}
                    <div>
                        <label className="flex justify-between text-sm text-white/80 mb-2">
                            <span>Imaging Depth</span>
                            <span className="text-blue-400 font-bold">{depth} cm</span>
                        </label>
                        <input 
                            type="range" min="2" max="20" step="1"
                            value={depth}
                            onChange={(e) => setDepth(parseFloat(e.target.value))}
                            className="w-full accent-blue-400 bg-white/10 h-2 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="text-xs text-white/40 mt-1 text-right">
                            Deeper = Longer Waiting Time
                        </div>
                    </div>

                    {/* Calculated Metrics */}
                    <div className="grid grid-cols-1 gap-3">
                        <div className="bg-black/40 p-3 rounded border border-white/5 flex justify-between items-center">
                            <span className="text-xs text-white/60">PRP</span>
                            <span className="font-mono font-bold text-white">{prp} µs</span>
                        </div>
                        <div className="bg-black/40 p-3 rounded border border-white/5 flex justify-between items-center">
                            <span className="text-xs text-white/60">PRF</span>
                            <span className="font-mono font-bold text-green-400">{Math.round(prf).toLocaleString()} Hz</span>
                        </div>
                        <div className="bg-black/40 p-3 rounded border border-white/5 flex justify-between items-center">
                            <span className="text-xs text-white/60">Duty Factor</span>
                            <span className="font-mono font-bold text-yellow-400">{df.toFixed(2)}%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Topic 1-4: Pulse Duration vs SPL ---

export const PulsePropertiesVisual: React.FC = () => {
    const [frequency, setFrequency] = useState(2); // MHz
    const [cycles, setCycles] = useState(3); // count
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const speedOfSound = 1.54; // mm/us
    
    // Calculations
    const period = 1 / frequency; // us
    const wavelength = speedOfSound / frequency; // mm
    const pd = cycles * period; // us
    const spl = cycles * wavelength; // mm

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const width = canvas.width;
        const height = canvas.height;
        const centerY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Draw Baseline
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, centerY); ctx.lineTo(width, centerY);
        ctx.stroke();

        // Pulse Drawing Parameters
        // We need to visualize the pulse "packet".
        // For visualization, we fix the pixel width of the pulse area so we can label it,
        // but we change the density of the sine wave inside to represent frequency.
        
        const pulsePixelWidth = 300; 
        const pulseStartX = (width - pulsePixelWidth) / 2;
        const pulseEndX = pulseStartX + pulsePixelWidth;
        
        // Draw the Pulse Packet (Sine Wave)
        ctx.beginPath();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#F472B6'; // Pink-400
        
        // Map cycles to the pixel width
        // We want to draw 'cycles' number of sine waves within 'pulsePixelWidth'
        const pixelsPerCycle = pulsePixelWidth / cycles;
        
        ctx.moveTo(pulseStartX, centerY);
        for (let x = 0; x <= pulsePixelWidth; x++) {
            // Normalized x from 0 to cycles * 2PI
            const angle = (x / pulsePixelWidth) * (cycles * Math.PI * 2);
            const y = centerY - Math.sin(angle) * 50; // 50px amplitude
            ctx.lineTo(pulseStartX + x, y);
        }
        ctx.stroke();

        // Draw "Time" Bracket (Top)
        const bracketYTop = centerY - 70;
        ctx.strokeStyle = '#FBBF24'; // Amber-400 (Time/PD)
        ctx.fillStyle = '#FBBF24';
        ctx.beginPath();
        ctx.moveTo(pulseStartX, centerY - 10); ctx.lineTo(pulseStartX, bracketYTop); ctx.lineTo(pulseEndX, bracketYTop); ctx.lineTo(pulseEndX, centerY - 10);
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.fillText(`Pulse Duration (Time)`, width/2, bracketYTop - 20);
        ctx.font = 'bold 16px monospace';
        ctx.fillText(`${pd.toFixed(3)} µs`, width/2, bracketYTop - 5);

        // Draw "Distance" Bracket (Bottom)
        const bracketYBot = centerY + 70;
        ctx.strokeStyle = '#34D399'; // Emerald-400 (Distance/SPL)
        ctx.fillStyle = '#34D399';
        ctx.font = '12px sans-serif';
        ctx.beginPath();
        ctx.moveTo(pulseStartX, centerY + 10); ctx.lineTo(pulseStartX, bracketYBot); ctx.lineTo(pulseEndX, bracketYBot); ctx.lineTo(pulseEndX, centerY + 10);
        ctx.stroke();
        ctx.fillText(`Spatial Pulse Length (Distance)`, width/2, bracketYBot + 15);
        ctx.font = 'bold 16px monospace';
        ctx.fillText(`${spl.toFixed(3)} mm`, width/2, bracketYBot + 30);

        // Draw Cycle Indicators
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.font = '10px sans-serif';
        for(let i=1; i<cycles; i++) {
            const cx = pulseStartX + (i * pixelsPerCycle);
            ctx.beginPath();
            ctx.arc(cx, centerY, 2, 0, Math.PI*2);
            ctx.fill();
        }

    }, [frequency, cycles, pd, spl]);

    return (
        <div className="my-8 bg-black/40 border border-white/10 rounded-xl overflow-hidden">
            <div className="p-4 bg-white/5 border-b border-white/10">
                <h4 className="font-bold text-white">Interactive: Pulse Duration vs. SPL</h4>
                <p className="text-xs text-white/60 mt-1">Visualizing the same pulse in Time (yellow) vs Distance (green).</p>
            </div>
            
            <div className="flex flex-col md:flex-row">
                <div className="relative h-64 w-full md:w-2/3 bg-black/20 flex items-center justify-center">
                     <canvas ref={canvasRef} width={500} height={250} className="w-full h-full" />
                </div>
                
                <div className="w-full md:w-1/3 p-6 bg-white/5 border-l border-white/10 flex flex-col justify-center gap-6">
                    {/* Frequency Control */}
                    <div>
                        <label className="flex justify-between text-sm text-white/80 mb-2">
                            <span>Frequency</span>
                            <span className="text-blue-400 font-bold">{frequency} MHz</span>
                        </label>
                        <input 
                            type="range" min="2" max="10" step="0.5"
                            value={frequency}
                            onChange={(e) => setFrequency(parseFloat(e.target.value))}
                            className="w-full accent-blue-400 bg-white/10 h-2 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>

                    {/* Cycles Control */}
                    <div>
                        <label className="flex justify-between text-sm text-white/80 mb-2">
                            <span># of Cycles</span>
                            <span className="text-pink-400 font-bold">{cycles}</span>
                        </label>
                        <input 
                            type="range" min="2" max="5" step="1"
                            value={cycles}
                            onChange={(e) => setCycles(parseInt(e.target.value))}
                            className="w-full accent-pink-400 bg-white/10 h-2 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>

                    {/* Explanation */}
                    <div className="text-sm text-white/70 space-y-2 bg-black/20 p-3 rounded border border-white/5">
                        <p><strong className="text-yellow-400">PD = n × T</strong><br/>Determines "Listening Time"</p>
                        <p><strong className="text-green-400">SPL = n × λ</strong><br/>Determines Image Resolution</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Topic 1-5: Sound Waves Foundation (Compressions/Rarefactions) ---

export const SoundFoundationVisual: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isPlaying, setIsPlaying] = useState(true);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let time = 0;
        const animationLoop = () => {
            if (!isPlaying) return;

            const width = canvas.width;
            const height = canvas.height;
            ctx.clearRect(0, 0, width, height);

            // Section 1: Tissue/Particle View (Top Half)
            const tissueHeight = height * 0.6;
            const graphHeight = height * 0.4;
            
            // Draw labels
            ctx.fillStyle = '#fbbf24'; // amber-400
            ctx.font = 'bold 14px Inter';
            ctx.fillText("Tissue Particle Motion (Longitudinal)", 10, 20);
            
            ctx.fillStyle = '#60a5fa'; // blue-400
            ctx.fillText("Acoustic Variable: Pressure", 10, tissueHeight + 20);

            // Draw Particles
            const rows = 5;
            const cols = 30;
            const spacingX = width / cols;
            const spacingY = tissueHeight / (rows + 1);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            
            for (let r = 1; r <= rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const baseX = c * spacingX + (spacingX / 2);
                    const baseY = r * spacingY;

                    // Longitudinal wave function
                    // Particles oscillate around base position
                    const freq = 0.05;
                    const amp = 15;
                    // Phase shift depends on baseX (propagation)
                    const phase = baseX * 0.02;
                    
                    const offsetX = Math.sin(time * 5 - phase) * amp;
                    
                    const x = baseX + offsetX;
                    const y = baseY;

                    ctx.beginPath();
                    ctx.arc(x, y, 3, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            // Section 2: Pressure Graph (Bottom Half)
            const graphCenterY = tissueHeight + (graphHeight / 2) + 10;
            
            ctx.beginPath();
            ctx.strokeStyle = '#60a5fa';
            ctx.lineWidth = 2;
            ctx.moveTo(0, graphCenterY);

            for (let x = 0; x < width; x++) {
                const phase = x * 0.02;
                // Pressure is max where particles converge (compression)
                // Visually aligning roughly with -cos if displacement is sin
                const val = -Math.cos(time * 5 - phase) * 30; 
                ctx.lineTo(x, graphCenterY + val);
            }
            ctx.stroke();
            
            // Draw Center Line
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.beginPath();
            ctx.moveTo(0, graphCenterY); ctx.lineTo(width, graphCenterY);
            ctx.stroke();
            
            time += 0.01;
            requestAnimationFrame(animationLoop);
        };
        animationLoop();
    }, [isPlaying]);

    return (
        <div className="my-8 bg-black/40 border border-white/10 rounded-xl overflow-hidden">
             <div className="p-4 bg-white/5 border-b border-white/10 flex justify-between items-center">
                <h4 className="font-bold text-white">Interactive: Sound Propagation</h4>
                <button onClick={() => setIsPlaying(!isPlaying)} className="text-xs bg-white/10 px-2 py-1 rounded text-white hover:bg-white/20">
                    {isPlaying ? 'Pause' : 'Play'}
                </button>
            </div>
            <div className="relative h-80 w-full flex items-center justify-center">
                 <canvas ref={canvasRef} width={600} height={320} className="w-full h-full" />
            </div>
             <div className="p-4 bg-white/5 border-t border-white/10 text-sm text-white/70 grid grid-cols-2 gap-4">
                <div>
                    <h5 className="font-bold text-yellow-400 mb-1">Compressions</h5>
                    <p>High Pressure, High Density. Particles are bunched together.</p>
                </div>
                <div>
                    <h5 className="font-bold text-blue-400 mb-1">Rarefactions</h5>
                    <p>Low Pressure, Low Density. Particles are spread apart.</p>
                </div>
            </div>
        </div>
    )
}
