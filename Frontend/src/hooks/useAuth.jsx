import { useState, useEffect, createContext, useContext } from 'react';
import api from '@/services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for existing session
        const savedUser = localStorage.getItem('fusion_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        if (user) {
            localStorage.setItem('fusion_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('fusion_user');
        }
    }, [user]);

    const login = async (email, password) => {
        try {
            const normalizedEmail = email.trim().toLowerCase();
            const response = await api.post('/auth/login', { email: normalizedEmail, password });
            const userData = response.data;
            setUser(userData);
            localStorage.setItem('fusion_user', JSON.stringify(userData));
            return { success: true, user: userData };
        } catch (error) {
            console.error('Login failed:', error);
            return {
                success: false,
                message: error.response?.data?.detail || 'Login failed'
            };
        }
    };

    const signup = async (name, email, password) => {
        try {
            const response = await api.post('/auth/signup', { name, email, password });
            const userData = response.data;
            setUser(userData);
            localStorage.setItem('fusion_user', JSON.stringify(userData));
            return { success: true };
        } catch (error) {
            console.error('Signup failed:', error);
            return {
                success: false,
                message: error.response?.data?.detail || 'Signup failed'
            };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('fusion_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
