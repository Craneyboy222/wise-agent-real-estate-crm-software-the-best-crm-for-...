import React from 'react';
import { useRouter } from 'next/router';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  // Fetch product details using the id
  // Here we're using static data for illustration
  const product = { id, name: `Product ${id}`, description: `Description of Product ${id}` };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 p-4 text-white">
        <h1 className="text-xl font-bold">Product Details</h1>
      </header>
      <main className="p-6">
        <h2 className="text-2xl font-bold mb-4">{product.name}</h2>
        <p>{product.description}</p>
      </main>
    </div>
  );
};

export default ProductDetailPage;