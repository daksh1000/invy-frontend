import React, { useState, useRef } from 'react';
import { Box, Button, Typography, Paper, CircularProgress, Alert, IconButton } from '@mui/material';
import { CloudUpload, CheckCircle, Error as ErrorIcon, Close } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { uploadInvoiceFile } from '../../services/api';

const ManualUpload = ({ onUploadSuccess }) => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileChange = (event) => {
        const selectedFile = event.target.files[0];
        if (selectedFile) {
            if (selectedFile.type === 'application/pdf' || selectedFile.type.startsWith('image/')) {
                setFile(selectedFile);
                setError(null);
                setSuccess(null);
            } else {
                setError('Please upload a PDF or Image file.');
                setFile(null);
            }
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        setError(null);
        setSuccess(null);

        try {
            await uploadInvoiceFile(file);
            setSuccess(`Successfully uploaded ${file.name}`);
            setFile(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
            if (onUploadSuccess) {
                onUploadSuccess();
            }
        } catch (err) {
            setError(err || 'Failed to upload file.');
        } finally {
            setUploading(false);
        }
    };

    const clearFile = () => {
        setFile(null);
        setError(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 4,
                border: '1px dashed',
                borderColor: 'divider',
                bgcolor: 'background.paper',
                mb: 4
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CloudUpload sx={{ mr: 2, color: 'primary.main' }} />
                <Typography variant="h6" fontWeight="bold">
                    Manual Upload
                </Typography>
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Upload an invoice (PDF or Image) manually to process it immediately.
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <input
                    type="file"
                    accept=".pdf,image/*"
                    style={{ display: 'none' }}
                    ref={fileInputRef}
                    onChange={handleFileChange}
                />

                {!file && (
                    <Button
                        variant="outlined"
                        onClick={() => fileInputRef.current.click()}
                        disabled={uploading}
                        sx={{ borderStyle: 'dashed', height: 60 }}
                    >
                        Select Invoice File
                    </Button>
                )}

                <AnimatePresence>
                    {file && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                        >
                            <Box
                                sx={{
                                    p: 2,
                                    bgcolor: 'action.hover',
                                    borderRadius: 2,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
                                    <Typography variant="body2" noWrap sx={{ fontWeight: 500 }}>
                                        {file.name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                                        ({(file.size / 1024).toFixed(1)} KB)
                                    </Typography>
                                </Box>
                                <IconButton size="small" onClick={clearFile} disabled={uploading}>
                                    <Close fontSize="small" />
                                </IconButton>
                            </Box>

                            <Button
                                variant="contained"
                                fullWidth
                                onClick={handleUpload}
                                disabled={uploading}
                                sx={{ mt: 2 }}
                                startIcon={uploading ? <CircularProgress size={20} color="inherit" /> : <CloudUpload />}
                            >
                                {uploading ? 'Processing...' : 'Upload & Process'}
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                        >
                            <Alert severity="error" icon={<ErrorIcon />} sx={{ mt: 2 }}>
                                {error}
                            </Alert>
                        </motion.div>
                    )}

                    {success && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                        >
                            <Alert severity="success" icon={<CheckCircle />} sx={{ mt: 2 }}>
                                {success}
                            </Alert>
                        </motion.div>
                    )}
                </AnimatePresence>
            </Box>
        </Paper>
    );
};

export default ManualUpload;
