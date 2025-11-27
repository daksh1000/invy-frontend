import React, { useState } from 'react';
import {
    Card,
    CardContent,
    Typography,
    Box,
    Button,
    Stack,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Chip,
    CircularProgress,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import MailIcon from '@mui/icons-material/Mail';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LoadingSpinner from '../common/LoadingSpinner';
import { useTheme } from '@mui/material/styles';

/**
 * Individual account card with 3D effects
 */
const AccountCard = ({ account, onDelete }) => {
    const theme = useTheme();

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{
                scale: 1.02,
                rotateY: 2,
            }}
            style={{
                perspective: 1000,
                transformStyle: 'preserve-3d',
            }}
        >
            <Card
                sx={{
                    ...theme.glass.medium,
                    position: 'relative',
                    overflow: 'hidden',
                    borderLeft: `4px solid ${theme.palette.success.main}`,
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: theme.gradients.success,
                        opacity: 0,
                        transition: 'opacity 0.3s',
                    },
                    '&:hover::before': {
                        opacity: 0.1,
                    },
                }}
            >
                <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                        <Box
                            sx={{
                                width: 48,
                                height: 48,
                                borderRadius: 2,
                                background: theme.gradients.success,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)',
                            }}
                        >
                            <MailIcon sx={{ color: '#fff', fontSize: 24 }} />
                        </Box>
                        <IconButton
                            size="small"
                            onClick={() => onDelete(account)}
                            sx={{
                                ...theme.glass.light,
                                color: theme.palette.error.main,
                                '&:hover': {
                                    ...theme.glass.medium,
                                    transform: 'scale(1.1)',
                                },
                            }}
                        >
                            <DeleteIcon fontSize="small" />
                        </IconButton>
                    </Box>
                    <Typography variant="body2" color="text.primary" fontWeight="600" sx={{ wordBreak: 'break-all', mb: 1 }}>
                        {account.gmail_address}
                    </Typography>
                    <Chip
                        icon={<CheckCircleIcon />}
                        label="Connected"
                        size="small"
                        sx={{
                            background: theme.gradients.success,
                            color: '#fff',
                            fontWeight: 'bold',
                            fontSize: '0.7rem',
                        }}
                    />
                </CardContent>
            </Card>
        </motion.div>
    );
};

/**
 * Premium connected Gmail accounts card
 */
const ConnectedAccountsCard = ({ accounts, loading, onConnect, onDelete }) => {
    const theme = useTheme();
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [accountToDelete, setAccountToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const handleDeleteClick = (account) => {
        setAccountToDelete(account);
        setDeleteDialogOpen(true);
    };

    const handleConfirmDelete = async () => {
        setDeleting(true);
        try {
            await onDelete(accountToDelete.id);
            setDeleteDialogOpen(false);
            setAccountToDelete(null);
        } catch (err) {
            alert('Error deleting account: ' + err);
        } finally {
            setDeleting(false);
        }
    };

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Card sx={{ ...theme.glass.light }}>
                    <CardContent sx={{ p: 4 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                            <Box
                                sx={{
                                    width: 56,
                                    height: 56,
                                    borderRadius: 2,
                                    background: theme.gradients.primary,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    mr: 2,
                                    boxShadow: '0 0 20px rgba(102, 126, 234, 0.4)',
                                }}
                            >
                                <MailIcon sx={{ fontSize: 32, color: '#fff' }} />
                            </Box>
                            <Box>
                                <Typography variant="h5" fontWeight="bold" color="text.primary">
                                    Connected Gmail Accounts
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Manage your connected email accounts
                                </Typography>
                            </Box>
                        </Box>

                        {loading ? (
                            <LoadingSpinner message="Loading accounts..." />
                        ) : accounts.length > 0 ? (
                            <Stack spacing={2} sx={{ mb: 3 }}>
                                <AnimatePresence>
                                    {accounts.map((account) => (
                                        <AccountCard
                                            key={account.id}
                                            account={account}
                                            onDelete={handleDeleteClick}
                                        />
                                    ))}
                                </AnimatePresence>
                            </Stack>
                        ) : (
                            <Box
                                sx={{
                                    ...theme.glass.medium,
                                    p: 4,
                                    borderRadius: 3,
                                    textAlign: 'center',
                                    mb: 3,
                                }}
                            >
                                <MailIcon sx={{ fontSize: 60, color: 'rgba(255, 255, 255, 0.3)', mb: 2 }} />
                                <Typography variant="body2" color="text.secondary">
                                    No connected Gmail accounts yet. Click the button below to connect your first account.
                                </Typography>
                            </Box>
                        )}

                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={onConnect}
                            sx={{
                                background: theme.gradients.primary,
                                py: 1.5,
                                px: 4,
                                fontWeight: 'bold',
                                boxShadow: '0 4px 14px 0 rgba(102, 126, 234, 0.4)',
                                '&:hover': {
                                    boxShadow: '0 6px 20px 0 rgba(102, 126, 234, 0.6)',
                                    transform: 'translateY(-2px)',
                                },
                            }}
                        >
                            Connect Gmail Account
                        </Button>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
                PaperProps={{
                    sx: {
                        ...theme.glass.strong,
                        borderRadius: 3,
                    }
                }}
            >
                <DialogTitle sx={{ color: 'text.primary', fontWeight: 'bold' }}>
                    Delete Account?
                </DialogTitle>
                <DialogContent>
                    <Typography color="text.primary">
                        Are you sure you want to delete <strong>{accountToDelete?.gmail_address}</strong>?
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                        This will stop monitoring this Gmail for invoices, but existing invoices will remain in your database.
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button
                        onClick={() => setDeleteDialogOpen(false)}
                        sx={{ ...theme.glass.light }}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleConfirmDelete}
                        variant="contained"
                        disabled={deleting}
                        sx={{
                            background: theme.gradients.error,
                            '&:hover': {
                                boxShadow: '0 4px 14px 0 rgba(239, 68, 68, 0.4)',
                            },
                        }}
                    >
                        {deleting ? 'Deleting...' : 'Delete'}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default ConnectedAccountsCard;

