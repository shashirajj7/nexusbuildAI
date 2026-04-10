import React from 'react';
import { CheckCircle2, BrainCircuit, Code2, Hammer, ShieldCheck, Rocket, Activity, Zap } from 'lucide-react';
import { PipelineStage } from '../types';

interface Props {
  currentStage: number;
  onStageSelect?: (stageIndex: number) => void;
}

const stages: { id: PipelineStage; label: string; icon: any }[] = [
  { id: 'planning', label: 'Concept', icon: BrainCircuit },
  { id: 'codegen', label: 'Architect', icon: Code2 },
  { id: 'development', label: 'Build', icon: Hammer },
  { id: 'testing', label: 'Verify', icon: ShieldCheck },
  { id: 'deploy', label: 'Launch', icon: Rocket },
  { id: 'monitor', label: 'Live', icon: Activity },
];

export const PipelineStepper: React.FC<Props> = ({ currentStage, onStageSelect }) => {
  return (
    <div className="w-full py-6 px-4 mb-8 pt-32">
      <div className="relative flex items-center justify-between w-full max-w-6xl mx-auto">

        {/* Progress Track Background */}
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-[2px] bg-white/10 -z-10 overflow-hidden backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full h-full opacity-50"></div>
        </div>

        {/* Active Photon Beam */}
        <div
          className="absolute left-0 top-1/2 transform -translate-y-1/2 h-[1px] bg-gradient-to-r from-cyan-500/50 via-blue-500/50 to-purple-500/50 transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] -z-10"
          style={{ width: `${(currentStage / (stages.length - 1)) * 100}%` }}
        >
          {/* Glowing Head */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-24 h-1 bg-gradient-to-r from-transparent to-cyan-400/50 blur-[2px]"></div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white/80 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-cyan-500/10 rounded-full blur-sm"></div>
        </div>

        {stages.map((stage, index) => {
          const Icon = stage.icon;
          const isActive = index === currentStage;
          const isCompleted = index < currentStage;
          const isClickable = index <= currentStage;

          return (
            <div
              key={stage.id}
              className={`flex flex-col items-center group relative z-10 ${isClickable ? 'cursor-pointer' : 'cursor-default'}`}
              onClick={() => isClickable && onStageSelect && onStageSelect(index)}
            >

              {/* Stage Icon */}
              <div
                className={`
                  relative w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-700
                  ${isActive
                    ? 'glass-panel border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.15)] scale-125 bg-white/5 backdrop-blur-xl'
                    : isCompleted
                      ? 'bg-cyan-900/10 border border-cyan-500/20 text-cyan-400 backdrop-blur-md group-hover:bg-cyan-900/20'
                      : 'bg-white/5 border border-white/5 text-slate-600 backdrop-blur-sm'
                  }
                `}
              >
                {/* Active Inner Glow */}
                {isActive && (
                  <div className="absolute inset-0 rounded-2xl bg-cyan-400/5 animate-pulse"></div>
                )}

                {isCompleted ? (
                  <CheckCircle2 size={20} className="text-cyan-400/80 drop-shadow-[0_0_4px_rgba(34,211,238,0.3)]" />
                ) : (
                  <Icon
                    size={20}
                    className={`transition-colors duration-500 ${isActive ? 'text-cyan-300 drop-shadow-[0_0_5px_rgba(34,211,238,0.3)]' : 'text-slate-500'}`}
                  />
                )}
              </div>

              {/* Label */}
              <div className={`
                absolute -bottom-8 transition-all duration-500 flex flex-col items-center
                ${isActive ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0'}
              `}>
                <span
                  className={`
                    text-[10px] font-bold uppercase tracking-widest
                    ${isActive ? 'text-cyan-300' : isCompleted ? 'text-slate-500 group-hover:text-cyan-400/70' : 'text-slate-600'}
                    `}
                >
                  {stage.label}
                </span>
                {isActive && <div className="w-1 h-1 bg-cyan-400 rounded-full mt-1 shadow-[0_0_10px_rgba(34,211,238,1)]"></div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};