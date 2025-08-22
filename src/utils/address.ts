import { Logger } from '../logger';

/**
 * Validate an address.
 * @param address The address to validate.
 */
export function validateAddress(address: string): boolean {
    try {
        // test validation using regex
        const regex = /^[a-zA-Z0-9 ,.-]+$/;
        return regex.test(address);
    } catch (error) {
        Logger.error('Error validating address', error);
        throw error;
    }
}