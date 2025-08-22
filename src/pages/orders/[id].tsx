import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { Order } from '../../types';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import Error from '../../components/Error';

const OrderDetail = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/orders/${id}`)
        .then(response => setOrder(response.data))
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <Layout>
      <div className="p-4">
        <h1 className="text-2xl font-bold">Order Details</h1>
        {order && (
          <div>
            <p><strong>ID:</strong> {order.id}</p>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Total:</strong> ${order.total}</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default OrderDetail;
