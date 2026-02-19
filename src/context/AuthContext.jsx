import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const stored = localStorage.getItem('gd_user');
            return stored ? JSON.parse(stored) : null;
        } catch { return null; }
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) localStorage.setItem('gd_user', JSON.stringify(user));
        else localStorage.removeItem('gd_user');
    }, [user]);

    // Mock login  — resolves after 1s
    const loginCitizen = (mobile, formData = {}) => new Promise(resolve => {
        setLoading(true);
        setTimeout(() => {
            const u = {
                role: 'citizen',
                mobile,
                name: formData.name || 'Ramesh Kumar',
                ward: formData.ward || 'Ward 3',
                rationCard: formData.rationCard || 'MH-0001-123456789',
                gpName: 'Nandapur',
                gpCode: 'MH-CHN-NDP-001',
                lang: formData.lang || 'en',
                avatar: (formData.name || 'Ramesh Kumar')[0].toUpperCase(),
                registeredAt: new Date().toISOString(),
            };
            setUser(u);
            setLoading(false);
            resolve(u);
        }, 900);
    });

    const loginSarpanch = (gpCode, mobile) => new Promise(resolve => {
        setLoading(true);
        setTimeout(() => {
            const u = {
                role: 'sarpanch',
                mobile,
                gpCode,
                name: 'Sunita Devi',
                gpName: 'Nandapur GP',
                district: 'Chandrapur',
                state: 'Maharashtra',
                avatar: 'S',
                registeredAt: new Date().toISOString(),
            };
            setUser(u);
            setLoading(false);
            resolve(u);
        }, 900);
    });

    const logout = () => setUser(null);

    const updateUser = (patch) => setUser(prev => ({ ...prev, ...patch }));

    return (
        <AuthContext.Provider value={{ user, loading, loginCitizen, loginSarpanch, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be inside AuthProvider');
    return ctx;
};
