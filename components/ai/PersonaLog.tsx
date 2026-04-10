import React, { useState, useEffect } from 'react';
import { AIPersona } from '../../types/aiTeam';
import { PersonaBadge } from './PersonaBadge';

interface Props {
    persona: AIPersona;
    message: string;
    delay?: number;
}

export const PersonaLog: React.FC<Props> = ({ persona, message, delay = 0 }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, delay);
        return () => clearTimeout(timer);
    }, [delay]);

    if (!isVisible) return null;

    return (
        <div className="flex items-start gap-3 animate-fade-in mb-3 border border-white/5 bg-white/[0.02] p-3 rounded-xl backdrop-blur-sm hover:bg-white/[0.04] transition-colors relative overflow-hidden group">
            {/* Accent Glow */}
            <div className={`absolute left-0 top-0 bottom-0 w-0.5 ${persona.avatarColor} opacity-50 group-hover:opacity-100 transition-opacity`}></div>

            <div className="flex-shrink-0 mt-0.5">
                <PersonaBadge persona={persona} size="sm" showName={false} />
            </div>
            <div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-0.5 font-bold flex gap-2">
                    <span className="text-slate-400">{persona.name}</span>
                    <span>•</span>
                    <span>{persona.role}</span>
                </div>
                <div className="text-xs text-slate-300 font-mono">
                    <span className="text-slate-500 mr-2">&gt;</span>
                    {message}
                </div>
            </div>
        </div>
    );
};
