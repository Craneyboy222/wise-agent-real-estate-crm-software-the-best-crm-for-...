import { Logger } from '../logger';

/**
 * Resize an image.
 * @param url The URL of the image.
 * @param width The desired width.
 * @param height The desired height.
 */
export function resizeImage(url: string, width: number, height: number): string {
    try {
        // Assuming a CDN provider that supports resizing via URL parameters
        return `${url}?w=${width}&h=${height}`;
    } catch (error) {
        Logger.error('Error resizing image', error);
        throw error;
    }
}