/**
 * Represents a validation error.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents a validation result.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}