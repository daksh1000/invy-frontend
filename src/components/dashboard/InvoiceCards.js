import React from 'react';
import { Grid, Card, CardContent, Typography, Box, Chip, Link, Skeleton } from '@mui/material';
import { motion } from 'framer-motion';
import DescriptionIcon from '@mui/icons-material/Description';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import BusinessIcon from '@mui/icons-material/Business';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import { useTheme } from '@mui/material/styles';

/**
 * Loading skeleton for invoice cards
 */
const InvoiceCardSkeleton = () => {
    return (
        <Grid item xs={12} md={6} lg={4}>
            <Card>
                <CardContent>
                    <Skeleton variant="text" width="60%" height={30} />
                    <Skeleton variant="text" width="40%" height={20} sx={{ mt: 1 }} />
                    <Skeleton variant="rectangular" width="100%" height={60} sx={{ mt: 2, borderRadius: 2 }} />
                </CardContent>
            </Card>
        </Grid>
    );
};

/**
 * Individual invoice card with 3D effects
 */
const InvoiceCard = ({ invoice, index }) => {
    const theme = useTheme();
    const isPaid = invoice.status === 'paid';

    return (
        <Grid item xs={12} md={6} lg={4}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{
                    scale: 1.03,
                    rotateY: 2,
                    rotateX: 2,
                }}
                style={{
                    perspective: 1000,
                    transformStyle: 'preserve-3d',
                    height: '100%',
                }}
            >
                <Card
                    sx={{
                        ...theme.glass.light,
                        height: '100%',
                        position: 'relative',
                        overflow: 'hidden',
                        borderLeft: `4px solid ${isPaid ? theme.palette.success.main : theme.palette.error.main}`,
                        '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: isPaid ? theme.gradients.success : theme.gradients.error,
                            opacity: 0,
                            transition: 'opacity 0.3s',
                        },
                        '&:hover::before': {
                            opacity: 0.05,
                        },
                    }}
                >
                    <CardContent>
                        {/* Header */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Box
                                    sx={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 2,
                                        background: theme.gradients.primary,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <DescriptionIcon sx={{ color: '#fff', fontSize: 20 }} />
                                </Box>
                                <Box>
                                    <Typography variant="h6" fontWeight="bold" color="text.primary">
                                        {invoice.invoice_number}
                                    </Typography>
                                </Box>
                            </Box>
                            <Chip
                                label={invoice.status.toUpperCase()}
                                size="small"
                                sx={{
                                    background: isPaid ? theme.gradients.success : theme.gradients.error,
                                    color: '#fff',
                                    fontWeight: 'bold',
                                    fontSize: '0.7rem',
                                    boxShadow: isPaid
                                        ? '0 0 20px rgba(16, 185, 129, 0.4)'
                                        : '0 0 20px rgba(239, 68, 68, 0.4)',
                                }}
                            />
                        </Box>

                        {/* Company */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                            <BusinessIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                            <Typography variant="body2" color="text.secondary">
                                {invoice.company_name}
                            </Typography>
                        </Box>

                        {/* Amount */}
                        <Box
                            sx={{
                                ...theme.glass.medium,
                                p: 2,
                                borderRadius: 2,
                                mb: 2,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                            }}
                        >
                            <AttachMoneyIcon sx={{ color: theme.palette.success.main }} />
                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Amount
                                </Typography>
                                <Typography variant="h5" fontWeight="bold" color="text.primary">
                                    ${invoice.total_amount}
                                </Typography>
                            </Box>
                        </Box>

                        {/* From */}
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                            From: {invoice.email_from.split('<')[0].trim()}
                        </Typography>

                        {/* View Link */}
                        <Link
                            href={invoice.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 0.5,
                                color: theme.palette.primary.main,
                                textDecoration: 'none',
                                fontWeight: 600,
                                fontSize: '0.9rem',
                                cursor: 'pointer',
                                position: 'relative',
                                zIndex: 10,
                                '&:hover': {
                                    textDecoration: 'underline',
                                    color: theme.palette.primary.light,
                                },
                            }}
                        >
                            View Invoice
                            <OpenInNewIcon sx={{ fontSize: 16 }} />
                        </Link>
                    </CardContent>
                </Card>
            </motion.div>
        </Grid>
    );
};

/**
 * Premium invoice cards component (replaces table)
 */
const InvoiceCards = ({ invoices, loading }) => {
    const theme = useTheme();

    if (loading) {
        return (
            <Grid container spacing={3}>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <InvoiceCardSkeleton key={i} />
                ))}
            </Grid>
        );
    }

    if (invoices.length === 0) {
        return (
            <Box
                sx={{
                    ...theme.glass.light,
                    py: 8,
                    textAlign: 'center',
                    borderRadius: 4,
                }}
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                >
                    <DescriptionIcon sx={{ fontSize: 80, color: 'rgba(255, 255, 255, 0.3)', mb: 2 }} />
                </motion.div>
                <Typography variant="h6" color="text.primary" fontWeight="bold">
                    No invoices found
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Click "Load Invoices" to fetch your invoices
                </Typography>
            </Box>
        );
    }

    return (
        <Grid container spacing={3}>
            {invoices.map((invoice, index) => (
                <InvoiceCard key={invoice.id} invoice={invoice} index={index} />
            ))}
        </Grid>
    );
};

export default InvoiceCards;
