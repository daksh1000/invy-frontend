import api from './api';

/**
 * Get invoices with optional filters
 */
export const getInvoices = async (filters = {}) => {
    const params = new URLSearchParams();

    if (filters.status && filters.status !== 'all') {
        params.append('status', filters.status);
    }

    if (filters.accountId && filters.accountId !== 'all') {
        params.append('gmail_address', filters.accountId);
    }

    if (filters.category && filters.category !== 'all') {
        params.append('category', filters.category);
    }

    const queryString = params.toString();
    const url = queryString ? `/api/invoices?${queryString}` : '/api/invoices';

    const response = await api.get(url);
    let invoices = response.data.invoices || [];

    // Client-side filtering removed as backend handles it now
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

/**
 * Update an invoice
 */
export const updateInvoice = async (id, updates) => {
    const response = await api.put(`/api/invoices/${id}`, updates);
    return response.data;
};

/**
 * Delete an invoice
 */
export const deleteInvoice = async (id) => {
    const response = await api.delete(`/api/invoices/${id}`);
    return response.data;
};
