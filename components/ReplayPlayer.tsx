import React, { useState, useEffect } from 'react';
import { Play, Pause, FastForward, Rewind, X, Activity, Layers, Terminal, Sparkles, MonitorSmartphone } from 'lucide-react';
import { ProjectConfig } from '../types';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    config: ProjectConfig | null;
}

const PHASES = [
    { id: 'planning', label: 'Strategic Planning', icon: Activity, time: 0 },
    { id: 'architecture', label: 'Neural Architecture', icon: Layers, time: 25 },
    { id: 'codegen', label: 'Synthesis (CodeGen)', icon: Terminal, time: 50 },
    { id: 'testing', label: 'QA & Chaos Validation', icon: Sparkles, time: 75 },
    { id: 'deploy', label: 'Global Deployment', icon: MonitorSmartphone, time: 100 }
];

export const ReplayPlayer: React.FC<Props> = ({ isOpen, onClose, config }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isOpen) {
            setIsPlaying(true);
            setProgress(0);
        }
        return () => clearInterval(interval);
    }, [isOpen]);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isPlaying && progress < 100) {
            interval = setInterval(() => {
                setProgress(p => {
                    if (p >= 100) {
                        setIsPlaying(false);
                        return 100;
                    }
                    return p + 0.5; // Complete in ~10 seconds
                });
            }, 50);
        } else if (progress >= 100) {
            setIsPlaying(false);
        }
        return () => clearInterval(interval);
    }, [isPlaying, progress]);

    if (!isOpen) return null;

    const reversedArray = [...PHASES].reverse();
    const foundIndex = reversedArray.findIndex(p => progress >= p.time);
    const currentPhaseIndex = foundIndex >= 0 ? PHASES.length - 1 - foundIndex : 0;

    const currentPhase = PHASES[currentPhaseIndex];

    return (
        <div className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center animate-fade-in p-8">
            {/* Background Cinematic Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-600/10 rounded-full blur-[150px] animate-pulse-slow"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] mix-blend-overlay"></div>
            </div>

            <button onClick={onClose} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-3 rounded-full border border-white/10 z-50">
                <X size={24} />
            </button>

            {/* Main Cinematic View */}
            <div className="w-full max-w-5xl h-[60vh] relative flex items-center justify-center mb-12 z-10">
                <div className="text-center animate-scale-in">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 border border-white/10 rounded-3xl flex items-center justify-center mb-8 shadow-[0_0_100px_rgba(6,182,212,0.3)]">
                        <currentPhase.icon size={48} className="text-cyan-400" />
                    </div>
                    <h2 className="text-5xl font-display font-bold text-white mb-4 tracking-tight drop-shadow-2xl">
                        {currentPhase.label}
                    </h2>
                    <p className="text-xl text-slate-400 font-light max-w-2xl mx-auto">
                        {config?.idea || "Synthesizing Nexus Project"}
                    </p>

                    <div className="mt-8 text-sm font-mono text-cyan-500/50 uppercase tracking-widest flex items-center justify-center gap-2">
                        <span className="w-2 h-2 bg-cyan-500 rounded-full animate-ping"></span>
                        Timeline Scrubbing Active
                    </div>
                </div>
            </div>

            {/* Player Controls */}
            <div className="w-full max-w-4xl bg-[#09090b]/80 border border-white/10 rounded-3xl p-6 backdrop-blur-xl z-10 shadow-2xl hover:border-white/20 transition-all">
                {/* Progress Bar Area */}
                <div className="relative mb-8">
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden relative cursor-pointer" onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const percentage = ((e.clientX - rect.left) / rect.width) * 100;
                        setProgress(Math.max(0, Math.min(100, percentage)));
                    }}>
                        <div className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 relative" style={{ width: `${progress}%` }}>
                            <div className="absolute right-0 top-0 bottom-0 w-10 bg-white/30 blur-sm"></div>
                        </div>
                    </div>

                    {/* Timeline Markers */}
                    <div className="absolute w-full top-4 left-0 flex justify-between pointer-events-none px-1">
                        {PHASES.map((phase) => (
                            <div key={phase.id} className="flex flex-col items-center" style={{ left: `${phase.time}%`, position: 'absolute', transform: 'translateX(-50%)' }}>
                                <div className={`w-1 h-3 rounded-t-full mb-1 transition-colors ${progress >= phase.time ? 'bg-cyan-500' : 'bg-slate-700'}`}></div>
                                <div className={`text-[9px] uppercase tracking-widest font-bold font-mono transition-colors ${progress >= phase.time ? 'text-cyan-400' : 'text-slate-600'}`}>
                                    {phase.id}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Playback Controls */}
                <div className="flex items-center justify-between mt-10">
                    <div className="text-slate-400 font-mono text-xs w-24">
                        {Math.floor(progress / 10)}:{(Math.floor(progress % 10) * 6).toString().padStart(2, '0')} / 10:00
                    </div>

                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setProgress(p => Math.max(0, p - 10))}
                            className="text-slate-400 hover:text-white transition-colors"
                        >
                            <Rewind size={24} />
                        </button>

                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-16 h-16 bg-white text-black hover:scale-105 transition-all rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                        >
                            {isPlaying ? <Pause size={28} className="fill-current" /> : <Play size={28} className="fill-current ml-1" />}
                        </button>

                        <button
                            onClick={() => setProgress(p => Math.min(100, p + 10))}
                            className="text-slate-400 hover:text-white transition-colors"
                        >
                            <FastForward size={24} />
                        </button>
                    </div>

                    <div className="text-right w-24">
                        <span className="text-[10px] uppercase font-bold tracking-widest bg-cyan-500/10 text-cyan-400 px-2 py-1 rounded border border-cyan-500/20">
                            1.0x Speed
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};
