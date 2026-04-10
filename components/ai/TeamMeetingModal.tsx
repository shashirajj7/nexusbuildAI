import React, { useState, useEffect } from 'react';
import { Users, X, Activity } from 'lucide-react';
import { AI_PERSONAS } from '../../data/aiPersonas';
import { ProjectConfig } from '../../types';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    config: ProjectConfig;
}

interface ChatMessage {
    id: number;
    persona: any;
    message: string;
}

export const TeamMeetingModal: React.FC<Props> = ({ isOpen, onClose, config }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isTyping, setIsTyping] = useState<string | null>(null);

    useEffect(() => {
        if (!isOpen) {
            setMessages([]);
            setIsTyping(null);
            return;
        }

        const script: { persona: any; text: string; delay: number }[] = [
            { persona: AI_PERSONAS.architect, text: `Initializing ${config.stack} baseline architecture. Establishing container topologies.`, delay: 1000 },
            { persona: AI_PERSONAS.frontend, text: `Roger that. I'm binding the ${config.design.theme} theme tokens and ${config.design.style} components now.`, delay: 3500 },
            { persona: AI_PERSONAS.devops, text: `Provisioning ${config.database} cluster instances. Standing by for schema migrations.`, delay: 6000 },
            { persona: AI_PERSONAS.qa, text: `Injecting zero-day security guards. Awaiting first build for end-to-end traversal.`, delay: 8500 },
            { persona: AI_PERSONAS.architect, text: `All subsystems aligned. Commencing primary synthesis run.`, delay: 11000 }
        ];

        script.forEach((step, index) => {
            setTimeout(() => setIsTyping(step.persona.name), step.delay - 500);

            setTimeout(() => {
                setIsTyping(null);
                setMessages(prev => [...prev, { id: index, persona: step.persona, message: step.text }]);
            }, step.delay);
        });

        setTimeout(() => {
            onClose();
        }, 14000);

    }, [isOpen, config, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xl flex items-center justify-center animate-fade-in p-4">
            <div className="w-full max-w-2xl bg-[#09090b] border border-white/10 rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col h-[500px] animate-scale-in">

                {/* Header */}
                <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                            <Users size={18} className="text-blue-400" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-sm flex items-center gap-2">
                                Nexus Tactical Briefing
                                <span className="flex items-center text-[9px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full uppercase tracking-widest animate-pulse">
                                    <Activity size={10} className="mr-1" /> Live
                                </span>
                            </h3>
                            <p className="text-xs text-slate-500 font-mono mt-0.5">Secure AI Communication Link</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-500 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                        <X size={20} />
                    </button>
                </div>

                {/* Chat Area */}
                <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6">
                    <div className="text-center text-xs text-slate-600 font-mono tracking-widest uppercase mb-4 border-b border-white/5 pb-4">
                        Encrypted Session Commenced
                    </div>

                    {messages.map((msg) => (
                        <div key={msg.id} className="flex gap-4 animate-slide-in-right opacity-0 animate-[slide-in-right_0.4s_ease-out_forwards]">
                            <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${msg.persona.color.replace('bg-', 'border-').replace('text-', 'bg-').replace('400', '500/20')}`}>
                                <msg.persona.icon size={18} className={msg.persona.color.replace('bg-', 'text-')} />
                            </div>
                            <div className="flex-1 bg-white/5 border border-white/5 rounded-2xl rounded-tl-none p-4 shadow-lg backdrop-blur-sm">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className={`font-bold text-xs ${msg.persona.color.replace('bg-', 'text-')}`}>{msg.persona.name}</span>
                                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono border border-slate-700 rounded px-1">{msg.persona.role}</span>
                                </div>
                                <p className="text-sm font-light text-slate-300 leading-relaxed">{msg.message}</p>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex gap-4 animate-fade-in opacity-50">
                            <div className="w-10 h-10 rounded-2xl border border-white/10 flex items-center justify-center shrink-0">
                                <div className="w-1 h-1 rounded-full bg-slate-500 animate-ping"></div>
                            </div>
                            <div className="bg-white/5 border border-white/5 rounded-2xl rounded-tl-none px-4 py-3 flex items-center">
                                <div className="flex gap-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
