import React from 'react';
import { Sparkles, Zap, BrainCircuit, Activity } from 'lucide-react';

export const ThinkingVisualizer: React.FC = () => {
    return (
        <div className="w-full bg-midnight-900 border border-white/10 rounded-3xl p-6 relative overflow-hidden flex flex-col items-center justify-center min-h-[160px] animate-fade-in group">

            {/* Background grids */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
            <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
                backgroundSize: '24px 24px'
            }}></div>

            {/* Roving light effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50 shadow-[0_0_15px_rgba(6,182,212,0.5)] transform -translate-x-full animate-[shimmer_2s_infinite]"></div>

            <div className="relative z-10 flex items-center gap-6">
                {/* Node 1 */}
                <div className="relative">
                    <div className="w-12 h-12 rounded-full border-2 border-cyan-500/30 flex items-center justify-center bg-cyan-500/10 shadow-[0_0_20px_rgba(6,182,212,0.2)] animate-pulse">
                        <BrainCircuit size={20} className="text-cyan-400" />
                    </div>
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase font-bold text-cyan-500 tracking-widest whitespace-nowrap">Context Sync</div>
                </div>

                {/* Connection Line */}
                <div className="w-16 h-0.5 bg-slate-800 relative overflow-hidden">
                    <div className="absolute top-0 left-0 h-full w-full bg-cyan-500 animate-[pulse-fast_1s_infinite]"></div>
                </div>

                {/* Node 2 */}
                <div className="relative">
                    <div className="w-16 h-16 rounded-full border-2 border-purple-500/50 flex items-center justify-center bg-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.4)] animate-bounce" style={{ animationDuration: '3s' }}>
                        <Sparkles size={28} className="text-purple-400" />
                    </div>
                    <div className="absolute inset-0 border border-purple-500/30 rounded-full animate-ping opacity-20" style={{ animationDuration: '2s' }}></div>
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase font-bold text-purple-400 tracking-widest whitespace-nowrap">Neural Synthesis</div>
                </div>

                {/* Connection Line */}
                <div className="w-16 h-0.5 bg-slate-800 relative overflow-hidden">
                    <div className="absolute top-0 left-0 h-full w-full bg-emerald-500 animate-[pulse-fast_1.5s_infinite]"></div>
                </div>

                {/* Node 3 */}
                <div className="relative">
                    <div className="w-12 h-12 rounded-full border-2 border-emerald-500/30 flex items-center justify-center bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                        <Activity size={20} className="text-emerald-400 animate-pulse" />
                    </div>
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase font-bold text-emerald-500 tracking-widest whitespace-nowrap">Compiling</div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        @keyframes pulse-fast {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; box-shadow: 0 0 10px currentColor; }
        }
      `}} />
        </div>
    );
};
