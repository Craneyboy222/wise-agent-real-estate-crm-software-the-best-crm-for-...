import { useEffect, useState } from 'react';
import axios from 'axios';
import { Order } from '../../types';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import Error from '../../components/Error';

const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/api/orders')
      .then(response => setOrders(response.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <Layout>
      <div className="p-4">
        <h1 className="text-2xl font-bold">Order Management</h1>
        <ul>
          {orders.map(order => (
            <li key={order.id}>
              <p>Order #{order.id} - Total: ${order.total}</p>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
};

export default AdminOrders;
