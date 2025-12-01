/**
 * Currency utility functions for frontend
 */

/**
 * Fetch current USD to INR exchange rate from backend
 * @returns {Promise<number>} Exchange rate (INR per 1 USD)
 */
export async function fetchExchangeRate() {
    try {
        const response = await fetch('/api/currency/rate');
        const data = await response.json();

        if (data.success && data.rate) {
            console.log('💱 Exchange rate fetched:', data.rate);
            return data.rate;
        } else {
            throw new Error('Invalid response from currency API');
        }
    } catch (error) {
        console.error('❌ Error fetching exchange rate:', error);
        // Return fallback rate
        return 85;
    }
}

/**
 * Convert amount to INR based on currency
 * @param {number} amount - Amount to convert
 * @param {string} currency - Currency code (USD or INR)
 * @param {number} exchangeRate - Current USD to INR exchange rate
 * @returns {number} Amount in INR
 */
export function convertToINR(amount, currency, exchangeRate) {
    if (!amount || isNaN(amount)) return 0;

    const numAmount = parseFloat(amount);

    if (currency === 'INR') {
        return numAmount;
    } else if (currency === 'USD') {
        return numAmount * exchangeRate;
    } else {
        // Default to treating as USD if currency is unknown
        console.warn(`⚠️ Unknown currency: ${currency}, treating as USD`);
        return numAmount * exchangeRate;
    }
}

/**
 * Get currency symbol for a currency code
 * @param {string} currency - Currency code (USD or INR)
 * @returns {string} Currency symbol
 */
export function getCurrencySymbol(currency) {
    const symbols = {
        'USD': '$',
        'INR': '₹'
    };
    return symbols[currency] || '$';
}

/**
 * Format amount with currency symbol
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code
 * @returns {string} Formatted amount with symbol
 */
export function formatCurrency(amount, currency = 'INR') {
    const symbol = getCurrencySymbol(currency);
    const formatted = Math.round(amount).toLocaleString('en-IN');
    return `${symbol}${formatted}`;
}
