
import React, { useState, useEffect } from 'react';
import { Bug, CheckCircle2, AlertTriangle, ShieldCheck, Activity, Terminal, Play, Pause, RefreshCw, Zap, ArrowLeft, Loader2, Wand2 } from 'lucide-react';
import { AI_PERSONAS } from '../data/aiPersonas';
import { PersonaLog } from './ai/PersonaLog';
import { PerformanceScoreCard } from './testing/PerformanceScoreCard';

interface Props {
  onComplete: () => void;
  onBack: () => void;
  isTurbo?: boolean;
}

interface TestItem {
  id: number;
  name: string;
  status: 'pending' | 'running' | 'pass' | 'fail' | 'fixing';
  type: 'unit' | 'integration' | 'security';
}

const TESTS: TestItem[] = [
  { id: 1, name: 'Core Logic Integrity', status: 'pending', type: 'unit' },
  { id: 2, name: 'Security: SQL Injection Scan', status: 'pending', type: 'security' },
  { id: 3, name: 'Neural Fabric Cohesion', status: 'pending', type: 'integration' },
  { id: 4, name: 'Global Asset Verification', status: 'pending', type: 'integration' },
];

export const StageTesting: React.FC<Props> = ({ onComplete, onBack, isTurbo }) => {
  const [items, setItems] = useState<TestItem[]>(TESTS);
  const [isAttacked, setIsAttacked] = useState(false);
  const [isFixing, setIsFixing] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [attackLogs, setAttackLogs] = useState<{ id: string, message: string, type: 'error' | 'info' | 'success', persona?: any }[]>([]);

  const speedMultiplier = isTurbo ? 0.2 : 1;

  useEffect(() => {
    let currentIndex = 0;

    const runNext = () => {
      if (currentIndex >= items.length) {
        setTimeout(onComplete, 800 * speedMultiplier);
        return;
      }

      setItems(prev => prev.map((item, idx) => idx === currentIndex ? { ...item, status: 'running' } : item));

      setTimeout(() => {
        setItems(prev => prev.map((item, idx) => idx === currentIndex ? { ...item, status: 'pass' } : item));
        currentIndex++;
        runNext();
      }, 400 * speedMultiplier);
    };

    runNext();
  }, []);

  const handleBugAttack = () => {
    setIsAttacked(true);
    setAttackLogs([
      { id: '1', type: 'error', message: 'CRITICAL: Unhandled Rejection in PaymentGateway.tsx' },
      { id: '2', type: 'error', message: 'Memory Leak detected in MainThread' },
      { id: '3', type: 'error', message: 'Database connection pool exhausted. 0 active connections.' }
    ]);
  };

  const handleAIFix = () => {
    setIsFixing(true);

    // Simulate AI personas jumping in
    setTimeout(() => setAttackLogs(prev => [...prev, { id: '4', type: 'info', persona: AI_PERSONAS.devops, message: 'Investigating DB pool exhaustion. Isolating node.' }]), 1000);
    setTimeout(() => setAttackLogs(prev => [...prev, { id: '5', type: 'info', persona: AI_PERSONAS.architect, message: 'Found memory leak in PaymentGateway. Refactoring async loop.' }]), 3000);
    setTimeout(() => setAttackLogs(prev => [...prev, { id: '6', type: 'info', persona: AI_PERSONAS.frontend, message: 'Deploying hotfix patch v1.0.4-beta.' }]), 5000);
    setTimeout(() => {
      setAttackLogs(prev => [...prev, { id: '7', type: 'success', message: 'ALL SYSTEMS GREEN. Patch successful.' }]);
      setIsFixing(false);
      setIsFixed(true);
    }, 6500);
  };

  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-0 animate-[fade-in_0.5s_ease-out_forwards]">
        <div className="glass-panel p-6 rounded-xl border-t-4 border-purple-500 flex flex-col h-[400px]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              {onBack && (
                <button
                  onClick={onBack}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-slate-400 hover:text-white transition-all group"
                  title="Go Back"
                >
                  <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                </button>
              )}
              <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase flex items-center">
                <CheckCircle2 size={14} className="mr-2" /> QA Activity
              </h3>
            </div>
            {isTurbo && <span className="text-[10px] bg-orange-500/20 text-orange-500 px-2 py-0.5 rounded font-bold">Turbo Verifier</span>}
          </div>
          <div className="space-y-4 flex-1 flex flex-col overflow-hidden">
            <div className="space-y-2 overflow-y-auto scrollbar-hide flex-1">
              {items.map((test) => {
                if (test.status === 'pending') return null;
                let persona = AI_PERSONAS.qa;
                if (test.type === 'security') persona = AI_PERSONAS.devops;
                if (test.type === 'unit') persona = AI_PERSONAS.frontend;

                const msg = test.status === 'running' ? `Running ${test.name.toLowerCase()}...` : `${test.name} verified successfully.`;
                return <PersonaLog key={test.id} persona={persona} message={msg} delay={test.id * 100} />;
              })}
            </div>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest text-center mt-auto pt-4 border-t border-white/5 animate-pulse">Running Neural Diagnostics...</div>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-xl flex flex-col h-[400px]">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center">
            <Activity className="mr-2 text-cyan-600 dark:text-cyan-400" /> System Diagnostics
          </h3>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <PerformanceScoreCard title="Performance" score={98} delay={500} />
            <PerformanceScoreCard title="Accessibility" score={100} delay={800} />
            <PerformanceScoreCard title="Best Practices" score={95} delay={1100} />
            <PerformanceScoreCard title="SEO" score={100} delay={1400} />
          </div>

          <div className="space-y-3 mt-auto pt-4 border-t border-white/5 overflow-y-auto scrollbar-hide">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 sticky top-0 bg-[#0d1526]/80 backdrop-blur-md py-1">Test Matrix</h4>
            {items.map((test) => (
              <div key={test.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                <div className="flex items-center">
                  {test.status === 'pending' && <div className="w-4 h-4 rounded-full border-2 border-slate-700 mr-3 shrink-0"></div>}
                  {test.status === 'running' && <Loader2 className="w-4 h-4 text-cyan-500 animate-spin mr-3 shrink-0" />}
                  {test.status === 'pass' && <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-3 shrink-0" />}
                  <span className={`text-sm truncate max-w-[140px] ${test.status === 'running' ? 'text-white font-medium' : 'text-slate-400'}`} title={test.name}>
                    {test.name}
                  </span>
                </div>
                <span className="text-[10px] uppercase text-slate-600 font-bold shrink-0">{test.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Security Scan Panel */}
      <div className="glass-panel mt-6 p-6 rounded-xl bg-[#09090b] border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.05)] flex flex-col h-[280px]">
        <div className="flex items-center justify-between mb-6 border-b border-red-500/10 pb-4">
          <h3 className="text-red-400 text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <ShieldCheck size={16} /> Security Audit
          </h3>
          <div className="flex gap-1 items-center">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest mr-2 font-mono">Status: Secure</span>
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>

        <div className="flex-1 bg-black/60 rounded-lg border border-white/5 p-4 font-mono text-[10px] text-slate-400 overflow-y-auto scrollbar-hide space-y-2 relative">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>

          <div className="text-slate-500">Initializing OWASP ZAP Scanner v2.14.0...</div>
          <div className="text-cyan-500">Target: <span className="text-slate-300">virtual_fs://app/core</span></div>
          <div className="animate-fade-in" style={{ animationDelay: '1s' }}>
            <span className="text-slate-500">[1]</span> Running Dependency Audit... <span className="text-emerald-500 font-bold ml-2">PASS</span>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '1.5s' }}>
            <span className="text-slate-500">[2]</span> Checking JWT Signing Keys... <span className="text-emerald-500 font-bold ml-2">SECURE</span>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '2s' }}>
            <span className="text-slate-500">[3]</span> Simulating SQL Injection Vectors...
            <div className="pl-4 mt-1 text-slate-500 border-l border-white/10 ml-1">
              &gt; SELECT * FROM users WHERE id = '1 OR 1=1' <br />
              &gt; DB Response: Validated & Escaped <span className="text-emerald-500">✓</span>
            </div>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '3s' }}>
            <span className="text-slate-500">[4]</span> XSS Payload Reflection Test... <span className="text-emerald-500 font-bold ml-2">SANITIZED</span>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '4s' }}>
            <span className="text-slate-500">[5]</span> Rate Limit Verification... <span className="text-emerald-500 font-bold ml-2">ACTIVE</span>
          </div>

          <div className="mt-4 pt-4 border-t border-white/10 animate-fade-in" style={{ animationDelay: '5s' }}>
            <div className="flex items-center text-emerald-400 text-xs font-bold gap-2">
              <CheckCircle2 size={12} /> ZERO CRITICAL VULNERABILITIES FOUND
            </div>
          </div>
        </div>
      </div>

      {/* Chaos Engineering Panel */}
      <div className={`glass-panel mt-6 p-6 rounded-xl border transition-all duration-700 ${isAttacked && !isFixed ? 'border-red-500/50 bg-red-950/20 shadow-[0_0_50px_rgba(239,68,68,0.2)]' : isFixed ? 'border-emerald-500/30' : 'border-orange-500/20'}`}>
        <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-4">
          <h3 className={`text-sm font-bold uppercase tracking-widest flex items-center gap-2 ${isAttacked && !isFixed ? 'text-red-400' : isFixed ? 'text-emerald-400' : 'text-orange-400'}`}>
            <Bug size={16} /> Chaos Engineering: Bug Attack Mode
          </h3>
          {!isAttacked && !isFixing && !isFixed && (
            <button
              onClick={handleBugAttack}
              className="text-xs font-bold uppercase px-4 py-2 bg-orange-500/10 text-orange-400 hover:bg-orange-500/20 rounded-lg border border-orange-500/30 transition-all flex items-center shadow-[0_0_15px_rgba(249,115,22,0.1)]"
            >
              <Zap size={14} className="mr-2" /> Simulate Production Failure
            </button>
          )}
          {isAttacked && !isFixing && !isFixed && (
            <button
              onClick={handleAIFix}
              className="text-xs font-bold uppercase px-4 py-2 bg-purple-500 text-white hover:bg-purple-600 rounded-lg border border-purple-400 transition-all flex items-center shadow-[0_0_20px_rgba(168,85,247,0.4)] animate-pulse"
            >
              <Wand2 size={14} className="mr-2" /> Fix With AI Task Force
            </button>
          )}
          {isFixed && (
            <div className="text-xs font-bold uppercase px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/30 flex items-center">
              <ShieldCheck size={14} className="mr-2" /> System Hardened
            </div>
          )}
        </div>

        {isAttacked && (
          <div className="bg-black/60 rounded-xl border border-white/10 p-5 font-mono text-xs overflow-hidden h-48 flex flex-col relative">
            <div className="space-y-3 overflow-y-auto scrollbar-hide flex-1 pb-4">
              {attackLogs.map((log) => (
                <div key={log.id} className="animate-fade-in flex items-start gap-3">
                  {log.type === 'error' && <AlertTriangle size={14} className="text-red-500 shrink-0 mt-0.5" />}
                  {log.type === 'info' && log.persona && (
                    <div className={`w-5 h-5 rounded border ${log.persona.color.replace('bg-', 'border-').replace('text-', 'bg-').replace('400', '500/20')} flex items-center justify-center shrink-0`}>
                      <log.persona.icon size={10} className={log.persona.color.replace('bg-', 'text-')} />
                    </div>
                  )}
                  {log.type === 'success' && <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />}

                  <div className={`${log.type === 'error' ? 'text-red-400' : log.type === 'info' ? 'text-slate-300' : 'text-emerald-400'}`}>
                    {log.persona && <span className={`font-bold mr-2 ${log.persona.color.replace('bg-', 'text-')}`}>[{log.persona.name}]</span>}
                    {log.message}
                  </div>
                </div>
              ))}
              {isFixing && (
                <div className="flex items-center text-slate-500 gap-2 mt-4 animate-pulse">
                  <div className="w-4 h-4 rounded-full border-2 border-slate-700 border-t-purple-500 animate-spin"></div>
                  AI Agents actively patching...
                </div>
              )}
            </div>
          </div>
        )}

        {!isAttacked && (
          <p className="text-xs font-light text-slate-500">Inject critical faults into the application to test the AI team's hotfix response time.</p>
        )}
      </div>

    </div>
  );
};
