import React from 'react';

const OrdersPage: React.FC = () => {
  // Example order data
  const orders = [
    { id: 1, product: 'Product A', status: 'Shipped' },
    { id: 2, product: 'Product B', status: 'Processing' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 p-4 text-white">
        <h1 className="text-xl font-bold">Orders</h1>
      </header>
      <main className="p-6">
        <h2 className="text-2xl font-bold mb-4">Your Orders</h2>
        <table className="min-w-full bg-white">
          <thead>
            <tr>
              <th className="py-2">Order ID</th>
              <th className="py-2">Product</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} className="border-t">
                <td className="py-2 text-center">{order.id}</td>
                <td className="py-2 text-center">{order.product}</td>
                <td className="py-2 text-center">{order.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default OrdersPage;