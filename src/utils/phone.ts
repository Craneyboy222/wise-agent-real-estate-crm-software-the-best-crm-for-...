import { Logger } from '../logger';

/**
 * Format a phone number to E.164 standard.
 * @param phone The phone number.
 * @param countryCode The country code.
 */
export function formatPhoneNumber(phone: string, countryCode: string = 'US'): string {
    try {
        const phoneUtil = require('google-libphonenumber').PhoneNumberUtil.getInstance();
        const parsedNumber = phoneUtil.parse(phone, countryCode);
        return phoneUtil.format(parsedNumber, require('google-libphonenumber').PhoneNumberFormat.E164);
    } catch (error) {
        Logger.error('Error formatting phone number', error);
        throw error;
    }
}