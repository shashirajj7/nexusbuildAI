import React, { useState } from 'react';
import { Presentation, Download, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { ProjectConfig } from '../../types';

interface Props {
    config: ProjectConfig;
}

export const PitchDeckGenerator: React.FC<Props> = ({ config }) => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [isDone, setIsDone] = useState(false);

    const handleGenerate = async () => {
        setIsGenerating(true);

        // Simulate generation delay
        await new Promise(resolve => setTimeout(resolve, 3000));

        // Let's create a simulated PPTX file text file just to trigger a download
        const pitchText = `
PITCH DECK: ${config.idea}

1. THE PROBLEM
The market lacks a cohesive, design-forward solution in this space.

2. THE SOLUTION
${config.idea}

3. THE MARKET SIZE
$4.2B TAM with a 15% CAGR.

4. BUSINESS MODEL
SaaS Subscription ($20/mo standard, $99/mo premium).

5. WHY NOW
Technological convergence and AI advancements finally make this feasible and profitable.
    `.trim();

        const element = document.createElement("a");
        const file = new Blob([pitchText], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "investor_pitch_deck.txt";
        document.body.appendChild(element); // Required for this to work in FireFox
        element.click();
        document.body.removeChild(element);

        setIsGenerating(false);
        setIsDone(true);

        setTimeout(() => setIsDone(false), 5000);
    };

    return (
        <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`relative w-full py-4 mt-3 rounded-2xl font-bold flex items-center justify-center transition-all duration-500 border group overflow-hidden
        ${isGenerating || isDone
                    ? 'bg-purple-900 border-purple-500/50 text-purple-200'
                    : 'bg-gradient-to-r from-purple-500/10 to-transparent border-purple-500/20 text-purple-400 hover:bg-purple-500/20 hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                }`}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

            {isGenerating ? (
                <>
                    <Loader2 className="animate-spin mr-2" size={18} />
                    Compiling Investor Deck...
                </>
            ) : isDone ? (
                <>
                    <Download className="mr-2" size={18} />
                    Deck Downloaded
                </>
            ) : (
                <>
                    <Presentation className="mr-2" size={18} />
                    Generate Startup Pitch Deck
                </>
            )}
        </button>
    );
};
