import api from './api';

/**
 * Get invoices with optional filters
 */
export const getInvoices = async (filters = {}) => {
    const params = new URLSearchParams();

    if (filters.status && filters.status !== 'all') {
        params.append('status', filters.status);
    }

    const queryString = params.toString();
    const url = queryString ? `/api/invoices?${queryString}` : '/api/invoices';

    const response = await api.get(url);
    let invoices = response.data.invoices || [];

    // Client-side filtering by account if specified
    // Note: We filter by gmail_address since that's what's stored in the backend
    if (filters.accountId && filters.accountId !== 'all') {
        invoices = invoices.filter(inv => inv.gmail_address === filters.accountId);
    }

    return invoices;
};

/**
 * Get connected Gmail accounts
 */
export const getConnectedAccounts = async () => {
    const response = await api.get('/api/connected-accounts');
    return response.data.accounts || [];
};

/**
 * Delete a connected Gmail account
 */
export const deleteAccount = async (accountId) => {
    const response = await api.delete(`/api/connected-accounts/${accountId}`);
    return response.data;
};
