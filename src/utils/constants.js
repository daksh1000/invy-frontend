// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

// Invoice Status
export const INVOICE_STATUS = {
    PAID: 'paid',
    UNPAID: 'unpaid',
    ALL: 'all'
};

// Filter Options
export const STATUS_FILTERS = [
    { value: 'all', label: 'All Statuses' },
    { value: 'paid', label: 'Paid' },
    { value: 'unpaid', label: 'Unpaid' }
];

// Invoice Categories
export const INVOICE_CATEGORIES = [
    'Utilities (electricity, water, gas, internet, phone)',
    'Office Supplies',
    'Rent & Lease',
    'Professional Services',
    'Software & Subscriptions',
    'Marketing & Advertising',
    'Travel & Transportation',
    'Equipment & Hardware',
    'Maintenance & Repairs',
    'Insurance',
    'Other'
];

// Local Storage Keys
export const STORAGE_KEYS = {
    TOKEN: 'token',
    USER_ID: 'userId'
};

// Popup Window Config
export const POPUP_CONFIG = {
    width: 600,
    height: 700
};
