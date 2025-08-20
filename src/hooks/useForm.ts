import { useState } from 'react';

interface FormState<T> {
  values: T;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const useForm = <T extends Record<string, any>>(initialValues: T): FormState<T> => {
  const [values, setValues] = useState<T>(initialValues);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  };

  return { values, handleChange };
};