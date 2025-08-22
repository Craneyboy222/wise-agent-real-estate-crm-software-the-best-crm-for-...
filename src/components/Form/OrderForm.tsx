import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, Select, ErrorMessage } from '../UIComponents';

const orderSchema = z.object({
  customerName: z.string().min(2, 'Customer name is required'),
  productId: z.string().min(1, 'Product ID is required'),
  quantity: z.number().min(1, 'Quantity must be at least 1')
});

type OrderFormInputs = z.infer<typeof orderSchema>;

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrderFormInputs>({
    resolver: zodResolver(orderSchema)
  });

  const onSubmit = async (data: OrderFormInputs) => {
    try {
      // Implement order API call
      console.log(data);
    } catch (error) {
      console.error('Order error', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="customerName" className="block text-sm font-medium text-gray-700">Customer Name</label>
        <Input
          id="customerName"
          type="text"
          {...register('customerName')}
          aria-invalid={errors.customerName ? "true" : "false"}
        />
        <ErrorMessage>{errors.customerName?.message}</ErrorMessage>
      </div>

      <div>
        <label htmlFor="productId" className="block text-sm font-medium text-gray-700">Product ID</label>
        <Select
          id="productId"
          {...register('productId')}
          aria-invalid={errors.productId ? "true" : "false"}
        >
          {/* Options should be dynamically generated from the API */}
          <option value="">Select a product</option>
          <option value="1">Product 1</option>
          <option value="2">Product 2</option>
        </Select>
        <ErrorMessage>{errors.productId?.message}</ErrorMessage>
      </div>

      <div>
        <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantity</label>
        <Input
          id="quantity"
          type="number"
          {...register('quantity')}
          aria-invalid={errors.quantity ? "true" : "false"}
        />
        <ErrorMessage>{errors.quantity?.message}</ErrorMessage>
      </div>

      <Button type="submit" disabled={isSubmitting}>Place Order</Button>
    </form>
  );
};

export default OrderForm;