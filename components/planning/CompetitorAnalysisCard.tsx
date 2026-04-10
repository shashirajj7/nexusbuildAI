import React, { useState } from 'react';
import { Target, TrendingUp, AlertCircle, RefreshCw, Zap } from 'lucide-react';
import { generateCompetitorAnalysis } from '../../services/geminiService';

interface Props {
    idea: string;
}

interface AnalysisResult {
    competitors: { name: string; weakness: string }[];
    differentiationTips: string[];
}

export const CompetitorAnalysisCard: React.FC<Props> = ({ idea }) => {
    const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleAnalyze = async () => {
        if (!idea) return alert("Please enter a basic idea first to analyze the market.");
        setIsAnalyzing(true);
        const result = await generateCompetitorAnalysis(idea);
        if (result) {
            setAnalysis(result);
        }
        setIsAnalyzing(false);
    };

    if (!analysis && !isAnalyzing) {
        return (
            <div className="glass-panel p-8 mt-8 border border-white/5 bg-gradient-to-br from-[#0f172a]/80 to-[#020617]/90 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-rose-500/10 rounded-full blur-[80px] group-hover:bg-rose-500/20 transition-colors duration-700"></div>
                <div className="relative z-10 flex flex-col items-center justify-center py-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(244,63,94,0.15)] group-hover:scale-110 transition-transform duration-500">
                        <Target size={28} className="text-rose-400" />
                    </div>
                    <h3 className="text-xl font-display text-white mb-2">Market Intelligence</h3>
                    <p className="text-sm font-light text-slate-400 max-w-sm mb-6">
                        Identify your competitors, expose their weaknesses, and formulate a winning differentiation strategy.
                    </p>
                    <button
                        onClick={handleAnalyze}
                        disabled={!idea}
                        className="px-6 py-2.5 rounded-full bg-rose-500/10 text-rose-400 font-bold text-sm border border-rose-500/30 hover:bg-rose-500/20 transition-all hover:shadow-[0_0_20px_rgba(244,63,94,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                        <TrendingUp size={16} className="mr-2" /> Run Competitor Analysis
                    </button>
                </div>
            </div>
        );
    }

    if (isAnalyzing) {
        return (
            <div className="glass-panel p-8 mt-8 border border-white/5 bg-gradient-to-br from-[#0f172a]/80 to-[#020617]/90 rounded-3xl flex items-center justify-center min-h-[300px]">
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 border-2 border-rose-500/30 border-t-rose-500 rounded-full animate-spin mb-4 shadow-[0_0_15px_rgba(244,63,94,0.5)]"></div>
                    <div className="text-sm text-rose-400 font-mono tracking-widest uppercase animate-pulse">Scanning Market Landscape...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="glass-panel p-8 mt-8 border border-rose-500/20 bg-gradient-to-br from-[#0f172a]/90 to-[#020617]/95 rounded-3xl relative overflow-hidden animate-fade-in shadow-[0_0_50px_-10px_rgba(244,63,94,0.15)]">
            <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="flex items-center justify-between mb-8 relative z-10 border-b border-white/5 pb-4">
                <h3 className="text-xl font-display text-white flex items-center">
                    <Target size={22} className="mr-3 text-rose-500" /> Competitor Intelligence
                </h3>
                <button onClick={handleAnalyze} className="text-slate-400 hover:text-white transition-colors" title="Rerun Analysis">
                    <RefreshCw size={16} />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center">
                        <AlertCircle size={14} className="mr-2" /> Major Competitors
                    </h4>
                    <div className="space-y-3">
                        {analysis?.competitors.map((comp, idx) => (
                            <div key={idx} className="bg-black/40 border border-white/5 p-4 rounded-2xl hover:border-white/10 transition-colors">
                                <div className="font-bold text-white text-sm mb-1">{comp.name}</div>
                                <div className="text-xs text-rose-400/80 font-light flex items-start">
                                    <span className="text-rose-500 mr-2 opacity-60">↳</span>
                                    <span><strong className="text-rose-400">Weakness:</strong> {comp.weakness}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center">
                        <Zap size={14} className="mr-2 text-amber-500" /> Strategic Differentiation
                    </h4>
                    <div className="space-y-3">
                        {analysis?.differentiationTips.map((tip, idx) => (
                            <div key={idx} className="bg-amber-500/5 border border-amber-500/10 p-4 rounded-2xl flex items-start">
                                <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-500 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 mr-3">
                                    {idx + 1}
                                </div>
                                <div className="text-sm font-light text-slate-300 leading-relaxed">
                                    {tip}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
