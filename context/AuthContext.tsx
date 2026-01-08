'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { jwtDecode } from 'jwt-decode';
import { User } from '../types';
import { useRouter } from 'next/navigation';

interface AuthContextType {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    loginUser: (token: string) => void;
    logoutUser: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const storedToken = Cookies.get('token');
        if (storedToken) {
            try {
                const decoded: any = jwtDecode(storedToken);
                // The API returns 'name', 'role' in the token usually, but let's check. 
                // We will just decode and blindly trust or fetch user profile if endpoint exists.
                // Based on analysis, login returns user object. 
                // For persistence on refresh, we decode token or just keep token.
                // Ideally we should have a 'me' endpoint, but I didn't see one in the generic crawl.
                // I will assume the token has basic info or we rely on just having the token for now 
                // and treating 'user' as the decoded payload or null.
                if (decoded) {
                    setUser({ name: decoded.name, role: decoded.role, email: '' }); // Email might not be in token
                    setToken(storedToken);
                }
            } catch (error) {
                console.error("Invalid token", error);
                Cookies.remove('token');
            }
        }
        setIsLoading(false);
    }, []);

    const loginUser = (newToken: string) => {
        Cookies.set('token', newToken, { expires: 7 });
        setToken(newToken);
        const decoded: any = jwtDecode(newToken);
        setUser({ name: decoded.name, role: decoded.role, email: '' });
    };

    const logoutUser = () => {
        Cookies.remove('token');
        setToken(null);
        setUser(null);
        router.push('/login');
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isLoading,
                loginUser,
                logoutUser,
                isAuthenticated: !!token,
            }}
        >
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
