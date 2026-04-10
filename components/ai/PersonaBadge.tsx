import React from 'react';
import { AIPersona } from '../../types/aiTeam';

interface Props {
    persona: AIPersona;
    size?: 'sm' | 'md' | 'lg';
    showName?: boolean;
}

export const PersonaBadge: React.FC<Props> = ({ persona, size = 'sm', showName = true }) => {
    const sizeClasses = {
        sm: 'w-6 h-6',
        md: 'w-8 h-8',
        lg: 'w-10 h-10'
    };

    const iconSizes = {
        sm: 12,
        md: 14,
        lg: 16
    };

    const Icon = persona.icon;

    return (
        <div className="flex items-center gap-2">
            <div className={`${sizeClasses[size]} ${persona.avatarColor} rounded-lg flex items-center justify-center shadow-lg`}>
                <Icon size={iconSizes[size]} className="text-white" />
            </div>
            {showName && (
                <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-200">{persona.name}</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest">{persona.role}</span>
                </div>
            )}
        </div>
    );
};
