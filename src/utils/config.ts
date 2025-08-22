import { Logger } from '../logger';

/**
 * Load configuration based on the environment.
 */
export function loadConfig() {
    try {
        const config = {
            apiBaseUrl: process.env.API_BASE_URL || 'https://api.example.com',
            jwtSecret: process.env.JWT_SECRET || 'default_secret',
            supportEmail: process.env.SUPPORT_EMAIL || 'support@example.com'
        };
        return config;
    } catch (error) {
        Logger.error('Error loading configuration', error);
        throw error;
    }
}