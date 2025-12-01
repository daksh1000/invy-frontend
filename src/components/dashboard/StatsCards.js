import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';
import ReceiptIcon from '@mui/icons-material/Receipt';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import { useTheme } from '@mui/material/styles';
import { fetchExchangeRate, convertToINR } from '../../utils/currency';

/**
 * Animated counter component
 */
const AnimatedCounter = ({ value, duration = 1000, prefix = '' }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime;
        let animationFrame;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            setCount(Math.floor(progress * value));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [value, duration]);

    return <>{prefix}{count.toLocaleString('en-IN')}</>;
};

/**
 * Individual stat card with 3D effects
 */
const StatCard = ({ title, value, icon: Icon, gradient, delay, prefix = '' }) => {
    const theme = useTheme();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5 }}
            whileHover={{
                scale: 1.02,
                translateY: -5,
            }}
            style={{
                perspective: 1000,
                transformStyle: 'preserve-3d',
                height: '100%', // Ensure motion div takes full height of grid cell
            }}
        >
            <Card
                sx={{
                    ...theme.glass.medium,
                    background: gradient,
                    position: 'relative',
                    overflow: 'hidden',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(255, 255, 255, 0.1)',
                        transform: 'translateX(-100%)',
                        transition: 'transform 0.6s',
                    },
                    '&:hover::before': {
                        transform: 'translateX(100%)',
                    },
                }}
            >
                <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                        <Icon sx={{ fontSize: 40, color: 'rgba(255, 255, 255, 0.9)' }} />
                    </Box>
                    <Box>
                        <Typography variant="h3" fontWeight="bold" color="#fff" sx={{ mb: 1 }}>
                            <AnimatedCounter value={value} prefix={prefix} />
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)', fontWeight: 500 }}>
                            {title}
                        </Typography>
                    </Box>
                </CardContent>
            </Card>
        </motion.div>
    );
};

/**
 * Stats cards component showing invoice statistics
 */
const StatsCards = ({ invoices }) => {
    const theme = useTheme();
    const [exchangeRate, setExchangeRate] = useState(85);

    // Fetch exchange rate on mount
    useEffect(() => {
        const loadExchangeRate = async () => {
            const rate = await fetchExchangeRate();
            setExchangeRate(rate);
        };
        loadExchangeRate();
    }, []);

    const stats = {
        total: invoices.length,
        paid: invoices.filter(inv => inv.status === 'paid').length,
        unpaid: invoices.filter(inv => inv.status === 'unpaid').length,
        totalAmount: invoices.reduce((sum, inv) => {
            const currency = inv.currency || 'USD';
            const amount = parseFloat(inv.total_amount || inv.total_invoice_amount || 0);
            return sum + convertToINR(amount, currency, exchangeRate);
        }, 0),
    };

    return (
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: {
                    xs: '1fr',       // 1 column on mobile
                    sm: '1fr 1fr',   // 2 columns on tablet
                    md: 'repeat(4, 1fr)' // 4 columns on desktop
                },
                gap: 3,
                mb: 4,
                width: '100%',
            }}
        >
            <StatCard
                title="Total Invoices"
                value={stats.total}
                icon={ReceiptIcon}
                gradient={theme.gradients.primary}
                delay={0}
            />
            <StatCard
                title="Paid"
                value={stats.paid}
                icon={CheckCircleIcon}
                gradient={theme.gradients.success}
                delay={0.1}
            />
            <StatCard
                title="Unpaid"
                value={stats.unpaid}
                icon={ErrorIcon}
                gradient={theme.gradients.error}
                delay={0.2}
            />
            <StatCard
                title="Total Amount"
                value={Math.round(stats.totalAmount)}
                icon={AttachMoneyIcon}
                gradient={theme.gradients.info}
                delay={0.3}
                prefix="₹"
            />
        </Box>
    );
};

export default StatsCards;
