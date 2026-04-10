
import React, { useState, useEffect, useRef } from 'react';
import { LogEntry } from '../types';
import { Terminal, FolderOpen, Loader2, GitBranch, Zap, ArrowLeft } from 'lucide-react';
import { AI_PERSONAS } from '../data/aiPersonas';
import { PersonaLog } from './ai/PersonaLog';

interface Props {
  onComplete: () => void;
  onBack: () => void;
  isTurbo?: boolean;
}

const BUILD_STEPS = [
  'Initializing CI/CD environment...',
  'Compiling optimized artifacts...',
  'Minifying global assets...',
  'Deploying to edge nodes...',
  'Build successful.'
];

export const StageDevelopment: React.FC<Props> = ({ onComplete, onBack, isTurbo }) => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const speedMultiplier = isTurbo ? 0.2 : 1;

  useEffect(() => {
    let step = 0;
    const interval = setInterval(() => {
      if (step >= BUILD_STEPS.length) {
        clearInterval(interval);
        setTimeout(onComplete, 800 * speedMultiplier);
        return;
      }

      const newLog: LogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        level: step === BUILD_STEPS.length - 1 ? 'success' : 'info',
        message: BUILD_STEPS[step]
      };

      setLogs(prev => [...prev, newLog]);
      step++;
    }, 400 * speedMultiplier);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="h-[500px] grid grid-cols-12 gap-4 animate-fade-in">
      <div className="col-span-12 md:col-span-4 flex flex-col gap-4">
        <div className="glass-panel rounded-lg p-4 flex-1 overflow-hidden hidden md:block">
          <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase mb-4 flex items-center">
            <FolderOpen size={14} className="mr-2" /> Deployment Log
          </h3>
          <div className="flex gap-4 items-center mb-4">
            {onBack && (
              <button
                onClick={onBack}
                className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-slate-400 hover:text-white transition-all group"
                title="Go Back"
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              </button>
            )}
            <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3 backdrop-blur-md flex-1">
              <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-2">
                <span>BUILD PROGRESS</span>
                <span>{Math.floor((logs.length / BUILD_STEPS.length) * 100)}%</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 transition-all duration-300" style={{ width: `${(logs.length / BUILD_STEPS.length) * 100}%` }}></div>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-500 italic">Edge node synchronization active...</p>
        </div>

        <div className="glass-panel rounded-lg p-4 flex-1 overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-600 dark:text-slate-400 text-xs font-bold uppercase flex items-center">
              <GitBranch size={14} className="mr-2 text-purple-500" /> Edge Region: AP-SOUTH
            </h3>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <div className="relative">
              <div className="w-16 h-16 border-2 border-cyan-500/20 rounded-full animate-ping"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap size={24} className="text-cyan-400 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-12 md:col-span-8 bg-slate-900 dark:bg-slate-950 rounded-lg border border-slate-700 dark:border-slate-800 flex flex-col font-mono text-sm overflow-hidden shadow-2xl">
        <div className="bg-slate-800 dark:bg-slate-900 p-3 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center text-slate-300">
            <Terminal size={14} className="mr-2" />
            <span>deployment_agent@nexus:~</span>
          </div>
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-2 scrollbar-hide">
          {logs.map(log => {
            let persona = AI_PERSONAS.devops;
            if (log.message.includes('artifacts') || log.message.includes('assets')) persona = AI_PERSONAS.frontend;
            return <PersonaLog key={log.id} persona={persona} message={log.message} />;
          })}
          {logs.length < BUILD_STEPS.length && (
            <div className="flex items-center text-cyan-500 mt-2">
              <Loader2 className="animate-spin mr-2" size={14} />
              Deploying...
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
};
