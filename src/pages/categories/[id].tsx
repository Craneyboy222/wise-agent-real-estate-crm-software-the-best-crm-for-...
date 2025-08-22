import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { Category } from '../../types';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import Error from '../../components/Error';

const CategoryDetail = () => {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/categories/${id}`)
        .then(response => setCategory(response.data))
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <Layout>
      <div className="p-4">
        <h1 className="text-2xl font-bold">Category Details</h1>
        {category && (
          <div>
            <p><strong>ID:</strong> {category.id}</p>
            <p><strong>Name:</strong> {category.name}</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CategoryDetail;
