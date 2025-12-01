import React, { useState, useEffect } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    MenuItem,
    Box,
    Typography,
    CircularProgress,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import EditIcon from '@mui/icons-material/Edit';
import { INVOICE_CATEGORIES } from '../../utils/constants';

/**
 * Invoice Edit Dialog Component
 * Allows users to edit all invoice fields
 */
const InvoiceEditDialog = ({ open, invoice, onClose, onSave }) => {
    const theme = useTheme();
    const [formData, setFormData] = useState({
        invoice_number: '',
        company_name: '',
        total_amount: '',
        status: 'unpaid',
        category: '',
        due_date: '',
        description: '',
    });
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);

    // Initialize form data when invoice changes
    useEffect(() => {
        if (invoice) {
            setFormData({
                invoice_number: invoice.invoice_number || '',
                company_name: invoice.company_name || invoice.customer_name || '',
                total_amount: invoice.total_amount || '',
                status: invoice.status || 'unpaid',
                category: invoice.category || '',
                due_date: invoice.due_date ? invoice.due_date.split('T')[0] : '',
                description: invoice.description || '',
            });
        }
    }, [invoice]);

    const handleChange = (field) => (event) => {
        setFormData({
            ...formData,
            [field]: event.target.value,
        });
        // Clear error for this field
        if (errors[field]) {
            setErrors({
                ...errors,
                [field]: null,
            });
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.invoice_number || formData.invoice_number.trim() === '') {
            newErrors.invoice_number = 'Invoice number is required';
        }

        if (!formData.company_name || formData.company_name.trim() === '') {
            newErrors.company_name = 'Customer/Company name is required';
        }

        if (!formData.total_amount || isNaN(formData.total_amount) || parseFloat(formData.total_amount) < 0) {
            newErrors.total_amount = 'Valid amount is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = async () => {
        if (!validate()) {
            return;
        }

        setSaving(true);
        try {
            await onSave(invoice.id, {
                ...formData,
                total_amount: parseFloat(formData.total_amount),
            });
            onClose();
        } catch (error) {
            console.error('Error saving invoice:', error);
            alert('Failed to save invoice: ' + error.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    ...theme.glass.medium,
                    borderRadius: 3,
                },
            }}
        >
            <DialogTitle>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                        sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 2,
                            background: theme.gradients.primary,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <EditIcon sx={{ color: '#fff' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" fontWeight="bold">
                            Edit Invoice
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Update invoice details
                        </Typography>
                    </Box>
                </Box>
            </DialogTitle>

            <DialogContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
                    <TextField
                        label="Invoice Number"
                        value={formData.invoice_number}
                        onChange={handleChange('invoice_number')}
                        error={!!errors.invoice_number}
                        helperText={errors.invoice_number}
                        fullWidth
                        required
                    />

                    <TextField
                        label="Customer / Company Name"
                        value={formData.company_name}
                        onChange={handleChange('company_name')}
                        error={!!errors.company_name}
                        helperText={errors.company_name}
                        fullWidth
                        required
                    />

                    <TextField
                        label="Total Amount"
                        type="number"
                        value={formData.total_amount}
                        onChange={handleChange('total_amount')}
                        error={!!errors.total_amount}
                        helperText={errors.total_amount}
                        fullWidth
                        required
                        InputProps={{
                            startAdornment: <Typography sx={{ mr: 1 }}>$</Typography>,
                        }}
                    />

                    <TextField
                        label="Status"
                        select
                        value={formData.status}
                        onChange={handleChange('status')}
                        fullWidth
                    >
                        <MenuItem value="paid">Paid</MenuItem>
                        <MenuItem value="unpaid">Unpaid</MenuItem>
                        <MenuItem value="overdue">Overdue</MenuItem>
                    </TextField>

                    <TextField
                        label="Category"
                        select
                        value={formData.category}
                        onChange={handleChange('category')}
                        fullWidth
                    >
                        {INVOICE_CATEGORIES.map((category) => (
                            <MenuItem key={category} value={category}>
                                {category}
                            </MenuItem>
                        ))}
                    </TextField>

                    {/* 
                    <TextField
                        label="Due Date"
                        type="date"
                        value={formData.due_date}
                        onChange={handleChange('due_date')}
                        fullWidth
                        InputLabelProps={{
                            shrink: true,
                        }}
                    />

                    <TextField
                        label="Description / Notes"
                        value={formData.description}
                        onChange={handleChange('description')}
                        fullWidth
                        multiline
                        rows={3}
                    />
                    */}
                </Box>
            </DialogContent>

            <DialogActions sx={{ p: 3, pt: 0 }}>
                <Button
                    onClick={onClose}
                    disabled={saving}
                    sx={{
                        ...theme.glass.light,
                        color: 'text.secondary',
                    }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSave}
                    disabled={saving}
                    variant="contained"
                    sx={{
                        background: theme.gradients.primary,
                        color: '#fff',
                        fontWeight: 'bold',
                        minWidth: 100,
                    }}
                >
                    {saving ? <CircularProgress size={24} color="inherit" /> : 'Save'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default InvoiceEditDialog;
