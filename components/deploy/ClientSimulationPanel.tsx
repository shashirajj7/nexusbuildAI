import React, { useState } from 'react';
import { Users, User, MessageSquare, CheckCircle2, Loader2, Sparkles, Send } from 'lucide-react';

interface Props {
    onApplyFeedback: (feedback: string) => void;
    isRegenerating: boolean;
}

interface ClientPersona {
    id: string;
    name: string;
    role: string;
    avatar: string;
    feedbacks: string[];
}

const CLIENTS: ClientPersona[] = [
    {
        id: 'startup',
        name: 'Alex Rivera',
        role: 'Startup Founder',
        avatar: 'bg-blue-500',
        feedbacks: [
            "The hero section needs more impact. Make the primary CTA button larger and use an energetic gradient to drive conversions.",
            "Can we make the pricing table glow when you hover over the pro tier? It needs to feel more premium."
        ]
    },
    {
        id: 'ecommerce',
        name: 'Sarah Chen',
        role: 'Luxury E-com Director',
        avatar: 'bg-rose-500',
        feedbacks: [
            "It feels a bit too cluttered. Increase whitespace globally and switch to a more elegant, minimalist serif typography.",
            "The product cards need a softer glassmorphism effect. Lower the opacity and increase the blur."
        ]
    },
    {
        id: 'restaurant',
        name: 'Marcus Thorne',
        role: 'Restaurateur',
        avatar: 'bg-amber-500',
        feedbacks: [
            "We need warmer tones. Shift the primary color palette towards rich ambers and dark woods.",
            "The mobile menu needs to be absolute priority. Make the navigation sticky and highly visible."
        ]
    }
];

export const ClientSimulationPanel: React.FC<Props> = ({ onApplyFeedback, isRegenerating }) => {
    const [activeClient, setActiveClient] = useState<string | null>(null);
    const [currentFeedback, setCurrentFeedback] = useState<string | null>(null);
    const [isSimulating, setIsSimulating] = useState(false);

    const handleSimulate = (clientId: string) => {
        setIsSimulating(true);
        setActiveClient(clientId);
        setCurrentFeedback(null);

        setTimeout(() => {
            const client = CLIENTS.find(c => c.id === clientId);
            if (client) {
                // Pick a random feedback
                const fb = client.feedbacks[Math.floor(Math.random() * client.feedbacks.length)];
                setCurrentFeedback(fb);
            }
            setIsSimulating(false);
        }, 1500);
    };

    return (
        <div className="glass-panel p-8 rounded-[2rem] border-l-4 border-indigo-500 animate-scale-in" style={{ animationDelay: '150ms' }}>
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-display font-bold text-white flex items-center">
                    <Users className="mr-2 text-indigo-400" size={20} /> Client Simulation
                </h3>
                <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-1 rounded-full font-bold tracking-widest uppercase">Beta</span>
            </div>

            <p className="text-xs text-slate-400 mb-6 font-light">Simulate real-world client feedback and automatically synthesize layout adjustments.</p>

            <div className="grid grid-cols-3 gap-2 mb-6">
                {CLIENTS.map(client => (
                    <button
                        key={client.id}
                        onClick={() => handleSimulate(client.id)}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${activeClient === client.id
                                ? 'bg-indigo-500/10 border-indigo-500/50 shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                                : 'bg-white/5 border-white/5 hover:bg-white/10'
                            }`}
                    >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${client.avatar}`}>
                            <User size={14} />
                        </div>
                        <div className="text-center">
                            <div className="text-[10px] font-bold text-white truncate max-w-[80px]">{client.name}</div>
                            <div className="text-[9px] text-slate-500 truncate max-w-[80px]">{client.role}</div>
                        </div>
                    </button>
                ))}
            </div>

            {isSimulating && (
                <div className="bg-black/40 border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center animate-fade-in">
                    <Loader2 className="animate-spin text-indigo-400 mb-3" size={24} />
                    <div className="text-xs text-indigo-300 font-mono uppercase tracking-widest text-center">Waiting for client response...</div>
                </div>
            )}

            {currentFeedback && !isSimulating && (
                <div className="bg-gradient-to-br from-indigo-900/20 to-black/40 border border-indigo-500/20 rounded-xl p-5 relative mt-4 animate-scale-in">
                    <div className="absolute top-[-10px] left-8 w-4 h-4 bg-[#0d1526] border-t border-l border-indigo-500/20 transform rotate-45"></div>

                    <div className="flex items-start gap-3 mb-4">
                        <MessageSquare className="text-indigo-400 shrink-0 mt-1" size={16} />
                        <p className="text-sm font-light text-slate-300 leading-relaxed italic">
                            "{currentFeedback}"
                        </p>
                    </div>

                    <button
                        onClick={() => onApplyFeedback(currentFeedback)}
                        disabled={isRegenerating}
                        className="w-full py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-sm flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                    >
                        {isRegenerating ? (
                            <><Loader2 className="animate-spin mr-2" size={16} /> Applying Changes...</>
                        ) : (
                            <><Sparkles className="mr-2" size={16} /> Auto-Apply Feedback</>
                        )}
                    </button>
                </div>
            )}
        </div>
    );
};
