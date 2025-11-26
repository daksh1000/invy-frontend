import React from 'react';
import { Alert } from '@mui/material';

/**
 * Reusable error alert component
 */
const ErrorAlert = ({ error, onClose, sx = {} }) => {
    if (!error) return null;

    return (
        <Alert
            severity="error"
            onClose={onClose}
            sx={{ mb: 2, ...sx }}
        >
            {error}
        </Alert>
    );
};

export default ErrorAlert;
