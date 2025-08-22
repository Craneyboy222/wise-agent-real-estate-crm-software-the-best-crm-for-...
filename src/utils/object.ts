import { Logger } from '../logger';

/**
 * Safely access nested properties of an object.
 * @param obj The object to access.
 * @param path The path to the property.
 * @param defaultValue A default value if the property is not found.
 */
export function getNestedProperty(obj: any, path: string, defaultValue: any = null) {
    try {
        return path.split('.').reduce((accumulator, currentValue) => accumulator[currentValue], obj) || defaultValue;
    } catch (error) {
        Logger.error('Error accessing nested property', error);
        return defaultValue;
    }
}

/**
 * Deep merge two objects.
 * @param target The target object.
 * @param source The source object.
 */
export function deepMerge(target: any, source: any): any {
    try {
        for (const key in source) {
            if (source[key] instanceof Object) {
                target[key] = deepMerge(target[key] || {}, source[key]);
            } else {
                target[key] = source[key];
            }
        }
        return target;
    } catch (error) {
        Logger.error('Error merging objects', error);
        throw error;
    }
}