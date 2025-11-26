import { STORAGE_KEYS } from './constants';

/**
 * Get item from localStorage
 */
export const getStorageItem = (key) => {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        console.error(`Error getting ${key} from localStorage:`, error);
        return null;
    }
};

/**
 * Set item in localStorage
 */
export const setStorageItem = (key, value) => {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.error(`Error setting ${key} in localStorage:`, error);
    }
};

/**
 * Remove item from localStorage
 */
export const removeStorageItem = (key) => {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.error(`Error removing ${key} from localStorage:`, error);
    }
};

/**
 * Get authentication token
 */
export const getToken = () => getStorageItem(STORAGE_KEYS.TOKEN);

/**
 * Set authentication token
 */
export const setToken = (token) => setStorageItem(STORAGE_KEYS.TOKEN, token);

/**
 * Remove authentication token
 */
export const removeToken = () => removeStorageItem(STORAGE_KEYS.TOKEN);

/**
 * Get user ID
 */
export const getUserId = () => getStorageItem(STORAGE_KEYS.USER_ID);

/**
 * Set user ID
 */
export const setUserId = (userId) => setStorageItem(STORAGE_KEYS.USER_ID, userId);

/**
 * Remove user ID
 */
export const removeUserId = () => removeStorageItem(STORAGE_KEYS.USER_ID);

/**
 * Clear all auth data
 */
export const clearAuthData = () => {
    removeToken();
    removeUserId();
};
