import { useState } from 'react';

export function useFormFields<T>(initialState: T): [T, (event: React.ChangeEvent<HTMLInputElement>) => void, () => void] {
  const [fields, setValues] = useState(initialState);

  return [
    fields,
    function (event: React.ChangeEvent<HTMLInputElement>) {
      setValues({
        ...fields,
        [event.target.name]: event.target.value
      });
    },
    function () {
      setValues(initialState);
    }
  ];
}