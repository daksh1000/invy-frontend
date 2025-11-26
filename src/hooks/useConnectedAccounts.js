import { useState, useEffect } from 'react';
import { getConnectedAccounts, deleteAccount as deleteAccountService } from '../services/invoiceService';
import { connectGmail } from '../services/authService';

/**
 * Custom hook for managing connected Gmail accounts
 */
export const useConnectedAccounts = () => {
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(true);

    /**
     * Fetch connected accounts
     */
    const fetchAccounts = async () => {
        try {
            setLoading(true);
            const data = await getConnectedAccounts();
            setAccounts(data);
        } catch (err) {
            console.error('Error fetching accounts:', err);
            setAccounts([]);
        } finally {
            setLoading(false);
        }
    };

    /**
     * Delete a connected account
     */
    const deleteAccount = async (accountId) => {
        await deleteAccountService(accountId);
        await fetchAccounts(); // Refresh the list
    };

    /**
     * Connect a new Gmail account
     */
    const connectAccount = () => {
        connectGmail();
        // Refresh accounts after a delay to allow OAuth to complete
        setTimeout(() => {
            fetchAccounts();
        }, 5000);
    };

    // Listen for messages from OAuth popup
    useEffect(() => {
        const handleMessage = (event) => {
            if (event.data.type === 'gmail-connected') {
                console.log('📧 Gmail connected! Refreshing accounts...');
                setTimeout(() => {
                    fetchAccounts();
                }, 1000);
            }
        };

        window.addEventListener('message', handleMessage);
        return () => window.removeEventListener('message', handleMessage);
    }, []);

    // Fetch accounts on mount
    useEffect(() => {
        fetchAccounts();
    }, []);

    return {
        accounts,
        loading,
        fetchAccounts,
        deleteAccount,
        connectAccount,
    };
};
