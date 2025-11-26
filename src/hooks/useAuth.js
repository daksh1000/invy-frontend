import { useState, useEffect } from 'react';
import { loginWithEmail, register } from '../services/authService';
import { getToken, setToken, getUserId, setUserId, clearAuthData } from '../utils/storage';

/**
 * Custom hook for authentication
 */
export const useAuth = () => {
    const [token, setTokenState] = useState(null);
    const [userId, setUserIdState] = useState(null);
    const [loading, setLoading] = useState(true);

    // Initialize auth state from localStorage
    useEffect(() => {
        const savedToken = getToken();
        const savedUserId = getUserId();

        if (savedToken) {
            setTokenState(savedToken);
        }
        if (savedUserId) {
            setUserIdState(savedUserId);
        }

        setLoading(false);
    }, []);

    /**
     * Login with email and password
     */
    const login = async (email, password) => {
        const data = await loginWithEmail(email, password);

        if (data.token) {
            setToken(data.token);
            setUserId(data.userId);
            setTokenState(data.token);
            setUserIdState(data.userId);
        }

        return data;
    };

    /**
     * Register new user
     */
    const registerUser = async (email, password) => {
        const data = await register(email, password);

        if (data.token) {
            setToken(data.token);
            setUserId(data.userId);
            setTokenState(data.token);
            setUserIdState(data.userId);
        }

        return data;
    };

    /**
     * Logout user
     */
    const logout = () => {
        clearAuthData();
        setTokenState(null);
        setUserIdState(null);
    };

    return {
        token,
        userId,
        loading,
        isAuthenticated: !!token,
        login,
        register: registerUser,
        logout,
    };
};
