import React, { createContext, useContext, useState, useEffect } from 'react';
import { ProjectVersion, VersionHistoryContextType } from '../types/version';

const VersionHistoryContext = createContext<VersionHistoryContextType | undefined>(undefined);

const STORAGE_KEY = 'nexus_version_history_v1';

export const VersionHistoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [versions, setVersions] = useState<ProjectVersion[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setVersions(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to load version history', e);
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(versions));
    }, [versions]);

    const saveVersion = (projectId: string, theme: string, code: string) => {
        const newVersion: ProjectVersion = {
            id: crypto.randomUUID(),
            projectId,
            timestamp: Date.now(),
            theme,
            codeSnapshot: code
        };
        // Keep last 10 versions per project to prevent localStorage bloat
        setVersions(prev => {
            const projectVersions = prev.filter(v => v.projectId === projectId);
            if (projectVersions.length >= 10) {
                const oldestId = projectVersions.sort((a, b) => a.timestamp - b.timestamp)[0].id;
                return [newVersion, ...prev.filter(v => v.id !== oldestId)];
            }
            return [newVersion, ...prev];
        });
    };

    const getVersionsForProject = (projectId: string) => {
        return versions.filter(v => v.projectId === projectId).sort((a, b) => b.timestamp - a.timestamp);
    };

    const restoreVersion = (versionId: string) => {
        return versions.find(v => v.id === versionId);
    };

    return (
        <VersionHistoryContext.Provider value={{ versions, saveVersion, getVersionsForProject, restoreVersion }}>
            {children}
        </VersionHistoryContext.Provider>
    );
};

export const useVersionHistory = () => {
    const context = useContext(VersionHistoryContext);
    if (context === undefined) {
        throw new Error('useVersionHistory must be used within a VersionHistoryProvider');
    }
    return context;
};
