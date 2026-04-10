import { LucideIcon } from 'lucide-react';

export type AIPersona = {
    id: string;
    name: string;
    role: string;
    avatarColor: string;
    icon: typeof import('lucide-react').Terminal; // Hack for type, we'll cast it in data
};
