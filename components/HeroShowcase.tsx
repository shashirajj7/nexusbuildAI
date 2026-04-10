
import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, ArrowRight, Zap, Cpu, Rocket, ChevronLeft, ChevronRight } from 'lucide-react';
import { MOCK_TEMPLATES } from '../utils/mockTemplates';

interface Props {
  onEnter: () => void;
  onInstantDemo?: () => void;
  onEnterDemo?: () => void;
}

export const HeroShowcase: React.FC<Props> = ({ onEnter, onInstantDemo }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [iframeUrls, setIframeUrls] = useState<string[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Create blob URLs for all templates
  useEffect(() => {
    const urls = MOCK_TEMPLATES.map(t => {
      const blob = new Blob([t.html], { type: 'text/html' });
      return URL.createObjectURL(blob);
    });
    setIframeUrls(urls);
    return () => urls.forEach(url => URL.revokeObjectURL(url));
  }, []);

  // Auto-rotate every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveIndex(prev => (prev + 1) % MOCK_TEMPLATES.length);
        setIsTransitioning(false);
      }, 400);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const goTo = useCallback((index: number) => {
    if (index === activeIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex(index);
      setIsTransitioning(false);
    }, 300);
  }, [activeIndex]);

  const goNext = () => goTo((activeIndex + 1) % MOCK_TEMPLATES.length);
  const goPrev = () => goTo((activeIndex - 1 + MOCK_TEMPLATES.length) % MOCK_TEMPLATES.length);

  const currentTemplate = MOCK_TEMPLATES[activeIndex];

  return (
    <div className="min-h-screen w-full bg-[#050507] text-white overflow-x-hidden relative flex flex-col">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-accent-teal/5 rounded-full blur-[140px] animate-breath"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-accent-gold/5 rounded-full blur-[140px] animate-breath" style={{ animationDelay: '3s' }}></div>
      </div>

      <nav className="relative z-50 flex items-center justify-between px-10 py-10 max-w-[1800px] mx-auto w-full">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.location.reload()}>
          <div className="w-10 h-10 bg-white text-midnight-900 rounded-2xl flex items-center justify-center shadow-2xl">
            <Cpu size={22} />
          </div>
          <span className="text-2xl font-display font-bold tracking-tighter">NexusBuild<span className="text-accent-teal">.ai</span></span>
        </div>
        <div className="flex items-center gap-6">
          <button
            onClick={onEnter}
            className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-all"
          >
            Manual Mode
          </button>
          <button
            onClick={onInstantDemo}
            className="px-8 py-3 bg-white text-midnight-900 rounded-2xl text-xs font-bold hover:scale-105 transition-all shadow-xl shadow-white/10"
          >
            Launch Instant Synthesis
          </button>
        </div>
      </nav>

      <main className="relative z-10 max-w-[1800px] mx-auto px-10 flex-1 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent-teal/10 border border-accent-teal/20 rounded-full">
            <Sparkles size={14} className="text-accent-teal" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-teal/80">Neural Fabrication OS v4.0</span>
          </div>

          <h1 className="text-8xl md:text-[9rem] font-display font-bold leading-[0.85] tracking-tighter">
            Build at <br />
            <span className="text-gradient-gold">the speed of thought.</span>
          </h1>

          <p className="text-2xl text-slate-400 font-light max-w-lg leading-relaxed">
            Nexus synthesizes high-end enterprise architecture and Awwwards-winning interfaces in seconds. Experience the future of software fabrication.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 pt-6">
            <button
              onClick={onInstantDemo}
              className="px-12 py-6 bg-accent-teal text-midnight-900 rounded-3xl font-bold text-lg flex items-center justify-center space-x-3 hover:scale-105 transition-all shadow-2xl shadow-accent-teal/20 group"
            >
              <Zap size={24} fill="currentColor" className="group-hover:scale-110 transition-transform" />
              <span>Fast-Track Demo</span>
            </button>
            <button
              onClick={onEnter}
              className="px-12 py-6 glass rounded-3xl font-bold text-lg flex items-center justify-center space-x-3 hover:bg-white/10 transition-all border-white/10"
            >
              <Rocket size={20} className="text-accent-gold" />
              <span>Custom Build</span>
            </button>
          </div>
        </div>

        {/* Preview with rotating mock pages */}
        <div className="relative group perspective-[2000px]">
          <div className="absolute inset-0 bg-accent-teal/10 blur-[150px] opacity-30 animate-pulse"></div>

          <div className="relative z-10 glass rounded-[3rem] border-white/10 shadow-2xl overflow-hidden transition-all duration-1000" style={{ height: '700px' }}>
            {/* Browser chrome bar */}
            <div className="absolute top-0 w-full h-12 bg-white/5 backdrop-blur-md border-b border-white/10 flex items-center px-6 justify-between z-20">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/30"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/30"></div>
              </div>
              <div className="text-[10px] font-mono text-accent-teal/60">{currentTemplate.name.toLowerCase().replace(/\s/g, '-')}.nexus.live</div>
              {/* Nav arrows */}
              <div className="flex gap-2">
                <button onClick={goPrev} className="p-1 hover:bg-white/10 rounded transition-colors">
                  <ChevronLeft size={14} className="text-slate-400" />
                </button>
                <button onClick={goNext} className="p-1 hover:bg-white/10 rounded transition-colors">
                  <ChevronRight size={14} className="text-slate-400" />
                </button>
              </div>
            </div>

            {/* Iframe with crossfade */}
            <div className={`w-full h-full pt-12 transition-opacity duration-400 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
              {iframeUrls[activeIndex] && (
                <iframe
                  src={iframeUrls[activeIndex]}
                  className="w-full h-full border-none"
                  title={`${currentTemplate.name} Preview`}
                />
              )}
            </div>
          </div>

          {/* Template label */}
          <div className="absolute -bottom-4 left-8 z-20 glass px-5 py-3 rounded-2xl flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-accent-teal animate-pulse"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{currentTemplate.name}</span>
          </div>

          {/* Dot indicators */}
          <div className="absolute -bottom-4 right-8 z-20 flex gap-2">
            {MOCK_TEMPLATES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === activeIndex
                    ? 'bg-accent-teal w-6'
                    : 'bg-white/20 hover:bg-white/40'
                  }`}
              />
            ))}
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-16 px-10 max-w-[1800px] mx-auto w-full flex justify-between items-center text-slate-600 font-mono text-[10px] tracking-[0.4em] uppercase">
        <div>System Ready • Latency: 2ms</div>
        <div>NexusBuild AI © 2026</div>
      </footer>
    </div>
  );
};
