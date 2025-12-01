import React, { useMemo, useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Grid, ToggleButton, ToggleButtonGroup } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend
} from 'recharts';
import CategoryIcon from '@mui/icons-material/Category';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import DonutLargeIcon from '@mui/icons-material/DonutLarge';
import { fetchExchangeRate, convertToINR, formatCurrency } from '../../utils/currency';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#8dd1e1', '#a4de6c', '#d0ed57'];

/**
 * Custom tooltip for charts
 */
const CustomTooltip = ({ active, payload }) => {
    const theme = useTheme();

    if (active && payload && payload.length) {
        return (
            <Box
                sx={{
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    backdropFilter: 'blur(10px)',
                    p: 2,
                    borderRadius: 2,
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
            >
                <Typography variant="body2" color="#fff" fontWeight="bold">
                    {payload[0].name}
                </Typography>
                <Typography variant="body1" sx={{ color: payload[0].payload.color }}>
                    {payload[0].payload.displayValue || `₹${payload[0].value}`}
                </Typography>
            </Box>
        );
    }
    return null;
};

/**
 * Custom label for pie slices
 */
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    if (percent < 0.05) return null; // Don't show label if slice is too small

    return (
        <text
            x={x}
            y={y}
            fill="white"
            textAnchor={x > cx ? 'start' : 'end'}
            dominantBaseline="central"
            style={{ fontSize: '16px', fontWeight: 'bold' }}
        >
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    );
};

/**
 * Analytics Dashboard Component
 */
const AnalyticsDashboard = ({ invoices }) => {
    const theme = useTheme();
    const [distributionType, setDistributionType] = useState('category'); // 'category' | 'status'
    const [exchangeRate, setExchangeRate] = useState(85); // Default fallback rate
    const [isLoadingRate, setIsLoadingRate] = useState(true);

    // Fetch exchange rate on component mount
    useEffect(() => {
        const loadExchangeRate = async () => {
            setIsLoadingRate(true);
            const rate = await fetchExchangeRate();
            setExchangeRate(rate);
            setIsLoadingRate(false);
            console.log('💱 Exchange rate loaded:', rate);
        };
        loadExchangeRate();
    }, []);

    // Debug logging
    console.log('📊 Analytics Dashboard - Invoices:', invoices);
    console.log('📊 Total invoices:', invoices?.length || 0);
    console.log('💱 Current exchange rate:', exchangeRate);

    const handleDistributionChange = (event, newType) => {
        if (newType !== null) {
            setDistributionType(newType);
        }
    };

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

        const data = [
            { name: 'Paid', value: counts.paid, color: theme.palette.success.main, displayValue: `${counts.paid} invoices` },
            { name: 'Unpaid', value: counts.unpaid, color: theme.palette.error.main, displayValue: `${counts.unpaid} invoices` },
            { name: 'Overdue', value: counts.overdue, color: theme.palette.warning.main, displayValue: `${counts.overdue} invoices` },
        ].filter(item => item.value > 0);

        console.log('📊 Status Data:', data);
        return data;
    }, [invoices, theme]);

    // Process data for Category Distribution (with currency conversion)
    const categoryData = useMemo(() => {
        const grouped = {};

        invoices.forEach(invoice => {
            const category = invoice.category || 'Uncategorized';
            const currency = invoice.currency || 'USD';
            const amount = parseFloat(invoice.total_amount || invoice.total_invoice_amount || 0);

            // Convert to INR
            const amountInINR = convertToINR(amount, currency, exchangeRate);

            if (!grouped[category]) {
                grouped[category] = 0;
            }
            grouped[category] += amountInINR;
        });

        const data = Object.entries(grouped)
            .map(([name, value], index) => ({
                name,
                value: Math.round(value),
                color: COLORS[index % COLORS.length],
                displayValue: formatCurrency(value, 'INR')
            }))
            .sort((a, b) => b.value - a.value)
            .filter(item => item.value > 0);

        console.log('📊 Category Data (in INR):', data);
        return data;
    }, [invoices, exchangeRate]);

    // Calculate average invoice value (in INR)
    const avgInvoiceValue = useMemo(() => {
        if (invoices.length === 0) return 0;

        const totalInINR = invoices.reduce((sum, inv) => {
            const currency = inv.currency || 'USD';
            const amount = parseFloat(inv.total_amount || inv.total_invoice_amount || 0);
            return sum + convertToINR(amount, currency, exchangeRate);
        }, 0);

        return Math.round(totalInINR / invoices.length);
    }, [invoices, exchangeRate]);

    const currentChartData = distributionType === 'category' ? categoryData : statusData;
    const chartTitle = distributionType === 'category' ? 'Category Distribution' : 'Status Distribution';
    const chartSubtitle = distributionType === 'category' ? 'Expenses by category' : 'Invoice breakdown by status';
    const ChartIcon = distributionType === 'category' ? CategoryIcon : DonutLargeIcon;

    console.log('📊 Current Chart Data:', currentChartData);
    console.log('📊 Distribution Type:', distributionType);

    return (
        <Box>
            {/* Metric Card */}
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
                                            ₹{avgInvoiceValue.toLocaleString('en-IN')}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                                            Average Invoice Value
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.7rem' }}>
                                            All amounts in INR
                                        </Typography>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    </motion.div>
                </Grid>
            </Grid>

            {/* Pie Chart - Full Width */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
            >
                <Card
                    sx={{
                        ...theme.glass.light,
                        p: 4,
                        minHeight: '700px',
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    {/* Header */}
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Box
                                sx={{
                                    width: 50,
                                    height: 50,
                                    borderRadius: 3,
                                    background: 'linear-gradient(135deg, #00C9FF 0%, #92FE9D 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    mr: 2,
                                    boxShadow: '0 8px 16px rgba(0, 201, 255, 0.2)',
                                }}
                            >
                                <ChartIcon sx={{ fontSize: 28, color: '#fff' }} />
                            </Box>
                            <Box>
                                <Typography variant="h5" fontWeight="bold" color="text.primary">
                                    {chartTitle}
                                </Typography>
                                <Typography variant="body1" color="text.secondary">
                                    {chartSubtitle}
                                </Typography>
                            </Box>
                        </Box>

                        <ToggleButtonGroup
                            value={distributionType}
                            exclusive
                            onChange={handleDistributionChange}
                            aria-label="distribution type"
                            sx={{
                                '& .MuiToggleButton-root': {
                                    color: theme.palette.text.secondary,
                                    borderColor: 'rgba(255, 255, 255, 0.1)',
                                    '&.Mui-selected': {
                                        color: '#fff',
                                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                        '&:hover': {
                                            backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                        },
                                    },
                                },
                            }}
                        >
                            <ToggleButton value="category" aria-label="category">
                                Category
                            </ToggleButton>
                            <ToggleButton value="status" aria-label="status">
                                Status
                            </ToggleButton>
                        </ToggleButtonGroup>
                    </Box>

                    {/* Chart Area */}
                    {currentChartData.length === 0 ? (
                        <Box
                            sx={{
                                flex: 1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                minHeight: 400,
                            }}
                        >
                            <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="h6" color="text.secondary" gutterBottom>
                                    No Data Available
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {distributionType === 'category'
                                        ? 'Add invoices with categories to see the distribution'
                                        : 'Add invoices to see status distribution'
                                    }
                                </Typography>
                            </Box>
                        </Box>
                    ) : (
                        <Box sx={{ width: '100%', height: 600 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={currentChartData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={renderCustomLabel}
                                        outerRadius="90%"
                                        fill="#8884d8"
                                        dataKey="value"
                                        stroke="#1a1a2e"
                                        strokeWidth={3}
                                    >
                                        {currentChartData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.color}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend
                                        verticalAlign="bottom"
                                        height={36}
                                        iconType="circle"
                                        formatter={(value, entry) => (
                                            <span style={{ color: '#fff', fontSize: '14px' }}>
                                                {value} - {entry.payload.displayValue}
                                            </span>
                                        )}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </Box>
                    )}
                </Card>
            </motion.div>
        </Box>
    );
};

export default AnalyticsDashboard;
