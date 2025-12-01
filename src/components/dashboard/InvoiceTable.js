import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Link,
    Box,
    Typography,
} from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

/**
 * Invoice table component
 */
const InvoiceTable = ({ invoices, loading }) => {
    if (loading) {
        return (
            <Box
                sx={{
                    py: 8,
                    textAlign: 'center',
                    backgroundColor: '#fafafa',
                    borderRadius: 2,
                }}
            >
                <Typography variant="h6" color="textSecondary">
                    Loading invoices...
                </Typography>
            </Box>
        );
    }

    if (invoices.length === 0) {
        return (
            <Box
                sx={{
                    py: 8,
                    textAlign: 'center',
                    backgroundColor: '#fafafa',
                    borderRadius: 2,
                }}
            >
                <DescriptionIcon sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
                <Typography variant="h6" color="textSecondary">
                    No invoices found
                </Typography>
                <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                    Click "Load Invoices" to fetch your invoices
                </Typography>
            </Box>
        );
    }

    return (
        <TableContainer sx={{ borderRadius: 2, overflow: 'hidden' }}>
            <Table>
                <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                        <TableCell sx={{ fontWeight: 'bold' }}>Invoice #</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Company</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Amount</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>From</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', textAlign: 'center' }}>Action</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {invoices.map((invoice) => (
                        <TableRow key={invoice.id} sx={{ '&:hover': { backgroundColor: '#fafafa' } }}>
                            <TableCell sx={{ fontWeight: '600', color: '#1976d2' }}>
                                {invoice.invoice_number}
                            </TableCell>
                            <TableCell>{invoice.company_name}</TableCell>
                            <TableCell>
                                {invoice.category && (
                                    <Chip
                                        label={invoice.category}
                                        size="small"
                                        variant="outlined"
                                        sx={{ fontSize: '0.75rem' }}
                                    />
                                )}
                            </TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>${invoice.total_amount}</TableCell>
                            <TableCell>
                                <Chip
                                    label={invoice.status}
                                    color={invoice.status === 'paid' ? 'success' : 'error'}
                                    variant="outlined"
                                    size="small"
                                    sx={{
                                        fontWeight: 'bold',
                                        backgroundColor:
                                            invoice.status === 'paid' ? '#e8f5e9' : '#ffebee',
                                    }}
                                />
                            </TableCell>
                            <TableCell>
                                <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                                    {invoice.email_from.split('<')[0].trim()}
                                </Typography>
                            </TableCell>
                            <TableCell sx={{ textAlign: 'center' }}>
                                <Link
                                    href={invoice.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    sx={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        cursor: 'pointer',
                                        color: '#1976d2',
                                        textDecoration: 'none',
                                        '&:hover': { textDecoration: 'underline' },
                                    }}
                                >
                                    View
                                    <OpenInNewIcon sx={{ ml: 0.5, fontSize: 16 }} />
                                </Link>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default InvoiceTable;
