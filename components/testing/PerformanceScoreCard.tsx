import React, { useEffect, useState } from 'react';

interface Props {
    title: string;
    score: number;
    delay?: number;
}

export const PerformanceScoreCard: React.FC<Props> = ({ title, score, delay = 0 }) => {
    const [animatedScore, setAnimatedScore] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
            const duration = 1500;
            const steps = 30;
            const interval = duration / steps;
            let currentStep = 0;

            const counter = setInterval(() => {
                currentStep++;
                const progress = currentStep / steps;
                // Easing out function
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                setAnimatedScore(Math.floor(score * easedProgress));

                if (currentStep >= steps) {
                    setAnimatedScore(score);
                    clearInterval(counter);
                }
            }, interval);

            return () => clearInterval(counter);
        }, delay);

        return () => clearTimeout(timer);
    }, [score, delay]);

    if (!isVisible) return null;

    const getColor = (s: number) => {
        if (s >= 90) return 'text-emerald-500 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]';
        if (s >= 50) return 'text-amber-500 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.3)]';
        return 'text-red-500 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]';
    };

    const getStrokeColor = (s: number) => {
        if (s >= 90) return '#10b981';
        if (s >= 50) return '#f59e0b';
        return '#ef4444';
    };

    const circumference = 2 * Math.PI * 38; // r=38
    const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

    return (
        <div className="flex flex-col items-center animate-scale-in">
            <div className={`relative w-24 h-24 rounded-full flex items-center justify-center mb-3 bg-black/40 border-2 ${getColor(animatedScore).replace('text-', 'border-').split(' ')[1]} transition-colors duration-300`}>
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                        cx="50" cy="50" r="38"
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="6"
                    />
                    <circle
                        cx="50" cy="50" r="38"
                        fill="none"
                        stroke={getStrokeColor(animatedScore)}
                        strokeWidth="6"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className="transition-all duration-100 ease-out"
                    />
                </svg>
                <span className={`text-2xl font-display font-bold ${getColor(animatedScore).split(' ')[0]}`}>
                    {animatedScore}
                </span>
            </div>
            <span className="text-xs font-bold text-slate-300 tracking-wide">{title}</span>
        </div>
    );
};
