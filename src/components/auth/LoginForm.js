import React, { useState } from 'react';
import {
    TextField,
    Button,
    Box,
    Typography,
    Link,
    CircularProgress,
} from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import ErrorAlert from '../common/ErrorAlert';

/**
 * Login/Register form component
 */
const LoginForm = ({ onSubmit, loading }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await onSubmit(email, password, isLogin);
        } catch (err) {
            setError(typeof err === 'string' ? err : err.message || 'An error occurred');
        }
    };

    return (
        <>
            {/* Header */}
            <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Box
                    sx={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '50%',
                        margin: '0 auto',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                    }}
                >
                    <LockIcon sx={{ color: 'white', fontSize: 32 }} />
                </Box>
                <Typography variant="h4" fontWeight="bold" sx={{ mb: 1 }}>
                    {isLogin ? 'Welcome Back' : 'Create Account'}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                    {isLogin ? 'Sign in to manage your invoices' : 'Sign up to get started'}
                </Typography>
            </Box>

            {/* Error Alert */}
            <ErrorAlert error={error} onClose={() => setError('')} />

            {/* Form */}
            <form onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    margin="normal"
                    variant="outlined"
                    sx={{ mb: 2 }}
                />

                <TextField
                    fullWidth
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    margin="normal"
                    variant="outlined"
                    sx={{ mb: 3 }}
                />

                <Button
                    fullWidth
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={loading}
                    sx={{
                        mb: 2,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            opacity: 0.9,
                        },
                    }}
                >
                    {loading ? (
                        <CircularProgress size={24} color="inherit" />
                    ) : (
                        isLogin ? 'Sign In' : 'Sign Up'
                    )}
                </Button>
            </form>

            {/* Toggle */}
            <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" color="textSecondary">
                    {isLogin ? "Don't have an account? " : 'Already have an account? '}
                    <Link
                        onClick={() => setIsLogin(!isLogin)}
                        sx={{
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            color: '#667eea',
                            '&:hover': { textDecoration: 'underline' },
                        }}
                    >
                        {isLogin ? 'Sign Up' : 'Sign In'}
                    </Link>
                </Typography>
            </Box>
        </>
    );
};

export default LoginForm;
