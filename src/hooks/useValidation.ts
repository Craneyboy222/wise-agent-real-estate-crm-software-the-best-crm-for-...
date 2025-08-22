import { useState, useCallback } from 'react';

export const useValidation = <T>(initialErrors: T) => {
  const [errors, setErrors] = useState<T>(initialErrors);

  const validateField = useCallback((name: string, value: string, validationFn: (value: string) => string | null) => {
    const error = validationFn(value);
    setErrors(prevErrors => ({ ...prevErrors, [name]: error }));
  }, []);

  return { errors, validateField };
};