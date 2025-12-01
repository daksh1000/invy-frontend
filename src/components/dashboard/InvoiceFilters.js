import React from 'react';
import {
    Box,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    CircularProgress,
} from '@mui/material';
import { STATUS_FILTERS, INVOICE_CATEGORIES } from '../../utils/constants';

/**
 * Invoice filter controls
 */
const InvoiceFilters = ({
    statusFilter,
    accountFilter,
    accounts,
    onStatusChange,
    onAccountChange,
    categoryFilter,
    onCategoryChange,
    onLoad,
    loading,
}) => {
    return (
        <Box
            sx={{
                display: 'flex',
                gap: 2,
                mb: 3,
                flexWrap: 'wrap',
                alignItems: 'center',
            }}
        >
            <FormControl sx={{ minWidth: 150 }}>
                <InputLabel>Status</InputLabel>
                <Select value={statusFilter} onChange={onStatusChange} label="Status">
                    {STATUS_FILTERS.map((filter) => (
                        <MenuItem key={filter.value} value={filter.value}>
                            {filter.label}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Gmail Account</InputLabel>
                <Select value={accountFilter} onChange={onAccountChange} label="Gmail Account">
                    <MenuItem value="all">All Accounts</MenuItem>
                    <MenuItem value="manual">Manual Uploads</MenuItem>
                    {accounts.map((account) => (
                        <MenuItem key={account.id} value={account.gmail_address}>
                            {account.gmail_address}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Category</InputLabel>
                <Select value={categoryFilter || 'all'} onChange={onCategoryChange} label="Category">
                    <MenuItem value="all">All Categories</MenuItem>
                    {INVOICE_CATEGORIES.map((category) => (
                        <MenuItem key={category} value={category}>
                            {category}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            <Button
                variant="contained"
                onClick={onLoad}
                disabled={loading}
                sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    py: 1,
                    px: 3,
                }}
            >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Load Invoices'}
            </Button>
        </Box>
    );
};

export default InvoiceFilters;
