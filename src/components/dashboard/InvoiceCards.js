import React, { useState } from 'react';
import { Grid, Card, CardContent, Typography, Box, Chip, Link, Skeleton, IconButton, Tooltip, Checkbox } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import DescriptionIcon from '@mui/icons-material/Description';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import BusinessIcon from '@mui/icons-material/Business';
import CategoryIcon from '@mui/icons-material/Category';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useTheme } from '@mui/material/styles';
import InvoiceEditDialog from './InvoiceEditDialog';
import DeleteConfirmDialog from '../common/DeleteConfirmDialog';
import { updateInvoice, deleteInvoice } from '../../services/invoiceService';
import { getCurrencySymbol } from '../../utils/currency';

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
const InvoiceCard = ({ invoice, index, onEdit, onDelete, selected, onSelect }) => {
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
                                <Checkbox
                                    checked={selected}
                                    onChange={(e) => onSelect(invoice.id, e.target.checked)}
                                    sx={{
                                        color: theme.palette.primary.main,
                                        '&.Mui-checked': {
                                            color: theme.palette.primary.main,
                                        },
                                    }}
                                />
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
                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <Tooltip title="Edit Invoice">
                                    <IconButton
                                        size="small"
                                        onClick={() => onEdit(invoice)}
                                        sx={{
                                            color: 'text.secondary',
                                            '&:hover': { color: theme.palette.primary.main },
                                        }}
                                    >
                                        <EditIcon fontSize="small" />
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Delete Invoice">
                                    <IconButton
                                        size="small"
                                        onClick={() => onDelete(invoice)}
                                        sx={{
                                            color: 'text.secondary',
                                            '&:hover': { color: theme.palette.error.main },
                                        }}
                                    >
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                </Tooltip>
                            </Box>
                        </Box>

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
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
                                {invoice.customer_name || invoice.company_name || 'Unknown Customer'}
                            </Typography>
                        </Box>

                        {/* Category */}
                        {invoice.category && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                <CategoryIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                                <Typography variant="body2" color="text.secondary">
                                    {invoice.category}
                                </Typography>
                            </Box>
                        )}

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
                                    {getCurrencySymbol(invoice.currency || 'USD')}{parseFloat(invoice.total_amount || invoice.total_invoice_amount || 0).toLocaleString('en-IN')}
                                </Typography>
                            </Box>
                        </Box>

                        {/* From */}
                        {invoice.email_from && (
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                                From: {invoice.email_from.split('<')[0].trim()}
                            </Typography>
                        )}

                        {/* View Link */}
                        {invoice.link && (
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
                        )}
                    </CardContent>
                </Card>
            </motion.div>
        </Grid>
    );
};

/**
 * Premium invoice cards component (replaces table)
 */
const InvoiceCards = ({ invoices, loading, onRefresh, selectedInvoices, onSelectionChange }) => {
    const theme = useTheme();
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [actionLoading, setActionLoading] = useState(false);

    const handleEdit = (invoice) => {
        setSelectedInvoice(invoice);
        setEditDialogOpen(true);
    };

    const handleDelete = (invoice) => {
        setSelectedInvoice(invoice);
        setDeleteDialogOpen(true);
    };

    const handleSaveEdit = async (id, updates) => {
        setActionLoading(true);
        try {
            await updateInvoice(id, updates);
            setEditDialogOpen(false);
            if (onRefresh) onRefresh();
        } catch (error) {
            console.error('Error updating invoice:', error);
            alert('Failed to update invoice');
        } finally {
            setActionLoading(false);
        }
    };

    const handleConfirmDelete = async () => {
        if (!selectedInvoice) return;
        setActionLoading(true);
        try {
            await deleteInvoice(selectedInvoice.id);
            setDeleteDialogOpen(false);
            if (onRefresh) onRefresh();
        } catch (error) {
            console.error('Error deleting invoice:', error);
            alert('Failed to delete invoice');
        } finally {
            setActionLoading(false);
        }
    };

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
        <>
            <Grid container spacing={3}>
                <AnimatePresence>
                    {invoices.map((invoice, index) => (
                        <InvoiceCard
                            key={invoice.id}
                            invoice={invoice}
                            index={index}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            selected={selectedInvoices.includes(invoice.id)}
                            onSelect={onSelectionChange}
                        />
                    ))}
                </AnimatePresence>
            </Grid>

            {/* Edit Dialog */}
            <InvoiceEditDialog
                open={editDialogOpen}
                invoice={selectedInvoice}
                onClose={() => setEditDialogOpen(false)}
                onSave={handleSaveEdit}
            />

            {/* Delete Confirmation Dialog */}
            <DeleteConfirmDialog
                open={deleteDialogOpen}
                title="Delete Invoice"
                message={`Are you sure you want to delete invoice ${selectedInvoice?.invoice_number}? This action cannot be undone.`}
                onClose={() => setDeleteDialogOpen(false)}
                onConfirm={handleConfirmDelete}
                loading={actionLoading}
            />
        </>
    );
};

export default InvoiceCards;
