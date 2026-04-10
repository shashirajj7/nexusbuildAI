
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password?: string) => Promise<void>;
    signup: (name: string, email: string, password?: string) => Promise<void>;
    logout: () => void;
    usageCount: number;
    incrementUsage: () => boolean;
    isLimitReached: boolean;
    maxFreeUses: number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY_USER = 'nexus_user';
const STORAGE_KEY_USAGE = 'nexus_usage_count';
const MAX_FREE_USES = 5;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [usageCount, setUsageCount] = useState(0);

    useEffect(() => {
        // Check for existing session
        const savedUser = localStorage.getItem(STORAGE_KEY_USER);
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (e) {
                console.error('Failed to parse user session', e);
                localStorage.removeItem(STORAGE_KEY_USER);
            }
        }

        // Check usage count
        const savedUsage = localStorage.getItem(STORAGE_KEY_USAGE);
        if (savedUsage) {
            setUsageCount(parseInt(savedUsage, 10));
        }

        // Simulate initial load
        setTimeout(() => setIsLoading(false), 500);
    }, []);

    const incrementUsage = () => {
        if (usageCount >= MAX_FREE_USES) return false;
        const newCount = usageCount + 1;
        setUsageCount(newCount);
        localStorage.setItem(STORAGE_KEY_USAGE, newCount.toString());
        return true;
    };

    const login = async (email: string, password?: string) => {
        // Simulate API call
        return new Promise<void>((resolve, reject) => {
            setTimeout(() => {
                // In a real app we'd verify credentials. Here we check if a user exists in storage matching the email
                // For simplicity in this mock, we'll just re-create the session if they have "logged in" before or create a new mock session for them.

                // Actually, let's look for a stored user list or just mock it.
                // For this demo, let's just log them in as a mock user if they provide an email.
                const mockUser: User = {
                    id: 'user-' + Date.now(),
                    name: email.split('@')[0], // Derive name from email if not present
                    email: email,
                    createdAt: Date.now(),
                    avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=0D8ABC&color=fff`
                };

                // Check if there was a previous user to restore name? Maybe too complex for mock.
                // Let's just set this user.

                setUser(mockUser);
                localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(mockUser));
                resolve();
            }, 800);
        });
    };

    const signup = async (name: string, email: string, password?: string) => {
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                const newUser: User = {
                    id: 'user-' + Date.now(),
                    name,
                    email,
                    createdAt: Date.now(),
                    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0D8ABC&color=fff`
                };
                setUser(newUser);
                localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(newUser));
                resolve();
            }, 800);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(STORAGE_KEY_USER);
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            isLoading,
            login,
            signup,
            logout,
            usageCount,
            incrementUsage,
            isLimitReached: usageCount >= MAX_FREE_USES,
            maxFreeUses: MAX_FREE_USES
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
