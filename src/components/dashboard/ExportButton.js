import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { Download, CheckCircle } from '@mui/icons-material';
import { motion } from 'framer-motion';

/**
 * Export button component for downloading selected invoices as CSV
 */
const ExportButton = ({ selectedInvoices, onExport, disabled }) => {
    const count = selectedInvoices.length;

    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <Button
                variant="contained"
                startIcon={count > 0 ? <CheckCircle /> : <Download />}
                onClick={onExport}
                disabled={disabled || count === 0}
                sx={{
                    background: count > 0
                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                        : 'linear-gradient(135deg, #6B7280 0%, #4B5563 100%)',
                    color: 'white',
                    fontWeight: 600,
                    px: 3,
                    py: 1.5,
                    borderRadius: 2,
                    textTransform: 'none',
                    boxShadow: count > 0 ? '0 4px 15px rgba(102, 126, 234, 0.4)' : 'none',
                    '&:hover': {
                        background: count > 0
                            ? 'linear-gradient(135deg, #5568d3 0%, #6941a5 100%)'
                            : 'linear-gradient(135deg, #4B5563 0%, #374151 100%)',
                        transform: 'translateY(-2px)',
                        boxShadow: count > 0 ? '0 6px 20px rgba(102, 126, 234, 0.5)' : 'none',
                    },
                    '&:disabled': {
                        background: 'linear-gradient(135deg, #9CA3AF 0%, #6B7280 100%)',
                        color: 'rgba(255, 255, 255, 0.5)',
                    },
                    transition: 'all 0.3s ease',
                }}
            >
                {count > 0 ? (
                    <>
                        Export {count} Invoice{count !== 1 ? 's' : ''}
                    </>
                ) : (
                    'Select Invoices to Export'
                )}
            </Button>

            {count > 0 && (
                <Typography
                    variant="caption"
                    sx={{
                        display: 'block',
                        mt: 1,
                        color: 'text.secondary',
                        textAlign: 'center'
                    }}
                >
                    CSV format ready for QuickBooks, Xero, Excel
                </Typography>
            )}
        </motion.div>
    );
};

export default ExportButton;
