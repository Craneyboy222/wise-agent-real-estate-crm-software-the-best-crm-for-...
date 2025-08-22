import React from 'react';
import Link from 'next/link';

const ProductsPage: React.FC = () => {
  // Example product data
  const products = [
    { id: 1, name: 'Product A', description: 'Description of Product A' },
    { id: 2, name: 'Product B', description: 'Description of Product B' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 p-4 text-white">
        <h1 className="text-xl font-bold">Products</h1>
      </header>
      <main className="p-6">
        <h2 className="text-2xl font-bold mb-4">Our Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map(product => (
            <div key={product.id} className="bg-white p-4 shadow-md rounded">
              <h3 className="text-lg font-bold">{product.name}</h3>
              <p>{product.description}</p>
              <Link href={`/products/${product.id}`}><a className="text-blue-500">View Details</a></Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ProductsPage;