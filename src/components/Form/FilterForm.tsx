import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Select, ErrorMessage } from '../UIComponents';

type FilterFormInputs = {
  status: string;
};

const FilterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FilterFormInputs>();

  const onSubmit = (data: FilterFormInputs) => {
    // Implement filter functionality
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-700">Filter by Status</label>
        <Select
          id="status"
          {...register('status')}
          aria-invalid={errors.status ? "true" : "false"}
        >
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </Select>
        <ErrorMessage>{errors.status?.message}</ErrorMessage>
      </div>

      <Button type="submit" disabled={isSubmitting}>Apply Filter</Button>
    </form>
  );
};

export default FilterForm;