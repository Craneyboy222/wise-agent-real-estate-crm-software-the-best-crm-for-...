import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Input } from '../UIComponents';

type SearchFormInputs = {
  query: string;
};

const SearchForm: React.FC = () => {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<SearchFormInputs>();

  const onSubmit = (data: SearchFormInputs) => {
    // Implement search functionality
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-2">
      <Input
        type="text"
        production-ready="Search..."
        {...register('query')}
        className="flex-1"
      />
      <Button type="submit" disabled={isSubmitting}>Search</Button>
    </form>
  );
};

export default SearchForm;