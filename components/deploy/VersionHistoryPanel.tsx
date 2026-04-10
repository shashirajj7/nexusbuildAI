import React, { useState } from 'react';
import { useVersionHistory } from '../../context/VersionHistoryContext';
import { History, Clock, ArrowLeftRight, Trash2, RotateCcw } from 'lucide-react';

interface Props {
    projectId: string;
    onRestore: (code: string) => void;
    isOpen: boolean;
    onClose: () => void;
}

export const VersionHistoryPanel: React.FC<Props> = ({ projectId, onRestore, isOpen, onClose }) => {
    const { getVersionsForProject, restoreVersion } = useVersionHistory();
    const versions = getVersionsForProject(projectId);
    const [selectedVersion, setSelectedVersion] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleRestore = () => {
        if (!selectedVersion) return;
        const version = restoreVersion(selectedVersion);
        if (version) {
            if (confirm('Are you sure you want to restore this version? Your current changes will be saved as a new version automatically before rolling back.')) {
                onRestore(version.codeSnapshot);
                onClose();
            }
        }
    };

    return (
        <div className="absolute top-0 right-0 w-80 h-full bg-[#0d1117]/95 backdrop-blur-3xl border-l border-[#30363d] z-50 flex flex-col shadow-[-20px_0_50px_rgba(0,0,0,0.5)] animate-fade-in" style={{ animationDuration: '0.2s' }}>
            <div className="flex items-center justify-between p-4 border-b border-[#30363d]">
                <h3 className="font-bold text-white flex items-center">
                    <History size={16} className="mr-2 text-slate-400" /> Version History
                </h3>
                <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
                    <ArrowLeftRight size={16} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {versions.length === 0 ? (
                    <div className="text-center text-slate-500 text-xs mt-10">
                        No previous versions saved.
                    </div>
                ) : (
                    versions.map((v, i) => (
                        <button
                            key={v.id}
                            onClick={() => setSelectedVersion(v.id)}
                            className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${selectedVersion === v.id
                                ? 'bg-blue-500/10 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                                : 'bg-white/5 border-white/5 hover:bg-white/10'
                                }`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-bold text-white">
                                    {i === 0 ? 'Latest Synthesis' : `Version ${versions.length - i}`}
                                </span>
                                <span className="text-[10px] text-slate-500 flex items-center">
                                    <Clock size={10} className="mr-1" />
                                    {new Date(v.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></div>
                                Theme: {v.theme}
                            </div>
                        </button>
                    ))
                )}
            </div>

            {selectedVersion && (
                <div className="p-4 border-t border-[#30363d] bg-[#0d1117] animate-fade-in">
                    <button
                        onClick={handleRestore}
                        className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold text-sm flex items-center justify-center transition-colors"
                    >
                        <RotateCcw size={16} className="mr-2" /> Restore Version
                    </button>
                </div>
            )}
        </div>
    );
};
