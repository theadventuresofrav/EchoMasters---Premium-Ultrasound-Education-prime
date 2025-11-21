import React, { useState, useRef, useEffect, useCallback } from 'react';
import { DemoSection, DemoControls, ControlButton } from '../DemoWindow';

const PulseEchoSection: React.FC = () => {
    const [time, setTime] = useState(0);
    const [depth, setDepth] = useState(0);
    const [isFiring, setIsFiring] = useState(false);
    const [isContinuous, setIsContinuous] = useState(false);
    const [hitTargets, setHitTargets] = useState<number[]>([]);
    
    // Fix: Replace NodeJS.Timeout with ReturnType<typeof setInterval> for browser compatibility.
    const singlePulseTimer = useRef<ReturnType<typeof setInterval> | null>(null);
    // Fix: Replace NodeJS.Timeout with ReturnType<typeof setInterval> for browser compatibility.
    const continuousInterval = useRef<ReturnType<typeof setInterval> | null>(null);
    // Fix: Replace NodeJS.Timeout with ReturnType<typeof setTimeout> for browser compatibility.
    const targetHitTimeout = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

    const targets = [{depth: 2, top: "25%"}, {depth: 5, top: "45%"}, {depth: 8, top: "70%"}];
    const soundVelocity = 1540;

    const reset = useCallback(() => {
        setIsFiring(false);
        setIsContinuous(false);
        if (singlePulseTimer.current) clearInterval(singlePulseTimer.current);
        if (continuousInterval.current) clearInterval(continuousInterval.current);
        setTime(0);
        setDepth(0);
        setHitTargets([]);
        targetHitTimeout.current.forEach(clearTimeout);
        targetHitTimeout.current.clear();
    }, []);

    const fireSinglePulse = () => {
        if (isFiring) return;
        reset();
        setIsFiring(true);
        let currentTime = 0;

        singlePulseTimer.current = setInterval(() => {
            currentTime += 2;
            const calculatedDepth = (soundVelocity * currentTime * 1e-6) / 2 * 100;
            
            setTime(currentTime);
            setDepth(calculatedDepth);
            
            targets.forEach(target => {
                if (Math.abs(calculatedDepth - target.depth) < 0.5 && !hitTargets.includes(target.depth)) {
                    setHitTargets(prev => [...prev, target.depth]);
                    const timeout = setTimeout(() => {
                        setHitTargets(prev => prev.filter(d => d !== target.depth));
                    }, 500);
                    targetHitTimeout.current.set(target.depth, timeout);
                }
            });

            if (currentTime >= 104) {
                if (singlePulseTimer.current) clearInterval(singlePulseTimer.current);
                setTimeout(() => {
                     setIsFiring(false);
                     setTime(0);
                     setDepth(0);
                }, 1000);
            }
        }, 50);
    };

    useEffect(() => {
        if (isContinuous) {
            continuousInterval.current = setInterval(() => {
                setTime(Math.floor(26 + Math.random() * 78));
                setDepth(parseFloat((2 + Math.random() * 6).toFixed(1)));
                
                targets.forEach((target, index) => {
                    setTimeout(() => {
                        setHitTargets(prev => [...prev, target.depth]);
                         const timeout = setTimeout(() => {
                            setHitTargets(prev => prev.filter(d => d !== target.depth));
                        }, 200);
                        targetHitTimeout.current.set(target.depth, timeout);
                    }, index * 80);
                });
            }, 1000);
        } else {
            if (continuousInterval.current) clearInterval(continuousInterval.current);
        }
        return () => {
            if (continuousInterval.current) clearInterval(continuousInterval.current);
        };
    }, [isContinuous, targets]);
    
    useEffect(() => {
        return () => reset();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    return (
        <DemoSection
            title="Pulse-Echo Cycle"
            description="Ultrasound systems alternate between transmitting short pulses and listening for echoes. The time between pulse transmission and echo reception determines target depth using: Depth = (c × t)/2"
        >
            <div className="h-[350px] bg-gradient-to-b from-white/5 to-white/[.02] rounded-xl relative overflow-hidden">
                <div className="absolute top-[30px] left-1/2 -translate-x-1/2 w-20 h-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg shadow-lg shadow-yellow-400/30" />
                <div 
                    className={`absolute top-[54px] left-1/2 -translate-x-1/2 w-1.5 rounded-full bg-gradient-to-b from-yellow-400 via-yellow-400/30 to-transparent ${isContinuous && 'animate-continuousPulse'}`}
                    style={{ height: isFiring ? `${Math.min((depth / 9) * 100, 100)}%` : '0', transition: 'height 0.05s linear' }}
                />
                <div className="absolute w-full h-full">
                    {targets.map(t => (
                        <div key={t.depth}
                            className={`absolute left-1/2 -translate-x-1/2 w-12 h-5 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-md flex items-center justify-center shadow-md shadow-teal-400/30 transition-transform duration-300 ${hitTargets.includes(t.depth) ? 'animate-targetHit' : ''}`}
                            style={{ top: t.top }}
                        >
                            <span className="text-black text-xs font-bold">{t.depth}cm</span>
                        </div>
                    ))}
                </div>
                <div className="absolute bottom-5 left-5 flex flex-col gap-2">
                    <div className="bg-black/70 p-3 rounded-lg w-48 text-sm">
                        <div className="flex justify-between">
                            <span className="text-white/80">Time:</span>
                            <span className="text-yellow-400 font-semibold">{time} &mu;s</span>
                        </div>
                    </div>
                     <div className="bg-black/70 p-3 rounded-lg w-48 text-sm">
                        <div className="flex justify-between">
                            <span className="text-white/80">Calc. Depth:</span>
                            <span className="text-yellow-400 font-semibold">{depth.toFixed(1)} cm</span>
                        </div>
                    </div>
                </div>
            </div>
            <DemoControls>
                <ControlButton onClick={fireSinglePulse}>Fire Single Pulse</ControlButton>
                <ControlButton onClick={() => { reset(); setIsContinuous(c => !c); }}>{isContinuous ? "Stop Continuous" : "Continuous Mode"}</ControlButton>
                <ControlButton onClick={reset} secondary>Reset</ControlButton>
            </DemoControls>
        </DemoSection>
    );
};

const PrfDepthSection: React.FC = () => {
    const [prf, setPrf] = useState(1000);
    const soundVelocity = 1540;
    const maxDepth = (soundVelocity / (2 * prf)) * 100;
    
    const heightPercent = Math.min((maxDepth / 25) * 100, 100);
    let colorClasses = 'from-red-500/40 border-red-500/60';
    if (maxDepth > 10) colorClasses = 'from-yellow-400/40 border-yellow-400/60';
    if (maxDepth > 20) colorClasses = 'from-teal-400/40 border-teal-400/60';

    return (
         <DemoSection
            title="PRF vs Maximum Depth"
            description="Pulse Repetition Frequency (PRF) limits maximum imaging depth. Higher PRF allows faster frame rates but reduces maximum depth. The relationship: Max Depth = c/(2 × PRF)"
        >
            <div className="h-[300px] bg-white/5 rounded-xl flex overflow-hidden">
                <div className="w-24 border-r-2 border-white/30 bg-gradient-to-b from-yellow-400/10 to-transparent relative">
                    {['0', '5', '10', '15', '20', '25'].map((d, i) => (
                        <div key={d} className="absolute right-2 text-xs text-white/70 bg-black/50 px-2 py-0.5 rounded-md -translate-y-1/2" style={{top: `${10 + i * 15}%`}}>{d} cm</div>
                    ))}
                </div>
                <div className="flex-1 relative">
                    <div className={`absolute top-0 left-0 bg-gradient-to-b to-transparent rounded-r-lg border-2 border-l-0 transition-all duration-500 ${colorClasses}`}
                        style={{ height: `${heightPercent}%`, width: '100%' }}
                    />
                </div>
                <div className="w-1/2 p-4 flex flex-col justify-between">
                     <div className="h-16 bg-black/50 rounded-lg relative overflow-hidden flex items-center px-4">
                        {[...Array(Math.min(Math.floor(prf/100), 50))].map((_, i) => (
                            <div key={i} className="w-1 h-10 bg-gradient-to-b from-yellow-400 to-orange-400 rounded-sm animate-pulseTrain" style={{animationDelay: `${(i / (prf/100)) * 2}s`}}/>
                        ))}
                     </div>
                     <div className="flex justify-around">
                        <div className="bg-white/5 p-4 rounded-lg text-center border-2 border-yellow-400/30">
                            <span className="block text-white/80 text-sm mb-1">PRF:</span>
                            <span className="text-yellow-400 text-lg font-bold">{prf} Hz</span>
                        </div>
                         <div className="bg-white/5 p-4 rounded-lg text-center border-2 border-yellow-400/30">
                            <span className="block text-white/80 text-sm mb-1">Max Depth:</span>
                            <span className="text-yellow-400 text-lg font-bold">{maxDepth.toFixed(1)} cm</span>
                        </div>
                     </div>
                </div>
            </div>
             <div className="mt-4 flex flex-col gap-4">
                <DemoControls>
                    <ControlButton onClick={() => setPrf(500)}>Low PRF (500 Hz)</ControlButton>
                    <ControlButton onClick={() => setPrf(1000)}>Medium PRF (1000 Hz)</ControlButton>
                    <ControlButton onClick={() => setPrf(2000)}>High PRF (2000 Hz)</ControlButton>
                    <ControlButton onClick={() => setPrf(5000)} secondary>Very High PRF (5000 Hz)</ControlButton>
                </DemoControls>
                 <div className="flex items-center gap-4 bg-white/5 p-4 rounded-lg">
                    <span>PRF Control:</span>
                    <input type="range" className="prf-slider w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer" min="100" max="8000" value={prf} step="100" onChange={(e) => setPrf(parseInt(e.target.value))} />
                    <span className="w-24 text-center">{prf} Hz</span>
                </div>
             </div>
        </DemoSection>
    );
};

const PulseBandwidthSection: React.FC = () => {
    const [activePulse, setActivePulse] = useState<'short' | 'long' | null>(null);
    const [animateChart, setAnimateChart] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationKey = useRef(0);

    const demonstratePulseLength = (type: 'short' | 'long') => {
        animationKey.current += 1;
        setActivePulse(type);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const { width, height } = canvas;
        
        // Axes
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(30, height - 20); ctx.lineTo(width - 20, height - 20); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(30, height - 20); ctx.lineTo(30, 20); ctx.stroke();
        
        // Short pulse spectrum
        ctx.strokeStyle = '#FFD700'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(50, height - 20); ctx.quadraticCurveTo(100, 30, 150, height - 20); ctx.stroke();
        
        // Long pulse spectrum
        ctx.strokeStyle = '#FF6B6B'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(80, height - 20); ctx.quadraticCurveTo(100, 40, 120, height - 20); ctx.stroke();
        
        // Labels
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'; ctx.font = '12px Inter';
        ctx.fillText('Frequency', width - 80, height - 5);
        ctx.save(); ctx.rotate(-Math.PI/2); ctx.fillText('Amplitude', -height + 30, 15); ctx.restore();
        
        // Legend
        ctx.fillStyle = '#FFD700'; ctx.fillText('Short Pulse (Wide BW)', width - 150, 40);
        ctx.fillStyle = '#FF6B6B'; ctx.fillText('Long Pulse (Narrow BW)', width - 150, 60);

    }, [animateChart]);

    return (
        <DemoSection
            title="Pulse Length & Bandwidth"
            description="Shorter pulses provide better axial resolution but have wider bandwidth. Longer pulses have narrower bandwidth but poorer resolution. This demonstrates the fundamental trade-off in pulse design."
        >
             <div className="flex flex-col xl:flex-row gap-8">
                <div className="flex-1 flex flex-col gap-4">
                    <div className={`p-6 rounded-lg border-2 transition-all ${activePulse === 'short' ? 'border-yellow-400 bg-yellow-400/10' : 'border-transparent bg-white/5'}`}>
                        <h4 className="font-bold text-yellow-400 mb-2">Short Pulse</h4>
                        <svg className="h-20 w-full" viewBox="0 0 200 80">
                            <path d="M20,40 Q40,20 60,40 T100,40" stroke="#FFD700" strokeWidth="3" fill="none" className={activePulse === 'short' ? `animate-drawPulse` : ''} key={`short-${animationKey.current}`} />
                        </svg>
                    </div>
                    <div className={`p-6 rounded-lg border-2 transition-all ${activePulse === 'long' ? 'border-red-400 bg-red-400/10' : 'border-transparent bg-white/5'}`}>
                         <h4 className="font-bold text-red-400 mb-2">Long Pulse</h4>
                        <svg className="h-20 w-full" viewBox="0 0 200 80">
                            <path d="M20,40 Q30,20 40,40 T60,40 T80,40 T100,40 T120,40 T140,40" stroke="#FF6B6B" strokeWidth="3" fill="none" className={activePulse === 'long' ? `animate-drawPulse` : ''} key={`long-${animationKey.current}`} />
                        </svg>
                    </div>
                </div>
                 <div className="flex-1 flex flex-col gap-4">
                     <div className="flex-1">
                        <h4 className="font-bold text-center text-yellow-400 mb-2">Frequency Spectrum</h4>
                        <canvas ref={canvasRef} width="300" height="150" className="bg-black/50 rounded-lg w-full h-auto"></canvas>
                    </div>
                    <div className="flex-1 bg-white/5 rounded-lg p-4 flex flex-col justify-center items-center gap-8">
                        <div className="flex items-center gap-4">
                            <div className="flex gap-4">
                               <div className={`w-5 h-5 bg-teal-400 rounded-full ${activePulse === 'short' ? 'animate-targetPulse' : ''}`} style={{animationDelay: '0s'}}/>
                               <div className={`w-5 h-5 bg-teal-400 rounded-full ${activePulse === 'short' ? 'animate-targetPulse' : ''}`} style={{animationDelay: '0.2s'}}/>
                            </div>
                            <span className="text-teal-400 font-semibold">Resolved</span>
                        </div>
                         <div className="flex items-center gap-4">
                            <div className="flex gap-2">
                               <div className={`w-5 h-5 bg-teal-400 rounded-full ${activePulse === 'long' ? 'animate-targetPulse' : ''}`} style={{animationDelay: '0s'}}/>
                               <div className={`w-5 h-5 bg-teal-400 rounded-full ${activePulse === 'long' ? 'animate-targetPulse' : ''}`} style={{animationDelay: '0.2s'}}/>
                            </div>
                            <span className="text-red-400 font-semibold">Not Resolved</span>
                        </div>
                    </div>
                </div>
            </div>
            <DemoControls>
                 <ControlButton onClick={() => demonstratePulseLength('short')}>Short Pulse Demo</ControlButton>
                 <ControlButton onClick={() => demonstratePulseLength('long')}>Long Pulse Demo</ControlButton>
                 <ControlButton onClick={() => setAnimateChart(a => !a)} secondary>Show Bandwidth</ControlButton>
            </DemoControls>
        </DemoSection>
    );
};

const PulsedWaveDemo: React.FC = () => {
    return (
        <>
            <PulseEchoSection />
            <PrfDepthSection />
            <PulseBandwidthSection />
        </>
    );
};

export default PulsedWaveDemo;