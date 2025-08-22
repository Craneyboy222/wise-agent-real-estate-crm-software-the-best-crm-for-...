import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, ErrorMessage } from '../UIComponents';

const profileSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional()
});

type ProfileFormInputs = z.infer<typeof profileSchema>;

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileFormInputs>({
    resolver: zodResolver(profileSchema)
  });

  const onSubmit = async (data: ProfileFormInputs) => {
    try {
      // Implement profile update API call
      console.log(data);
    } catch (error) {
      console.error('Profile error', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
        <Input
          id="name"
          type="text"
          {...register('name')}
          aria-invalid={errors.name ? "true" : "false"}
        />
        <ErrorMessage>{errors.name?.message}</ErrorMessage>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
        <Input
          id="email"
          type="email"
          {...register('email')}
          aria-invalid={errors.email ? "true" : "false"}
        />
        <ErrorMessage>{errors.email?.message}</ErrorMessage>
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
        <Input
          id="phone"
          type="text"
          {...register('phone')}
          aria-invalid={errors.phone ? "true" : "false"}
        />
        <ErrorMessage>{errors.phone?.message}</ErrorMessage>
      </div>

      <Button type="submit" disabled={isSubmitting}>Update Profile</Button>
    </form>
  );
};

export default ProfileForm;