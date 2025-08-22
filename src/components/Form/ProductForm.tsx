import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, TextArea, ErrorMessage } from '../UIComponents';

const productSchema = z.object({
  name: z.string().min(2, 'Product name is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price: z.number().min(0, 'Price must be a positive number')
});

type ProductFormInputs = z.infer<typeof productSchema>;

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProductFormInputs>({
    resolver: zodResolver(productSchema)
  });

  const onSubmit = async (data: ProductFormInputs) => {
    try {
      // Implement product API call
      console.log(data);
    } catch (error) {
      console.error('Product error', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Product Name</label>
        <Input
          id="name"
          type="text"
          {...register('name')}
          aria-invalid={errors.name ? "true" : "false"}
        />
        <ErrorMessage>{errors.name?.message}</ErrorMessage>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
        <TextArea
          id="description"
          {...register('description')}
          aria-invalid={errors.description ? "true" : "false"}
        />
        <ErrorMessage>{errors.description?.message}</ErrorMessage>
      </div>

      <div>
        <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price</label>
        <Input
          id="price"
          type="number"
          step="0.01"
          {...register('price')}
          aria-invalid={errors.price ? "true" : "false"}
        />
        <ErrorMessage>{errors.price?.message}</ErrorMessage>
      </div>

      <Button type="submit" disabled={isSubmitting}>Save Product</Button>
    </form>
  );
};

export default ProductForm;