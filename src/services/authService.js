import api from './api';
import { POPUP_CONFIG } from '../utils/constants';
import { getToken } from '../utils/storage';

/**
 * Login with email and password
 */
export const loginWithEmail = async (email, password) => {
    const response = await api.post('/auth/login-email', { email, password });
    return response.data;
};

/**
 * Register new user
 */
export const register = async (email, password) => {
    const response = await api.post('/auth/register', { email, password });
    return response.data;
};

/**
 * Open Gmail OAuth popup for connecting additional account
 */
export const connectGmail = () => {
    const token = getToken();
    const url = `${api.defaults.baseURL}/auth/connect-additional?token=${token}`;
    const { width, height } = POPUP_CONFIG;

    window.open(
        url,
        '_blank',
        `width=${width},height=${height}`
    );
};
