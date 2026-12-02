"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

const USER_STORAGE_KEY = 'shlokavani_user';
const LEGACY_USER_STORAGE_KEY = 'sanskrita_user';

interface User {
    name: string;
    email: string;
    loginHistory: string[];
}

interface AuthContextType {
    user: User | null;
    login: (email: string, name?: string) => void;
    signup: (name: string, email: string) => void;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function readStoredUser(): User | null {
    const storedUser =
        localStorage.getItem(USER_STORAGE_KEY) ?? localStorage.getItem(LEGACY_USER_STORAGE_KEY);
    if (!storedUser) return null;
    const parsed = JSON.parse(storedUser) as User;
    localStorage.setItem(USER_STORAGE_KEY, storedUser);
    localStorage.removeItem(LEGACY_USER_STORAGE_KEY);
    return parsed;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setUser(readStoredUser());
        setIsLoading(false);
    }, []);

    const login = (email: string, name: string = "User") => {
        const timestamp = new Date().toLocaleString();
        const existing = readStoredUser();
        let history: string[] = [timestamp];

        if (existing?.email === email) {
            history = [timestamp, ...(existing.loginHistory || [])].slice(0, 10);
            name = existing.name || name;
        }

        const newUser = { name, email, loginHistory: history };
        setUser(newUser);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser));
    };

    const signup = (name: string, email: string) => {
        const timestamp = new Date().toLocaleString();
        const newUser = { name, email, loginHistory: [timestamp] };
        setUser(newUser);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(USER_STORAGE_KEY);
        localStorage.removeItem(LEGACY_USER_STORAGE_KEY);
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}