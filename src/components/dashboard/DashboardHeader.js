import React from 'react';
import { AppBar, Toolbar, Box, Typography, Button, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import DescriptionIcon from '@mui/icons-material/Description';
import LogoutIcon from '@mui/icons-material/Logout';
import { useTheme } from '@mui/material/styles';

/**
 * Premium dashboard header with glassmorphism
 */
const DashboardHeader = ({ onLogout }) => {
    const theme = useTheme();

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                ...theme.glass.strong,
                background: 'rgba(15, 23, 42, 0.8)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            }}
        >
            <Toolbar sx={{ py: 1 }}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}
                >
                    <Box
                        sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 2,
                            background: theme.gradients.primary,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mr: 2,
                            boxShadow: '0 4px 14px 0 rgba(102, 126, 234, 0.4)',
                        }}
                    >
                        <DescriptionIcon sx={{ fontSize: 28, color: '#fff' }} />
                    </Box>
                    <Box>
                        <Typography
                            variant="h6"
                            fontWeight="bold"
                            sx={{
                                background: 'linear-gradient(135deg, #fff 0%, #cbd5e1 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}
                        >
                            Invoice Manager
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                            Manage your invoices with ease
                        </Typography>
                    </Box>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar
                            sx={{
                                width: 40,
                                height: 40,
                                background: theme.gradients.primary,
                                fontWeight: 'bold',
                            }}
                        >
                            U
                        </Avatar>
                        <Button
                            color="inherit"
                            startIcon={<LogoutIcon />}
                            onClick={onLogout}
                            sx={{
                                ...theme.glass.light,
                                color: '#fff',
                                px: 3,
                                '&:hover': {
                                    ...theme.glass.medium,
                                    transform: 'translateY(-2px)',
                                },
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            }}
                        >
                            Logout
                        </Button>
                    </Box>
                </motion.div>
            </Toolbar>
        </AppBar>
    );
};

export default DashboardHeader;

