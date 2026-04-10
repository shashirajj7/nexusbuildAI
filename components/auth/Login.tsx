
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, ArrowRight, Loader2, AlertCircle, Chrome } from 'lucide-react';

interface LoginProps {
    onToggle: () => void;
}

export const Login: React.FC<LoginProps> = ({ onToggle }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, isLoading } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        setIsSubmitting(true);
        try {
            await login(email, password);
        } catch (err) {
            setError('Failed to sign in. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="glass-panel w-full max-w-md p-8 animate-fade-in mx-4">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold font-display bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 mb-2">
                    Welcome Back
                </h2>
                <p className="text-slate-400">Sign in to continue building</p>
            </div>

            {error && (
                <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400 text-sm backdrop-blur-md">
                    <AlertCircle size={16} />
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
                    <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={18} />
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="glass-input w-full rounded-xl py-3 pl-12 pr-4 text-slate-100 placeholder:text-slate-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                            placeholder="name@example.com"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
                    <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={18} />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="glass-input w-full rounded-xl py-3 pl-12 pr-4 text-slate-100 placeholder:text-slate-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting || isLoading}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? (
                        <Loader2 className="animate-spin" size={20} />
                    ) : (
                        <>
                            Sign In <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </>
                    )}
                </button>
            </form>

            <div className="mt-6">
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-700/50"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-transparent text-slate-400 backdrop-blur-sm rounded">Or continue with</span>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => login('user@gmail.com')}
                    className="glass-btn w-full mt-6 text-slate-200 font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 group hover:text-white"
                >
                    <Chrome size={20} className="text-white" />
                    Google
                </button>
            </div>

            <div className="mt-8 text-center">
                <p className="text-slate-400 text-sm">
                    Don't have an account?{' '}
                    <button onClick={onToggle} className="text-cyan-400 hover:text-cyan-300 font-medium hover:underline transition-all">
                        Create one
                    </button>
                </p>
            </div>
        </div>
    );
};
