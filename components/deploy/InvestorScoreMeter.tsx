import React, { useState, useEffect } from 'react';
import { Target, TrendingUp, Zap, BarChart3, LineChart } from 'lucide-react';
import { ProjectConfig } from '../../types';

interface Props {
    config: ProjectConfig;
}

export const InvestorScoreMeter: React.FC<Props> = ({ config }) => {
    const [score, setScore] = useState(0);
    const [metrics, setMetrics] = useState({ market: 0, innovation: 0, scalability: 0, ux: 0 });

    useEffect(() => {
        // Generate deterministic fake scores based on project config
        const baseLength = config.idea.length;
        const featureCount = Object.values(config.features).filter(Boolean).length;

        // Max values around 90-99
        const targetMarket = Math.min(99, 70 + (baseLength % 25) + featureCount * 2);
        const targetInnovation = Math.min(99, 65 + (baseLength % 30) + (config.stack === 'Next.js + Go' ? 10 : 0));
        const targetScalability = Math.min(99, 75 + (config.database === 'PostgreSQL + Prisma' ? 15 : 5) + featureCount);
        const targetUx = Math.min(99, 80 + (config.design.style === 'Luxury' ? 15 : 5));

        const targetScore = Math.floor((targetMarket + targetInnovation + targetScalability + targetUx) / 4);

        // Animation loop
        let currentScore = 0;
        const duration = 2000;
        const interval = 20;
        const steps = duration / interval;
        const increment = targetScore / steps;

        const mInc = targetMarket / steps;
        const iInc = targetInnovation / steps;
        const sInc = targetScalability / steps;
        const uInc = targetUx / steps;

        const timer = setInterval(() => {
            currentScore += increment;
            if (currentScore >= targetScore) {
                clearInterval(timer);
                setScore(targetScore);
                setMetrics({
                    market: targetMarket,
                    innovation: targetInnovation,
                    scalability: targetScalability,
                    ux: targetUx
                });
            } else {
                setScore(Math.floor(currentScore));
                setMetrics(prev => ({
                    market: Math.min(targetMarket, prev.market + mInc),
                    innovation: Math.min(targetInnovation, prev.innovation + iInc),
                    scalability: Math.min(targetScalability, prev.scalability + sInc),
                    ux: Math.min(targetUx, prev.ux + uInc)
                }));
            }
        }, interval);

        return () => clearInterval(timer);
    }, [config]);

    const getScoreColor = (val: number) => {
        if (val >= 90) return 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10';
        if (val >= 80) return 'text-teal-400 border-teal-400/30 bg-teal-400/10';
        if (val >= 70) return 'text-amber-400 border-amber-400/30 bg-amber-400/10';
        return 'text-rose-400 border-rose-400/30 bg-rose-400/10';
    };

    const getScoreLabel = (val: number) => {
        if (val >= 90) return 'Unicorn Potential';
        if (val >= 80) return 'Highly Investable';
        if (val >= 70) return 'Promising';
        return 'High Risk';
    };

    return (
        <div className="glass-panel p-8 rounded-[2rem] border-l-4 border-emerald-500 animate-scale-in relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-[40px] pointer-events-none group-hover:scale-150 transition-transform duration-700"></div>

            <div className="flex items-center justify-between mb-8 relative z-10">
                <h3 className="text-xl font-display font-bold text-white flex items-center">
                    <LineChart className="mr-3 text-emerald-400" size={24} /> Valuation AI
                </h3>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-full font-bold tracking-widest uppercase border border-emerald-500/20">
                    Y-Combinator Model
                </span>
            </div>

            <div className="flex flex-col items-center justify-center mb-8 relative z-10">
                <div className={`w-32 h-32 rounded-full flex flex-col items-center justify-center border-4 ${getScoreColor(score)} shadow-[0_0_40px_rgba(52,211,153,0.15)] transition-all duration-500`}>
                    <span className="text-5xl font-display font-bold text-white">{score}</span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mt-1">/ 100</span>
                </div>
                <div className={`mt-4 text-sm font-bold uppercase tracking-widest ${getScoreColor(score).split(' ')[0]}`}>
                    {getScoreLabel(score)}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
                <MetricBar label="Market TAM" value={Math.floor(metrics.market)} icon={<Target size={14} />} />
                <MetricBar label="Innovation" value={Math.floor(metrics.innovation)} icon={<Zap size={14} />} />
                <MetricBar label="Scalability" value={Math.floor(metrics.scalability)} icon={<TrendingUp size={14} />} />
                <MetricBar label="User Exp." value={Math.floor(metrics.ux)} icon={<BarChart3 size={14} />} />
            </div>
        </div>
    );
};

const MetricBar: React.FC<{ label: string; value: number; icon: React.ReactNode }> = ({ label, value, icon }) => (
    <div className="bg-black/40 rounded-xl p-3 border border-white/5">
        <div className="flex items-center justify-between mb-2">
            <div className="flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span className="text-emerald-500 mr-1.5">{icon}</span> {label}
            </div>
            <span className="text-xs font-mono text-white">{value}</span>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <div
                className="h-full bg-emerald-500 text-transparent transition-all duration-300"
                style={{ width: `${value}%` }}
            ></div>
        </div>
    </div>
);
