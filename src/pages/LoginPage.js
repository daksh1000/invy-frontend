import React, { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import AuthLayout from '../components/auth/AuthLayout';
import LoginForm from '../components/auth/LoginForm';
import { useAuthContext } from '../context/AuthContext';
import theme from '../theme/theme';

/**
 * Login page
 */
const LoginPage = () => {
    const { login, register } = useAuthContext();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (email, password, isLogin) => {
        setLoading(true);
        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await register(email, password);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <ThemeProvider theme={theme}>
            <AuthLayout>
                <LoginForm onSubmit={handleSubmit} loading={loading} />
            </AuthLayout>
        </ThemeProvider>
    );
};

export default LoginPage;
