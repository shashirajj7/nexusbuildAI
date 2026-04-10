export interface ProjectVersion {
    id: string;
    projectId: string;
    timestamp: number;
    theme: string;
    codeSnapshot: string;
}

export interface VersionHistoryContextType {
    versions: ProjectVersion[];
    saveVersion: (projectId: string, theme: string, code: string) => void;
    getVersionsForProject: (projectId: string) => ProjectVersion[];
    restoreVersion: (versionId: string) => ProjectVersion | undefined;
}
