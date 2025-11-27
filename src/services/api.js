import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { getToken } from '../utils/storage';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle common errors
        if (error.response) {
            // Server responded with error status
            const { status, data } = error.response;

            if (status === 401) {
                // Unauthorized - could trigger logout here
                console.error('Unauthorized access - token may be invalid');
            } else if (status === 403) {
                console.error('Forbidden access');
            } else if (status === 500) {
                console.error('Server error');
            }

            // Return the error message from server if available
            return Promise.reject(data?.error || error.message);
        } else if (error.request) {
            // Request made but no response received
            console.error('No response from server');
            return Promise.reject('Network error - please check your connection');
        } else {
            // Something else happened
            return Promise.reject(error.message);
        }
    }
);

// Upload invoice file
export const uploadInvoiceFile = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post('/api/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

// Export invoices to CSV
export const exportInvoices = async (invoiceIds) => {
    const response = await api.post('/api/export/csv',
        { invoiceIds },
        { responseType: 'blob' } // Important for file download
    );
    return response.data;
};

// Send chat message to AI
export const sendChatMessage = async (message, history = []) => {
    const response = await api.post('/api/chat', {
        message,
        history: history.map(msg => ({ role: msg.role, content: msg.content }))
    });
    return response.data;
};

// Generate invoice story
export const generateStory = async (period = 'this_month') => {
    const response = await api.get(`/api/stories/${period}`);
    return response.data;
};

export default api;
