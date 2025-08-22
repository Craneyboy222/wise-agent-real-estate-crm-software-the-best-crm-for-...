import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import Error from '../../components/Error';
import { Chart } from 'react-chartjs-2';

const AdminAnalytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/api/analytics')
      .then(response => setData(response.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <Layout>
      <div className="p-4">
        <h1 className="text-2xl font-bold">Analytics</h1>
        {data && (
          <Chart
            type='bar'
            data={data}
            options={{ maintainAspectRatio: false }}
          />
        )}
      </div>
    </Layout>
  );
};

export default AdminAnalytics;
