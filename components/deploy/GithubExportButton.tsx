import React, { useState } from 'react';
import { Github, Loader2, Check, X } from 'lucide-react';
import { ProjectFile } from '../../types';
import { exportToGithub } from '../../utils/githubExporter';

interface Props {
    files: ProjectFile[];
}

export const GithubExportButton: React.FC<Props> = ({ files }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [repoName, setRepoName] = useState('');
    const [isPrivate, setIsPrivate] = useState(true);
    const [status, setStatus] = useState<'idle' | 'exporting' | 'success' | 'error'>('idle');

    const handleExport = async () => {
        if (!repoName) return;
        setStatus('exporting');
        try {
            await exportToGithub(repoName, isPrivate, files);
            setStatus('success');
            setTimeout(() => setIsOpen(false), 2000);
        } catch (e) {
            setStatus('error');
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="w-full py-4 rounded-2xl font-bold flex items-center justify-center transition-all duration-300 border bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-slate-300"
            >
                <Github className="mr-2" size={16} /> Export to GitHub
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center animate-fade-in p-4">
                    <div className="bg-[#0d1117] border border-[#30363d] rounded-2xl w-full max-w-md p-6 shadow-2xl relative overflow-hidden">
                        <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors">
                            <X size={20} />
                        </button>

                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                                <Github size={20} className="text-white" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">Push to GitHub</h3>
                                <p className="text-xs text-slate-400">Create a new repository for your project.</p>
                            </div>
                        </div>

                        {status === 'success' ? (
                            <div className="flex flex-col items-center py-8 text-center animate-scale-in">
                                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mb-4">
                                    <Check size={32} />
                                </div>
                                <h4 className="text-xl font-bold text-white mb-2">Repository Created!</h4>
                                <p className="text-slate-400 text-sm">Your code has been successfully pushed.</p>
                            </div>
                        ) : (
                            <div className="space-y-5">
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Repository Name</label>
                                    <input
                                        type="text"
                                        value={repoName}
                                        onChange={e => setRepoName(e.target.value)}
                                        placeholder="my-nexus-project"
                                        className="w-full bg-[#010409] border border-[#30363d] rounded-lg p-3 text-white text-sm focus:border-blue-500 outline-none transition-colors"
                                    />
                                </div>

                                <div className="flex gap-4">
                                    <button onClick={() => setIsPrivate(true)} className={`flex-1 p-3 rounded-lg border text-xs font-bold transition-colors ${isPrivate ? 'bg-blue-500/10 border-blue-500 text-blue-400' : 'bg-[#010409] border-[#30363d] text-slate-400 hover:text-slate-300'}`}>
                                        Private
                                    </button>
                                    <button onClick={() => setIsPrivate(false)} className={`flex-1 p-3 rounded-lg border text-xs font-bold transition-colors ${!isPrivate ? 'bg-blue-500/10 border-blue-500 text-blue-400' : 'bg-[#010409] border-[#30363d] text-slate-400 hover:text-slate-300'}`}>
                                        Public
                                    </button>
                                </div>

                                <div className="pt-4 border-t border-[#30363d]">
                                    <button
                                        onClick={handleExport}
                                        disabled={!repoName || status === 'exporting'}
                                        className={`w-full py-3 rounded-lg font-bold text-sm flex items-center justify-center transition-all ${!repoName || status === 'exporting' ? 'bg-[#21262d] text-slate-500 cursor-not-allowed' : 'bg-[#238636] hover:bg-[#2ea043] text-white'}`}
                                    >
                                        {status === 'exporting' ? (
                                            <><Loader2 className="animate-spin mr-2" size={16} /> Pushing Code...</>
                                        ) : (
                                            'Create & Push'
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};
