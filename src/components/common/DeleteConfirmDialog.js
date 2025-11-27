import React from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    CircularProgress,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import WarningIcon from '@mui/icons-material/Warning';

/**
 * Delete Confirmation Dialog
 * Shows a warning before deleting an item
 */
const DeleteConfirmDialog = ({ open, title, message, onClose, onConfirm, loading }) => {
    const theme = useTheme();

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
            PaperProps={{
                sx: {
                    ...theme.glass.medium,
                    borderRadius: 3,
                    border: `1px solid ${theme.palette.error.main}30`,
                },
            }}
        >
            <DialogTitle sx={{ textAlign: 'center', pt: 3 }}>
                <Box
                    sx={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        background: 'rgba(239, 68, 68, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 16px',
                    }}
                >
                    <WarningIcon sx={{ fontSize: 32, color: theme.palette.error.main }} />
                </Box>
                <Typography variant="h6" fontWeight="bold">
                    {title || 'Confirm Delete'}
                </Typography>
            </DialogTitle>

            <DialogContent>
                <Typography variant="body1" color="text.secondary" align="center">
                    {message || 'Are you sure you want to delete this item? This action cannot be undone.'}
                </Typography>
            </DialogContent>

            <DialogActions sx={{ p: 3, justifyContent: 'center', gap: 2 }}>
                <Button
                    onClick={onClose}
                    disabled={loading}
                    sx={{
                        ...theme.glass.light,
                        color: 'text.secondary',
                        minWidth: 100,
                    }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={onConfirm}
                    disabled={loading}
                    variant="contained"
                    color="error"
                    sx={{
                        minWidth: 100,
                        fontWeight: 'bold',
                        boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
                    }}
                >
                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Delete'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default DeleteConfirmDialog;
