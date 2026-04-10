
import React, { useState, useEffect } from 'react';
import { PipelineStepper } from './components/PipelineStepper';
import { StagePlanning } from './components/StagePlanning';
import { StageCodeGen } from './components/StageCodeGen';
import { StageDevelopment } from './components/StageDevelopment';
import { StageTesting } from './components/StageTesting';
import { StageDeploy } from './components/StageDeploy';
import { StageMonitor } from './components/StageMonitor';
import { ProjectDashboard } from './components/ProjectDashboard';
import { ChatAssistant } from './components/ChatAssistant';
import { HeroShowcase } from './components/HeroShowcase';
import { HighEndDemo } from './components/HighEndDemo';
import { ReplayPlayer } from './components/ReplayPlayer';
import { Project, ProjectConfig, ChatMessage, ProjectFile, TechStack, Database } from './types';
import { Terminal, Sun, Moon, User, Sparkles, Zap, Cpu, LogOut, ArrowLeft, PlayCircle } from 'lucide-react';
import { useAuth } from './context/AuthContext';
import { Login } from './components/auth/Login';
import { Signup } from './components/auth/Signup';
import { generateFullProject } from './services/geminiService';
import { MOCK_TEMPLATES } from './utils/mockTemplates';
import { VersionHistoryProvider } from './context/VersionHistoryContext';

const STORAGE_KEY = 'nexus_build_projects_v1';
const THEME_KEY = 'nexus_theme_preference';
const SHOWCASE_KEY = 'nexus_showcase_dismissed';

// Mock templates are now imported from utils/mockTemplates.ts

const App: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showShowcase, setShowShowcase] = useState(true);
  const [showHighEndDemo, setShowHighEndDemo] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [showReplay, setShowReplay] = useState(false);
  const { user, isAuthenticated, logout, incrementUsage, isLimitReached, usageCount, maxFreeUses } = useAuth();

  const activeProject = projects.find(p => p.id === activeProjectId);
  const isDashboard = !activeProjectId;

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY) as 'dark' | 'light';
    if (savedTheme) setTheme(savedTheme);
    const dismissed = localStorage.getItem(SHOWCASE_KEY);
    if (dismissed === 'true') setShowShowcase(false);
  }, []);

  useEffect(() => {
    if (isAuthenticated) setShowAuth(false);
  }, [isAuthenticated]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try { setProjects(JSON.parse(saved)); }
      catch (e) { console.error("Failed to load projects", e); }
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects, isLoading]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const handleEnterApp = () => {
    if (!isAuthenticated) {
      if (isLimitReached) {
        setAuthMode('login');
        setShowAuth(true);
        return;
      }
      incrementUsage();
    }
    setShowShowcase(false);
    setShowHighEndDemo(false);
    localStorage.setItem(SHOWCASE_KEY, 'true');
  };

  const createProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: 'Untitled Project',
      createdAt: Date.now(),
      lastModified: Date.now(),
      status: 'building',
      currentStage: 0,
      chatHistory: [],
      files: [],
      config: {
        idea: '',
        stack: TechStack.ReactNode,
        database: Database.Postgres,
        features: { auth: false, payments: false, search: false, admin: false, notifications: false, analytics: false },
        design: { style: 'Glassmorphism', theme: 'Midnight', primaryColor: 'indigo' },
        referenceImages: []
      }
    };
    setProjects(prev => [newProject, ...prev]);
    setActiveProjectId(newProject.id);
  };

  const createInstantDemoProject = () => {
    if (!isAuthenticated) {
      if (isLimitReached) {
        setAuthMode('signup');
        setShowAuth(true);
        return;
      }
      incrementUsage();
    }
    // Randomly pick one of the 3 premium mock templates
    const template = MOCK_TEMPLATES[Math.floor(Math.random() * MOCK_TEMPLATES.length)];
    const newProject: Project = {
      id: `TURBO-${Date.now()}`,
      name: template.name,
      createdAt: Date.now(),
      lastModified: Date.now(),
      status: 'building',
      currentStage: 1,
      isTurbo: true,
      chatHistory: [
        { id: 'turbo-0', role: 'ai', text: `Initializing Turbo Pipeline for ${template.name}... Synthesis engine running at 400% capacity.`, timestamp: Date.now() }
      ],
      blueprint: `## ${template.name} — AI-Generated Architecture\n\n${template.idea}\n\n- Premium Design System\n- Responsive Layout\n- Interactive Animations`,
      generatedCode: template.html,
      files: [
        { name: 'index.html', content: template.html, language: 'html' },
        { name: 'styles.css', content: '/* High-fidelity styles injected via tailwind */', language: 'css' },
        { name: 'package.json', content: `{"name": "${template.id}-project", "version": "1.0.0"}`, language: 'json' }
      ],
      config: {
        idea: template.idea,
        stack: TechStack.ReactNode,
        database: Database.Postgres,
        features: { auth: true, payments: true, search: true, admin: true, notifications: true, analytics: true },
        design: { style: template.designStyle as any, theme: 'Midnight', primaryColor: template.primaryColor },
        referenceImages: [template.previewImage]
      }
    };
    setProjects(prev => [newProject, ...prev]);
    setActiveProjectId(newProject.id);
    setShowShowcase(false);
  };

  const deleteProject = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setProjects(prev => prev.filter(p => p.id !== id));
    if (activeProjectId === id) setActiveProjectId(null);
  };

  const updateActiveProject = (updates: Partial<Project>) => {
    if (!activeProjectId) return;
    setProjects(prev => prev.map(p =>
      p.id === activeProjectId ? { ...p, ...updates, lastModified: Date.now() } : p
    ));
  };

  const handlePlanningComplete = async (cfg: ProjectConfig, bp: string) => {
    updateActiveProject({
      name: cfg.idea.split(' ').slice(0, 3).join(' ') || 'New Project',
      config: cfg,
      blueprint: bp,
      currentStage: 1,
    });

    try {
      const generatedFiles = await generateFullProject(cfg);
      const indexHtml = generatedFiles.find(f => f.name === 'index.html');
      updateActiveProject({
        files: generatedFiles,
        generatedCode: indexHtml?.content || ''
      });
    } catch (e) {
      console.error("Failed to generate website code", e);
    }
  };

  const handleNextStage = () => {
    if (activeProject) {
      updateActiveProject({ currentStage: Math.min(activeProject.currentStage + 1, 5) });
    }
  };

  const handleBackStage = () => {
    if (activeProject) {
      updateActiveProject({ currentStage: Math.max(activeProject.currentStage - 1, 0) });
    }
  };

  const handleCodeUpdate = (newCode: string) => updateActiveProject({ generatedCode: newCode });
  const handleFilesUpdate = (newFiles: ProjectFile[]) => updateActiveProject({ files: newFiles });
  const handleChatUpdate = (newMessages: ChatMessage[]) => updateActiveProject({ chatHistory: newMessages });

  if (isLoading) return null;
  if (showHighEndDemo) return <HighEndDemo onBack={() => { setShowHighEndDemo(false); setShowShowcase(true); }} />;
  if (showShowcase) return <HeroShowcase onEnter={handleEnterApp} onInstantDemo={createInstantDemoProject} />;

  return (
    <VersionHistoryProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-cyan-500/30">
        {/* Background is now handled by index.html global styles for consistency */}

        <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-slate-950/30 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setActiveProjectId(null)}>
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/10 group-hover:scale-105 transition-transform duration-300">
                <Terminal className="text-cyan-400" size={16} />
              </div>
              <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                NexusBuild<span className="text-cyan-400">.ai</span>
              </span>
            </div>

            <div className="flex items-center space-x-4">
              {activeProject?.isTurbo && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-full text-[10px] font-bold uppercase animate-pulse backdrop-blur-md">
                  <Zap size={10} fill="currentColor" /> Turbo Pipeline
                </div>
              )}
              <button onClick={toggleTheme} className="p-2 text-slate-400 hover:text-white transition-colors">
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button onClick={() => setShowShowcase(true)} className="glass-btn text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white px-4 py-1.5 rounded-lg">Help</button>
              {isAuthenticated ? (
                <div className="flex items-center gap-3 pl-4 border-l border-white/5">
                  <div className="text-right hidden sm:block">
                    <div className="text-xs font-semibold text-slate-200">{user?.name}</div>
                    <div className="text-[10px] text-slate-500">{user?.email}</div>
                  </div>
                  <button onClick={logout} className="w-8 h-8 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center hover:bg-red-500/20 transition-colors group" title="Sign Out">
                    <LogOut size={14} className="text-red-400 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  {!isLimitReached && (
                    <div className="hidden sm:block text-[10px] font-medium text-slate-500 bg-white/5 px-2 py-1 rounded border border-white/5 backdrop-blur-sm">
                      {maxFreeUses - usageCount} free uses left
                    </div>
                  )}
                  <button onClick={() => { setAuthMode('login'); setShowAuth(true); }} className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center overflow-hidden border border-white/10 shadow-lg shadow-cyan-500/20 hover:scale-110 transition-transform">
                    <User size={16} className="text-white" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </nav>

        <main className="relative z-10 pt-20 px-4 min-h-screen">
          {isDashboard ? (
            <ProjectDashboard
              projects={projects}
              onCreateNew={createProject}
              onSelectProject={(p) => setActiveProjectId(p.id)}
              onDeleteProject={deleteProject}
            />
          ) : activeProject ? (
            <div className="max-w-7xl mx-auto pb-20 pt-6">
              <div className="mb-2 flex items-center justify-between">
                <button
                  onClick={() => setActiveProjectId(null)}
                  className="flex items-center text-slate-400 hover:text-white transition-colors group text-sm font-medium"
                >
                  <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                  Back to Dashboard
                </button>
                <button
                  onClick={() => setShowReplay(true)}
                  className="flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 hover:from-cyan-500/20 hover:to-purple-500/20 text-cyan-400 border border-cyan-500/30 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)] group"
                >
                  <PlayCircle size={14} className="mr-2 text-cyan-400 group-hover:scale-110 transition-transform" /> Replay Timeline
                </button>
              </div>
              <PipelineStepper
                currentStage={activeProject.currentStage}
                onStageSelect={(stageIndex: number) => {
                  if (activeProject && stageIndex <= activeProject.currentStage) {
                    updateActiveProject({ currentStage: stageIndex });
                  }
                }}
              />
              <div className="mt-8">
                {activeProject.currentStage === 0 && <StagePlanning onComplete={handlePlanningComplete} onBack={() => setActiveProjectId(null)} />}
                {activeProject.currentStage === 1 && <StageCodeGen onComplete={handleNextStage} onBack={handleBackStage} blueprint={activeProject.blueprint || ''} config={activeProject.config} isTurbo={activeProject.isTurbo} />}
                {activeProject.currentStage === 2 && <StageDevelopment onComplete={handleNextStage} onBack={handleBackStage} isTurbo={activeProject.isTurbo} />}
                {activeProject.currentStage === 3 && <StageTesting onComplete={handleNextStage} onBack={handleBackStage} isTurbo={activeProject.isTurbo} />}
                {activeProject.currentStage === 4 && <StageDeploy onComplete={handleNextStage} onBack={handleBackStage} config={activeProject.config} generatedCode={activeProject.generatedCode} setGeneratedCode={handleCodeUpdate} project={activeProject} files={activeProject.files || []} onFilesUpdate={handleFilesUpdate} />}
                {activeProject.currentStage === 5 && <StageMonitor config={activeProject.config} generatedCode={activeProject.generatedCode} files={activeProject.files || []} onBack={handleBackStage} />}
              </div>
              <ChatAssistant project={activeProject} onCodeUpdate={handleCodeUpdate} onChatUpdate={handleChatUpdate} />
            </div>
          ) : null}
        </main>

        <ReplayPlayer isOpen={showReplay} onClose={() => setShowReplay(false)} config={activeProject?.config || null} />

        {showAuth && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm animate-fade-in p-4">
            <div className="relative w-full max-w-md">
              <button
                onClick={() => setShowAuth(false)}
                className="absolute -top-10 right-0 text-slate-400 hover:text-white transition-colors text-sm font-medium"
              >
                Close
              </button>
              {authMode === 'login' ? (
                <Login onToggle={() => setAuthMode('signup')} />
              ) : (
                <Signup onToggle={() => setAuthMode('login')} />
              )}
            </div>
          </div>
        )}
      </div>
    </VersionHistoryProvider>
  );
};

export default App;
