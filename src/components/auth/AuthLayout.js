import React from 'react';
import { Box, Container, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import ThreeBackground from '../common/ThreeBackground';

/**
 * Authentication page layout with 3D background and animations
 */
const AuthLayout = ({ children }) => {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* 3D Background */}
            <ThreeBackground />

            <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                        duration: 0.8,
                        ease: [0.6, -0.05, 0.01, 0.99],
                    }}
                    whileHover={{
                        scale: 1.02,
                        rotateY: 5,
                        rotateX: 5,
                    }}
                    style={{
                        perspective: 1000,
                        transformStyle: 'preserve-3d',
                    }}
                >
                    <Paper
                        elevation={20}
                        sx={{
                            p: 4,
                            borderRadius: 3,
                            background: 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                            border: '1px solid rgba(255, 255, 255, 0.18)',
                        }}
                    >
                        {children}
                    </Paper>
                </motion.div>
            </Container>
        </Box>
    );
};

export default AuthLayout;
