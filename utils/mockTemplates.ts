// ============================================================
// NexusBuild AI — High-Quality Mock Page Templates
// 3 Presentation-Ready Showcase Pages
// ============================================================

// ─────────────────────────────────────────────────────────────
// MOCK 1: PORTFOLIO / CREATIVE AGENCY
// ─────────────────────────────────────────────────────────────
export const MOCK_PORTFOLIO_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lumière Studio | Creative Agency</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@100;200;300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root { --gold: #c9a84c; --gold-light: #e8d5a3; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #050505; color: #fff; font-family: 'Plus Jakarta Sans', sans-serif; overflow-x: hidden; }
        .font-display { font-family: 'Outfit', sans-serif; }
        .text-gradient { background: linear-gradient(135deg, #fff 0%, #999 40%, var(--gold) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .glass { background: rgba(255,255,255,0.03); backdrop-filter: blur(40px); border: 1px solid rgba(255,255,255,0.06); }
        .reveal { opacity: 0; transform: translateY(40px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        .bento:hover { transform: translateY(-8px) scale(1.01); border-color: rgba(255,255,255,0.15); }
        .bento { transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1); }
        .marquee { animation: marquee 20s linear infinite; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        .float { animation: float 6s ease-in-out infinite; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
    </style>
</head>
<body class="selection:bg-amber-500/30">
    <!-- Ambient BG -->
    <div style="position:fixed;inset:0;z-index:-1;opacity:0.4;background:radial-gradient(ellipse at 20% 0%,rgba(201,168,76,0.12),transparent 50%),radial-gradient(ellipse at 80% 100%,rgba(120,80,200,0.08),transparent 50%);"></div>

    <!-- Nav -->
    <nav class="fixed top-0 w-full z-50 px-8 py-8 flex justify-between items-center mix-blend-difference">
        <div class="text-2xl font-display font-bold tracking-tighter">Lumière<span style="color:var(--gold)">.</span></div>
        <div class="hidden md:flex gap-10 text-[10px] font-bold uppercase tracking-[0.3em] opacity-50">
            <a href="#work" class="hover:opacity-100 transition-opacity">Work</a>
            <a href="#about" class="hover:opacity-100 transition-opacity">Studio</a>
            <a href="#contact" class="hover:opacity-100 transition-opacity">Contact</a>
        </div>
        <button class="px-6 py-3 glass rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all">Start a Project</button>
    </nav>

    <main class="relative z-10">
        <!-- Hero -->
        <section class="min-h-screen flex flex-col justify-center items-center text-center px-8 pt-32 pb-20">
            <div class="reveal">
                <div class="inline-flex items-center gap-3 px-4 py-2 glass rounded-full mb-12">
                    <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Available for Q1 2026</span>
                </div>
                <h1 class="text-7xl md:text-[11rem] font-display font-bold leading-[0.85] tracking-tighter text-gradient mb-8">We Design<br/>Experiences.</h1>
                <p class="text-xl md:text-2xl text-slate-400 font-light max-w-2xl mx-auto leading-relaxed mb-12">Award-winning digital studio crafting brands, interfaces, and immersive digital products for visionary companies worldwide.</p>
                <div class="flex gap-6 justify-center">
                    <button class="px-12 py-5 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-2xl">View Our Work</button>
                    <button class="px-12 py-5 glass rounded-full font-bold text-lg hover:bg-white/5 transition-colors">Showreel ▸</button>
                </div>
            </div>
        </section>

        <!-- Clients Marquee -->
        <div class="py-12 border-y border-white/5 overflow-hidden">
            <div class="flex gap-16 whitespace-nowrap marquee">
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">GOOGLE</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">APPLE</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">SPOTIFY</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">NETFLIX</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">TESLA</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">AIRBNB</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">META</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">STRIPE</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">GOOGLE</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">APPLE</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">SPOTIFY</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">NETFLIX</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">TESLA</span>
                <span class="text-3xl font-display font-bold opacity-15 tracking-tight">AIRBNB</span>
            </div>
        </div>

        <!-- Bento Work Grid -->
        <section id="work" class="max-w-7xl mx-auto px-8 py-32">
            <div class="text-center mb-20 reveal">
                <h2 class="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-4">Selected Work</h2>
                <p class="text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em]">Crafted with precision • 2023–2026</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 reveal">
                <div class="bento md:col-span-2 glass rounded-[2.5rem] overflow-hidden relative group cursor-pointer" style="height:420px">
                    <img src="https://picsum.photos/seed/abstract/1000/750" class="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700" loading="lazy" />
                    <div class="absolute bottom-0 left-0 p-10 z-10">
                        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-400 mb-2">Brand Identity</div>
                        <h3 class="text-3xl font-display font-bold">Vertex Protocol</h3>
                    </div>
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>
                <div class="bento glass rounded-[2.5rem] overflow-hidden relative group cursor-pointer" style="height:420px">
                    <img src="https://picsum.photos/seed/dashboard/600/450" class="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700" loading="lazy" />
                    <div class="absolute bottom-0 left-0 p-8 z-10">
                        <div class="text-[10px] font-bold uppercase tracking-widest text-cyan-400 mb-2">Web App</div>
                        <h3 class="text-2xl font-display font-bold">Aura Dashboard</h3>
                    </div>
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>
                <div class="bento glass rounded-[2.5rem] overflow-hidden relative group cursor-pointer" style="height:380px">
                    <img src="https://picsum.photos/seed/mobileapp/600/450" class="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700" loading="lazy" />
                    <div class="absolute bottom-0 left-0 p-8 z-10">
                        <div class="text-[10px] font-bold uppercase tracking-widest text-pink-400 mb-2">Mobile App</div>
                        <h3 class="text-2xl font-display font-bold">Serenity Health</h3>
                    </div>
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>
                <div class="bento md:col-span-2 glass rounded-[2.5rem] overflow-hidden relative group cursor-pointer" style="height:380px">
                    <img src="https://picsum.photos/seed/ecommerce/1000/750" class="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700" loading="lazy" />
                    <div class="absolute bottom-0 left-0 p-10 z-10">
                        <div class="text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-2">E-Commerce</div>
                        <h3 class="text-3xl font-display font-bold">Maison Élite</h3>
                    </div>
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>
            </div>
        </section>

        <!-- Stats -->
        <section class="max-w-7xl mx-auto px-8 pb-32">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6 reveal">
                <div class="glass rounded-[2rem] p-10 text-center">
                    <div class="text-5xl font-display font-bold mb-2" style="color:var(--gold)">140+</div>
                    <div class="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Projects Delivered</div>
                </div>
                <div class="glass rounded-[2rem] p-10 text-center">
                    <div class="text-5xl font-display font-bold mb-2">12</div>
                    <div class="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Design Awards</div>
                </div>
                <div class="glass rounded-[2rem] p-10 text-center">
                    <div class="text-5xl font-display font-bold mb-2">98%</div>
                    <div class="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Client Retention</div>
                </div>
                <div class="glass rounded-[2rem] p-10 text-center">
                    <div class="text-5xl font-display font-bold mb-2">6</div>
                    <div class="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Countries</div>
                </div>
            </div>
        </section>

        <!-- CTA -->
        <section class="max-w-4xl mx-auto px-8 pb-32 text-center reveal">
            <h2 class="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6">Let's create<br/>something <span style="color:var(--gold)">extraordinary</span>.</h2>
            <p class="text-slate-400 text-lg mb-10 max-w-xl mx-auto">We partner with ambitious brands to design digital experiences that move culture forward.</p>
            <button class="px-14 py-6 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-2xl">Get in Touch</button>
        </section>
    </main>

    <footer class="border-t border-white/5 p-16 text-center">
        <div class="text-[10rem] font-display font-bold opacity-[0.02] select-none tracking-tighter leading-none mb-8">LUMIÈRE</div>
        <p class="text-[10px] text-slate-700 font-mono tracking-[0.5em] uppercase">Crafted with AI • Generated by NexusBuild AI</p>
    </footer>

    <script>
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    </script>
</body>
</html>`;

// ─────────────────────────────────────────────────────────────
// MOCK 2: SAAS / AI STARTUP LANDING PAGE
// ─────────────────────────────────────────────────────────────
export const MOCK_SAAS_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Synthwave AI | Intelligent Automation Platform</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@100;200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #08090d; color: #fff; font-family: 'Inter', sans-serif; overflow-x: hidden; }
        .font-display { font-family: 'Outfit', sans-serif; }
        .gradient-text { background: linear-gradient(135deg, #a78bfa, #60a5fa, #34d399); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .glass { background: rgba(255,255,255,0.03); backdrop-filter: blur(30px); border: 1px solid rgba(255,255,255,0.06); }
        .glow-purple { box-shadow: 0 0 80px rgba(139,92,246,0.15), 0 0 160px rgba(139,92,246,0.05); }
        .glow-cyan { box-shadow: 0 0 60px rgba(34,211,238,0.1); }
        .card-hover { transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1); }
        .card-hover:hover { transform: translateY(-6px); border-color: rgba(139,92,246,0.3); background: rgba(255,255,255,0.05); }
        .reveal { opacity: 0; transform: translateY(30px); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        .mesh-bg { position: fixed; inset: 0; z-index: -1; opacity: 0.5; background: radial-gradient(ellipse at 20% 20%, rgba(139,92,246,0.15), transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(34,211,238,0.1), transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(52,211,153,0.05), transparent 60%); }
        .grid-bg { position: fixed; inset: 0; z-index: -1; opacity: 0.03; background-image: linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px); background-size: 60px 60px; }
        @keyframes pulse-ring { 0% { transform: scale(0.95); opacity: 1; } 100% { transform: scale(1.8); opacity: 0; } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
    </style>
</head>
<body class="selection:bg-violet-500/30">
    <div class="mesh-bg"></div>
    <div class="grid-bg"></div>

    <!-- Nav -->
    <nav class="fixed top-0 w-full z-50 px-8 py-6">
        <div class="max-w-7xl mx-auto flex justify-between items-center glass rounded-2xl px-8 py-4">
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-gradient-to-br from-violet-500 to-cyan-400 rounded-lg flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                </div>
                <span class="text-xl font-display font-bold tracking-tight">Synthwave<span class="text-violet-400">.ai</span></span>
            </div>
            <div class="hidden md:flex gap-8 text-sm text-slate-400">
                <a href="#features" class="hover:text-white transition-colors">Features</a>
                <a href="#pricing" class="hover:text-white transition-colors">Pricing</a>
                <a href="#" class="hover:text-white transition-colors">Docs</a>
                <a href="#" class="hover:text-white transition-colors">Blog</a>
            </div>
            <div class="flex gap-3">
                <button class="px-5 py-2.5 text-sm text-slate-300 hover:text-white transition-colors">Log in</button>
                <button class="px-6 py-2.5 bg-violet-600 hover:bg-violet-500 rounded-xl text-sm font-semibold transition-all hover:scale-105 shadow-lg shadow-violet-500/20">Get Started Free</button>
            </div>
        </div>
    </nav>

    <main>
        <!-- Hero -->
        <section class="min-h-screen flex flex-col justify-center items-center text-center px-8 pt-40 pb-20 relative">
            <div class="reveal">
                <div class="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/10 border border-violet-500/20 rounded-full mb-10">
                    <div class="w-2 h-2 rounded-full bg-violet-500 animate-pulse"></div>
                    <span class="text-xs font-semibold text-violet-300">Now with GPT-5 Integration</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-violet-400"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
                <h1 class="text-6xl md:text-[8rem] font-display font-bold leading-[0.9] tracking-tighter mb-8">
                    Automate<br/><span class="gradient-text">Everything.</span>
                </h1>
                <p class="text-xl text-slate-400 font-light max-w-2xl mx-auto leading-relaxed mb-12">The AI-native platform that transforms your workflows. Ship faster, scale smarter, and let intelligent agents handle the rest.</p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <button class="px-10 py-5 bg-gradient-to-r from-violet-600 to-cyan-500 rounded-2xl font-bold text-lg hover:scale-105 transition-all shadow-2xl shadow-violet-500/20">Start Building — It's Free</button>
                    <button class="px-10 py-5 glass rounded-2xl font-bold text-lg hover:bg-white/5 transition-all flex items-center gap-3 justify-center">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                        Watch Demo
                    </button>
                </div>
            </div>

            <!-- Product Preview -->
            <div class="mt-20 w-full max-w-5xl reveal">
                <div class="glass rounded-[2rem] p-2 glow-purple">
                    <div class="bg-[#0c0e14] rounded-[1.5rem] overflow-hidden">
                        <div class="h-10 bg-[#12141c] flex items-center px-5 gap-2 border-b border-white/5">
                            <div class="w-2.5 h-2.5 rounded-full bg-red-500/40"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-yellow-500/40"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-green-500/40"></div>
                            <span class="ml-4 text-[10px] text-slate-600 font-mono">synthwave.ai/dashboard</span>
                        </div>
                        <img src="https://picsum.photos/seed/analytics/1400/800" class="w-full h-auto opacity-80" />
                    </div>
                </div>
            </div>
        </section>

        <!-- Trusted By -->
        <section class="py-16 border-y border-white/5">
            <div class="max-w-7xl mx-auto px-8 text-center">
                <p class="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-600 mb-8">Trusted by teams at</p>
                <div class="flex flex-wrap justify-center gap-12 items-center opacity-30">
                    <span class="text-2xl font-display font-bold">Vercel</span>
                    <span class="text-2xl font-display font-bold">Linear</span>
                    <span class="text-2xl font-display font-bold">Notion</span>
                    <span class="text-2xl font-display font-bold">Figma</span>
                    <span class="text-2xl font-display font-bold">Stripe</span>
                    <span class="text-2xl font-display font-bold">Supabase</span>
                </div>
            </div>
        </section>

        <!-- Features -->
        <section id="features" class="max-w-7xl mx-auto px-8 py-32">
            <div class="text-center mb-20 reveal">
                <h2 class="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-4">Built for the <span class="gradient-text">modern stack</span></h2>
                <p class="text-slate-500 text-lg max-w-xl mx-auto">Every feature designed to remove friction from your development workflow.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 reveal">
                <div class="card-hover glass rounded-[2rem] p-10 relative overflow-hidden">
                    <div class="w-14 h-14 bg-violet-500/10 border border-violet-500/20 rounded-2xl flex items-center justify-center mb-6">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                    </div>
                    <h3 class="text-2xl font-display font-bold mb-3">AI Agents</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">Deploy autonomous agents that learn your codebase and suggest optimizations in real-time.</p>
                </div>
                <div class="card-hover glass rounded-[2rem] p-10 relative overflow-hidden">
                    <div class="w-14 h-14 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center mb-6">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                    </div>
                    <h3 class="text-2xl font-display font-bold mb-3">Edge Deployment</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">Ship to 300+ edge locations worldwide with zero-config deployments and instant rollbacks.</p>
                </div>
                <div class="card-hover glass rounded-[2rem] p-10 relative overflow-hidden">
                    <div class="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center mb-6">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    </div>
                    <h3 class="text-2xl font-display font-bold mb-3">Zero-Trust Security</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">Enterprise-grade security with SOC2 compliance, E2E encryption, and audit logging built-in.</p>
                </div>
            </div>
        </section>

        <!-- Stats Banner -->
        <section class="max-w-7xl mx-auto px-8 pb-32">
            <div class="glass rounded-[2.5rem] p-12 md:p-16 glow-cyan reveal">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div class="text-5xl font-display font-bold gradient-text mb-2">10M+</div>
                        <div class="text-sm text-slate-500">API Requests / Day</div>
                    </div>
                    <div>
                        <div class="text-5xl font-display font-bold gradient-text mb-2">99.99%</div>
                        <div class="text-sm text-slate-500">Uptime SLA</div>
                    </div>
                    <div>
                        <div class="text-5xl font-display font-bold gradient-text mb-2">2,400+</div>
                        <div class="text-sm text-slate-500">Teams Worldwide</div>
                    </div>
                    <div>
                        <div class="text-5xl font-display font-bold gradient-text mb-2">< 50ms</div>
                        <div class="text-sm text-slate-500">Avg Response Time</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Pricing -->
        <section id="pricing" class="max-w-7xl mx-auto px-8 pb-32">
            <div class="text-center mb-16 reveal">
                <h2 class="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-4">Simple, transparent <span class="gradient-text">pricing</span></h2>
                <p class="text-slate-500 text-lg">Start free. Scale when you're ready.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 reveal">
                <div class="card-hover glass rounded-[2rem] p-10">
                    <div class="text-sm text-slate-500 font-semibold mb-2">Starter</div>
                    <div class="text-5xl font-display font-bold mb-1">$0</div>
                    <div class="text-slate-500 text-sm mb-8">/month</div>
                    <ul class="space-y-3 text-sm text-slate-400 mb-10">
                        <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 1,000 API calls/month</li>
                        <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 2 AI Agents</li>
                        <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> Community support</li>
                    </ul>
                    <button class="w-full py-4 glass rounded-xl font-semibold hover:bg-white/5 transition-all">Get Started</button>
                </div>
                <div class="card-hover glass rounded-[2rem] p-10 border-violet-500/30 relative glow-purple">
                    <div class="absolute top-6 right-6 px-3 py-1 bg-violet-500 rounded-full text-[10px] font-bold uppercase">Popular</div>
                    <div class="text-sm text-violet-400 font-semibold mb-2">Pro</div>
                    <div class="text-5xl font-display font-bold mb-1">$49</div>
                    <div class="text-slate-500 text-sm mb-8">/month</div>
                    <ul class="space-y-3 text-sm text-slate-400 mb-10">
                        <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 100K API calls/month</li>
                        <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> Unlimited Agents</li>
                        <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> Priority support</li>
                        <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> Advanced analytics</li>
                    </ul>
                    <button class="w-full py-4 bg-violet-600 hover:bg-violet-500 rounded-xl font-semibold transition-all shadow-lg shadow-violet-500/20">Start Pro Trial</button>
                </div>
                <div class="card-hover glass rounded-[2rem] p-10">
                    <div class="text-sm text-slate-500 font-semibold mb-2">Enterprise</div>
                    <div class="text-5xl font-display font-bold mb-1">Custom</div>
                    <div class="text-slate-500 text-sm mb-8">tailored plan</div>
                    <ul class="space-y-3 text-sm text-slate-400 mb-10">
                        <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> Unlimited everything</li>
                        <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> Dedicated infra</li>
                        <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> 24/7 SLA support</li>
                        <li class="flex items-center gap-2"><span class="text-emerald-500">✓</span> SOC2 & HIPAA</li>
                    </ul>
                    <button class="w-full py-4 glass rounded-xl font-semibold hover:bg-white/5 transition-all">Contact Sales</button>
                </div>
            </div>
        </section>

        <!-- CTA -->
        <section class="max-w-4xl mx-auto px-8 pb-32 text-center reveal">
            <h2 class="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6">Ready to <span class="gradient-text">ship faster?</span></h2>
            <p class="text-slate-400 text-lg mb-10 max-w-xl mx-auto">Join 2,400+ teams already automating their stack with Synthwave AI.</p>
            <button class="px-14 py-6 bg-gradient-to-r from-violet-600 to-cyan-500 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-2xl shadow-violet-500/20">Get Started — It's Free</button>
        </section>
    </main>

    <footer class="border-t border-white/5 py-12 px-8">
        <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div class="flex items-center gap-2">
                <div class="w-6 h-6 bg-gradient-to-br from-violet-500 to-cyan-400 rounded-md"></div>
                <span class="font-display font-bold">Synthwave.ai</span>
            </div>
            <p class="text-[10px] text-slate-600 font-mono tracking-[0.3em] uppercase">Generated by NexusBuild AI • 2026</p>
        </div>
    </footer>

    <script>
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    </script>
</body>
</html>`;

// ─────────────────────────────────────────────────────────────
// MOCK 3: E-COMMERCE / LUXURY PRODUCT SHOWCASE
// ─────────────────────────────────────────────────────────────
export const MOCK_ECOMMERCE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AURELIAN | Luxury Timepieces</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@200;300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        :root { --cream: #f5f0e8; --dark: #0a0a08; --gold: #b8952e; --gold-light: #d4b85c; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: var(--dark); color: var(--cream); font-family: 'Plus Jakarta Sans', sans-serif; overflow-x: hidden; }
        .font-serif { font-family: 'Cormorant Garamond', serif; }
        .text-gold { color: var(--gold); }
        .bg-gold { background: var(--gold); }
        .glass { background: rgba(255,255,255,0.03); backdrop-filter: blur(30px); border: 1px solid rgba(255,255,255,0.06); }
        .reveal { opacity: 0; transform: translateY(30px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        .line-reveal { width: 0; transition: width 1.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .line-reveal.visible { width: 100%; }
        .product-card { transition: all 0.7s cubic-bezier(0.23, 1, 0.32, 1); }
        .product-card:hover { transform: translateY(-10px); }
        .product-card:hover img { transform: scale(1.05); }
        .shimmer { background: linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent); background-size: 200% 100%; animation: shimmer 3s ease-in-out infinite; }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 10px; }
    </style>
</head>
<body class="selection:bg-amber-800/30">
    <!-- Ambient -->
    <div style="position:fixed;inset:0;z-index:-1;background:radial-gradient(ellipse at 30% 20%,rgba(184,149,46,0.06),transparent 50%),radial-gradient(ellipse at 70% 80%,rgba(184,149,46,0.03),transparent 50%);"></div>

    <!-- Nav -->
    <nav class="fixed top-0 w-full z-50 px-8 py-8 flex justify-between items-center">
        <div class="text-3xl font-serif font-light tracking-[0.15em] uppercase">Aurelian</div>
        <div class="hidden md:flex gap-10 text-[10px] font-bold uppercase tracking-[0.3em] opacity-50">
            <a href="#collection" class="hover:opacity-100 hover:text-gold transition-all">Collection</a>
            <a href="#craft" class="hover:opacity-100 hover:text-gold transition-all">Craftsmanship</a>
            <a href="#heritage" class="hover:opacity-100 hover:text-gold transition-all">Heritage</a>
        </div>
        <button class="px-6 py-3 border border-white/20 text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500">Book Appointment</button>
    </nav>

    <main>
        <!-- Hero -->
        <section class="min-h-screen relative flex items-center overflow-hidden">
            <div class="absolute inset-0">
                <img src="https://picsum.photos/seed/luxury/1200/800" class="w-full h-full object-cover opacity-30" />
                <div class="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
            </div>
            <div class="relative z-10 max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div class="reveal">
                    <div class="text-[10px] font-bold uppercase tracking-[0.5em] text-gold mb-8">New Collection • 2026</div>
                    <h1 class="text-6xl md:text-[8rem] font-serif font-light leading-[0.9] tracking-tight mb-8">Time,<br/>Perfected.</h1>
                    <p class="text-xl text-white/50 font-light max-w-md leading-relaxed mb-12">Each Aurelian timepiece is a masterwork of Swiss engineering — 312 hand-assembled components united in pursuit of absolute precision.</p>
                    <div class="flex gap-6">
                        <button class="px-10 py-5 bg-gold text-black font-bold text-sm uppercase tracking-widest hover:scale-105 transition-transform">Explore Collection</button>
                        <button class="px-10 py-5 border border-white/20 font-bold text-sm uppercase tracking-widest hover:bg-white/5 transition-all">Our Story</button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Divider -->
        <div class="max-w-7xl mx-auto px-8">
            <div class="line-reveal h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        </div>

        <!-- Features -->
        <section id="craft" class="max-w-7xl mx-auto px-8 py-32">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-16 reveal">
                <div class="text-center">
                    <div class="text-6xl font-serif font-light text-gold mb-6">312</div>
                    <div class="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-3">Components</div>
                    <p class="text-sm text-white/30 leading-relaxed">Each movement comprises 312 individually finished components, assembled entirely by hand.</p>
                </div>
                <div class="text-center">
                    <div class="text-6xl font-serif font-light text-gold mb-6">72h</div>
                    <div class="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-3">Power Reserve</div>
                    <p class="text-sm text-white/30 leading-relaxed">Our proprietary dual-barrel system delivers an exceptional 72-hour power reserve.</p>
                </div>
                <div class="text-center">
                    <div class="text-6xl font-serif font-light text-gold mb-6">100m</div>
                    <div class="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-3">Water Resistance</div>
                    <p class="text-sm text-white/30 leading-relaxed">Engineered to withstand depths of 100 metres with triple-sealed crown architecture.</p>
                </div>
            </div>
        </section>

        <!-- Collection Grid -->
        <section id="collection" class="max-w-7xl mx-auto px-8 pb-32">
            <div class="text-center mb-20 reveal">
                <div class="text-[10px] font-bold uppercase tracking-[0.5em] text-gold mb-6">The Collection</div>
                <h2 class="text-5xl md:text-7xl font-serif font-light tracking-tight">Masterpieces of Time</h2>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 reveal">
                <div class="product-card group cursor-pointer">
                    <div class="aspect-[3/4] bg-[#111] rounded-2xl overflow-hidden mb-6 relative">
                        <img src="https://picsum.photos/seed/chronograph/600/800" class="w-full h-full object-cover opacity-80 transition-transform duration-700" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                            <button class="w-full py-4 bg-gold text-black font-bold text-[10px] uppercase tracking-widest">Quick View</button>
                        </div>
                    </div>
                    <h3 class="text-xl font-serif mb-1">Chronograph Noir</h3>
                    <div class="flex items-center gap-3">
                        <span class="text-gold font-semibold">$12,800</span>
                        <span class="text-[10px] text-white/30 uppercase tracking-widest">Limited Edition</span>
                    </div>
                </div>
                <div class="product-card group cursor-pointer">
                    <div class="aspect-[3/4] bg-[#111] rounded-2xl overflow-hidden mb-6 relative">
                        <img src="https://picsum.photos/seed/goldwatch/600/800" class="w-full h-full object-cover opacity-80 transition-transform duration-700" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                            <button class="w-full py-4 bg-gold text-black font-bold text-[10px] uppercase tracking-widest">Quick View</button>
                        </div>
                    </div>
                    <h3 class="text-xl font-serif mb-1">Perpetual Gold</h3>
                    <div class="flex items-center gap-3">
                        <span class="text-gold font-semibold">$24,500</span>
                        <span class="text-[10px] text-white/30 uppercase tracking-widest">18k Rose Gold</span>
                    </div>
                </div>
                <div class="product-card group cursor-pointer">
                    <div class="aspect-[3/4] bg-[#111] rounded-2xl overflow-hidden mb-6 relative">
                        <img src="https://picsum.photos/seed/tourbillon/600/800" class="w-full h-full object-cover opacity-80 transition-transform duration-700" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                            <button class="w-full py-4 bg-gold text-black font-bold text-[10px] uppercase tracking-widest">Quick View</button>
                        </div>
                    </div>
                    <h3 class="text-xl font-serif mb-1">Tourbillon Classique</h3>
                    <div class="flex items-center gap-3">
                        <span class="text-gold font-semibold">$48,000</span>
                        <span class="text-[10px] text-white/30 uppercase tracking-widest">Haute Horlogerie</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Heritage -->
        <section id="heritage" class="relative py-32 overflow-hidden">
            <div class="absolute inset-0">
                <img src="https://picsum.photos/seed/heritage/1200/800" class="w-full h-full object-cover opacity-15" loading="lazy" />
            </div>
            <div class="relative z-10 max-w-4xl mx-auto px-8 text-center reveal">
                <div class="text-[10px] font-bold uppercase tracking-[0.5em] text-gold mb-8">Since 1847</div>
                <h2 class="text-5xl md:text-7xl font-serif font-light leading-tight mb-8">"Excellence is not a skill.<br/>It is an attitude."</h2>
                <p class="text-lg text-white/40 font-light max-w-2xl mx-auto leading-relaxed mb-12">For over 175 years, Aurelian has defined the pinnacle of Swiss watchmaking. Each generation carries forward our founding promise — that true luxury lives in the unseen details.</p>
                <button class="px-10 py-5 border border-gold/50 text-gold font-bold text-[10px] uppercase tracking-widest hover:bg-gold hover:text-black transition-all duration-500">Discover Our Heritage</button>
            </div>
        </section>

        <!-- Newsletter -->
        <section class="max-w-3xl mx-auto px-8 py-32 text-center reveal">
            <div class="text-[10px] font-bold uppercase tracking-[0.5em] text-gold mb-6">Stay Connected</div>
            <h3 class="text-4xl font-serif font-light mb-8">Receive exclusive invitations & first access to new collections.</h3>
            <div class="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                <input type="email" placeholder="Your email address" class="flex-1 px-6 py-4 bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm outline-none focus:border-gold/50 transition-colors" />
                <button class="px-8 py-4 bg-gold text-black font-bold text-[10px] uppercase tracking-widest hover:scale-105 transition-transform">Subscribe</button>
            </div>
        </section>
    </main>

    <footer class="border-t border-white/5 py-16 px-8">
        <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div class="text-2xl font-serif tracking-[0.15em] uppercase opacity-50">Aurelian</div>
            <div class="flex gap-8 text-[10px] uppercase tracking-widest text-white/30">
                <a href="#" class="hover:text-gold transition-colors">Collection</a>
                <a href="#" class="hover:text-gold transition-colors">About</a>
                <a href="#" class="hover:text-gold transition-colors">Boutiques</a>
                <a href="#" class="hover:text-gold transition-colors">Contact</a>
            </div>
            <p class="text-[10px] text-white/20 tracking-[0.3em] uppercase">Generated by NexusBuild AI</p>
        </div>
    </footer>

    <script>
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal, .line-reveal').forEach(el => observer.observe(el));
    </script>
</body>
</html>`;


// ─────────────────────────────────────────────────────────────
// MOCK 4: WINE & SPIRITS / LUXURY CELLAR
// ─────────────────────────────────────────────────────────────
export const MOCK_WINE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Gilded Cellar | Exquisite Wines & Spirits</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Cinzel:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root { --wine: #4a0e16; --gold: #c5a059; --dark: #0f0a0a; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: var(--dark); color: #e5e5e5; font-family: 'Lora', serif; overflow-x: hidden; }
        .font-display { font-family: 'Cinzel', serif; }
        .text-gold { color: var(--gold); }
        .bg-gold { background: var(--gold); }
        .glass { background: rgba(30, 20, 20, 0.4); backdrop-filter: blur(20px); border: 1px solid rgba(197, 160, 89, 0.1); }
        .reveal { opacity: 0; transform: translateY(40px); transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        .mesh-bg { position: fixed; inset: 0; z-index: -1; background: radial-gradient(circle at 20% 0%, rgba(74, 14, 22, 0.15), transparent 60%), radial-gradient(circle at 80% 100%, rgba(197, 160, 89, 0.08), transparent 60%); }
        .bottle-card:hover img { transform: scale(1.05) rotate(2deg); }
        .bottle-card img { transition: transform 0.7s ease; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 4px; }
    </style>
</head>
<body class="selection:bg-red-900/40">
    <div class="mesh-bg"></div>
    
    <!-- Nav -->
    <nav class="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
        <div class="text-2xl font-display font-bold tracking-widest text-gold opacity-90">The Gilded Cellar</div>
        <div class="hidden md:flex gap-12 text-xs font-bold uppercase tracking-[0.2em] text-white/60">
            <a href="#provenance" class="hover:text-gold transition-colors">Provenance</a>
            <a href="#collection" class="hover:text-gold transition-colors">Collection</a>
            <a href="#membership" class="hover:text-gold transition-colors">Membership</a>
        </div>
        <button class="px-8 py-3 glass rounded-none border border-gold/30 text-xs font-bold uppercase tracking-widest hover:bg-gold hover:text-black transition-all duration-500">Access Vault</button>
    </nav>

    <main>
        <!-- Hero -->
        <section class="min-h-screen flex items-center justify-center relative px-8 overflow-hidden">
            <div class="absolute inset-0 z-0">
                <img src="https://picsum.photos/seed/vineyard/1200/800" class="w-full h-full object-cover opacity-20" loading="eager" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#0f0a0a] via-[#0f0a0a]/50 to-transparent"></div>
            </div>
            
            <div class="relative z-10 text-center max-w-5xl mx-auto reveal opacity-0">
                <div class="inline-block px-4 py-2 border-t border-b border-gold/30 text-gold text-xs font-bold uppercase tracking-[0.5em] mb-10">Est. 2024 • Exquisite Wines & Spirits</div>
                <h1 class="text-6xl md:text-9xl font-display font-bold leading-none mb-10 text-white drop-shadow-2xl">
                    Liquid <span class="italic font-serif text-gold font-normal">History</span>
                </h1>
                <p class="text-xl md:text-2xl text-white/50 font-light max-w-2xl mx-auto leading-relaxed mb-12">
                    Curating the world's rarest vintages for the discerning collector. 
                    Every bottle tells a story of provenance, passion, and time.
                </p>
                <div class="flex flex-col md:flex-row gap-6 justify-center">
                    <button class="px-12 py-5 bg-gold text-black font-display font-bold text-sm tracking-widest hover:bg-white transition-colors duration-500 shadow-[0_0_40px_rgba(197,160,89,0.3)]">Explore Collection</button>
                    <button class="px-12 py-5 glass border-white/10 font-display font-bold text-sm tracking-widest hover:bg-white/5 transition-colors duration-500">View Provenance</button>
                </div>
            </div>
        </section>

        <!-- Our Story -->
        <section id="provenance" class="py-32 px-8 max-w-7xl mx-auto">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-20 items-center reveal opacity-0">
                <div class="relative aspect-[4/5] overflow-hidden rounded-sm group">
                    <img src="https://picsum.photos/seed/winebottle/800/1000" class="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000" loading="lazy" />
                    <div class="absolute inset-0 border border-gold/20 m-4"></div>
                </div>
                <div class="space-y-10">
                    <h2 class="text-5xl font-display font-bold text-gold">Provenance Certified</h2>
                    <p class="text-lg text-white/60 leading-loose">
                        Trace the history of each bottle, from vineyard to cellar. Our interactive provenance timelines offer a deep dive into the origins and craftsmanship of our curated collection.
                        <br/><br/>
                        Explore vintage reports, historical context, and the stories behind the labels, enriching your appreciation for the art of fine wine and spirits.
                    </p>
                    <div class="grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
                        <div>
                            <div class="text-4xl font-display text-white mb-2">1,200+</div>
                            <div class="text-xs uppercase tracking-widest text-gold opacity-60">Rare Vintages</div>
                        </div>
                        <div>
                            <div class="text-4xl font-display text-white mb-2">100%</div>
                            <div class="text-xs uppercase tracking-widest text-gold opacity-60">Authenticity Guaranteed</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Collection -->
        <section id="collection" class="py-32 border-y border-white/5 bg-[#140d0d]">
            <div class="max-w-[1800px] mx-auto px-8">
                <div class="flex justify-between items-end mb-20 reveal opacity-0">
                    <div>
                        <div class="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-4">The Vault</div>
                        <h2 class="text-5xl font-display text-white">Latest Acquisitions</h2>
                    </div>
                    <button class="hidden md:block text-xs font-bold uppercase tracking-widest border-b border-gold pb-1 hover:text-gold transition-colors">View All Inventory</button>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 reveal opacity-0">
                    <!-- Bottle 1 -->
                    <div class="bottle-card group cursor-pointer">
                        <div class="bg-[#0a0505] p-12 relative overflow-hidden h-[500px] flex items-center justify-center border border-white/5 hover:border-gold/30 transition-colors duration-500">
                            <div class="absolute top-4 right-4 text-xs text-white/20 font-mono">LOT #8492</div>
                            <img src="https://picsum.photos/seed/redwine/600/800" class="h-[120%] object-cover opacity-90 group-hover:opacity-100 drop-shadow-2xl" loading="lazy" />
                        </div>
                        <div class="mt-6 text-center">
                            <h3 class="text-2xl font-display mb-2">Château Margaux 2015</h3>
                            <div class="text-gold text-sm tracking-widest uppercase">$1,450.00</div>
                        </div>
                    </div>
                    
                    <!-- Bottle 2 -->
                    <div class="bottle-card group cursor-pointer">
                        <div class="bg-[#0a0505] p-12 relative overflow-hidden h-[500px] flex items-center justify-center border border-white/5 hover:border-gold/30 transition-colors duration-500">
                            <div class="absolute top-4 right-4 text-xs text-white/20 font-mono">LOT #3921</div>
                            <div class="absolute top-4 left-4 bg-gold text-black text-[10px] font-bold px-2 py-1 uppercase tracking-widest">Rare</div>
                            <img src="https://picsum.photos/seed/champagne/600/800" class="h-[120%] w-full object-cover opacity-90 group-hover:opacity-100 drop-shadow-2xl" loading="lazy" />
                        </div>
                        <div class="mt-6 text-center">
                            <h3 class="text-2xl font-display mb-2">Screaming Eagle 2010</h3>
                            <div class="text-gold text-sm tracking-widest uppercase">$4,200.00</div>
                        </div>
                    </div>
                    
                    <!-- Bottle 3 -->
                    <div class="bottle-card group cursor-pointer">
                        <div class="bg-[#0a0505] p-12 relative overflow-hidden h-[500px] flex items-center justify-center border border-white/5 hover:border-gold/30 transition-colors duration-500">
                            <div class="absolute top-4 right-4 text-xs text-white/20 font-mono">LOT #1184</div>
                            <img src="https://picsum.photos/seed/spirits/600/800" class="h-[120%] w-full object-cover opacity-90 group-hover:opacity-100 drop-shadow-2xl" loading="lazy" />
                        </div>
                        <div class="mt-6 text-center">
                            <h3 class="text-2xl font-display mb-2">Penfolds Grange 2008</h3>
                            <div class="text-gold text-sm tracking-widest uppercase">$850.00</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Sommelier -->
        <section class="py-32 px-8 relative overflow-hidden">
            <div class="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent"></div>
            <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20 relative z-10 reveal opacity-0">
                <div class="md:w-1/2 space-y-8">
                    <div class="text-gold text-xs font-bold uppercase tracking-[0.4em]">Personalized Service</div>
                    <h2 class="text-5xl font-display leading-tight">Expert Sommelier Consultation</h2>
                    <p class="text-lg text-white/60 leading-loose">
                        Elevate your selection process with personalized sommelier consultations via video. Our experts provide tailored recommendations based on your preferences and cellar goals.
                        <br/><br/>
                        Receive insights into flavor profiles, pairing suggestions, and investment opportunities.
                    </p>
                    <button class="px-10 py-4 border border-white/20 hover:border-gold hover:text-gold transition-all duration-300 uppercase tracking-widest text-xs font-bold">Schedule Consultation</button>
                </div>
                <div class="md:w-1/2 relative group">
                    <div class="aspect-square bg-gold/10 rounded-full blur-[100px] absolute inset-0 group-hover:bg-gold/20 transition-colors duration-700"></div>
                    <img src="https://picsum.photos/seed/sommelier/800/800" class="relative z-10 rounded-sm opacity-80 grayscale group-hover:grayscale-0 transition-all duration-1000" loading="lazy" />
                </div>
            </div>
        </section>

        <!-- Membership -->
        <section id="membership" class="py-32 px-8 bg-gradient-to-b from-[#0f0a0a] to-[#1a1111]">
            <div class="max-w-5xl mx-auto text-center reveal opacity-0">
                <h2 class="text-5xl font-display mb-10 text-white">Membership Tiers</h2>
                <div class="text-lg text-white/50 mb-16 leading-relaxed max-w-2xl mx-auto">
                    Unlock exclusive benefits with our tiered membership program. Gain prioritized access to limited releases, invitations to private tastings, and dedicated concierge service.
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <!-- Standard -->
                    <div class="glass p-10 hover:bg-gold/5 transition-all duration-500 border-white/5 text-left group">
                        <div class="font-display text-2xl mb-4 text-white group-hover:text-gold transition-colors">Collector</div>
                        <div class="text-white/30 text-xs uppercase tracking-widest mb-8">Entry Level</div>
                        <ul class="text-xs text-white/60 space-y-4 uppercase tracking-widest mb-10">
                            <li>• Newsletter Access</li>
                            <li>• Standard Shipping</li>
                            <li>• Quarterly Tasting</li>
                        </ul>
                        <button class="w-full py-3 border border-white/10 hover:bg-white hover:text-black uppercase text-[10px] font-bold tracking-widest transition-colors">Select Tier</button>
                    </div>
                    
                    <!-- Premium -->
                    <div class="glass p-10 bg-gold/5 border-gold/30 hover:bg-gold/10 transition-all duration-500 transform scale-105 shadow-2xl shadow-black/50 text-left relative overflow-hidden group">
                        <div class="absolute top-0 right-0 w-20 h-20 bg-gold/10 blur-[40px]"></div>
                        <div class="font-display text-2xl mb-4 text-gold">Connoisseur</div>
                        <div class="text-gold/50 text-xs uppercase tracking-widest mb-8">Most Popular</div>
                        <ul class="text-xs text-white/80 space-y-4 uppercase tracking-widest mb-10">
                            <li class="flex items-center gap-2"><span class="text-gold">✦</span> Priority Allocation</li>
                            <li class="flex items-center gap-2"><span class="text-gold">✦</span> Free Expedited Shipping</li>
                            <li class="flex items-center gap-2"><span class="text-gold">✦</span> Private Sommelier</li>
                        </ul>
                        <button class="w-full py-3 bg-gold text-black hover:bg-white uppercase text-[10px] font-bold tracking-widest transition-colors shadow-lg shadow-gold/20">Join Now</button>
                    </div>
                    
                    <!-- Elite -->
                    <div class="glass p-10 hover:bg-gold/5 transition-all duration-500 border-white/5 text-left group">
                        <div class="font-display text-2xl mb-4 text-white group-hover:text-gold transition-colors">Investeur</div>
                        <div class="text-white/30 text-xs uppercase tracking-widest mb-8">Elite</div>
                        <ul class="text-xs text-white/60 space-y-4 uppercase tracking-widest mb-10">
                            <li>• Vault Storage</li>
                            <li>• Pre-Release Access</li>
                            <li>• Estate Visits</li>
                        </ul>
                        <button class="w-full py-3 border border-white/10 hover:bg-white hover:text-black uppercase text-[10px] font-bold tracking-widest transition-colors">Select Tier</button>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <footer class="py-20 px-8 border-t border-white/5 text-center bg-[#050303]">
        <div class="text-gold font-display text-3xl mb-8 tracking-[0.2em] opacity-80">The Gilded Cellar</div>
        <div class="flex flex-wrap justify-center gap-10 text-[10px] items-center text-white/30 uppercase tracking-[0.2em] mb-12">
            <a href="#" class="hover:text-white transition-colors">Terms</a>
            <a href="#" class="hover:text-white transition-colors">Privacy</a>
            <a href="#" class="hover:text-white transition-colors">Shipping</a>
            <a href="#" class="hover:text-white transition-colors">Contact</a>
        </div>
        <div class="text-white/20 text-[10px] font-mono">© 2024 The Gilded Cellar. All Rights Reserved.</div>
    </footer>

    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, { threshold: 0.1 });
            
            document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        });
    </script>
</body>
</html>`;

// ─────────────────────────────────────────────────────────────
// Export all templates with metadata
// ─────────────────────────────────────────────────────────────
export interface MockTemplate {
    id: string;
    name: string;
    idea: string;
    html: string;
    previewImage: string;
    designStyle: string;
    primaryColor: string;
}

export const MOCK_TEMPLATES: MockTemplate[] = [
    {
        id: 'portfolio',
        name: 'Lumière Studio',
        idea: 'A premium creative agency portfolio with bento grid layout, client showcase, and elegant golden accents.',
        html: MOCK_PORTFOLIO_HTML,
        previewImage: 'https://picsum.photos/seed/creative/1000/750',
        designStyle: 'Luxury',
        primaryColor: 'amber',
    },
    {
        id: 'saas',
        name: 'Synthwave AI',
        idea: 'An AI-native automation platform with intelligent agents, edge deployment, and enterprise-grade security.',
        html: MOCK_SAAS_HTML,
        previewImage: 'https://picsum.photos/seed/saasplatform/1000/750',
        designStyle: 'Glassmorphism',
        primaryColor: 'violet',
    },
    {
        id: 'ecommerce',
        name: 'Aurelian Timepieces',
        idea: 'A luxury Swiss watch e-commerce experience with heritage storytelling, product showcase, and elegant serif typography.',
        html: MOCK_ECOMMERCE_HTML,
        previewImage: 'https://picsum.photos/seed/watches/1000/750',
        designStyle: 'Minimal',
        primaryColor: 'amber',
    },
    {
        id: 'wine',
        name: 'The Gilded Cellar',
        idea: 'An exquisite luxury wine and spirits showcase featuring provenance tracking, sommelier consultations, and membership tiers.',
        html: MOCK_WINE_HTML,
        previewImage: 'https://picsum.photos/seed/winery/1000/750',
        designStyle: 'Luxury',
        primaryColor: 'wine',
    },
];

// Re-export the original elite demo for backward compat
export const ELITE_MASTERPIECE_HTML = MOCK_PORTFOLIO_HTML;
