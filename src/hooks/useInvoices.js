import { useState } from 'react';
import { getInvoices } from '../services/invoiceService';

/**
 * Custom hook for managing invoices
 */
export const useInvoices = () => {
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({
        status: 'all',
        accountId: 'all'
    });

    /**
     * Fetch invoices with current filters
     */
    const fetchInvoices = async () => {
        setLoading(true);
        setError('');

        try {
            const data = await getInvoices(filters);
            setInvoices(data);
        } catch (err) {
            setError(typeof err === 'string' ? err : 'Error fetching invoices');
            setInvoices([]);
        } finally {
            setLoading(false);
        }
    };

    /**
     * Update filters
     */
    const updateFilters = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
    };

    return {
        invoices,
        loading,
        error,
        filters,
        fetchInvoices,
        setFilters: updateFilters,
    };
};
