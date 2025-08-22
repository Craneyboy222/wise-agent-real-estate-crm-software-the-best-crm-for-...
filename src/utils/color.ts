import { Logger } from '../logger';

/**
 * Convert a hex color code to RGB.
 * @param hex The hex color code.
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
    try {
        let sanitizedHex = hex.replace(/^#/, '');
        if (sanitizedHex.length === 3) {
            sanitizedHex = sanitizedHex.split('').map(hex => hex + hex).join('');
        }
        const bigint = parseInt(sanitizedHex, 16);
        return {
            r: (bigint >> 16) & 255,
            g: (bigint >> 8) & 255,
            b: bigint & 255
        };
    } catch (error) {
        Logger.error('Error converting hex to RGB', error);
        return null;
    }
}

/**
 * Check if a color is light or dark.
 * @param r Red component.
 * @param g Green component.
 * @param b Blue component.
 */
export function isLightColor(r: number, g: number, b: number): boolean {
    try {
        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
        return brightness > 155;
    } catch (error) {
        Logger.error('Error determining if color is light', error);
        throw error;
    }
}