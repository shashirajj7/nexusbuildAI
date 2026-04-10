import React, { useEffect, useState } from 'react';
import { Database, ProjectFeatures } from '../../types';
import { calculateCostSavings } from '../../utils/costEstimator';
import { IndianRupee, Clock, TrendingDown } from 'lucide-react';

interface Props {
    stack: string;
    database: Database;
    features: ProjectFeatures;
}

export const CostEstimatorCard: React.FC<Props> = ({ stack, database, features }) => {
    const [animatedCost, setAnimatedCost] = useState(0);
    const [animatedHours, setAnimatedHours] = useState(0);

    const estimate = calculateCostSavings(stack, database, features);

    useEffect(() => {
        // Simple up-counter animation
        const duration = 1000;
        const steps = 20;
        const interval = duration / steps;

        let currentStep = 0;
        const counter = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;
            setAnimatedCost(Math.floor(estimate.estimatedHostingCost * progress));
            setAnimatedHours(Math.floor(estimate.estimatedDevHoursSaved * progress));

            if (currentStep >= steps) clearInterval(counter);
        }, interval);

        return () => clearInterval(counter);
    }, [estimate.estimatedHostingCost, estimate.estimatedDevHoursSaved]);

    return (
        <div className="glass-panel p-6 rounded-[2rem] border-l-4 border-emerald-500 bg-gradient-to-br from-emerald-500/5 to-transparent relative overflow-hidden group animate-fade-in">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-emerald-500/20 transition-colors"></div>

            <div className="flex items-center justify-between mb-6 relative z-10">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <TrendingDown size={16} className="text-emerald-400" />
                    ROI Estimation
                </h4>
                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-500/80 bg-emerald-500/10 px-2 py-0.5 rounded">Live</span>
            </div>

            <div className="grid grid-cols-2 gap-6 relative z-10">
                <div>
                    <span className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1 block">Est. Infrastructure</span>
                    <div className="text-2xl font-bold text-white flex items-baseline gap-1">
                        <IndianRupee size={20} className="text-slate-400" />
                        {animatedCost.toLocaleString()} <span className="text-xs text-slate-500 font-normal">/mo</span>
                    </div>
                </div>

                <div>
                    <span className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1 block">Dev Hours Saved</span>
                    <div className="text-2xl font-bold text-emerald-400 flex items-baseline gap-2">
                        <Clock size={20} className="text-emerald-500" />
                        {animatedHours} <span className="text-xs text-emerald-500/70 font-normal">hrs</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
