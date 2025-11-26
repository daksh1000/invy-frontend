import React, { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { Box, Container, Typography, Grid, Tabs, Tab } from '@mui/material';
import { motion } from 'framer-motion';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import ConnectedAccountsCard from '../components/dashboard/ConnectedAccountsCard';
import InvoiceFilters from '../components/dashboard/InvoiceFilters';
import InvoiceCards from '../components/dashboard/InvoiceCards';
import StatsCards from '../components/dashboard/StatsCards';
import AnalyticsDashboard from '../components/dashboard/AnalyticsDashboard';
import ThreeBackground from '../components/common/ThreeBackground';
import ErrorAlert from '../components/common/ErrorAlert';
import { useAuthContext } from '../context/AuthContext';
import { useInvoices } from '../hooks/useInvoices';
import { useConnectedAccounts } from '../hooks/useConnectedAccounts';
import theme from '../theme/theme';

/**
 * Premium dashboard page with optimized layout
 */
const DashboardPage = () => {
    const { logout } = useAuthContext();
    const { invoices, loading, error, filters, fetchInvoices, setFilters } = useInvoices();
    const { accounts, loading: accountsLoading, deleteAccount, connectAccount } = useConnectedAccounts();
    const [activeTab, setActiveTab] = useState(0);

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    const handleStatusChange = (e) => {
        setFilters({ status: e.target.value });
    };

    const handleAccountChange = (e) => {
        setFilters({ accountId: e.target.value });
    };

    return (
        <ThemeProvider theme={theme}>
            <Box
                sx={{
                    minHeight: '100vh',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* 3D Background */}
                <ThreeBackground />

                {/* Header */}
                <DashboardHeader onLogout={logout} />

                {/* Main Content */}
                <Container maxWidth={false} sx={{ py: 4, position: 'relative', zIndex: 1 }}>
                    {/* Stats Cards - Full Width */}
                    <StatsCards invoices={invoices} />

                    {/* Tabs */}
                    <Box sx={{ mb: 3 }}>
                        <Tabs
                            value={activeTab}
                            onChange={handleTabChange}
                            sx={{
                                '& .MuiTab-root': {
                                    color: 'text.secondary',
                                    fontWeight: 600,
                                    fontSize: '1rem',
                                    textTransform: 'none',
                                    minWidth: 120,
                                },
                                '& .Mui-selected': {
                                    color: 'primary.main',
                                },
                                '& .MuiTabs-indicator': {
                                    height: 3,
                                    borderRadius: '3px 3px 0 0',
                                },
                            }}
                        >
                            <Tab label="Invoices" />
                            <Tab label="Analytics" />
                        </Tabs>
                    </Box>

                    {/* CSS Grid Layout - More rigid than Flexbox/Grid */}
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', lg: activeTab === 0 ? '3fr 1fr' : '1fr' },
                            gap: 4,
                            alignItems: 'start',
                        }}
                    >
                        {/* Left Column - Content (Invoices or Analytics) */}
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            style={{ minWidth: 0 }}
                        >
                            {activeTab === 0 ? (
                                <Box
                                    sx={{
                                        ...theme.glass.light,
                                        p: 4,
                                        borderRadius: 4,
                                    }}
                                >
                                    {/* Header */}
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                                        <Box
                                            sx={{
                                                width: 56,
                                                height: 56,
                                                borderRadius: 2,
                                                background: theme.gradients.info,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                mr: 2,
                                                boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)',
                                            }}
                                        >
                                            <Typography variant="h4" sx={{ color: '#fff' }}>
                                                📄
                                            </Typography>
                                        </Box>
                                        <Box>
                                            <Typography variant="h5" fontWeight="bold" color="text.primary">
                                                Invoices
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                Manage and track your invoices
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {/* Filters */}
                                    <InvoiceFilters
                                        statusFilter={filters.status}
                                        accountFilter={filters.accountId}
                                        accounts={accounts}
                                        onStatusChange={handleStatusChange}
                                        onAccountChange={handleAccountChange}
                                        onLoad={fetchInvoices}
                                        loading={loading}
                                    />

                                    {/* Error Alert */}
                                    <ErrorAlert error={error} />

                                    {/* Invoice Cards */}
                                    <Box sx={{ mt: 4 }}>
                                        <InvoiceCards invoices={invoices} loading={loading} />
                                    </Box>

                                    {/* Summary */}
                                    {invoices.length > 0 && (
                                        <Box
                                            sx={{
                                                mt: 4,
                                                pt: 3,
                                                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                                            }}
                                        >
                                            <Typography variant="body2" color="text.secondary">
                                                Showing {invoices.length} invoice{invoices.length !== 1 ? 's' : ''}
                                                {filters.status !== 'all' && ` • Status: ${filters.status}`}
                                                {filters.accountId !== 'all' && ` • From selected account`}
                                            </Typography>
                                        </Box>
                                    )}
                                </Box>
                            ) : (
                                <AnalyticsDashboard invoices={invoices} />
                            )}
                        </motion.div>

                        {/* Right Column - Connected Accounts Sidebar (only show on Invoices tab) */}
                        {activeTab === 0 && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            >
                                <Box sx={{ position: 'sticky', top: 100 }}>
                                    <ConnectedAccountsCard
                                        accounts={accounts}
                                        loading={accountsLoading}
                                        onConnect={connectAccount}
                                        onDelete={deleteAccount}
                                    />
                                </Box>
                            </motion.div>
                        )}
                    </Box>
                </Container>
            </Box>
        </ThemeProvider>
    );
};

export default DashboardPage;


