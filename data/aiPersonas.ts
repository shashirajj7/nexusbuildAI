import { Layout, Cpu, ShieldCheck, Rocket } from 'lucide-react';
import { AIPersona } from '../types/aiTeam';

export const AI_PERSONAS: Record<string, AIPersona> = {
    architect: {
        id: 'architect',
        name: 'Ada',
        role: 'Architect AI',
        avatarColor: 'bg-cyan-500',
        icon: Layout as any
    },
    frontend: {
        id: 'frontend',
        name: 'Leon',
        role: 'Frontend Engineer AI',
        avatarColor: 'bg-violet-500',
        icon: Cpu as any
    },
    qa: {
        id: 'qa',
        name: 'Sarah',
        role: 'QA Engineer AI',
        avatarColor: 'bg-emerald-500',
        icon: ShieldCheck as any
    },
    devops: {
        id: 'devops',
        name: 'Max',
        role: 'DevOps AI',
        avatarColor: 'bg-orange-500',
        icon: Rocket as any
    }
};
