import { useState, useEffect } from 'react';

interface ValidationErrors {
  [key: string]: string;
}

interface ValidationHook {
  errors: ValidationErrors;
  validate: (values: Record<string, any>) => void;
}

export const useValidation = (validateFunc: (values: Record<string, any>) => ValidationErrors): ValidationHook => {
  const [errors, setErrors] = useState<ValidationErrors>({});

  const validate = (values: Record<string, any>) => {
    const validationErrors = validateFunc(values);
    setErrors(validationErrors);
  };

  return { errors, validate };
};