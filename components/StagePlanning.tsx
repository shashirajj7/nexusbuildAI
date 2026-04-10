
import React, { useState, useRef } from 'react';
import { Database, ProjectConfig, ProjectFeatures, TechStack, DesignStyle, ColorTheme } from '../types';
import {
    Settings2, Sparkles, ToggleRight, Fingerprint, Cpu, Wand2, Paperclip, X,
    LayoutTemplate, Briefcase, ShoppingBag, Rocket, Database as DatabaseIcon,
    Palette, Moon, Sun, Monitor, Layers, Zap, Grid, Box, Crown
} from 'lucide-react';
import { generateProjectBlueprint, improveProjectIdea, generateCEODecision } from '../services/geminiService';
import { CostEstimatorCard } from './planning/CostEstimatorCard';
import { CompetitorAnalysisCard } from './planning/CompetitorAnalysisCard';

interface Props {
    onComplete: (config: ProjectConfig, blueprint: string) => void;
    onBack: () => void;
}

const DESIGN_STYLES: { id: DesignStyle; label: string; desc: string; icon: any }[] = [
    { id: 'Minimal', label: 'Minimal', desc: 'Clean, open whitespace, elegant typography.', icon: LayoutTemplate },
    { id: 'Glassmorphism', label: 'Glass', desc: 'Soft blur, breathable, modern depth.', icon: Layers },
    { id: 'Luxury', label: 'Luxury', desc: 'Warm neutrals, serif fonts, sophisticated.', icon: Crown },
    { id: 'Cyberpunk', label: 'Neo-Tech', desc: 'Clean futuristic, accent glows.', icon: Zap },
    { id: 'Corporate', label: 'Enterprise', desc: 'Trustworthy, solid structure.', icon: Briefcase },
    { id: 'Neo-Brutalism', label: 'Bold', desc: 'High contrast, distinct sections.', icon: Box },
    { id: 'Retro', label: 'Nostalgic', desc: 'Warm tones, grainy textures.', icon: Grid },
];

const COLORS = [
    { id: 'indigo', hex: '#6366f1' },
    { id: 'blue', hex: '#3b82f6' },
    { id: 'cyan', hex: '#06b6d4' },
    { id: 'emerald', hex: '#10b981' },
    { id: 'rose', hex: '#f43f5e' },
    { id: 'amber', hex: '#f59e0b' },
    { id: 'violet', hex: '#8b5cf6' },
];

export const StagePlanning: React.FC<Props> = ({ onComplete, onBack }) => {
    const [idea, setIdea] = useState('');
    const [stack, setStack] = useState<TechStack>(TechStack.ReactNode);
    const [database, setDatabase] = useState<Database>(Database.Postgres);
    const [features, setFeatures] = useState<ProjectFeatures>({
        auth: true,
        payments: false,
        search: true,
        admin: false,
        notifications: false,
        analytics: true
    });

    // Design State
    const [designStyle, setDesignStyle] = useState<DesignStyle>('Luxury');
    const [colorTheme, setColorTheme] = useState<ColorTheme>('Light');
    const [primaryColor, setPrimaryColor] = useState<string>('amber');
    const [imageQuality, setImageQuality] = useState<'Standard' | 'High Resolution' | 'Artistic'>('Standard');

    const [referenceImages, setReferenceImages] = useState<string[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isEnhancing, setIsEnhancing] = useState(false);
    const [isCeoThinking, setIsCeoThinking] = useState(false);
    const [ceoDecision, setCeoDecision] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleToggle = (key: keyof ProjectFeatures) => {
        setFeatures(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleCeoMode = async () => {
        if (!idea) return alert("Please enter a basic idea first so the CEO knows what to build.");
        setIsCeoThinking(true);
        const decision = await generateCEODecision(idea);
        if (decision) {
            setStack(decision.stack);
            setDatabase(decision.database);
            setDesignStyle(decision.designStyle);
            setColorTheme(decision.colorTheme);
            setPrimaryColor(decision.primaryColor);
            setFeatures(decision.features);
            setCeoDecision(decision);
        }
        setIsCeoThinking(false);
    };

    const handleImprovePrompt = async () => {
        if (!idea) return;
        setIsEnhancing(true);
        const result = await improveProjectIdea(idea);
        if (typeof result === 'object') {
            setIdea(result.refinedIdea);
        } else {
            setIdea(result);
        }
        setIsEnhancing(false);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            Array.from(e.target.files).forEach((file: File) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    if (reader.result) {
                        setReferenceImages(prev => [...prev, reader.result as string]);
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const removeImage = (index: number) => {
        setReferenceImages(prev => prev.filter((_, i) => i !== index));
    };

    const applyTemplate = (type: 'saas' | 'portfolio' | 'ecommerce') => {
        if (type === 'saas') {
            setIdea("A B2B SaaS platform for project management with kanban boards, team collaboration features, and subscription billing.");
            setStack(TechStack.NextGo);
            setDesignStyle('Corporate');
            setColorTheme('Light');
            setPrimaryColor('blue');
            setFeatures({ auth: true, payments: true, search: true, admin: true, notifications: true, analytics: true });
        } else if (type === 'portfolio') {
            setIdea("A minimalist portfolio website for a senior product designer featuring a case study gallery, about me section, and contact form.");
            setStack(TechStack.ReactNode);
            setDesignStyle('Minimal');
            setColorTheme('Light');
            setPrimaryColor('indigo');
            setFeatures({ auth: false, payments: false, search: false, admin: true, notifications: false, analytics: true });
        } else if (type === 'ecommerce') {
            setIdea("A high-end luxury e-commerce boutique selling rare wines and spirits with a timeline history, sommelier notes, and exclusive membership access.");
            setStack(TechStack.ReactNode);
            setDesignStyle('Luxury');
            setColorTheme('Midnight');
            setPrimaryColor('amber');
            setFeatures({ auth: true, payments: true, search: true, admin: true, notifications: true, analytics: true });
        }
    };

    const handleSubmit = async () => {
        if (!idea) return;
        setIsGenerating(true);
        const config: ProjectConfig = {
            idea,
            stack,
            database,
            features,
            design: {
                style: designStyle,
                theme: colorTheme,
                primaryColor: primaryColor
            },
            referenceImages: referenceImages || [],
            imageQuality
        };
        const blueprint = await generateProjectBlueprint(config);
        setIsGenerating(false);
        onComplete(config, blueprint);
    };

    return (
        <div className="space-y-8 animate-fade-in pb-12">

            {/* Cinematic High-Res Hero Section (Unsplash) */}
            <div className="relative w-full h-72 rounded-[2rem] overflow-hidden group">
                <div className="absolute inset-0 bg-midnight-900"></div>
                <img
                    src="https://picsum.photos/seed/planning/1200/800"
                    alt="AI Planning Interface"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[2000ms]"
                />

                {/* Soft Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-900 via-midnight-900/40 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-midnight-900/60 via-transparent to-transparent"></div>

                {/* Hero Content */}
                <div className="absolute bottom-0 left-0 p-10 w-full md:w-2/3">
                    <div className="flex items-center space-x-2 text-accent-teal mb-3 animate-slide-in-right">
                        <Cpu size={18} />
                        <span className="text-xs font-medium uppercase tracking-widest text-accent-teal/80">System Initialization</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-display font-light text-white mb-4 leading-tight tracking-tight">
                        Design <span className="text-gradient-gold font-medium">Without Limits</span>
                    </h2>
                    <p className="text-slate-300 max-w-lg text-lg opacity-90 leading-relaxed font-light">
                        Create spaces that breathe. Nexus AI constructs modern, open architectures tailored to your vision.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                {/* LEFT COLUMN: Concept & Templates */}
                <div className="lg:col-span-8 space-y-12">

                    {/* 1. Core Concept */}
                    <div className="glass-panel p-10 animate-scale-in">
                        <h3 className="text-xl font-display font-medium text-white mb-8 flex items-center">
                            <Sparkles size={22} className="mr-3 text-accent-teal" /> Core Concept
                        </h3>

                        {/* Quick Templates */}
                        <div className="grid grid-cols-3 gap-6 mb-8">
                            <button onClick={() => applyTemplate('saas')} className="p-4 rounded-3xl bg-white/5 hover:bg-white/10 transition-all text-left group border border-white/5 hover:border-white/10 hover:-translate-y-1">
                                <Rocket size={24} className="text-accent-teal mb-3 group-hover:scale-110 transition-transform" />
                                <div className="font-medium text-white text-sm">SaaS Platform</div>
                            </button>
                            <button onClick={() => applyTemplate('portfolio')} className="p-4 rounded-3xl bg-white/5 hover:bg-white/10 transition-all text-left group border border-white/5 hover:border-white/10 hover:-translate-y-1">
                                <Briefcase size={24} className="text-accent-rose mb-3 group-hover:scale-110 transition-transform" />
                                <div className="font-medium text-white text-sm">Portfolio</div>
                            </button>
                            <button onClick={() => applyTemplate('ecommerce')} className="p-4 rounded-3xl bg-white/5 hover:bg-white/10 transition-all text-left group border border-white/5 hover:border-white/10 hover:-translate-y-1">
                                <ShoppingBag size={24} className="text-accent-gold mb-3 group-hover:scale-110 transition-transform" />
                                <div className="font-medium text-white text-sm">Luxury Store</div>
                            </button>
                        </div>

                        <div className="relative group">
                            <div className="relative bg-white/5 rounded-3xl border border-white/10 focus-within:bg-white/[0.07] transition-all">
                                <textarea
                                    className="w-full bg-transparent border-none rounded-2xl p-6 text-white placeholder-slate-500 focus:ring-0 outline-none transition-all h-40 resize-none text-lg leading-relaxed font-light"
                                    placeholder="Describe your dream application in detail..."
                                    value={idea}
                                    onChange={(e) => setIdea(e.target.value)}
                                />

                                {/* Thumbnails */}
                                {referenceImages.length > 0 && (
                                    <div className="flex gap-4 px-6 pb-6 overflow-x-auto">
                                        {referenceImages.map((img, i) => (
                                            <div key={i} className="relative group/img shrink-0">
                                                <img src={img} alt="reference" className="w-16 h-16 object-cover rounded-2xl border border-white/10" />
                                                <button
                                                    onClick={() => removeImage(i)}
                                                    className="absolute -top-2 -right-2 bg-rose-500 text-white rounded-full p-1 opacity-0 group-hover/img:opacity-100 transition-opacity shadow-lg"
                                                >
                                                    <X size={12} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="text-sm flex items-center px-4 py-2 rounded-full text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                                >
                                    <Paperclip size={16} className="mr-2" />
                                    {referenceImages.length > 0 ? `${referenceImages.length} attached` : 'Attach References'}
                                </button>
                                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" multiple onChange={handleImageUpload} />

                                <div className="flex gap-3">
                                    {idea && (
                                        <button
                                            onClick={handleCeoMode}
                                            disabled={isCeoThinking}
                                            className={`text-sm flex items-center px-5 py-2 rounded-full border transition-all duration-500 ${isCeoThinking ? 'bg-white/10 border-white/10 text-slate-300' : 'bg-purple-500/10 border-purple-500/30 text-purple-400 hover:bg-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.15)]'}`}
                                        >
                                            {isCeoThinking ? <span className="animate-spin mr-2">✦</span> : <Crown size={14} className="mr-2" />}
                                            {isCeoThinking ? 'Formulating Strategy...' : 'Let AI Decide Everything'}
                                        </button>
                                    )}
                                    {idea && (
                                        <button
                                            onClick={handleImprovePrompt}
                                            disabled={isEnhancing}
                                            className={`text-sm flex items-center px-5 py-2 rounded-full border transition-all duration-500 ${isEnhancing ? 'bg-white/10 border-white/10 text-slate-300' : 'bg-accent-gold/10 border-accent-gold/30 text-accent-gold hover:bg-accent-gold/20'}`}
                                        >
                                            {isEnhancing ? <span className="animate-spin mr-2">✦</span> : <Wand2 size={14} className="mr-2" />}
                                            {isEnhancing ? 'Enhancing...' : 'Enhance with AI'}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CEO Decision Report */}
                    {ceoDecision && (
                        <div className="mt-8 p-6 rounded-2xl bg-[#111827] border border-purple-500/20 shadow-[0_0_40px_rgba(168,85,247,0.1)] relative overflow-hidden group animate-scale-in">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-[50px] pointer-events-none group-hover:scale-150 transition-transform duration-700"></div>
                            <h4 className="text-purple-400 font-bold text-xs uppercase tracking-widest flex items-center mb-4">
                                <Crown size={14} className="mr-2" /> CEO Decision Report
                            </h4>
                            <div className="text-sm text-slate-300 font-light leading-relaxed border-l-2 border-purple-500/30 pl-4 mb-4">
                                "{ceoDecision.reasoning}"
                            </div>
                            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-2 rounded-lg border border-emerald-500/20">
                                <Zap size={12} /> <span className="text-emerald-500/70 mr-1">Monetization:</span> {ceoDecision.monetization}
                            </div>
                        </div>
                    )}

                    {/* 2. Aesthetic & Design */}
                    <div className="glass-panel p-10">
                        <h3 className="text-xl font-display font-medium text-white mb-8 flex items-center">
                            <Palette size={22} className="mr-3 text-accent-rose" /> Aesthetics & Theme
                        </h3>

                        <div className="space-y-10">
                            <div>
                                <label className="block text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">Design Style</label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {DESIGN_STYLES.map((style) => {
                                        const Icon = style.icon;
                                        return (
                                            <button
                                                key={style.id}
                                                onClick={() => setDesignStyle(style.id)}
                                                className={`p-5 rounded-3xl border text-left transition-all duration-300 ${designStyle === style.id ? 'bg-accent-rose/10 border-accent-rose text-white shadow-[0_0_20px_-5px_rgba(225,112,85,0.3)]' : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:-translate-y-1'}`}
                                            >
                                                <div className="flex items-center mb-2">
                                                    <Icon size={18} className={`mr-2 ${designStyle === style.id ? 'text-accent-rose' : 'text-slate-500'}`} />
                                                    <span className="text-base font-medium">{style.label}</span>
                                                </div>
                                                <div className="text-xs opacity-60 leading-relaxed font-light">{style.desc}</div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div>
                                    <label className="block text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">Atmosphere</label>
                                    <div className="flex p-1.5 bg-midnight-800 rounded-2xl border border-white/5">
                                        {(['Light', 'Midnight', 'Dark'] as ColorTheme[]).map((theme) => (
                                            <button
                                                key={theme}
                                                onClick={() => setColorTheme(theme)}
                                                className={`flex-1 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${colorTheme === theme ? 'bg-white/10 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                                            >
                                                {theme === 'Light' && <Sun size={14} />}
                                                {theme === 'Midnight' && <Moon size={14} />}
                                                {theme === 'Dark' && <Monitor size={14} />}
                                                {theme}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">Brand Tint</label>
                                    <div className="flex flex-wrap gap-4">
                                        {COLORS.map((c) => (
                                            <button
                                                key={c.id}
                                                onClick={() => setPrimaryColor(c.id)}
                                                className={`w-10 h-10 rounded-full border-2 transition-all duration-300 ${primaryColor === c.id ? 'border-white scale-110 shadow-[0_0_15px_currentColor]' : 'border-transparent opacity-50 hover:opacity-100 hover:scale-105'}`}
                                                style={{ backgroundColor: c.hex, color: c.hex }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 3. Competitor Intelligence */}
                        <CompetitorAnalysisCard idea={idea} />
                    </div>

                    {/* RIGHT COLUMN: Technical & Action */}
                    <div className="lg:col-span-4 space-y-8">

                        {/* Tech Stack */}
                        <div className="glass-panel p-8">
                            <h3 className="text-lg font-display font-medium text-white mb-6 flex items-center">
                                <Settings2 size={20} className="mr-3 text-accent-teal" /> Architecture
                            </h3>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">Stack</label>
                                    <div className="relative mb-6">
                                        <select
                                            className="w-full bg-midnight-800 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-accent-teal transition-all text-sm appearance-none cursor-pointer"
                                            value={stack}
                                            onChange={(e) => setStack(e.target.value as TechStack)}
                                        >
                                            {Object.values(TechStack).map(v => <option key={v} value={v}>{v}</option>)}
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                            <ChevronDown size={14} />
                                        </div>
                                    </div>
                                    <label className="block text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">Image Quality Mode</label>
                                    <div className="relative">
                                        <select
                                            className="w-full bg-midnight-800 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-accent-teal transition-all text-sm appearance-none cursor-pointer"
                                            value={imageQuality}
                                            onChange={(e) => setImageQuality(e.target.value as 'Standard' | 'High Resolution' | 'Artistic')}
                                        >
                                            <option value="Standard">Standard (Fast Generated)</option>
                                            <option value="High Resolution">High Resolution (Premium 4K)</option>
                                            <option value="Artistic">Artistic (Curated Collections)</option>
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                            <ChevronDown size={14} />
                                        </div>
                                    </div>
                                </div>

                                <CostEstimatorCard stack={stack} database={database} features={features} />
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4">
                            <button
                                onClick={onBack}
                                className="px-6 py-5 rounded-2xl font-bold text-lg text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 transition-all"
                            >
                                Back
                            </button>
                            <button
                                disabled={!idea || isGenerating}
                                onClick={handleSubmit}
                                className={`flex-1 py-5 rounded-2xl font-bold text-lg flex items-center justify-center space-x-3 transition-all duration-500 shadow-xl
                    ${!idea || isGenerating
                                        ? 'bg-midnight-800 text-slate-600 cursor-not-allowed border border-white/5'
                                        : 'bg-white text-midnight-900 hover:scale-[1.02] shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]'
                                    }`}
                            >
                                {isGenerating ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-slate-400 border-t-midnight-900 rounded-full animate-spin"></div>
                                        <span>Architecting...</span>
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={20} className="text-accent-rose" />
                                        <span>Generate Blueprint</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ChevronDown = ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
);
