import React, { useMemo } from 'react';
import { Box, Typography, Card, CardContent, Grid } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';
import {
    AreaChart,
    Area,
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from 'recharts';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PieChartIcon from '@mui/icons-material/PieChart';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

/**
 * Custom tooltip for charts
 */
const CustomTooltip = ({ active, payload, label }) => {
    const theme = useTheme();

    if (active && payload && payload.length) {
        return (
            <Box
                sx={{
                    ...theme.glass.medium,
                    p: 2,
                    borderRadius: 2,
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
            >
                <Typography variant="body2" color="text.primary" fontWeight="bold">
                    {label}
                </Typography>
                {payload.map((entry, index) => (
                    <Typography key={index} variant="body2" sx={{ color: entry.color }}>
                        {entry.name}: ${entry.value}
                    </Typography>
                ))}
            </Box>
        );
    }
    return null;
};

/**
 * Analytics Dashboard Component
 */
const AnalyticsDashboard = ({ invoices }) => {
    const theme = useTheme();

    // Process data for Revenue Trend Chart
    const revenueData = useMemo(() => {
        const grouped = {};

        invoices.forEach(invoice => {
            const date = new Date(invoice.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            });

            if (!grouped[date]) {
                grouped[date] = 0;
            }
            grouped[date] += parseFloat(invoice.total_amount || 0);
        });

        return Object.entries(grouped)
            .map(([date, amount]) => ({
                date,
                revenue: Math.round(amount),
            }))
            .slice(-7); // Last 7 data points
    }, [invoices]);

    // Process data for Status Distribution
    const statusData = useMemo(() => {
        const counts = {
            paid: 0,
            unpaid: 0,
            overdue: 0,
        };

        invoices.forEach(invoice => {
            const status = invoice.status?.toLowerCase() || 'unpaid';
            if (counts[status] !== undefined) {
                counts[status]++;
            }
        });

        return [
            { name: 'Paid', value: counts.paid, color: theme.palette.success.main },
            { name: 'Unpaid', value: counts.unpaid, color: theme.palette.error.main },
            { name: 'Overdue', value: counts.overdue, color: theme.palette.warning.main },
        ].filter(item => item.value > 0);
    }, [invoices, theme]);

    // Calculate average invoice value
    const avgInvoiceValue = useMemo(() => {
        if (invoices.length === 0) return 0;
        const total = invoices.reduce((sum, inv) => sum + parseFloat(inv.total_amount || 0), 0);
        return Math.round(total / invoices.length);
    }, [invoices]);

    return (
        <Box>
            {/* Metric Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} md={4}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Card
                            sx={{
                                ...theme.glass.medium,
                                background: theme.gradients.info,
                                height: '100%',
                            }}
                        >
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                    <AttachMoneyIcon sx={{ fontSize: 40, color: '#fff', mr: 2 }} />
                                    <Box>
                                        <Typography variant="h4" fontWeight="bold" color="#fff">
                                            ${avgInvoiceValue}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                                            Average Invoice Value
                                        </Typography>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    </motion.div>
                </Grid>
            </Grid>

            {/* Charts */}
            <Grid container spacing={3}>
                {/* Revenue Trend Chart */}
                <Grid item xs={12} lg={8}>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <Card
                            sx={{
                                ...theme.glass.light,
                                p: 3,
                                height: '400px',
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                                <TrendingUpIcon sx={{ fontSize: 32, color: theme.palette.primary.main, mr: 2 }} />
                                <Box>
                                    <Typography variant="h6" fontWeight="bold" color="text.primary">
                                        Revenue Trend
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Last 7 invoices
                                    </Typography>
                                </Box>
                            </Box>
                            <ResponsiveContainer width="100%" height="85%">
                                <AreaChart data={revenueData}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.8} />
                                            <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                                    <XAxis
                                        dataKey="date"
                                        stroke={theme.palette.text.secondary}
                                        style={{ fontSize: '12px' }}
                                    />
                                    <YAxis
                                        stroke={theme.palette.text.secondary}
                                        style={{ fontSize: '12px' }}
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Area
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke={theme.palette.primary.main}
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorRevenue)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </Card>
                    </motion.div>
                </Grid>

                {/* Status Distribution Chart */}
                <Grid item xs={12} lg={4}>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <Card
                            sx={{
                                ...theme.glass.light,
                                p: 3,
                                height: '400px',
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                                <PieChartIcon sx={{ fontSize: 32, color: theme.palette.secondary.main, mr: 2 }} />
                                <Box>
                                    <Typography variant="h6" fontWeight="bold" color="text.primary">
                                        Status Distribution
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Invoice breakdown
                                    </Typography>
                                </Box>
                            </Box>
                            <ResponsiveContainer width="100%" height="75%">
                                <PieChart>
                                    <Pie
                                        data={statusData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {statusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                </PieChart>
                            </ResponsiveContainer>
                        </Card>
                    </motion.div>
                </Grid>
            </Grid>
        </Box>
    );
};

export default AnalyticsDashboard;
